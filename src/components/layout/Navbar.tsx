'use client';

/**
 * Beautiel Navbar Component - Pink Theme
 * 상담 중심 네비게이션 바 (AI Consultant, Skin Quiz, My Skin)
 * Optimized with useMemo, useCallback, and React.memo
 */

import React, { useState, useEffect, useCallback, memo } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { BRAND_NAME } from '@/config/constants';
import LanguageSwitcher from '@/components/common/LanguageSwitcher';
import { ThemeToggle } from '@/components/theme';

/** 네비게이션 링크 정의 */
const NAV_LINKS = [
  { href: '/chat', label: 'AI Consultant', icon: 'smart_toy' },
  { href: '/profile-setup', label: 'Skin Quiz', icon: 'quiz' },
  { href: '/my-skin', label: 'My Skin', icon: 'face_retouching_natural' },
] as const;

const Navbar: React.FC = memo(() => {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // 스크롤 감지 효과
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // 페이지 이동 시 모바일 메뉴 닫기
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [pathname]);

  const toggleMobileMenu = useCallback(() => {
    setMobileMenuOpen(prev => !prev);
  }, []);

  const closeMobileMenu = useCallback(() => {
    setMobileMenuOpen(false);
  }, []);

  return (
    <>
      {/* 메인 네비게이션 */}
      <header
        className={`sticky top-0 z-50 flex items-center justify-between whitespace-nowrap border-b border-solid transition-all duration-300 px-6 py-4 lg:px-10 ${
          scrolled || mobileMenuOpen
            ? 'border-b-border bg-background/95 backdrop-blur-md shadow-sm'
            : 'border-b-border bg-background/80 backdrop-blur-md'
        }`}
      >
        {/* 로고 */}
        <div className="flex items-center gap-3 text-foreground">
          <Link href="/" className="flex items-center gap-3 group">
            <div className="flex size-8 items-center justify-center rounded-full bg-primary text-white transition-transform group-hover:rotate-12 group-hover:scale-110">
              <span className="material-symbols-outlined text-xl">spa</span>
            </div>
            <h2 className="text-xl font-bold leading-tight tracking-tight group-hover:text-primary transition-colors">
              {BRAND_NAME}
            </h2>
          </Link>
        </div>

        {/* 데스크톱 네비게이션 링크 */}
        <nav className="hidden md:flex items-center gap-1">
          {NAV_LINKS.map(({ href, label, icon }) => {
            const isActive = pathname === href;
            return (
              <Link
                key={href}
                href={href}
                className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
                  isActive
                    ? 'bg-primary text-white shadow-md shadow-[#f4258c]/25'
                    : 'text-foreground hover:bg-surface hover:text-primary'
                }`}
              >
                <span className="material-symbols-outlined text-[18px]">{icon}</span>
                <span>{label}</span>
              </Link>
            );
          })}
        </nav>

        {/* 우측 액션 버튼 */}
        <div className="flex items-center justify-end gap-3">
          {/* 데스크톱: 언어 선택, 테마 토글 */}
          <div className="hidden md:flex items-center gap-3">
            <LanguageSwitcher variant="header" />
            <ThemeToggle />
          </div>

          {/* 모바일: 햄버거 메뉴 버튼 */}
          <button
            className="flex md:hidden size-10 items-center justify-center rounded-full bg-surface text-foreground transition-all duration-200 hover:bg-primary hover:text-white"
            onClick={toggleMobileMenu}
            aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
          >
            <span className="material-symbols-outlined text-[20px]">
              {mobileMenuOpen ? 'close' : 'menu'}
            </span>
          </button>
        </div>
      </header>

      {/* 모바일 메뉴 오버레이 */}
      <div
        className={`fixed inset-0 bg-background z-40 flex flex-col pt-20 transition-all duration-300 ease-in-out md:hidden ${
          mobileMenuOpen
            ? 'opacity-100 translate-y-0 pointer-events-auto'
            : 'opacity-0 -translate-y-4 pointer-events-none'
        }`}
      >
        <div className="flex flex-col px-6 py-6 space-y-4">
          {/* 모바일 네비게이션 링크 */}
          <nav className="flex flex-col space-y-2">
            {NAV_LINKS.map(({ href, label, icon }) => {
              const isActive = pathname === href;
              return (
                <Link
                  key={href}
                  href={href}
                  onClick={closeMobileMenu}
                  className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-colors ${
                    isActive
                      ? 'bg-primary/10 text-primary'
                      : 'text-foreground hover:bg-surface'
                  }`}
                >
                  <span className={`material-symbols-outlined ${isActive ? 'text-primary' : 'text-primary'}`}>
                    {icon}
                  </span>
                  <span className="font-medium">{label}</span>
                  {isActive && (
                    <span className="ml-auto material-symbols-outlined text-[18px] text-primary">
                      check_circle
                    </span>
                  )}
                </Link>
              );
            })}
          </nav>

          {/* 구분선 */}
          <div className="border-t border-border my-2" />

          {/* 모바일 언어 & 테마 설정 */}
          <div className="flex items-center gap-3 px-4 py-3">
            <LanguageSwitcher variant="header" />
            <ThemeToggle />
            <span className="text-sm text-muted">Language & Theme</span>
          </div>
        </div>
      </div>
    </>
  );
});

Navbar.displayName = 'Navbar';

export default Navbar;
