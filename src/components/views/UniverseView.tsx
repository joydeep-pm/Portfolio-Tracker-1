'use client';

import HeroSection from '../HeroSection';
import NodeCard from '../NodeCard';
import { universeNodes } from '@/data/universe-nodes';
import { useEffect, useMemo, useState } from 'react';

type UniverseNode = {
  nodeLabel: string;
  title: string;
  count: number;
  themeColor: string;
};

const COLOR_CYCLE = ['blue', 'orange', 'green', 'purple', 'red', 'cyan'] as const;

function buildUniverseNodes(payload: {
  heads?: Array<{ id?: string; name?: string }>;
  stocks?: Array<{ clusterId?: string }>;
  clusters?: Array<{ id?: string; headId?: string }>;
}): UniverseNode[] {
  const heads = Array.isArray(payload?.heads) ? payload.heads : [];
  const clusters = Array.isArray(payload?.clusters) ? payload.clusters : [];
  const stocks = Array.isArray(payload?.stocks) ? payload.stocks : [];

  const clusterCountByHead = clusters.reduce<Record<string, number>>((acc, cluster) => {
    const headId = String(cluster?.headId || '');
    if (!headId) return acc;
    acc[headId] = (acc[headId] || 0) + 1;
    return acc;
  }, {});

  const clusterToHead = clusters.reduce<Record<string, string>>((acc, cluster) => {
    const clusterId = String(cluster?.id || '');
    const headId = String(cluster?.headId || '');
    if (!clusterId || !headId) return acc;
    acc[clusterId] = headId;
    return acc;
  }, {});

  const stockCountByHead = stocks.reduce<Record<string, number>>((acc, stock) => {
    const clusterId = String(stock?.clusterId || '');
    const headId = clusterToHead[clusterId];
    if (!headId) return acc;
    acc[headId] = (acc[headId] || 0) + 1;
    return acc;
  }, {});

  return heads.map((head, index) => {
    const headId = String(head?.id || '');
    const stockCount = stockCountByHead[headId] || 0;
    const clusterCount = clusterCountByHead[headId] || 0;
    return {
      nodeLabel: `NODE_${String(index + 1).padStart(3, '0')}`,
      title: String(head?.name || 'UNCLASSIFIED').toUpperCase(),
      count: stockCount || clusterCount,
      themeColor: COLOR_CYCLE[index % COLOR_CYCLE.length],
    };
  });
}

export default function UniverseView() {
  const [searchQuery, setSearchQuery] = useState('');
  const [liveNodes, setLiveNodes] = useState<UniverseNode[]>(universeNodes);

  useEffect(() => {
    let isMounted = true;

    async function loadUniverseNodes() {
      try {
        const response = await fetch('/api/market?route=bootstrap&exchange=all', {
          method: 'GET',
          cache: 'no-store',
        });
        if (!response.ok) return;

        const payload = await response.json();
        const nodes = buildUniverseNodes(payload);
        if (!isMounted || !nodes.length) return;
        setLiveNodes(nodes);
      } catch {
        // Keep static fallback nodes.
      }
    }

    loadUniverseNodes();

    return () => {
      isMounted = false;
    };
  }, []);

  const filteredNodes = useMemo(
    () =>
      liveNodes.filter(
        (node) =>
          node.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
          node.nodeLabel.toLowerCase().includes(searchQuery.toLowerCase()),
      ),
    [liveNodes, searchQuery],
  );

  return (
    <main className="pt-24 md:pt-32 pb-40 px-3 md:px-8 mx-auto relative z-10 max-w-7xl">
      <HeroSection
        title="INDEX"
        subtitle="MARKET ARCHITECTURE OVERVIEW"
        searchPlaceholder="FIND SECTORS, STOCKS OR SYMBOL"
        onSearchChange={setSearchQuery}
      />

      {/* Node Cards Grid */}
      <div className="mt-12 md:mt-16">
        <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3 md:gap-4">
          {filteredNodes.map((node) => (
            <NodeCard
              key={node.nodeLabel}
              nodeLabel={node.nodeLabel}
              title={node.title}
              count={node.count}
              themeColor={node.themeColor}
            />
          ))}
        </div>
      </div>
    </main>
  );
}
