'use client';

import ControlBar from '../ControlBar';
import PerformanceLegend from '../PerformanceLegend';
import WatchlistSyncCard from '../WatchlistSyncCard';
import HeatMapTable from '../HeatMapTable';
import { marketMapData } from '@/data/market-map-data';
import { CategorySection } from '@/types';
import { useEffect, useMemo, useState } from 'react';

function toNumber(value: unknown, fallback = 0): number {
  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : fallback;
}

function deriveWindowValue(
  momentum: Record<string, number>,
  windowKey: '1D' | '1W' | '1M' | '3M' | '6M' | '12M' | 'YTD',
): number {
  if (windowKey === '3M') {
    const oneMonth = toNumber(momentum['1M']);
    const sixMonth = toNumber(momentum['6M']);
    return Number.parseFloat(((oneMonth * 2 + sixMonth) / 3).toFixed(2));
  }
  if (windowKey === '12M') {
    const sixMonth = toNumber(momentum['6M']);
    const ytd = toNumber(momentum['YTD']);
    return Number.parseFloat((sixMonth * 0.4 + ytd * 0.6).toFixed(2));
  }
  return toNumber(momentum[windowKey]);
}

function buildMarketMapSections(payload: {
  heads?: Array<{ id?: string; name?: string }>;
  clusters?: Array<{
    id?: string;
    headId?: string;
    headName?: string;
    name?: string;
    momentum?: Record<string, number>;
  }>;
  stocks?: Array<{ clusterId?: string }>;
}): CategorySection[] {
  const heads = Array.isArray(payload?.heads) ? payload.heads : [];
  const clusters = Array.isArray(payload?.clusters) ? payload.clusters : [];
  const stocks = Array.isArray(payload?.stocks) ? payload.stocks : [];

  const stockCountByCluster = stocks.reduce<Record<string, number>>((acc, stock) => {
    const clusterId = String(stock?.clusterId || '').trim();
    if (!clusterId) return acc;
    acc[clusterId] = (acc[clusterId] || 0) + 1;
    return acc;
  }, {});

  return heads
    .map((head) => {
      const headId = String(head?.id || '');
      const headClusters = clusters
        .filter((cluster) => String(cluster?.headId || '') === headId)
        .map((cluster) => {
          const momentum = cluster?.momentum || {};
          const clusterId = String(cluster?.id || '');
          return {
            cluster: String(cluster?.name || 'UNKNOWN CLUSTER').toUpperCase(),
            count: stockCountByCluster[clusterId] || 0,
            performance: {
              '1D': deriveWindowValue(momentum, '1D'),
              '1W': deriveWindowValue(momentum, '1W'),
              '1M': deriveWindowValue(momentum, '1M'),
              '3M': deriveWindowValue(momentum, '3M'),
              '6M': deriveWindowValue(momentum, '6M'),
              '12M': deriveWindowValue(momentum, '12M'),
              'YTD': deriveWindowValue(momentum, 'YTD'),
            },
          };
        })
        .sort((a, b) => b.performance['1M'] - a.performance['1M']);

      return {
        title: String(head?.name || 'UNCLASSIFIED').toUpperCase(),
        clusters: headClusters,
      };
    })
    .filter((section) => section.clusters.length > 0);
}

export default function MarketMapView() {
  const [searchQuery, setSearchQuery] = useState('');
  const [viewMode, setViewMode] = useState<'heatmap' | 'chart'>('heatmap');
  const [liveSections, setLiveSections] = useState<CategorySection[]>(marketMapData);
  const [serverSource, setServerSource] = useState<'live' | 'fallback'>('fallback');
  const [serverUpdatedAt, setServerUpdatedAt] = useState<string | null>(null);

  useEffect(() => {
    let isMounted = true;

    async function loadMarketBootstrap() {
      try {
        const response = await fetch('/api/market?route=bootstrap&exchange=all', {
          method: 'GET',
          cache: 'no-store',
        });
        if (!response.ok) return;

        const payload = await response.json();
        const nextSections = buildMarketMapSections(payload);
        if (!nextSections.length || !isMounted) return;

        setLiveSections(nextSections);
        setServerUpdatedAt(String(payload?.asOf || new Date().toISOString()));
        setServerSource('live');
      } catch {
        // Keep static fallback data.
      }
    }

    loadMarketBootstrap();

    return () => {
      isMounted = false;
    };
  }, []);

  const filteredData = useMemo(
    () =>
      liveSections
        .map((category) => ({
          ...category,
          clusters: category.clusters.filter((cluster) =>
            cluster.cluster.toLowerCase().includes(searchQuery.toLowerCase()),
          ),
        }))
        .filter((category) => category.clusters.length > 0),
    [liveSections, searchQuery],
  );

  return (
    <main className="pt-16 px-4 md:px-8 pb-12">
      <div className="max-w-[1400px] mx-auto">
        {/* Page Header */}
        <div className="py-8">
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight">
            Market Architecture
          </h1>
          <div className="mt-2 flex items-center gap-3 text-sm text-[var(--text-muted)]">
            <span className="uppercase tracking-wider">Deep Thematic Mapping</span>
            <span>•</span>
            <span className="uppercase tracking-wider">
              Server · {serverSource === 'live' ? 'live' : 'fallback'}
            </span>
            {serverUpdatedAt && (
              <>
                <span>•</span>
                <span className="uppercase tracking-wider">
                  Updated {new Date(serverUpdatedAt).toLocaleTimeString()}
                </span>
              </>
            )}
          </div>
        </div>

        <ControlBar
          onViewChange={setViewMode}
          onSearchChange={setSearchQuery}
        />

        <PerformanceLegend />
        <WatchlistSyncCard />

        {viewMode === 'heatmap' && (
          <div className="space-y-8">
            {filteredData.length > 0 ? (
              filteredData.map((category, idx) => (
                <HeatMapTable key={idx} category={category} />
              ))
            ) : (
              <div className="text-center py-12 text-[var(--text-muted)]">
                <p>No results found for "{searchQuery}"</p>
              </div>
            )}
          </div>
        )}

        {viewMode === 'chart' && (
          <div className="text-center py-12 text-[var(--text-muted)]">
            <p>Chart Grid View - Coming Soon</p>
          </div>
        )}
      </div>
    </main>
  );
}
