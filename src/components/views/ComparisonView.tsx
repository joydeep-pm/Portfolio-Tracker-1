'use client';

import React, { useEffect, useMemo, useState } from 'react';
import { Search, X, TrendingUp, BarChart3 } from 'lucide-react';

interface SelectedItem {
  id: string;
  name: string;
  clusterId: string;
  color: string;
}

interface ClusterOption {
  id: string;
  name: string;
}

interface SeriesPoint {
  ts: string;
  value: number;
}

interface DecisionMarker {
  time: number;
  action: string;
  text: string;
  color: string;
  position: 'aboveBar' | 'belowBar' | string;
}

function toNumber(value: unknown, fallback = 0): number {
  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : fallback;
}

function mapTimeframe(timeframe: string): string {
  if (['1D', '5D', '1M', '6M', 'YTD'].includes(timeframe)) return timeframe;
  return '1M';
}

function seriesToPolyline(series: Array<{ value: number }>, width: number, height: number): string {
  if (!series.length) return '';
  const min = Math.min(...series.map((point) => toNumber(point.value)));
  const max = Math.max(...series.map((point) => toNumber(point.value)));
  const range = Math.max(1, max - min);

  return series
    .map((point, index) => {
      const x = (index / Math.max(series.length - 1, 1)) * width;
      const normalized = (toNumber(point.value) - min) / range;
      const y = height - normalized * height;
      return `${x},${y}`;
    })
    .join(' ');
}

function seriesBounds(series: Array<{ value: number }>): { min: number; max: number; range: number } {
  const min = Math.min(...series.map((point) => toNumber(point.value)));
  const max = Math.max(...series.map((point) => toNumber(point.value)));
  const range = Math.max(1, max - min);
  return { min, max, range };
}

function nearestSeriesPointIndex(series: SeriesPoint[], markerEpochSeconds: number): number {
  let nearestIndex = 0;
  let smallestDelta = Number.POSITIVE_INFINITY;

  series.forEach((point, index) => {
    const ts = new Date(point.ts).getTime();
    if (!Number.isFinite(ts)) return;
    const seconds = Math.floor(ts / 1000);
    const delta = Math.abs(seconds - markerEpochSeconds);
    if (delta < smallestDelta) {
      smallestDelta = delta;
      nearestIndex = index;
    }
  });

  return nearestIndex;
}

