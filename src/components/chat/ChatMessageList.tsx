'use client';

/**
 * ChatMessageList - Scrollable message area with user/model messages,
 * images, typing indicator, copy/share buttons
 */

import React, { forwardRef, useCallback } from 'react';
import { ChatMessage, AttachedImage } from '@/types';
import { Product } from '@/types/product';
import RoutineRecommendation from './RoutineRecommendation';

export interface ChatMessageListProps {
  messages: ChatMessage[];
  isLoadingProfile: boolean;
  isThinking: boolean;
  isTyping: boolean;
  typingMessage: string;
  isRTL: boolean;
  copiedMessageIdx: number | null;
  messageImages: Map<number, AttachedImage[]>;
  products: Product[];
  productImages: Record<string, string>;
  onViewProduct: (product: Product) => void;
  onAddToCart: (product: Product) => void;
  renderMarkdown: (text: string) => React.ReactNode;
  formatTime: (timestamp: number) => string;
  onCopyMessage: (text: string, idx: number) => void;
  onShareMessage: (text: string) => void;
  onOpenLightbox: (images: AttachedImage[], index: number) => void;
  children?: React.ReactNode;
}

const ChatMessageList = forwardRef<HTMLDivElement, ChatMessageListProps>(({
  messages,
  isLoadingProfile,
  isThinking,
  isTyping,
  typingMessage,
  isRTL,
  copiedMessageIdx,
  messageImages,
  products,
  productImages,
  onViewProduct,
  onAddToCart,
  renderMarkdown,
  formatTime,
  onCopyMessage,
  onShareMessage,
  onOpenLightbox,
  children,
}, ref) => {

  const renderUserImageAttachments = useCallback((msg: ChatMessage) => {
    if (!msg.hasImage || msg.role !== 'user') return null;

    const images = messageImages.get(msg.timestamp);
    if (images) {
      return (
        <div className="flex flex-wrap gap-2 justify-end">
          {images.map((image, imgIdx) => (
            <div
              key={image.id}
              className="relative w-20 h-20 overflow-hidden rounded-lg border-2 border-[#f4258c]/30 cursor-pointer hover:border-primary transition-colors"
              onClick={() => onOpenLightbox(images, imgIdx)}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={image.previewUrl}
                alt={`Attached ${imgIdx + 1}`}
                className="w-full h-full object-cover"
              />
            </div>
          ))}
        </div>
      );
    }

    return (
      <div className="flex items-center gap-1.5 px-3 py-1.5 bg-[#f4258c]/10 border border-[#f4258c]/20 text-muted text-xs rounded-lg italic">
        <span className="material-symbols-outlined text-[16px]">image</span>
        <span>Image attached (deleted for security)</span>
      </div>
    );
  }, [messageImages, onOpenLightbox]);

  return (
    <div
      ref={ref}
      className="flex-1 overflow-y-auto overflow-x-hidden p-3 md:p-8 space-y-6 md:space-y-8 scroll-smooth chat-scrollbar"
    >
      {/* Loading Profile */}
      {isLoadingProfile && (
        <div className="flex items-center justify-center py-16">
          <div className="flex flex-col items-center gap-4">
            <div className="w-10 h-10 border-3 border-[#f4258c]/20 border-t-primary rounded-full animate-spin" />
            <p className="text-muted text-sm">Loading your profile...</p>
          </div>
        </div>
      )}

      {/* Chat content (only show when not loading) */}
      {!isLoadingProfile && (
        <>
          {messages.map((msg, idx) => (
            <React.Fragment key={idx}>
              <div
                data-message-role={msg.role}
                className={`flex gap-2 md:gap-4 max-w-7xl mx-auto w-full group ${msg.role === 'user' ? 'flex-row-reverse' : ''
                  }`}
              >
                {msg.role === 'model' && (
                  <div className="hidden md:flex w-10 h-10 rounded-full shrink-0 bg-[#f4258c]/15 items-center justify-center mt-1">
                    <span className="material-symbols-outlined text-primary text-[20px]">smart_toy</span>
                  </div>
                )}

                <div className={`flex flex-col gap-2 min-w-0 ${msg.role === 'user' ? 'items-end' : ''}`}>
                  {/* Image preview or deleted indicator */}
                  {renderUserImageAttachments(msg)}

                  <div
                    className={`px-4 py-3 md:px-5 md:py-4 text-[15px] md:text-[16px] leading-relaxed max-w-full md:max-w-5xl whitespace-pre-wrap break-words overflow-hidden ${msg.role === 'user'
                        ? 'bg-primary text-white rounded-2xl rounded-tr-none shadow-sm'
                        : 'bg-card border border-border text-foreground rounded-2xl rounded-tl-none shadow-sm'
                      }`}
                    dir={isRTL ? 'rtl' : 'ltr'}
                  >
                    {renderMarkdown(msg.text)}
                  </div>
                  <div className={`flex items-center gap-2 ${msg.role === 'user' ? 'mr-1 flex-row-reverse' : 'ml-1'}`}>
                    <span className="text-xs text-muted">
                      {formatTime(msg.timestamp)}
                    </span>
                    {msg.role === 'model' && (
                      <div className="flex items-center gap-1 md:opacity-0 md:group-hover:opacity-100 transition-opacity">
                        <button
                          onClick={() => onCopyMessage(msg.text, idx)}
                          className="p-1.5 hover:bg-surface rounded transition-colors"
                          title="Copy"
                        >
                          <span className="material-symbols-outlined text-[16px] text-muted">
                            {copiedMessageIdx === idx ? 'check' : 'content_copy'}
                          </span>
                        </button>
                        <button
                          onClick={() => onShareMessage(msg.text)}
                          className="p-1.5 hover:bg-surface rounded transition-colors"
                          title="Share"
                        >
                          <span className="material-symbols-outlined text-[16px] text-muted">share</span>
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              </div>

              {/* Inline Product Cards - rendered with the message that generated them */}
              {msg.role === 'model' && msg.productRecommendations && msg.productRecommendations.length > 0 && (
                <div className="flex gap-2 md:gap-4 max-w-7xl mx-auto w-full">
                  <div className="hidden md:flex w-10 h-10 shrink-0" />
                  <div className="flex flex-col gap-3 w-full md:max-w-5xl min-w-0">
                    <RoutineRecommendation
                      recommendations={msg.productRecommendations}
                      routineSummary={msg.routineSummary}
                      products={products}
                      productImages={productImages}
                      onViewProduct={onViewProduct}
                      onAddToCart={onAddToCart}
                    />
                  </div>
                </div>
              )}
            </React.Fragment>
          ))}

          {/* Typing Message (word by word animation) */}
          {isTyping && typingMessage && (
            <div className="flex gap-2 md:gap-4 max-w-7xl mx-auto w-full">
              <div className="hidden md:flex w-10 h-10 rounded-full shrink-0 bg-[#f4258c]/15 items-center justify-center mt-1">
                <span className="material-symbols-outlined text-primary text-[20px]">smart_toy</span>
              </div>
              <div className="flex flex-col gap-2 min-w-0">
                <div
                  className="px-4 py-3 md:px-5 md:py-4 text-[15px] md:text-[16px] leading-relaxed max-w-full md:max-w-5xl whitespace-pre-wrap break-words overflow-hidden bg-card border border-border text-foreground rounded-2xl rounded-tl-none shadow-sm"
                  dir={isRTL ? 'rtl' : 'ltr'}
                >
                  {renderMarkdown(typingMessage)}
                  <span className="inline-block w-0.5 h-5 bg-primary ml-0.5 animate-pulse" />
                </div>
              </div>
            </div>
          )}

          {/* Product Cards & Checkout (injected via children) */}
          {children}

          {/* Thinking Indicator */}
          {isThinking && (
            <div className="flex gap-2 md:gap-4 max-w-7xl mx-auto w-full">
              <div className="hidden md:flex w-10 h-10 rounded-full shrink-0 bg-[#f4258c]/15 items-center justify-center mt-1">
                <span className="material-symbols-outlined text-primary text-[20px]">smart_toy</span>
              </div>
              <div className="flex flex-col gap-1">
                <div className="bg-card border border-border px-5 py-4 rounded-2xl rounded-tl-none shadow-sm inline-flex items-center gap-1.5 w-fit">
                  <div className="w-2 h-2 bg-muted rounded-full animate-bounce"></div>
                  <div className="w-2 h-2 bg-muted rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                  <div className="w-2 h-2 bg-muted rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                </div>
              </div>
            </div>
          )}
        </>
      )}

      <div className="h-36"></div>
    </div>
  );
});

ChatMessageList.displayName = 'ChatMessageList';

export default React.memo(ChatMessageList);
