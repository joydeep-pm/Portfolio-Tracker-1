'use client';

import React from 'react';
import { TrackerItem } from '@/data/tracker-data';

interface TrackerRankingListProps {
  title: string;
  items: TrackerItem[];
  sortOrder?: 'HIGH' | 'LOW';
}

const TrackerRankingList: React.FC<TrackerRankingListProps> = ({
  title,
  items,
  sortOrder = 'HIGH',
}) => {
  return (
    <div className="flex-1">
      {/* Header */}
      <div className="flex items-center justify-between mb-6 pb-3 border-b border-[var(--ui-divider)]/30">
        <h2 className="text-xs font-black uppercase tracking-[0.2em] text-[var(--accent-primary)]">
          {title}
        </h2>
        <button className="flex items-center gap-1 text-xs text-[var(--text-muted)] hover:text-[var(--text-main)] transition-colors">
          <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
          <span className="font-bold">{sortOrder}</span>
        </button>
      </div>

      {/* List */}
      <div className="space-y-3">
        {items.map((item, idx) => {
          const isPositive = item.performance > 0;
          const barWidth = Math.min(Math.abs(item.performance) * 4, 100);

          return (
            <div
              key={idx}
              className="group hover:bg-[var(--glass-border)] rounded-lg p-2 transition-all duration-300 cursor-pointer"
            >
              <div className="flex items-center justify-between mb-1.5">
                <div className="flex items-center gap-2 flex-1">
                  <span className={`w-1.5 h-1.5 rounded-full ${
                    isPositive ? 'bg-green-400' : 'bg-red-400'
                  }`}></span>
                  <span className="text-xs text-[var(--text-muted)] uppercase tracking-wide truncate">
                    {item.name}
                  </span>
                  <span className="text-[10px] text-[var(--text-muted)] opacity-60">
                    ({item.count})
                  </span>
                </div>
                <span className={`text-xs font-bold tabular-nums ml-2 ${
                  isPositive ? 'text-green-400' : 'text-red-400'
                }`}>
                  {isPositive ? '+' : ''}{item.performance.toFixed(1)}%
                </span>
              </div>

              {/* Performance Bar */}
              <div className="w-full h-1 bg-[var(--ui-divider)] rounded-full overflow-hidden">
                <div
                  className={`h-full rounded-full transition-all duration-500 ${
                    isPositive ? 'bg-green-400' : 'bg-red-400'
                  }`}
                  style={{ width: `${barWidth}%` }}
                />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default TrackerRankingList;
