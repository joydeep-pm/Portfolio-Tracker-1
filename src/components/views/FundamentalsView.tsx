'use client';

import React, { useEffect, useMemo, useState } from 'react';

type PortfolioRow = {
  symbol: string;
  exchange: string;
  quantity: number;
  averagePrice: number;
  lastPrice: number;
  currentValue: number;
  investedValue: number;
  unrealizedPnlPct: number;
  decision?: {
    action?: string;
    confidence?: number;
  };
};

type PortfolioSummary = {
  totalSymbols: number;
  totalInvested: number;
  totalCurrent: number;
  totalPnl: number;
  totalPnlPct: number;
};

function toNumber(value: unknown, fallback = 0): number {
  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : fallback;
}

export default function FundamentalsView() {
  const [rows, setRows] = useState<PortfolioRow[]>([]);
  const [summary, setSummary] = useState<PortfolioSummary | null>(null);
  const [loading, setLoading] = useState(true);
  const [connected, setConnected] = useState(false);

  useEffect(() => {
    let isMounted = true;

    async function loadPortfolioFundamentals() {
      setLoading(true);
      try {
        const response = await fetch('/api/portfolio?route=bootstrap&exchange=all', {
          method: 'GET',
          cache: 'no-store',
        });
        if (!response.ok) return;

        const payload = await response.json();
        if (!isMounted) return;

        const sourceRows: Array<Record<string, unknown>> = Array.isArray(payload?.rows) ? payload.rows : [];
        const nextRows = sourceRows.map((row) => {
          const decision = (row?.decision as Record<string, unknown> | undefined) || {};
          return {
            symbol: String(row?.symbol || ''),
            exchange: String(row?.exchange || 'NSE'),
            quantity: toNumber(row?.quantity),
            averagePrice: toNumber(row?.averagePrice),
            lastPrice: toNumber(row?.lastPrice),
            currentValue: toNumber(row?.currentValue),
            investedValue: toNumber(row?.investedValue),
            unrealizedPnlPct: toNumber(row?.unrealizedPnlPct),
            decision: {
              action: String(decision.action || 'HOLD'),
              confidence: toNumber(decision.confidence),
            },
          };
        });

        setRows(nextRows);
        setSummary({
          totalSymbols: toNumber(payload?.summary?.totalSymbols),
          totalInvested: toNumber(payload?.summary?.totalInvested),
          totalCurrent: toNumber(payload?.summary?.totalCurrent),
          totalPnl: toNumber(payload?.summary?.totalPnl),
          totalPnlPct: toNumber(payload?.summary?.totalPnlPct),
        });
        setConnected(Boolean(payload?.connected));
      } catch {
        // Keep empty-state fallback.
      } finally {
        if (isMounted) setLoading(false);
      }
    }

    loadPortfolioFundamentals();

    return () => {
      isMounted = false;
    };
  }, []);

  const topRows = useMemo(() => rows.slice(0, 12), [rows]);

  return (
    <main className="pt-16 px-4 md:px-8 pb-12 min-h-screen">
      <div className="max-w-[1400px] mx-auto">
        <h1 className="text-5xl md:text-6xl font-light tracking-[0.2em] uppercase mb-4">
          Fundamentals
        </h1>

        <p className="text-sm uppercase tracking-[0.15em] text-[var(--text-muted)] mb-8">
          Portfolio Summary & Decision Signals
        </p>

        {loading && (
          <div className="text-sm uppercase tracking-wider text-[var(--text-muted)]">Loading fundamentals...</div>
        )}

        {!loading && (
          <>
            {!connected && (
              <div className="mb-6 rounded-lg border border-[var(--ui-divider)] bg-[var(--glass-border)] p-4 text-xs uppercase tracking-wider text-[var(--text-muted)]">
                Zerodha session is not connected. Showing available backend snapshot (may be empty in strict mode).
              </div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
              <div className="rounded-lg border border-[var(--ui-divider)] bg-[var(--glass-border)] p-4">
                <div className="text-[10px] uppercase tracking-wider text-[var(--text-muted)] mb-1">Symbols</div>
                <div className="text-xl font-semibold">{summary?.totalSymbols ?? 0}</div>
              </div>
              <div className="rounded-lg border border-[var(--ui-divider)] bg-[var(--glass-border)] p-4">
                <div className="text-[10px] uppercase tracking-wider text-[var(--text-muted)] mb-1">Invested</div>
                <div className="text-xl font-semibold">₹{(summary?.totalInvested ?? 0).toLocaleString()}</div>
              </div>
              <div className="rounded-lg border border-[var(--ui-divider)] bg-[var(--glass-border)] p-4">
                <div className="text-[10px] uppercase tracking-wider text-[var(--text-muted)] mb-1">Current</div>
                <div className="text-xl font-semibold">₹{(summary?.totalCurrent ?? 0).toLocaleString()}</div>
              </div>
              <div className="rounded-lg border border-[var(--ui-divider)] bg-[var(--glass-border)] p-4">
                <div className="text-[10px] uppercase tracking-wider text-[var(--text-muted)] mb-1">P&L</div>
                <div className={`text-xl font-semibold ${(summary?.totalPnl ?? 0) >= 0 ? 'text-green-400' : 'text-red-400'}`}>
                  {(summary?.totalPnl ?? 0) >= 0 ? '+' : ''}₹{(summary?.totalPnl ?? 0).toLocaleString()} ({(summary?.totalPnlPct ?? 0).toFixed(2)}%)
                </div>
              </div>
            </div>

            <div className="rounded-lg border border-[var(--ui-divider)] bg-[var(--glass-border)] overflow-hidden">
              <div className="px-4 py-3 border-b border-[var(--ui-divider)] text-xs uppercase tracking-wider text-[var(--text-muted)]">
                Top Holdings Snapshot
              </div>

              {topRows.length === 0 ? (
                <div className="p-8 text-center text-sm uppercase tracking-wider text-[var(--text-muted)]">
                  No holdings data available yet.
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-sm">
                    <thead>
                      <tr className="text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
                        <th className="px-4 py-3">Symbol</th>
                        <th className="px-4 py-3">Qty</th>
                        <th className="px-4 py-3">LTP</th>
                        <th className="px-4 py-3">P&L %</th>
                        <th className="px-4 py-3">Decision</th>
                      </tr>
                    </thead>
                    <tbody>
                      {topRows.map((row) => (
                        <tr key={`${row.exchange}:${row.symbol}`} className="border-t border-[var(--ui-divider)]/50">
                          <td className="px-4 py-3">
                            <div className="font-medium">{row.symbol}</div>
                            <div className="text-[10px] uppercase tracking-wider text-[var(--text-muted)]">{row.exchange}</div>
                          </td>
                          <td className="px-4 py-3">{row.quantity}</td>
                          <td className="px-4 py-3">₹{row.lastPrice.toFixed(2)}</td>
                          <td className={`px-4 py-3 ${row.unrealizedPnlPct >= 0 ? 'text-green-400' : 'text-red-400'}`}>
                            {row.unrealizedPnlPct >= 0 ? '+' : ''}{row.unrealizedPnlPct.toFixed(2)}%
                          </td>
                          <td className="px-4 py-3">
                            <span className="text-xs uppercase tracking-wider text-[var(--accent-primary)]">
                              {row.decision?.action || 'HOLD'}
                            </span>
                            <span className="ml-2 text-[10px] text-[var(--text-muted)]">
                              {toNumber(row.decision?.confidence).toFixed(0)}%
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </>
        )}
      </div>
    </main>
  );
}
