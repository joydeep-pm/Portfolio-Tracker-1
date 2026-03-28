'use client';

import React, { useEffect, useMemo, useState } from 'react';
import TrackerRankingList from '../TrackerRankingList';
import { TrackerItem, macroPillarRankings, thematicAlpha } from '@/data/tracker-data';

function toNumber(value: unknown, fallback = 0): number {
  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : fallback;
}

function mapTimeframeToMomentumKey(timeframe: string): '1D' | '1W' | '1M' | 'YTD' {
  if (timeframe === '1D' || timeframe === '1W' || timeframe === 'YTD') return timeframe;
  return '1M';
}

function buildTrackerPayload(
  payload: {
    heads?: Array<{ id?: string; name?: string; momentum?: Record<string, number> }>;
    clusters?: Array<{ id?: string; headId?: string; name?: string; momentum?: Record<string, number> }>;
    stocks?: Array<{ clusterId?: string }>;
  },
  timeframe: string,
): { macro: TrackerItem[]; thematic: TrackerItem[] } {
  const heads = Array.isArray(payload?.heads) ? payload.heads : [];
  const clusters = Array.isArray(payload?.clusters) ? payload.clusters : [];
  const stocks = Array.isArray(payload?.stocks) ? payload.stocks : [];
  const momentumKey = mapTimeframeToMomentumKey(timeframe);

  const stockCountByCluster = stocks.reduce<Record<string, number>>((acc, stock) => {
    const clusterId = String(stock?.clusterId || '').trim();
    if (!clusterId) return acc;
    acc[clusterId] = (acc[clusterId] || 0) + 1;
    return acc;
  }, {});

  const stockCountByHead = heads.reduce<Record<string, number>>((acc, head) => {
    const headId = String(head?.id || '');
    if (!headId) return acc;
    const headClusters = clusters.filter((cluster) => String(cluster?.headId || '') === headId);
    acc[headId] = headClusters.reduce((sum, cluster) => {
      const clusterId = String(cluster?.id || '');
      return sum + (stockCountByCluster[clusterId] || 0);
    }, 0);
    return acc;
  }, {});

  const macro = heads
    .map((head) => {
      const headId = String(head?.id || '');
      return {
        name: String(head?.name || 'UNCLASSIFIED').toUpperCase(),
        count: stockCountByHead[headId] || 0,
        performance: toNumber(head?.momentum?.[momentumKey]),
      };
    })
    .sort((a, b) => b.performance - a.performance)
    .slice(0, 10);

  const thematic = clusters
    .map((cluster) => {
      const clusterId = String(cluster?.id || '');
      return {
        name: String(cluster?.name || 'UNKNOWN CLUSTER').toUpperCase(),
        count: stockCountByCluster[clusterId] || 0,
        performance: toNumber(cluster?.momentum?.[momentumKey]),
      };
    })
    .sort((a, b) => b.performance - a.performance)
    .slice(0, 12);

  return { macro, thematic };
}

export default function TrackerView() {
  const [timeframe, setTimeframe] = useState('1M');
  const [marketPayload, setMarketPayload] = useState<{
    heads?: Array<{ id?: string; name?: string; momentum?: Record<string, number> }>;
    clusters?: Array<{ id?: string; headId?: string; name?: string; momentum?: Record<string, number> }>;
    stocks?: Array<{ clusterId?: string }>;
  } | null>(null);

  useEffect(() => {
    let isMounted = true;

    async function loadTrackerData() {
      try {
        const response = await fetch('/api/market?route=bootstrap&exchange=all', {
          method: 'GET',
          cache: 'no-store',
        });
        if (!response.ok) return;

        const payload = await response.json();
        if (!isMounted) return;
        setMarketPayload(payload);
      } catch {
        // Keep static fallback lists.
      }
    }

    loadTrackerData();

    return () => {
      isMounted = false;
    };
  }, []);

  const trackerLists = useMemo(() => {
    if (!marketPayload) {
      return {
        macro: macroPillarRankings,
        thematic: thematicAlpha,
      };
    }

    const mapped = buildTrackerPayload(marketPayload, timeframe);
    return {
      macro: mapped.macro.length ? mapped.macro : macroPillarRankings,
      thematic: mapped.thematic.length ? mapped.thematic : thematicAlpha,
    };
  }, [marketPayload, timeframe]);

  return (
    <main className="pt-16 px-4 md:px-8 pb-12">
      <div className="max-w-[1400px] mx-auto">
        {/* Page Header */}
        <div className="py-8 flex items-end justify-between">
          <div>
            <h1 className="text-4xl md:text-5xl font-light tracking-[0.2em] uppercase">
              Thematic Clusters
            </h1>
            <p className="mt-2 text-xs uppercase tracking-wider text-[var(--text-muted)]">
              Real-Time Performance Metrics
            </p>
          </div>

          {/* Control buttons */}
          <div className="flex items-center gap-2">
            <button className="px-3 py-1.5 text-xs font-bold uppercase tracking-wide bg-[var(--glass-border)] text-[var(--text-muted)] rounded">
              UNIV373
            </button>
            <button className="px-3 py-1.5 text-xs font-bold uppercase tracking-wide bg-[var(--accent-primary)] text-white rounded">
              THEMATIC
            </button>
            <button className="px-3 py-1.5 text-xs font-bold uppercase tracking-wide bg-[var(--glass-border)] text-[var(--text-muted)] rounded">
              PERF
            </button>
            <button className="px-3 py-1.5 text-xs font-bold uppercase tracking-wide bg-[var(--glass-border)] text-[var(--text-muted)] rounded">
              BREADTH
            </button>
            
            <div className="h-6 w-px bg-[var(--ui-divider)] mx-2"></div>

            {['1D', '1W', '1M', 'YTD'].map((tf) => (
              <button
                key={tf}
                onClick={() => setTimeframe(tf)}
                className={`px-2.5 py-1 text-xs font-bold uppercase tracking-wide rounded transition-all ${
                  timeframe === tf
                    ? 'bg-[var(--accent-primary)] text-white'
                    : 'bg-[var(--glass-border)] text-[var(--text-muted)] hover:text-[var(--text-main)]'
                }`}
              >
                {tf}
              </button>
            ))}
          </div>
        </div>

        {/* Two-column ranking lists */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mt-8">
          <TrackerRankingList
            title="MACRO PILLAR RANKINGS"
            items={trackerLists.macro}
            sortOrder="HIGH"
          />
          <TrackerRankingList
            title="THEMATIC THEME ALPHA"
            items={trackerLists.thematic}
            sortOrder="HIGH"
          />
        </div>
      </div>
    </main>
  );
}
