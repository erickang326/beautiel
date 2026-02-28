'use client';

/**
 * ChatSidebar Component - Pink Theme
 * localStorage 기반 대화 기록 사이드바
 */

import React, { useState, useEffect, useRef } from 'react';
import { useRouter } from 'next/navigation';
import * as chatHistory from '@/services/localChatHistoryService';
import { BRAND_NAME, CHATBOT_NAME } from '@/config/constants';

interface ChatSidebarProps {
  isOpen: boolean;
  onClose: () => void;
  currentConversationId?: string;
  onSelectConversation: (conversationId: string) => void;
  onNewConversation: () => void;
  cartItems?: unknown[];
  onViewCart?: () => void;
  onCheckout?: () => void;
}

const ChatSidebar: React.FC<ChatSidebarProps> = ({
  isOpen,
  onClose,
  currentConversationId,
  onSelectConversation,
  onNewConversation,
}) => {
  const router = useRouter();
  const [conversations, setConversations] = useState<chatHistory.LocalConversation[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  const [showSettings, setShowSettings] = useState(false);
  const settingsRef = useRef<HTMLDivElement>(null);

  // Close settings menu when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (settingsRef.current && !settingsRef.current.contains(event.target as Node)) {
        setShowSettings(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  useEffect(() => {
    const loadConversations = () => {
      setIsLoading(true);
      const data = chatHistory.getConversations();
      setConversations(data);
      setIsLoading(false);
    };

    loadConversations();
  }, [isOpen]); // Reload when opened

  const handleDelete = (e: React.MouseEvent, conversationId: string) => {
    e.stopPropagation();
    if (confirm('Delete this conversation?')) {
      chatHistory.deleteConversation(conversationId);
      setConversations(prev => prev.filter(c => c.id !== conversationId));
    }
  };

  const formatDate = (isoString: string) => {
    const date = new Date(isoString);
    const now = new Date();
    const diffDays = Math.floor((now.getTime() - date.getTime()) / (1000 * 60 * 60 * 24));

    if (diffDays === 0) return 'Today';
    if (diffDays === 1) return 'Yesterday';
    if (diffDays < 7) return `${diffDays} days ago`;
    return date.toLocaleDateString();
  };

  const groupedConversations = conversations.reduce((groups, conv) => {
    const date = formatDate(conv.updatedAt);
    if (!groups[date]) {
      groups[date] = [];
    }
    groups[date].push(conv);
    return groups;
  }, {} as Record<string, chatHistory.LocalConversation[]>);

  const filteredGroups = Object.entries(groupedConversations).reduce<Record<string, chatHistory.LocalConversation[]>>((acc, [date, convs]) => {
    const filtered = convs.filter(c =>
      c.title.toLowerCase().includes(searchQuery.toLowerCase())
    );
    if (filtered.length > 0) {
      acc[date] = filtered;
    }
    return acc;
  }, {} as Record<string, chatHistory.LocalConversation[]>);

  return (
    <>
      {/* Backdrop (always rendered for smooth fade) */}
      <div
        className={`fixed inset-0 z-40 md:hidden transition-opacity duration-300 ${
          isOpen ? 'bg-[#1c0d14]/30 opacity-100' : 'opacity-0 pointer-events-none'
        }`}
        onClick={onClose}
      />

      {/* Sidebar - Toggleable on both mobile and desktop */}
      <aside
        className={`
          fixed inset-y-0 left-0 w-80 border-r border-border bg-card
          flex flex-col z-50 shrink-0
          transition-transform duration-300 ease-out
          ${isOpen ? 'translate-x-0' : '-translate-x-full'}
        `}
      >
        {/* Brand Header */}
        <div className="p-6 pb-4">
          <button
            onClick={() => router.push('/')}
            className="flex items-center gap-3 mb-6 group cursor-pointer"
          >
            <div className="flex size-8 items-center justify-center rounded-full bg-[#f4258c] text-white transition-transform group-hover:rotate-12 group-hover:scale-110">
              <span className="material-symbols-outlined text-xl">shopping_bag</span>
            </div>
            <div className="text-left">
              <h1 className="text-[#1c0d14] text-lg font-semibold tracking-tight group-hover:text-[#f4258c] transition-colors">{BRAND_NAME}</h1>
              <p className="text-[#9c4973] text-xs font-medium">AI Beauty Consultant</p>
            </div>
          </button>

          {/* New Chat Button */}
          <button
            onClick={onNewConversation}
            className="w-full flex items-center justify-center gap-2 border border-border rounded-lg p-3 hover:bg-surface transition-colors group mb-4"
          >
            <span className="material-symbols-outlined text-muted group-hover:text-primary transition-colors text-xl">add</span>
            <span className="text-foreground text-sm font-medium">Start New Chat</span>
          </button>

          {/* Search */}
          <div className="relative">
            <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-muted text-lg">search</span>
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-4 py-2.5 bg-surface border border-transparent focus:bg-card focus:border-border rounded-lg text-sm outline-none transition-all placeholder:text-muted text-foreground"
              placeholder="Search conversations..."
            />
          </div>
        </div>

        {/* History List */}
        <div className="flex-1 overflow-y-auto px-4">
          {isLoading ? (
            <div className="flex justify-center py-8">
              <div className="w-6 h-6 border-2 border-[#f4258c]/20 border-t-primary rounded-full animate-spin"></div>
            </div>
          ) : Object.keys(filteredGroups).length === 0 ? (
            <div className="text-center py-8 text-muted">
              <p className="text-sm">No conversations yet</p>
              <p className="text-xs mt-1">Start a new chat with {CHATBOT_NAME}!</p>
            </div>
          ) : (
            Object.entries(filteredGroups).map(([date, convs]) => (
              <div key={date} className="mb-6">
                <h3 className="text-muted text-xs font-semibold uppercase tracking-wider mb-3 px-2">
                  {date}
                </h3>
                <div className="flex flex-col gap-1">
                  {convs.map((conv) => (
                    <div
                      key={conv.id}
                      role="button"
                      tabIndex={0}
                      onClick={() => onSelectConversation(conv.id)}
                      onKeyDown={(e) => e.key === 'Enter' && onSelectConversation(conv.id)}
                      className={`flex items-center gap-3 p-2.5 rounded-lg text-left w-full group transition-colors cursor-pointer ${
                        currentConversationId === conv.id
                          ? 'bg-[#f4258c]/5 border border-[#f4258c]/10'
                          : 'hover:bg-surface'
                      }`}
                    >
                      <span className={`material-symbols-outlined text-lg shrink-0 ${
                        currentConversationId === conv.id ? 'text-primary' : 'text-muted group-hover:text-foreground'
                      }`}>
                        {currentConversationId === conv.id ? 'chat_bubble' : 'chat_bubble_outline'}
                      </span>
                      <div className="overflow-hidden flex-1">
                        <p className="text-sm font-medium truncate text-foreground">
                          {conv.title}
                        </p>
                        <p className="text-muted text-xs truncate">
                          {conv.messageCount} messages
                        </p>
                      </div>
                      <button
                        onClick={(e) => handleDelete(e, conv.id)}
                        className="p-1 opacity-0 group-hover:opacity-100 hover:bg-red-100 rounded transition-all"
                      >
                        <span className="material-symbols-outlined text-red-500 text-[18px]">delete</span>
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer */}
        <div className="p-4 border-t border-border bg-surface/50 relative" ref={settingsRef}>
          <div className="flex items-center justify-between">
            <button
              onClick={() => setShowSettings(!showSettings)}
              className="flex items-center gap-3 flex-1 min-w-0 text-left rounded-lg p-1 -m-1 hover:bg-border/30 transition-colors"
            >
              <div className="w-9 h-9 rounded-full bg-[#f4258c]/10 flex items-center justify-center overflow-hidden shrink-0">
                <span className="material-symbols-outlined text-primary text-xl">person</span>
              </div>
              <div className="flex flex-col min-w-0">
                <span className="text-sm font-medium text-foreground truncate">Guest</span>
                <span className="text-xs text-muted">Beauty Explorer</span>
              </div>
            </button>
            <button
              onClick={() => setShowSettings(!showSettings)}
              className="text-muted hover:text-primary transition-colors p-1 rounded hover:bg-border/30 shrink-0"
            >
              <span className="material-symbols-outlined">settings</span>
            </button>
          </div>

          {/* Settings Dropdown */}
          {showSettings && (
            <div className="absolute bottom-full left-4 right-4 mb-2 bg-card rounded-lg shadow-lg border border-border overflow-hidden z-50">
              <button
                onClick={() => {
                  router.push('/profile-setup');
                  setShowSettings(false);
                }}
                className="w-full px-4 py-3 text-left text-sm text-foreground hover:bg-surface flex items-center gap-3 transition-colors"
              >
                <span className="material-symbols-outlined text-primary text-xl">face_retouching_natural</span>
                Skin Profile
              </button>
              <button
                onClick={() => {
                  router.push('/');
                  setShowSettings(false);
                }}
                className="w-full px-4 py-3 text-left text-sm text-foreground hover:bg-surface flex items-center gap-3 transition-colors"
              >
                <span className="material-symbols-outlined text-primary text-xl">home</span>
                Home
              </button>
              <div className="border-t border-border" />
              <button
                onClick={() => {
                  chatHistory.clearAllHistory();
                  setConversations([]);
                  setShowSettings(false);
                }}
                className="w-full px-4 py-3 text-left text-sm text-red-600 hover:bg-red-50 flex items-center gap-3 transition-colors"
              >
                <span className="material-symbols-outlined text-xl">delete_sweep</span>
                Clear All History
              </button>
            </div>
          )}
        </div>
      </aside>
    </>
  );
};

export default ChatSidebar;
