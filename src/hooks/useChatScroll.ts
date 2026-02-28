'use client';

/**
 * useChatScroll - Smart scroll management for chat UI
 *
 * Features:
 * - Scroll to bottom when user sends a message
 * - Scroll to show AI response start (~5 lines) when typing begins
 * - Detect user manual scroll → pause auto-scroll
 * - Show "new message" indicator when user is scrolled up
 * - Up/down navigation arrow visibility
 */

import { useState, useEffect, useCallback, useRef, RefObject } from 'react';

interface UseChatScrollReturn {
  isAtTop: boolean;
  isAtBottom: boolean;
  showNewMessage: boolean;
  showScrollButtons: boolean;
  scrollToTop: () => void;
  scrollToBottom: (behavior?: ScrollBehavior) => void;
  scrollToAIResponseStart: () => void;
  isUserScrolledUp: () => boolean;
  notifyNewMessage: () => void;
  dismissNewMessage: () => void;
}

export function useChatScroll(
  scrollRef: RefObject<HTMLDivElement | null>
): UseChatScrollReturn {
  const [isAtTop, setIsAtTop] = useState(true);
  const [isAtBottom, setIsAtBottom] = useState(true);
  const [showNewMessage, setShowNewMessage] = useState(false);
  const [showScrollButtons, setShowScrollButtons] = useState(false);

  const userScrolledUp = useRef(false);

  // Scroll to bottom
  const scrollToBottom = useCallback((behavior: ScrollBehavior = 'smooth') => {
    const el = scrollRef.current;
    if (!el) return;
    userScrolledUp.current = false;
    setShowNewMessage(false);
    el.scrollTo({ top: el.scrollHeight, behavior });
  }, [scrollRef]);

  // Scroll to top
  const scrollToTop = useCallback(() => {
    const el = scrollRef.current;
    if (!el) return;
    el.scrollTo({ top: 0, behavior: 'smooth' });
  }, [scrollRef]);

  // Scroll to show AI response start: position user's last message near top
  // so the AI response below it is visible for ~first 5 lines
  const scrollToAIResponseStart = useCallback(() => {
    const el = scrollRef.current;
    if (!el) return;

    if (userScrolledUp.current) {
      setShowNewMessage(true);
      return;
    }

    // Find the last user message element
    const userMessages = el.querySelectorAll('[data-message-role="user"]');
    const lastUserEl = userMessages[userMessages.length - 1] as HTMLElement | undefined;

    if (lastUserEl) {
      const containerRect = el.getBoundingClientRect();
      const msgRect = lastUserEl.getBoundingClientRect();
      // Position user message at ~12% from top of visible area
      const offset = el.clientHeight * 0.12;
      const targetScroll = el.scrollTop + (msgRect.top - containerRect.top) - offset;
      el.scrollTo({ top: Math.max(0, targetScroll), behavior: 'smooth' });
    }
  }, [scrollRef]);

  const isUserScrolledUpFn = useCallback(() => userScrolledUp.current, []);

  const notifyNewMessage = useCallback(() => {
    if (userScrolledUp.current) {
      setShowNewMessage(true);
    }
  }, []);

  const dismissNewMessage = useCallback(() => {
    setShowNewMessage(false);
  }, []);

  // Scroll event listener
  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;

    const handleScroll = () => {
      const { scrollTop, scrollHeight, clientHeight } = el;
      const distFromBottom = scrollHeight - scrollTop - clientHeight;

      setIsAtTop(scrollTop < 50);
      setIsAtBottom(distFromBottom < 50);
      setShowScrollButtons(scrollHeight > clientHeight + 100);

      // User scrolled away from bottom
      if (distFromBottom > 200) {
        userScrolledUp.current = true;
      } else if (distFromBottom < 100) {
        userScrolledUp.current = false;
        setShowNewMessage(false);
      }
    };

    el.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => el.removeEventListener('scroll', handleScroll);
  }, [scrollRef]);

  return {
    isAtTop,
    isAtBottom,
    showNewMessage,
    showScrollButtons,
    scrollToTop,
    scrollToBottom,
    scrollToAIResponseStart,
    isUserScrolledUp: isUserScrolledUpFn,
    notifyNewMessage,
    dismissNewMessage,
  };
}
