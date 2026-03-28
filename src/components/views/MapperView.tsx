'use client';

import React, { useEffect, useMemo, useState } from 'react';
import { Search, Copy, ChevronRight } from 'lucide-react';

type TabType = 'tradingview' | 'distribution' | 'mapping';

interface StockMapping {
  industry: string;
  stocks: {
    symbol: string;
    name: string;
    exchange: string;
  }[];
}

export default function MapperView() {
  const [inputText, setInputText] = useState('');
  const [quickAppend, setQuickAppend] = useState('');
  const [activeTab, setActiveTab] = useState<TabType>('tradingview');
  const [processed, setProcessed] = useState(false);
  const [mappings, setMappings] = useState<StockMapping[]>([]);
  const [symbolToIndustry, setSymbolToIndustry] = useState<Record<string, { industry: string; exchange: string }>>({});

  useEffect(() => {
    let isMounted = true;

    async function loadUniverseMapping() {
      try {
        const response = await fetch('/api/market?route=bootstrap&exchange=all', {
          method: 'GET',
          cache: 'no-store',
        });
        if (!response.ok) return;

        const payload = await response.json();
        const clusters: Array<{ id?: string; name?: string }> = Array.isArray(payload?.clusters)
          ? payload.clusters
          : [];
        const stocks: Array<{ symbol?: string; exchange?: string; clusterId?: string }> = Array.isArray(payload?.stocks)
          ? payload.stocks
          : [];

        const clusterNameById = clusters.reduce<Record<string, string>>((acc, cluster) => {
          const id = String(cluster?.id || '');
          const name = String(cluster?.name || 'UNCLASSIFIED').toUpperCase();
          if (!id) return acc;
          acc[id] = name;
          return acc;
        }, {});

        const map = stocks.reduce<Record<string, { industry: string; exchange: string }>>((acc, stock) => {
          const symbol = String(stock?.symbol || '').toUpperCase();
          const exchange = String(stock?.exchange || 'NSE').toUpperCase();
          const clusterId = String(stock?.clusterId || '');
          if (!symbol || !clusterId) return acc;
          acc[symbol] = {
            industry: clusterNameById[clusterId] || 'UNCLASSIFIED',
            exchange,
          };
          return acc;
        }, {});

        if (!isMounted) return;
        setSymbolToIndustry(map);
      } catch {
        // Keep empty mapping fallback.
      }
    }

    loadUniverseMapping();

    return () => {
      isMounted = false;
    };
  }, []);

  const handleProcess = () => {
    const mergedInput = [inputText, quickAppend].filter(Boolean).join(',');
    const symbols = mergedInput
      .split(',')
      .map((s) => s.trim().toUpperCase())
      .filter(Boolean);

    const grouped = symbols.reduce<Record<string, StockMapping>>((acc, symbol) => {
      const matched = symbolToIndustry[symbol];
      if (!matched) return acc;
      if (!acc[matched.industry]) {
        acc[matched.industry] = {
          industry: matched.industry,
          stocks: [],
        };
      }
      acc[matched.industry].stocks.push({
        symbol,
        name: symbol,
        exchange: matched.exchange,
      });
      return acc;
    }, {});

    const categorized = Object.values(grouped).sort((a, b) => b.stocks.length - a.stocks.length);
    setMappings(categorized);
    setProcessed(true);
  };

  const generateTradingViewOutput = () => {
    return mappings
      .map(m => {
        const stockList = m.stocks.map(s => `${s.exchange}:${s.symbol}`).join(',');
        return `###${m.industry}(${m.stocks.length}),${stockList}`;
      })
      .join(',');
  };

  const unresolvedSymbols = useMemo(() => {
    if (!processed) return [];
    return inputText
      .split(',')
      .map((s) => s.trim().toUpperCase())
      .filter(Boolean)
      .filter((symbol) => !symbolToIndustry[symbol]);
  }, [inputText, processed, symbolToIndustry]);

  const detectedCount = inputText.split(',').filter(s => s.trim()).length;

  return (
    <main className="pt-16 px-4 md:px-8 pb-12 min-h-screen">
      <div className="max-w-[1400px] mx-auto">
        {/* Page Header */}
        <div className="py-8">
          <div className="flex items-start justify-between">
            <div>
              <h1 className="text-4xl md:text-5xl font-light tracking-[0.2em] uppercase">
                Stock Niche Mapper
              </h1>
              <p className="mt-2 text-xs uppercase tracking-[0.15em] text-[var(--text-muted)]">
                Translate Symbols into Industry-Aware Lists
              </p>
            </div>

            <div className="text-right">
              <p className="text-xs uppercase tracking-wider text-[var(--accent-primary)] mb-2">
                Requires Active Session
              </p>
            </div>
          </div>
        </div>

        {/* Input Section */}
        <div className="bg-[var(--glass-border)] border border-[var(--ui-divider)] rounded-lg p-6 mb-6">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <div className="w-5 h-5 rounded-full border border-[var(--ui-divider)] flex items-center justify-center">
                <div className="w-2 h-2 rounded-full bg-[var(--text-muted)]" />
              </div>
              <h2 className="text-xs font-bold uppercase tracking-wider text-[var(--text-muted)]">
                Input Tokens
              </h2>
            </div>
            <span className="text-xs uppercase tracking-wider text-[var(--accent-primary)]">
              {detectedCount} Detected
            </span>
          </div>

          <div className="mb-3">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[var(--text-muted)]" />
              <input
                type="text"
                placeholder="Quick append symbols..."
                value={quickAppend}
                onChange={(e) => setQuickAppend(e.target.value)}
                className="w-full pl-10 pr-4 py-2 text-xs uppercase tracking-wide bg-transparent border border-[var(--ui-divider)] rounded text-[var(--text-main)] placeholder:text-[var(--text-muted)] focus:outline-none focus:border-[var(--accent-primary)]"
              />
            </div>
          </div>

          <textarea
            placeholder="RELIANCE, TCS, HDFCBANK..."
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            className="w-full h-32 px-4 py-3 text-sm bg-transparent border border-[var(--ui-divider)] rounded text-[var(--text-main)] placeholder:text-[var(--text-muted)] focus:outline-none focus:border-[var(--accent-primary)] resize-none font-mono"
          />

          <div className="flex justify-end mt-4">
            <button
              onClick={handleProcess}
              className="px-5 py-2 text-xs font-bold uppercase tracking-wide bg-[var(--accent-primary)] text-white rounded hover:opacity-90 transition-opacity flex items-center gap-2"
            >
              Process Selection
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex items-center gap-8 border-b border-[var(--ui-divider)] mb-6">
          {[
            { id: 'tradingview', label: 'TradingView' },
            { id: 'distribution', label: 'Distribution' },
            { id: 'mapping', label: 'Mapping' },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as TabType)}
              className={`pb-3 text-xs font-bold uppercase tracking-wider transition-colors relative ${
                activeTab === tab.id
                  ? 'text-[var(--accent-primary)]'
                  : 'text-[var(--text-muted)] hover:text-[var(--text-main)]'
              }`}
            >
              {tab.label}
              {activeTab === tab.id && (
                <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-[var(--accent-primary)]" />
              )}
            </button>
          ))}
        </div>

        {/* Output Section */}
        {!processed ? (
          <div className="text-center py-20">
            <p className="text-sm uppercase tracking-wider text-[var(--text-muted)]">
              Enter symbols and click Process Selection
            </p>
          </div>
        ) : (
          <>
            {unresolvedSymbols.length > 0 && (
              <div className="mb-4 rounded-lg border border-[var(--ui-divider)] bg-[var(--glass-border)] p-3 text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
                Unmapped symbols: {unresolvedSymbols.join(', ')}
              </div>
            )}

            {/* TradingView Tab */}
            {activeTab === 'tradingview' && (
              <div>
                <div className="bg-[var(--glass-border)] border border-[var(--ui-divider)] rounded-lg p-5 mb-6 hover:bg-[var(--glass-border)] hover:border-[var(--accent-primary)] transition-colors cursor-pointer group">
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="text-xs font-bold uppercase tracking-wider text-[var(--accent-primary)] mb-1">
                        Watchlist Sync
                      </h3>
                      <p className="text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
                        Auto-Sync Industries Directly to TradingView
                      </p>
                    </div>
                    <ChevronRight className="w-5 h-5 text-[var(--text-muted)] group-hover:text-[var(--accent-primary)] transition-colors" />
                  </div>
                </div>

                <div className="bg-[var(--glass-border)] border border-[var(--ui-divider)] rounded-lg p-5">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-4">
                      <button className="text-xs uppercase tracking-wider text-[var(--accent-primary)]">
                        Serialized Output
                      </button>
                      <button className="text-xs uppercase tracking-wider text-[var(--text-muted)] hover:text-[var(--text-main)] transition-colors">
                        Broader Headers
                      </button>
                    </div>
                    <button className="p-2 hover:bg-[var(--glass-border)] rounded transition-colors">
                      <Copy className="w-4 h-4 text-[var(--text-muted)]" />
                    </button>
                  </div>

                  <div className="bg-[var(--bg-main)] border border-[var(--ui-divider)] rounded p-4 font-mono text-xs text-[var(--text-main)] overflow-x-auto">
                    {generateTradingViewOutput()}
                  </div>
                </div>
              </div>
            )}

            {/* Distribution Tab */}
            {activeTab === 'distribution' && (
              <div>
                <div className="bg-[var(--glass-border)] border border-[var(--ui-divider)] rounded-lg p-5 mb-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="text-xs font-bold uppercase tracking-wider text-[var(--accent-primary)] mb-1">
                        Watchlist Sync
                      </h3>
                      <p className="text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
                        Auto-Sync Industries Directly to TradingView
                      </p>
                    </div>
                    <ChevronRight className="w-5 h-5 text-[var(--text-muted)]" />
                  </div>
                </div>

                <div className="bg-[var(--glass-border)] border border-[var(--ui-divider)] rounded-lg p-5">
                  <div className="flex items-center justify-between mb-3">
                    <button className="text-xs uppercase tracking-wider text-[var(--accent-primary)]">
                      Serialized Output
                    </button>
                    <Copy className="w-4 h-4 text-[var(--text-muted)]" />
                  </div>

                  <div className="bg-[var(--bg-main)] border border-[var(--ui-divider)] rounded p-4 font-mono text-xs text-[var(--text-main)]">
                    {generateTradingViewOutput()}
                  </div>
                </div>
              </div>
            )}

            {/* Mapping Tab */}
            {activeTab === 'mapping' && (
              <div className="space-y-6">
                {mappings.map((mapping, idx) => (
                  <div key={idx}>
                    <div className="flex items-center gap-2 mb-4">
                      <div className="w-4 h-4 border border-[var(--accent-primary)] rounded flex items-center justify-center">
                        <div className="w-2 h-2 bg-[var(--accent-primary)]" />
                      </div>
                      <h3 className="text-xs font-bold uppercase tracking-[0.15em] text-[var(--accent-primary)]">
                        {mapping.industry}
                      </h3>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      {mapping.stocks.map((stock, stockIdx) => (
                        <div
                          key={stockIdx}
                          className="flex items-center gap-3 p-4 bg-[var(--glass-border)] border border-[var(--ui-divider)] rounded-lg hover:border-[var(--accent-primary)] transition-colors"
                        >
                          <div className="w-10 h-10 rounded-full bg-[var(--ui-divider)] flex items-center justify-center text-xs font-bold text-[var(--text-main)]">
                            {stock.symbol.substring(0, 2)}
                          </div>
                          <div>
                            <p className="text-sm font-medium text-[var(--text-main)]">
                              {stock.name}
                            </p>
                            <p className="text-xs text-[var(--text-muted)] uppercase">
                              {stock.symbol}
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </>
        )}
      </div>
    </main>
  );
}
