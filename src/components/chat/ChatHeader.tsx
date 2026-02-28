'use client';

/**
 * ChatHeader - Top header bar with sidebar toggle, bot info, cart, and checkout
 */

import React from 'react';
import { CartItem } from '@/types';
import { ConsultationPhase } from '@/types/consultation';
import { CHATBOT_NAME } from '@/config/constants';

export interface ChatHeaderProps {
  isSidebarOpen: boolean;
  onToggleSidebar: () => void;
  consultationPhase: ConsultationPhase;
  cartItems: CartItem[];
  cartTotal: number;
  onCheckout: () => void;
}

const ChatHeader: React.FC<ChatHeaderProps> = ({
  isSidebarOpen,
  onToggleSidebar,
  consultationPhase,
  cartItems,
  cartTotal,
  onCheckout,
}) => {
  return (
    <header className="h-16 border-b border-border bg-card/90 backdrop-blur-md flex items-center justify-between px-3 md:px-6 shrink-0 z-10 sticky top-0">
      <div className="flex items-center gap-3">
        <button
          onClick={onToggleSidebar}
          className="p-2 hover:bg-surface rounded-lg transition-colors"
          title={isSidebarOpen ? "Close sidebar" : "Open sidebar"}
        >
          <span className="material-symbols-outlined text-primary-hover">
            {isSidebarOpen ? 'menu_open' : 'menu'}
          </span>
        </button>

        <div className="relative">
          <div className="w-10 h-10 rounded-full bg-[#f4258c]/15 flex items-center justify-center border border-[#f4258c]/25">
            <span className="material-symbols-outlined text-primary">smart_toy</span>
          </div>
          <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-emerald-400 border-2 border-white rounded-full"></span>
        </div>
        <div>
          <h2 className="text-foreground font-semibold text-sm leading-tight">{CHATBOT_NAME}</h2>
          <p className="text-muted text-xs">
            {consultationPhase === 'recommending' ? 'Ready to recommend!' : 'Gathering your preferences...'}
          </p>
        </div>
      </div>

      <div className="flex items-center gap-3">
        <button
          onClick={onCheckout}
          className="relative p-2 text-primary-hover hover:bg-surface rounded-lg transition-colors"
        >
          <span className="material-symbols-outlined">shopping_bag</span>
          {cartItems.length > 0 && (
            <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-amber-500 rounded-full"></span>
          )}
        </button>

        {cartItems.length > 0 && (
          <button
            onClick={onCheckout}
            className="hidden md:flex items-center gap-2 bg-[#f4258c]/15 hover:bg-[#f4258c]/25 text-primary-hover px-4 py-2 rounded-lg text-sm font-medium transition-colors"
          >
            <span>View Cart</span>
            <span className="font-bold">${cartTotal.toFixed(2)}</span>
          </button>
        )}
      </div>
    </header>
  );
};

export default React.memo(ChatHeader);
