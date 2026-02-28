'use client';

/**
 * 언어 선택 컴포넌트
 * Pink theme - Header and Settings variants
 */

import React, { useState, useRef, useEffect } from 'react';
import { useLocale } from '@/contexts/LocaleContext';
import { LocaleCode } from '@/types/locale';

interface LanguageSwitcherProps {
  variant?: 'dropdown' | 'inline' | 'header';
  showFlag?: boolean;
  className?: string;
}

const LanguageSwitcher: React.FC<LanguageSwitcherProps> = ({
  variant = 'dropdown',
  showFlag = true,
  className = '',
}) => {
  const { locale, setLocale, languages } = useLocale();
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const currentLanguage = languages.find(l => l.code === locale);

  // 외부 클릭 시 닫기
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSelect = (code: LocaleCode) => {
    setLocale(code);
    setIsOpen(false);
  };

  // Inline variant for settings page
  if (variant === 'inline') {
    return (
      <div className={`flex gap-2 flex-wrap ${className}`}>
        {languages.map((lang) => (
          <button
            key={lang.code}
            onClick={() => handleSelect(lang.code)}
            className={`px-3 py-1.5 text-sm rounded-lg transition-all ${
              locale === lang.code
                ? 'bg-primary text-white'
                : 'bg-surface text-foreground hover:bg-[#f4258c]/20'
            }`}
          >
            {showFlag && <span className="mr-1">{lang.flag}</span>}
            {lang.name}
          </button>
        ))}
      </div>
    );
  }

  // Header variant - icon button style
  if (variant === 'header') {
    return (
      <div ref={dropdownRef} className={`relative ${className}`}>
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="group flex size-10 items-center justify-center rounded-full bg-surface hover:bg-primary transition-all duration-200 hover:scale-110 hover:shadow-lg hover:shadow-[#f4258c]/25"
          aria-label="Select language"
        >
          <span className="text-lg group-hover:scale-110 transition-transform">
            {currentLanguage?.flag || '🌐'}
          </span>
        </button>

        {isOpen && (
          <div className="absolute right-0 mt-2 w-52 bg-card border border-border rounded-xl shadow-xl z-50 overflow-hidden animate-in fade-in slide-in-from-top-2 duration-200">
            <div className="p-2">
              {languages.map((lang) => (
                <button
                  key={lang.code}
                  onClick={() => handleSelect(lang.code)}
                  className={`w-full px-3 py-2.5 text-left text-sm flex items-center gap-3 rounded-lg transition-colors ${
                    locale === lang.code
                      ? 'bg-[#f4258c]/10 text-primary'
                      : 'text-foreground hover:bg-surface'
                  }`}
                >
                  {showFlag && <span className="text-lg">{lang.flag}</span>}
                  <span className="flex-1">{lang.name}</span>
                  {locale === lang.code && (
                    <span className="material-symbols-outlined text-[18px] text-primary">check</span>
                  )}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    );
  }

  // Default dropdown variant
  return (
    <div ref={dropdownRef} className={`relative ${className}`}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 px-3 py-2 text-sm text-muted hover:text-primary transition-colors"
        aria-label="Select language"
      >
        {showFlag && currentLanguage?.flag && (
          <span className="text-base">{currentLanguage.flag}</span>
        )}
        <span className="hidden sm:inline">{currentLanguage?.name}</span>
        <svg
          className={`w-4 h-4 transition-transform ${isOpen ? 'rotate-180' : ''}`}
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 9l-7 7-7-7" />
        </svg>
      </button>

      {isOpen && (
        <div className="absolute right-0 mt-2 w-48 bg-card border border-border rounded-xl shadow-lg z-50 overflow-hidden">
          {languages.map((lang) => (
            <button
              key={lang.code}
              onClick={() => handleSelect(lang.code)}
              className={`w-full px-4 py-3 text-left text-sm flex items-center gap-3 hover:bg-surface transition-colors ${
                locale === lang.code
                  ? 'bg-surface text-primary'
                  : 'text-foreground'
              }`}
            >
              {showFlag && <span className="text-base">{lang.flag}</span>}
              <span>{lang.name}</span>
              {locale === lang.code && (
                <span className="material-symbols-outlined text-[18px] ml-auto text-primary">check</span>
              )}
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

export default LanguageSwitcher;
