'use client';

import React, { useState } from 'react';
import { LayoutGridIcon, ChartColumnIcon, SearchIcon, ChartPieIcon } from './icons';

interface ControlBarProps {
  onViewChange?: (view: 'heatmap' | 'chart') => void;
  onCategoryChange?: (category: 'thematic' | 'macro') => void;
  onSearchChange?: (query: string) => void;
}

const ControlBar: React.FC<ControlBarProps> = ({
  onViewChange,
  onCategoryChange,
  onSearchChange,
}) => {
  const [activeView, setActiveView] = useState<'heatmap' | 'chart'>('heatmap');
  const [activeCategory, setActiveCategory] = useState<'thematic' | 'macro'>('thematic');
  const [nseActive, setNseActive] = useState(true);
  const [revActive, setRevActive] = useState(false);

  const handleViewChange = (view: 'heatmap' | 'chart') => {
    setActiveView(view);
    onViewChange?.(view);
  };

  const handleCategoryChange = (category: 'thematic' | 'macro') => {
    setActiveCategory(category);
    onCategoryChange?.(category);
  };

  return (
    <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 mb-6">
      {/* Left side - View toggles */}
      <div className="flex items-center gap-3">
        {/* Heatmap / Chart Grid toggle */}
        <div className="flex items-center gap-1 bg-[var(--bg-main)]/20 rounded-full p-1">
          <button
            onClick={() => handleViewChange('heatmap')}
            className={`p-1.5 rounded-full transition-all duration-300 ${
              activeView === 'heatmap'
                ? 'bg-[var(--accent-primary)] text-white shadow-lg'
                : 'text-[var(--text-muted)] hover:text-white'
            }`}
          >
            <LayoutGridIcon size={13} className="w-[13px] h-[13px]" />
          </button>
          <button
            onClick={() => handleViewChange('chart')}
            className={`p-1.5 rounded-full transition-all duration-300 ${
              activeView === 'chart'
                ? 'bg-[var(--accent-primary)] text-white shadow-lg'
                : 'text-[var(--text-muted)] hover:text-white'
            }`}
          >
            <ChartColumnIcon size={13} className="w-[13px] h-[13px]" />
          </button>
        </div>

        {/* Thematic / Macro toggle */}
        <div className="flex items-center gap-2">
          <button
            onClick={() => handleCategoryChange('thematic')}
            className={`px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-wide transition-all duration-500 ${
              activeCategory === 'thematic'
                ? 'bg-[var(--accent-primary)] text-white'
                : 'bg-[var(--bg-main)]/20 text-[var(--text-muted)] hover:text-[var(--text-main)]'
            }`}
          >
            Thematic
          </button>
          <button
            onClick={() => handleCategoryChange('macro')}
            className={`px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-wide transition-all duration-500 ${
              activeCategory === 'macro'
                ? 'bg-[var(--accent-primary)] text-white'
                : 'bg-[var(--bg-main)]/20 text-[var(--text-muted)] hover:text-[var(--text-main)]'
            }`}
          >
            Macro
          </button>
        </div>

        {/* Search */}
        <div className="flex items-center gap-2.5 px-4 py-2 bg-[var(--bg-main)]/40 backdrop-blur-md border border-[var(--ui-divider)]/20 rounded-full transition-all duration-300 hover:border-[var(--accent-primary)]/30">
          <SearchIcon className="w-3.5 h-3.5 mb-[0.5px] text-[var(--text-muted)] opacity-50" size={14} />
          <input
            type="text"
            placeholder="Search..."
            onChange={(e) => onSearchChange?.(e.target.value)}
            className="bg-transparent border-0 outline-none text-xs text-[var(--text-main)] placeholder:text-[var(--text-muted)] placeholder:opacity-50 w-32"
          />
        </div>
      </div>

      {/* Right side - NSE/REV toggles */}
      <div className="flex items-center gap-2">
        <button
          onClick={() => setNseActive(!nseActive)}
          className={`flex items-center gap-2 px-3.5 py-1.5 rounded-full transition-all duration-500 ${
            nseActive
              ? 'bg-[var(--accent-primary)]/10 text-[var(--text-main)] border border-[var(--accent-primary)]/30'
              : 'bg-[var(--bg-main)]/20 text-[var(--text-muted)] hover:text-[var(--text-main)] border border-transparent'
          }`}
        >
          {nseActive && (
            <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent-primary)]"></span>
          )}
          <span className="text-xs font-bold uppercase tracking-wide">NSE</span>
        </button>

        <button
          onClick={() => setRevActive(!revActive)}
          className={`flex items-center gap-2 px-3.5 py-1.5 rounded-full transition-all duration-500 ${
            revActive
              ? 'bg-[var(--accent-primary)]/10 text-[var(--text-main)] border border-[var(--accent-primary)]/30'
              : 'bg-[var(--bg-main)]/20 text-[var(--text-muted)] hover:text-[var(--text-main)] border border-transparent'
          }`}
        >
          <ChartPieIcon className="w-3.5 h-3.5 opacity-40" size={14} />
          <span className="text-xs font-bold uppercase tracking-wide">REV</span>
        </button>
      </div>
    </div>
  );
};

export default ControlBar;
