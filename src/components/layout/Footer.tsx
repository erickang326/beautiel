'use client';

/**
 * Beautiel Footer Component - Pink Theme
 * AI 스킨케어 상담 플랫폼 푸터
 */

import React from 'react';
import Link from 'next/link';
import { BRAND_NAME } from '@/config/constants';

const Footer: React.FC = () => {
  return (
    <footer className="bg-card px-6 py-12 border-t border-border/30">
      <div className="mx-auto max-w-[1080px] flex flex-col gap-12">
        {/* Main Footer Content */}
        <div className="flex flex-col md:flex-row justify-between gap-10">
          {/* Brand Info */}
          <div className="flex flex-col gap-4 max-w-sm">
            <div className="flex items-center gap-2 text-foreground">
              <span className="material-symbols-outlined text-primary text-2xl">spa</span>
              <span className="text-xl font-bold">{BRAND_NAME}</span>
            </div>
            <p className="text-muted text-sm leading-relaxed">
              Your AI Skincare Consultant. Personalized K-Beauty routines
              powered by AI, tailored to your unique skin profile.
            </p>
          </div>

          {/* Links */}
          <div className="flex gap-12 flex-wrap">
            {/* Skincare Links */}
            <div className="flex flex-col gap-4">
              <h4 className="text-sm font-bold uppercase tracking-wider text-foreground">Skincare</h4>
              <Link
                href="/chat"
                className="text-sm text-muted hover:text-primary transition-colors"
              >
                AI Consultant
              </Link>
              <Link
                href="/profile-setup"
                className="text-sm text-muted hover:text-primary transition-colors"
              >
                Skin Quiz
              </Link>
              <Link
                href="/my-skin"
                className="text-sm text-muted hover:text-primary transition-colors"
              >
                My Skin
              </Link>
            </div>

            {/* Support Links */}
            <div className="flex flex-col gap-4">
              <h4 className="text-sm font-bold uppercase tracking-wider text-foreground">Support</h4>
              <Link
                href="/help/faq"
                className="text-sm text-muted hover:text-primary transition-colors"
              >
                FAQ
              </Link>
              <Link
                href="/about"
                className="text-sm text-muted hover:text-primary transition-colors"
              >
                About
              </Link>
              <Link
                href="/contact"
                className="text-sm text-muted hover:text-primary transition-colors"
              >
                Contact
              </Link>
            </div>

            {/* Legal Links */}
            <div className="flex flex-col gap-4">
              <h4 className="text-sm font-bold uppercase tracking-wider text-foreground">Legal</h4>
              <Link
                href="/legal/privacy"
                className="text-sm text-muted hover:text-primary transition-colors"
              >
                Privacy Policy
              </Link>
              <Link
                href="/legal/terms"
                className="text-sm text-muted hover:text-primary transition-colors"
              >
                Terms of Service
              </Link>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-4 pt-8 border-t border-border/30">
          <p className="text-xs text-muted">
            &copy; {new Date().getFullYear()} {BRAND_NAME}. All rights reserved.
          </p>
          <div className="flex gap-4">
            {/* Social Links */}
            <a
              href="#"
              className="text-muted hover:text-primary transition-colors"
              aria-label="Telegram"
            >
              <span className="material-symbols-outlined text-[20px]">send</span>
            </a>
            <a
              href="#"
              className="text-muted hover:text-primary transition-colors"
              aria-label="Instagram"
            >
              <span className="material-symbols-outlined text-[20px]">photo_camera</span>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
