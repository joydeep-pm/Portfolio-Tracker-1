'use client';

import React from 'react';
import { ChevronDownIcon } from './icons';

const WatchlistSyncCard: React.FC = () => {
  return (
    <div className="mb-8 p-4 bg-[var(--bg-main)]/30 border border-[var(--ui-divider)]/20 rounded-lg backdrop-blur-sm hover:border-[var(--accent-primary)]/20 transition-all duration-300 cursor-pointer group">
      <div className="flex items-start justify-between">
        <div>
          <h4 className="text-xs font-black uppercase tracking-[0.15em] text-[var(--text-main)] mb-1">
            Watchlist Sync
          </h4>
          <p className="text-[10px] text-[var(--text-muted)] leading-relaxed">
            Auto-sync 179 industries directly to TradingView.
          </p>
        </div>
        <ChevronDownIcon 
          className="w-3 h-3 text-[var(--accent-primary)] transition-transform duration-300 -rotate-90 group-hover:translate-x-1" 
          size={12} 
        />
      </div>
    </div>
  );
};

export default WatchlistSyncCard;
