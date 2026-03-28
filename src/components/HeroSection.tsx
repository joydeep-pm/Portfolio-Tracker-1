'use client';

import { Copy } from '@/components/icons';

interface HeroSectionProps {
  title?: string;
  subtitle?: string;
  searchPlaceholder?: string;
  onSearchChange?: (query: string) => void;
}

export default function HeroSection({
  title = 'INDEX',
  subtitle = 'MARKET ARCHITECTURE OVERVIEW',
  searchPlaceholder = 'FIND SECTORS, STOCKS OR SYMBOL',
  onSearchChange,
}: HeroSectionProps) {
  return (
    <section className="pt-24 md:pt-32 pb-10 md:pb-12">
      <div className="max-w-7xl mx-auto px-3 md:px-8">
        <div className="flex flex-col md:flex-row md:justify-between md:items-start gap-6">
          {/* Left side - Title and subtitle */}
          <div>
            <h1 className="flex items-center gap-3 text-4xl md:text-5xl font-light tracking-[0.2em] text-white uppercase leading-[1.2]">
              <span>{title}</span>
              <button
                className="opacity-60 hover:opacity-100 transition-opacity duration-200 cursor-pointer"
                aria-label="Copy"
              >
                <Copy className="w-4 h-4" style={{ color: 'var(--text-muted)' }} />
              </button>
            </h1>
            <p className="mt-2 text-[13px] md:text-sm font-semibold tracking-wider uppercase" style={{ color: 'var(--text-gold)' }}>
              {subtitle}
            </p>
          </div>

          {/* Right side - Search input */}
          <div className="w-full md:w-auto">
            <input
              type="search"
              placeholder={searchPlaceholder}
              onChange={(e) => onSearchChange?.(e.target.value)}
              className="w-full md:max-w-[400px] px-4 py-2.5 bg-transparent border rounded-lg text-white text-xs md:text-[13px] font-medium tracking-[0.05em] transition-colors duration-200 focus:outline-none placeholder:text-[var(--text-muted)]"
              style={{
                backgroundColor: 'rgba(255, 255, 255, 0.03)',
                borderColor: 'var(--glass-border)',
              }}
              onFocus={(e) => {
                e.currentTarget.style.borderColor = 'var(--accent-primary)';
              }}
              onBlur={(e) => {
                e.currentTarget.style.borderColor = 'var(--glass-border)';
              }}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
