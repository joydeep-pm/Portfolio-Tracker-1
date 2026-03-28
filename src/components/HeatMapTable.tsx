'use client';

import React from 'react';
import { CategorySection } from '@/types';
import { getPerformanceColors } from '@/lib/heatmap-colors';
import { ChartColumnIcon } from './icons';

interface HeatMapTableProps {
  category: CategorySection;
}

const timeframes = ['1D', '1W', '1M', '3M', '6M', '12M', 'YTD'] as const;

const HeatMapTable: React.FC<HeatMapTableProps> = ({ category }) => {
  return (
    <div className="mb-8">
      {/* Section Header */}
      <div className="px-2 py-3 border-b border-[var(--ui-divider)]/40 bg-transparent flex items-center justify-between mb-2 group/header relative">
        <h3 className="text-[12.5px] font-black uppercase tracking-[0.2em] text-[var(--accent-primary)]">
          {category.title}
        </h3>
        <button className="p-1.5 hover:bg-[var(--accent-primary)]/10 rounded-full transition-colors opacity-0 group-hover/header:opacity-100">
          <ChartColumnIcon className="w-[11px] h-[11px] text-[var(--accent-primary)]" size={11} />
        </button>
      </div>

      {/* Heat Map Table */}
      <table className="w-full text-left border-separate border-spacing-x-1 border-spacing-y-1.5 table-fixed">
        <thead>
          <tr>
            <th className="px-1 text-[8px] font-black uppercase tracking-[0.1em] text-[var(--text-muted)] w-[37%]">
              Cluster
            </th>
            {timeframes.map((tf) => (
              <th
                key={tf}
                className="px-0 text-[8px] font-black uppercase tracking-[0.1em] text-[var(--text-muted)] text-center w-[9%]"
              >
                {tf}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {category.clusters.map((cluster, idx) => {
            return (
              <tr key={idx} className="group/row">
                {/* Cluster Name Cell */}
                <td className="pr-1 py-0.5 relative cursor-pointer md:cursor-help">
                  <div className="flex items-center justify-between gap-1 w-full relative z-10 px-1 py-1 rounded transition-all duration-700 group-hover/row:bg-[var(--accent-primary)]/5">
                    <span className="text-[10px] font-medium text-[var(--text-main)] truncate">
                      {cluster.cluster}
                    </span>
                    <span className="text-[8px] font-semibold text-[var(--text-muted)] ml-1 flex-shrink-0">
                      ({cluster.count})
                    </span>
                  </div>
                </td>

                {/* Performance Cells */}
                {timeframes.map((tf) => {
                  const value = cluster.performance[tf];
                  const colors = getPerformanceColors(value);
                  const displayValue = value > 0 ? `+${value.toFixed(1)}%` : `${value.toFixed(1)}%`;

                  return (
                    <td key={tf} className="p-0 pl-1">
                      <div
                        className={`h-5.5 flex items-center justify-center text-[8.5px] rounded-[4px] transition-all duration-500 font-${colors.fontWeight}`}
                        style={{
                          backgroundColor: colors.bg,
                          borderWidth: '1px',
                          borderStyle: 'solid',
                          borderColor: colors.border,
                          color: colors.text,
                        }}
                      >
                        <span className="line-clamp-1">{displayValue}</span>
                      </div>
                    </td>
                  );
                })}
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
};

export default HeatMapTable;
