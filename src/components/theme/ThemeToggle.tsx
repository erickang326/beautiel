'use client';

/**
 * Theme Toggle Component
 * Toggle between dark and light themes
 */

import React from 'react';
import { useTheme } from 'next-themes';

interface ThemeToggleProps {
  className?: string;
  variant?: 'icon' | 'button';
}

export function ThemeToggle({ className = '', variant = 'icon' }: ThemeToggleProps) {
  const { theme, setTheme, resolvedTheme } = useTheme();
  const [mounted, setMounted] = React.useState(false);

  // Prevent hydration mismatch
  React.useEffect(() => {
    setMounted(true);
  }, []);

  const toggleTheme = () => {
    setTheme(resolvedTheme === 'dark' ? 'light' : 'dark');
  };

  // Show placeholder during SSR to prevent hydration mismatch
  if (!mounted) {
    return (
      <button
        className={`group flex size-10 items-center justify-center rounded-full bg-[var(--surface)] transition-all duration-200 ${className}`}
        disabled
      >
        <span className="material-symbols-outlined text-[20px] text-[var(--text-muted)]">
          light_mode
        </span>
      </button>
    );
  }

  const isDark = resolvedTheme === 'dark';

  if (variant === 'button') {
    return (
      <button
        onClick={toggleTheme}
        className={`flex items-center gap-2 px-4 py-2 rounded-lg border border-[var(--border)] bg-[var(--surface)] text-[var(--text)] hover:bg-[var(--primary)] hover:text-white hover:border-[var(--primary)] transition-colors ${className}`}
      >
        <span className="material-symbols-outlined text-[20px]">
          {isDark ? 'light_mode' : 'dark_mode'}
        </span>
        <span className="text-sm font-medium">
          {isDark ? 'Light Mode' : 'Dark Mode'}
        </span>
      </button>
    );
  }

  return (
    <button
      onClick={toggleTheme}
      className={`group flex size-10 items-center justify-center rounded-full bg-[var(--surface)] hover:bg-[var(--primary)] transition-all duration-200 hover:scale-110 hover:shadow-lg hover:shadow-[var(--primary)]/25 ${className}`}
      title={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
    >
      <span className="material-symbols-outlined text-[20px] text-[var(--text)] group-hover:text-white transition-colors">
        {isDark ? 'light_mode' : 'dark_mode'}
      </span>
    </button>
  );
}

export default ThemeToggle;
