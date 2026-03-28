'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ChevronDownIcon, SunIcon, MenuIcon } from './icons';

const Navigation: React.FC = () => {
  const [isMiscOpen, setIsMiscOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <nav className="fixed top-0 inset-x-0 z-50 px-4 md:px-8 py-3 border-b border-[var(--ui-divider)] bg-[var(--nav-bg)] backdrop-blur-xl">
      <div className="flex items-center justify-between">
        {/* Logo */}
        <Link
          href="/?view=universe"
          className="flex items-center gap-2 text-[var(--text-main)] hover:text-[var(--accent-primary)] transition-colors"
        >
          <div className="text-sm font-semibold tracking-wider uppercase">
            Nexus<span className="text-[var(--text-muted)]">Map</span>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-6">
          <Link
            href="https://www.nexusjournal.co.in/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs font-medium uppercase tracking-wide text-[var(--text-muted)] hover:text-[var(--accent-primary)] transition-colors"
          >
            Journal
          </Link>
          
          <Link
            href="/?view=market-map"
            className="text-xs font-medium uppercase tracking-wide text-[var(--text-muted)] hover:text-[var(--accent-primary)] transition-colors"
          >
            Themes
          </Link>
          
          <Link
            href="/?view=tracker"
            className="text-xs font-medium uppercase tracking-wide text-[var(--text-muted)] hover:text-[var(--accent-primary)] transition-colors"
          >
            Tracker
          </Link>
          
          <Link
            href="/?view=compare"
            className="text-xs font-medium uppercase tracking-wide text-[var(--text-muted)] hover:text-[var(--accent-primary)] transition-colors"
          >
            Comparison
          </Link>

          {/* MISC Dropdown */}
          <div className="relative">
            <button
              onClick={() => setIsMiscOpen(!isMiscOpen)}
              onBlur={() => setTimeout(() => setIsMiscOpen(false), 200)}
              className="flex items-center gap-1 cursor-default text-xs font-medium uppercase tracking-wide text-[var(--text-muted)] hover:text-[var(--accent-primary)] transition-colors group"
            >
              Misc
              <ChevronDownIcon 
                className={`w-3 h-3 transition-transform ${isMiscOpen ? 'rotate-180' : ''}`}
                size={12}
              />
            </button>

            {isMiscOpen && (
              <div className="absolute top-full right-0 mt-2 py-2 min-w-[200px] bg-[var(--bg-main)] border border-[var(--ui-divider)] rounded-lg shadow-xl backdrop-blur-xl">
                <Link
                  href="/?view=mapper"
                  className="block px-4 py-2 text-xs text-[var(--text-muted)] hover:text-[var(--text-main)] hover:bg-[var(--glass-border)] transition-colors"
                >
                  Stock Niche Mapper
                </Link>
                <Link
                  href="/?view=universe"
                  className="block px-4 py-2 text-xs text-[var(--text-muted)] hover:text-[var(--text-main)] hover:bg-[var(--glass-border)] transition-colors"
                >
                  Universe
                </Link>
                <Link
                  href="/?view=domain"
                  className="block px-4 py-2 text-xs text-[var(--text-muted)] hover:text-[var(--text-main)] hover:bg-[var(--glass-border)] transition-colors"
                >
                  Domain Vector
                </Link>
                <Link
                  href="/?view=fundamentals"
                  className="block px-4 py-2 text-xs text-[var(--text-muted)] hover:text-[var(--text-main)] hover:bg-[var(--glass-border)] transition-colors"
                >
                  Fundamentals
                </Link>
              </div>
            )}
          </div>
        </div>

        {/* Right side actions */}
        <div className="flex items-center gap-2">
          {/* Theme toggle */}
          <button
            className="p-2 rounded-full hover:bg-[var(--glass-border)] transition-colors text-[var(--text-muted)] hover:text-[var(--accent-primary)]"
            aria-label="Toggle theme"
          >
            <SunIcon className="w-3.5 h-3.5" size={14} />
          </button>

          {/* Mobile menu button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden p-2 rounded-full hover:bg-[var(--glass-border)] transition-colors text-[var(--text-muted)] hover:text-[var(--accent-primary)]"
            aria-label="Toggle mobile menu"
          >
            <MenuIcon size={16} />
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden mt-4 py-4 border-t border-[var(--ui-divider)]">
          <div className="flex flex-col gap-3">
            <Link
              href="https://www.nexusjournal.co.in/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs font-medium uppercase tracking-wide text-[var(--text-muted)] hover:text-[var(--accent-primary)] transition-colors"
            >
              Journal
            </Link>
            <Link
              href="/?view=market-map"
              className="text-xs font-medium uppercase tracking-wide text-[var(--text-muted)] hover:text-[var(--accent-primary)] transition-colors"
            >
              Themes
            </Link>
            <Link
              href="/?view=tracker"
              className="text-xs font-medium uppercase tracking-wide text-[var(--text-muted)] hover:text-[var(--accent-primary)] transition-colors"
            >
              Tracker
            </Link>
            <Link
              href="/?view=compare"
              className="text-xs font-medium uppercase tracking-wide text-[var(--text-muted)] hover:text-[var(--accent-primary)] transition-colors"
            >
              Comparison
            </Link>
            <div className="mt-2 pt-2 border-t border-[var(--ui-divider)]">
              <div className="text-xs font-medium uppercase tracking-wide text-[var(--text-muted)] mb-2">Misc</div>
              <Link
                href="/?view=mapper"
                className="block py-1.5 text-xs text-[var(--text-muted)] hover:text-[var(--text-main)] transition-colors"
              >
                Stock Niche Mapper
              </Link>
              <Link
                href="/?view=universe"
                className="block py-1.5 text-xs text-[var(--text-muted)] hover:text-[var(--text-main)] transition-colors"
              >
                Universe
              </Link>
              <Link
                href="/?view=domain"
                className="block py-1.5 text-xs text-[var(--text-muted)] hover:text-[var(--text-main)] transition-colors"
              >
                Domain Vector
              </Link>
              <Link
                href="/?view=fundamentals"
                className="block py-1.5 text-xs text-[var(--text-muted)] hover:text-[var(--text-main)] transition-colors"
              >
                Fundamentals
              </Link>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navigation;