export default function ComparisonView() {
  const [timeframe, setTimeframe] = useState('5D');
  const [filterType, setFilterType] = useState('INDUSTRY');
  const [selectedItems, setSelectedItems] = useState<SelectedItem[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [showResults, setShowResults] = useState(false);
  const [clusterOptions, setClusterOptions] = useState<ClusterOption[]>([]);
  const [seriesByCluster, setSeriesByCluster] = useState<Record<string, SeriesPoint[]>>({});
  const [markersByCluster, setMarkersByCluster] = useState<Record<string, DecisionMarker[]>>({});
  const [seriesLoading, setSeriesLoading] = useState(false);

  const COLORS = [
    '#3b82f6', // blue
    '#ef4444', // red
    '#10b981', // green
    '#f59e0b', // amber
    '#8b5cf6', // violet
    '#ec4899', // pink
  ];

  const handleAddItem = (option: ClusterOption) => {
    if (selectedItems.length >= 6) return;

    const newItem: SelectedItem = {
      id: `${option.id}_${Date.now()}`,
      name: option.name,
      clusterId: option.id,
      color: COLORS[selectedItems.length % COLORS.length],
    };

    setSelectedItems([...selectedItems, newItem]);
    setSearchQuery('');
    setShowResults(false);
  };

  const handleRemoveItem = (id: string) => {
    setSelectedItems(selectedItems.filter(item => item.id !== id));
  };

  useEffect(() => {
    let isMounted = true;

    async function loadClusterOptions() {
      try {
        const response = await fetch('/api/market?route=bootstrap&exchange=all', {
          method: 'GET',
          cache: 'no-store',
        });
        if (!response.ok) return;

        const payload = await response.json();
        const clusters = (Array.isArray(payload?.clusters) ? payload.clusters : [])
          .map((cluster: { id?: string; name?: string }) => ({
            id: String(cluster?.id || ''),
            name: String(cluster?.name || '').toUpperCase(),
          }))
          .filter((cluster: ClusterOption) => cluster.id && cluster.name)
          .sort((a: ClusterOption, b: ClusterOption) => a.name.localeCompare(b.name));

        if (!isMounted) return;
        setClusterOptions(clusters);
      } catch {
        // Leave options empty on fetch failures.
      }
    }

    loadClusterOptions();

    return () => {
      isMounted = false;
    };
  }, []);

  useEffect(() => {
    if (!selectedItems.length) {
      setSeriesByCluster({});
      setMarkersByCluster({});
      return;
    }

    let isMounted = true;

    async function loadSeries() {
      setSeriesLoading(true);
      try {
        const clusterIds = selectedItems.map((item) => item.clusterId).join(',');
        const window = mapTimeframe(timeframe);
        const response = await fetch(
          `/api/charts?route=series&clusterIds=${encodeURIComponent(clusterIds)}&window=${encodeURIComponent(window)}&exchange=all&points=70`,
          { method: 'GET', cache: 'no-store' },
        );
        if (!response.ok) return;

        const payload = await response.json();
        if (!isMounted) return;
        setSeriesByCluster(payload?.seriesByClusterId || {});
      } catch {
        // Keep previous series.
      } finally {
        if (isMounted) setSeriesLoading(false);
      }
    }

    loadSeries();

    return () => {
      isMounted = false;
    };
  }, [selectedItems, timeframe]);

  useEffect(() => {
    if (!selectedItems.length) {
      setMarkersByCluster({});
      return;
    }

    let isMounted = true;

    async function loadDecisionMarkers() {
      try {
        const window = mapTimeframe(timeframe);
        const markerRequests = selectedItems.map(async (item) => {
          const response = await fetch(
            `/api/charts?route=decision-markers&clusterId=${encodeURIComponent(item.clusterId)}&window=${encodeURIComponent(window)}&exchange=all&points=70`,
            { method: 'GET', cache: 'no-store' },
          );
          if (!response.ok) return { clusterId: item.clusterId, markers: [] as DecisionMarker[] };
          const payload = await response.json();
          const markers: Array<Record<string, unknown>> = Array.isArray(payload?.markers)
            ? payload.markers
            : [];
          return {
            clusterId: item.clusterId,
            markers: markers.map((marker) => ({
              time: toNumber(marker?.time),
              action: String(marker?.action || ''),
              text: String(marker?.text || ''),
              color: String(marker?.color || item.color),
              position: String(marker?.position || 'aboveBar'),
            })),
          };
        });

        const markerResults = await Promise.all(markerRequests);
        if (!isMounted) return;

        const next = markerResults.reduce<Record<string, DecisionMarker[]>>((acc, item) => {
          acc[item.clusterId] = item.markers;
          return acc;
        }, {});
        setMarkersByCluster(next);
      } catch {
        // Keep marker overlay optional.
      }
    }

    loadDecisionMarkers();

    return () => {
      isMounted = false;
    };
  }, [selectedItems, timeframe]);

  const filteredResults = useMemo(
    () =>
      clusterOptions
        .filter((result) => result.name.toLowerCase().includes(searchQuery.toLowerCase()))
        .filter((result) => !selectedItems.some((item) => item.clusterId === result.id)),
    [clusterOptions, searchQuery, selectedItems],
  );

  return (
    <main className="pt-16 px-4 md:px-8 pb-12">
      <div className="max-w-[1400px] mx-auto">
        {/* Page Header */}
        <div className="py-8 flex items-end justify-between">
          <div>
            <h1 className="text-4xl md:text-5xl font-light tracking-[0.2em] uppercase">
              Comparison Engine
            </h1>
            <p className="mt-2 text-xs uppercase tracking-[0.15em] text-[var(--accent-primary)]">
              Cross-Vector Performance Analysis
            </p>
          </div>

          {/* Timeframe buttons */}
          <div className="flex items-center gap-2">
            {['1D', '5D', '1M', '3M', '6M', 'YTD', '1Y', '5Y', 'MAX'].map((tf) => (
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

        {/* Selected Items & Filters */}
        <div className="flex items-center gap-3 mb-6">
          {/* Selected item chips */}
          {selectedItems.map((item) => (
            <div
              key={item.id}
              className="flex items-center gap-2 px-3 py-1.5 bg-[var(--glass-border)] border border-[var(--ui-divider)] rounded-full"
            >
              <span
                className="w-2 h-2 rounded-full"
                style={{ backgroundColor: item.color }}
              />
              <span className="text-xs text-[var(--text-main)] uppercase tracking-wide">
                {item.name.length > 20 ? item.name.substring(0, 20) + '...' : item.name}
              </span>
              <button
                onClick={() => handleRemoveItem(item.id)}
                className="text-[var(--text-muted)] hover:text-[var(--text-main)] transition-colors"
              >
                <X className="w-3 h-3" />
              </button>
            </div>
          ))}

          {/* Filter buttons */}
          {selectedItems.length === 0 && (
            <>
              {['INDUSTRY', 'THEMATIC', 'ALL', 'NSE', 'BSE'].map((filter) => (
                <button
                  key={filter}
                  onClick={() => setFilterType(filter)}
                  className={`px-3 py-1.5 text-xs font-bold uppercase tracking-wide rounded transition-all ${
                    filterType === filter
                      ? 'bg-[var(--accent-primary)] text-white'
                      : 'bg-[var(--glass-border)] text-[var(--text-muted)] hover:text-[var(--text-main)]'
                  }`}
                >
                  {filter}
                </button>
              ))}
            </>
          )}

          {/* Search */}
          <div className="ml-auto relative">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[var(--text-muted)]" />
              <input
                type="text"
                placeholder="SEARCH..."
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setShowResults(e.target.value.length > 0);
                }}
                onFocus={() => setShowResults(searchQuery.length > 0)}
                className="w-[240px] pl-10 pr-4 py-2 text-xs uppercase tracking-wide bg-transparent border border-[var(--ui-divider)] rounded text-[var(--text-main)] placeholder:text-[var(--text-muted)] focus:outline-none focus:border-[var(--accent-primary)]"
              />
            </div>

            {/* Search dropdown */}
            {showResults && filteredResults.length > 0 && (
              <div className="absolute top-full right-0 mt-2 w-[280px] bg-[var(--nav-bg)] backdrop-blur-xl border border-[var(--ui-divider)] rounded-lg shadow-xl z-50 max-h-[300px] overflow-y-auto">
                {filteredResults.map((result, idx) => (
                  <button
                    key={idx}
                    onClick={() => handleAddItem(result)}
                    className="w-full px-4 py-3 text-left text-xs uppercase tracking-wide text-[var(--text-muted)] hover:bg-[var(--glass-border)] hover:text-[var(--text-main)] transition-colors border-b border-[var(--ui-divider)] last:border-b-0"
                  >
                    {result.name}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Chart Area */}
        <div className="relative bg-[var(--glass-border)] border border-[var(--ui-divider)] rounded-lg p-6 min-h-[500px]">
          {selectedItems.length === 0 ? (
            // Empty state
            <div className="absolute inset-0 flex items-center justify-center">
              <p className="text-sm uppercase tracking-[0.15em] text-[var(--text-muted)]">
                Search & Select Standard Indices or Thematic Clusters to Compare
              </p>
            </div>
          ) : (
            // Chart placeholder
            <div className="h-[450px] relative">
              {seriesLoading && (
                <div className="absolute top-2 right-2 text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
                  Loading series...
                </div>
              )}
              {/* Y-axis labels */}
              <div className="absolute left-0 top-0 bottom-8 w-12 flex flex-col justify-between text-[10px] text-[var(--text-muted)]">
                <span>+25.0%</span>
                <span>+2.5%</span>
                <span>-10.0%</span>
              </div>

              {/* Chart area with gradient lines */}
              <div className="absolute left-14 right-0 top-0 bottom-8 bg-gradient-to-b from-transparent via-transparent to-transparent">
                <svg className="w-full h-full" viewBox="0 0 1200 400" preserveAspectRatio="none">
                  {/* Grid lines */}
                  <line x1="0" y1="0" x2="1200" y2="0" stroke="var(--ui-divider)" strokeWidth="1" />
                  <line x1="0" y1="200" x2="1200" y2="200" stroke="var(--ui-divider)" strokeWidth="1" />
                  <line x1="0" y1="400" x2="1200" y2="400" stroke="var(--ui-divider)" strokeWidth="1" />

                  {/* Example lines for each selected item */}
                  {selectedItems.map((item, idx) => {
                    const series = Array.isArray(seriesByCluster[item.clusterId])
                      ? seriesByCluster[item.clusterId]
                      : [];
                    const points = seriesToPolyline(series, 1200, 400);
                    if (!points) return null;

                    const bounds = seriesBounds(series);
                    const markers = Array.isArray(markersByCluster[item.clusterId])
                      ? markersByCluster[item.clusterId]
                      : [];

                    return (
                      <g key={item.id}>
                        <polyline
                          points={points}
                          fill="none"
                          stroke={item.color}
                          strokeWidth="2"
                          opacity="0.8"
                        />

                        {markers.map((marker, markerIndex) => {
                          const pointIndex = nearestSeriesPointIndex(series, marker.time);
                          const x = (pointIndex / Math.max(series.length - 1, 1)) * 1200;
                          const baseY =
                            400 - ((toNumber(series[pointIndex]?.value) - bounds.min) / bounds.range) * 400;
                          const y = marker.position === 'belowBar' ? baseY + 10 : baseY - 10;

                          return (
                            <g key={`${item.id}_${marker.action}_${markerIndex}`}>
                              <circle cx={x} cy={y} r={4} fill={marker.color || item.color} opacity="0.95" />
                              <text
                                x={x + 6}
                                y={y - 6}
                                fill={marker.color || item.color}
                                fontSize="10"
                                fontWeight="700"
                              >
                                {marker.action}
                              </text>
                            </g>
                          );
                        })}
                      </g>
                    );
                  })}
                </svg>
              </div>

              {/* X-axis labels */}
              <div className="absolute left-14 right-0 bottom-0 h-8 flex justify-between items-center text-[10px] text-[var(--text-muted)]">
                <span>09:30 AM</span>
                <span>12:30 PM</span>
                <span>03:30 PM</span>
              </div>
            </div>
          )}
        </div>

        {/* Chart Controls */}
        <div className="mt-6 flex items-center justify-center gap-8">
          <button className="flex items-center gap-2 text-xs uppercase tracking-wider text-[var(--text-muted)] hover:text-[var(--text-main)] transition-colors">
            <TrendingUp className="w-4 h-4" />
            <span>Normalized Yields</span>
          </button>
          <button className="flex items-center gap-2 text-xs uppercase tracking-wider text-[var(--text-muted)] hover:text-[var(--text-main)] transition-colors">
            <BarChart3 className="w-4 h-4" />
            <span>Intraday Precision</span>
          </button>
        </div>
      </div>
    </main>
  );
}
