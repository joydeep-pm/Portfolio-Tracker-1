'use client';

import React from 'react';
import { ArrowUpDownIcon } from './icons';

const PerformanceLegend: React.FC = () => {
  return (
    <div className="flex items-center justify-between mb-6 pb-4 border-b border-[var(--ui-divider)]/20">
      {/* Left side - Performance Analytics */}
      <div className="flex items-center gap-4">
        <span className="text-[10px] font-black uppercase tracking-[0.15em] text-[var(--text-muted)]">
          Performance Analytics
        </span>
        
        {/* Color scale visualization */}
        <div className="flex items-center gap-2">
          {/* Negative scale */}
          <div className="flex items-center gap-0.5">
            <div className="w-6 h-2 bg-[#f43f5e] rounded-l"></div>
            <div className="w-6 h-2 bg-[#fb7185]"></div>
            <div className="w-6 h-2 bg-[#fda4af]"></div>
            <div className="w-6 h-2 bg-[#fecdd3] rounded-r"></div>
          </div>

          <span className="text-[8px] font-bold text-[var(--text-muted)] mx-1">DL</span>

          {/* Neutral */}
          <div className="w-4 h-2 bg-[#1f2937] rounded"></div>

          <span className="text-[8px] font-bold text-[var(--text-muted)] mx-1">Pos</span>

          {/* Positive scale */}
          <div className="flex items-center gap-0.5">
            <div className="w-6 h-2 bg-[#a7f3d0] rounded-l"></div>
            <div className="w-6 h-2 bg-[#6ee7b7]"></div>
            <div className="w-6 h-2 bg-[#34d399]"></div>
            <div className="w-6 h-2 bg-[#10b981] rounded-r"></div>
          </div>
        </div>

        {/* Scale labels */}
        <div className="flex items-center gap-3 text-[8px] font-bold text-[var(--text-muted)]">
          <span>-5%</span>
          <span>+5%</span>
        </div>
      </div>

      {/* Right side - Sort button */}
      <button className="flex items-center gap-1.5 px-4 py-2 rounded-full border border-[var(--ui-divider)]/10 transition-all duration-500 bg-[var(--bg-main)]/20 text-[var(--text-muted)] hover:text-[var(--text-main)] hover:bg-[var(--bg-main)]/40">
        <ArrowUpDownIcon className="w-3 h-3 transition-colors opacity-40" size={12} />
        <span className="text-xs font-bold uppercase tracking-wide">Sort</span>
      </button>
    </div>
  );
};

export default PerformanceLegend;
