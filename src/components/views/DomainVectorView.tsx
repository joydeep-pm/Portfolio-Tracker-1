'use client';

import React, { useEffect, useMemo, useState } from 'react';
import { Search, Copy, ChevronRight } from 'lucide-react';

interface IndustryItem {
  id: string;
  name: string;
  watchlist: string;
}

export default function DomainVectorView() {
  const [searchQuery, setSearchQuery] = useState('');
  const [industries, setIndustries] = useState<IndustryItem[]>([]);

  useEffect(() => {
    let isMounted = true;

    async function loadIndustries() {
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
        const stocks: Array<{ clusterId?: string; exchange?: string; symbol?: string }> = Array.isArray(payload?.stocks)
          ? payload.stocks
          : [];

        const stockSymbolsByCluster = stocks.reduce<Record<string, string[]>>((acc, stock) => {
          const clusterId = String(stock?.clusterId || '');
          const exchange = String(stock?.exchange || 'NSE').toUpperCase();
          const symbol = String(stock?.symbol || '').toUpperCase();
          if (!clusterId || !symbol) return acc;
          if (!acc[clusterId]) acc[clusterId] = [];
          acc[clusterId].push(`${exchange}:${symbol}`);
          return acc;
        }, {});

        const next = clusters
          .map((cluster: { id?: string; name?: string }) => {
            const id = String(cluster?.id || '');
            const name = String(cluster?.name || '').trim();
            const symbols = (stockSymbolsByCluster[id] || []).slice(0, 60).join(',');
            return {
              id,
              name: `${name.toUpperCase()} COMPANIES`,
              watchlist: symbols,
            };
          })
          .filter((item: IndustryItem) => item.id && item.name)
          .sort((a: IndustryItem, b: IndustryItem) => a.name.localeCompare(b.name));

        if (!isMounted) return;
        setIndustries(next);
      } catch {
        // Keep empty list fallback.
      }
    }

    loadIndustries();

    return () => {
      isMounted = false;
    };
  }, []);

  const filteredIndustries = useMemo(
    () => industries.filter((industry) => industry.name.toLowerCase().includes(searchQuery.toLowerCase())),
    [industries, searchQuery],
  );

  function copyWatchlist(value: string) {
    navigator.clipboard.writeText(value || '').catch(() => undefined);
  }

  return (
    <main className="pt-16 px-4 md:px-8 pb-12 min-h-screen">
      <div className="max-w-[1400px] mx-auto">
        {/* Top Section */}
        <div className="py-8 flex items-start justify-between">
          <div className="flex items-center gap-4">
            <button className="group flex items-center gap-2 px-4 py-2 bg-[var(--glass-border)] border border-[var(--ui-divider)] rounded-lg hover:border-[var(--accent-primary)] transition-colors">
              <div className="text-left">
                <h3 className="text-xs font-bold uppercase tracking-wider text-[var(--text-main)]">
                  Watchlist Sync
                </h3>
                <p className="text-[10px] uppercase tracking-wider text-[var(--text-muted)] mt-0.5">
                  Auto-sync industries directly to TradingView
                </p>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-xs font-bold text-[var(--accent-primary)]">{industries.length}</span>
                <ChevronRight className="w-4 h-4 text-[var(--text-muted)] group-hover:text-[var(--accent-primary)] transition-colors" />
              </div>
            </button>
          </div>
        </div>

        {/* Page Header */}
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-2">
            <h1 className="text-4xl md:text-5xl font-light tracking-[0.2em] uppercase">
              Domain Vector
            </h1>
            <div className="w-8 h-8 rounded-full border border-[var(--accent-primary)] flex items-center justify-center">
              <span className="text-xs font-bold text-[var(--accent-primary)]">D</span>
            </div>
          </div>
          <p className="text-xs uppercase tracking-wider text-[var(--text-muted)]">
            {industries.length || 0} Industries from Market Map
          </p>
        </div>

        {/* Search */}
        <div className="mb-8">
          <div className="relative max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[var(--text-muted)]" />
            <input
              type="text"
              placeholder="Search Industries or Stocks..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-3 text-sm bg-transparent border border-[var(--ui-divider)] rounded-lg text-[var(--text-main)] placeholder:text-[var(--text-muted)] focus:outline-none focus:border-[var(--accent-primary)]"
            />
          </div>
        </div>

        {/* Industries List */}
        <div className="space-y-3">
          {filteredIndustries.map((industry, idx) => (
            <div
              key={idx}
              className="group flex items-center justify-between p-4 bg-[var(--glass-border)] border border-[var(--ui-divider)] rounded-lg hover:border-[var(--accent-primary)] transition-colors"
            >
              <div className="flex items-center gap-4">
                <span className="text-[10px] uppercase tracking-wider text-[var(--text-muted)] font-bold">
                  Industry
                </span>
                <h3 className="text-sm font-medium text-[var(--text-main)]">
                  {industry.name}
                </h3>
              </div>
              <button
                onClick={() => copyWatchlist(industry.watchlist)}
                className="flex items-center gap-2 px-3 py-1.5 text-xs uppercase tracking-wide text-[var(--text-muted)] hover:text-[var(--accent-primary)] transition-colors"
              >
                <Copy className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Copy TV Watchlist</span>
              </button>
            </div>
          ))}
        </div>

        {filteredIndustries.length === 0 && (
          <div className="text-center py-20">
            <p className="text-sm uppercase tracking-wider text-[var(--text-muted)]">
              No industries found matching "{searchQuery}"
            </p>
          </div>
        )}
      </div>
    </main>
  );
}
