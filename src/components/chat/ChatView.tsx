'use client';

/**
 * ChatView Component - Pink Theme
 * Agent Loop pattern-based AI consultation
 * Orchestrator: holds all state and delegates rendering to sub-components
 *
 * localStorage 기반 채팅 기록 + UserPreferences 기반 피부 프로필
 * 로그인 없이 모든 사용자가 이용 가능
 */

import React, { useState, useRef, useEffect, useCallback, useMemo } from 'react';
import { ChatMessage, Product, AttachedImage } from '@/types';
import {
  ConsultationState,
  initialConsultationState,
} from '@/types/consultation';
import {
  ProductRecommendation,
  RoutineSummary,
} from '@/ai/types/consultation.types';
import { useLocale } from '@/contexts/LocaleContext';
import { useUserPreferences } from '@/contexts/UserPreferencesContext';
import * as chatHistory from '@/services/localChatHistoryService';
import {
  getWelcomeAgentResponse,
  updateConsultationState,
} from '@/ai';
import type { AgentResponse } from '@/ai';
import { getProductImageUrl } from '@/services/firebase/productImageService';
import { useChatScroll } from '@/hooks/useChatScroll';
import ChatSidebar from './ChatSidebar';
import ImageLightbox from './ImageLightbox';
import ChatHeader from './ChatHeader';
import ChatMessageList from './ChatMessageList';
import ChatInputArea from './ChatInputArea';
import ChatProductCards from './ChatProductCards';
import ProductDetailModal from './ProductDetailModal';
import { ConsultationSkinType } from '@/types/consultation';

// Default product image URL
const DEFAULT_PRODUCT_IMAGE = '/images/product-placeholder.png';

// baumannType(string) -> ConsultationSkinType 변환
// UserPreferencesContext의 skinProfile에는 baumannType('DSPW' 등)만 있으므로
// 첫 글자로 oily/dry 판별하는 간단한 매핑
const baumannToConsultationSkinType = (baumannType?: string): ConsultationSkinType => {
  if (!baumannType || baumannType.length < 1) return null;
  const first = baumannType[0].toUpperCase();
  if (first === 'O') return 'oily';
  if (first === 'D') return 'dry';
  return 'combination';
};

interface ChatViewProps {
  products: Product[];
  initialMessage?: string;
  conversationId?: string;
  onBack: () => void;
  onCheckout: () => void;
  onConversationChange?: (conversationId: string | null) => void;
}

const PLACEHOLDERS: Record<string, string> = {
  'en': 'Ask KOCO about skincare products or routines...',
  'zh-CN': '询问护肤问题...',
  'ja': 'スキンケアについて質問...',
  'fr': 'Posez vos questions beauté...',
  'es': 'Pregunta sobre skincare...',
  'ar': 'اسأل عن العناية بالبشرة...',
  'ru': 'Спросите об уходе за кожей...',
};

const ChatView: React.FC<ChatViewProps> = ({
  products,
  initialMessage,
  conversationId: initialConversationId,
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  onBack: _onBack,
  onCheckout,
  onConversationChange,
}) => {
  const { locale, isRTL } = useLocale();
  const { skinProfile, hasCompletedQuiz } = useUserPreferences();

  // ---- State ----
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [inputValue, setInputValue] = useState('');
  const [isThinking, setIsThinking] = useState(false);
  const [recommendedProducts, setRecommendedProducts] = useState<Product[]>([]);
  const [productRecommendations, setProductRecommendations] = useState<ProductRecommendation[]>([]);
  const [routineSummary, setRoutineSummary] = useState<RoutineSummary | undefined>(undefined);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [currentConversationId, setCurrentConversationId] = useState<string | undefined>(initialConversationId);
  const [copiedMessageIdx, setCopiedMessageIdx] = useState<number | null>(null);

  // Typing Effect State
  const [typingMessage, setTypingMessage] = useState<string>('');
  const [isTyping, setIsTyping] = useState(false);
  const typingRef = useRef<boolean>(false);

  // Agent Loop State
  const [consultationState, setConsultationState] = useState<ConsultationState>(initialConsultationState);

  // 프로필 로딩 상태 (localStorage 기반이므로 빠르게 완료)
  const [isLoadingProfile, setIsLoadingProfile] = useState(true);

  // Image Upload State
  const [uploadedImages, setUploadedImages] = useState<AttachedImage[]>([]);
  const [isDraggingOnInput, setIsDraggingOnInput] = useState(false);
  const [lightboxImages, setLightboxImages] = useState<AttachedImage[] | null>(null);
  const [lightboxIndex, setLightboxIndex] = useState(0);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Message Images State (in-memory only, for displaying during conversation)
  const [messageImages, setMessageImages] = useState<Map<number, AttachedImage[]>>(new Map());

  // Product image cache (barcode/id -> imageUrl)
  const [productImages, setProductImages] = useState<Record<string, string>>({});

  // Product detail modal state
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [selectedRecommendation, setSelectedRecommendation] = useState<ProductRecommendation | undefined>(undefined);

  // ---- Refs ----
  const scrollRef = useRef<HTMLDivElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const initialMessageSent = useRef(false);
  const conversationInitialized = useRef(false);

  const placeholder = PLACEHOLDERS[locale] || PLACEHOLDERS['en'];

  // ---- Smart Scroll ----
  const {
    isAtTop,
    isAtBottom,
    showNewMessage,
    showScrollButtons,
    scrollToTop,
    scrollToBottom,
    scrollToAIResponseStart,
    isUserScrolledUp,
    notifyNewMessage,
  } = useChatScroll(scrollRef);

  // Track isThinking/isTyping transitions for smart scroll
  const prevIsThinkingRef = useRef(false);
  const prevIsTypingRef = useRef(false);
  const justFinishedTyping = useRef(false);

  // When thinking starts (user sent message) -> scroll to bottom
  useEffect(() => {
    if (isThinking && !prevIsThinkingRef.current) {
      scrollToBottom('smooth');
    }
    prevIsThinkingRef.current = isThinking;
  }, [isThinking, scrollToBottom]);

  // When typing starts -> scroll to show AI response start
  // When typing ends -> notify if user scrolled up
  useEffect(() => {
    if (isTyping && !prevIsTypingRef.current) {
      setTimeout(() => scrollToAIResponseStart(), 150);
    }
    if (!isTyping && prevIsTypingRef.current) {
      justFinishedTyping.current = true;
      notifyNewMessage();
    }
    prevIsTypingRef.current = isTyping;
  }, [isTyping, scrollToAIResponseStart, notifyNewMessage]);

  // Product finder (brand+name aware matching, optional product pool override)
  const findProductsByNames = useCallback((productNames: string[], pool?: Product[]): Product[] => {
    if (!productNames || productNames.length === 0) return [];
    const searchIn = pool || products;

    return searchIn.filter(p => {
      if (!p?.name) return false;
      const pName = p.name.toLowerCase().trim();
      const fullName = p.brand ? `${p.brand} ${p.name}`.toLowerCase().trim() : pName;

      return productNames.some(name => {
        if (!name || typeof name !== 'string') return false;
        const searchName = name.toLowerCase().trim();
        return pName === searchName ||
          fullName === searchName ||
          pName.includes(searchName) ||
          searchName.includes(pName) ||
          fullName.includes(searchName) ||
          searchName.includes(fullName);
      });
    });
  }, [products]);

  // Memoized image URL getter
  const getImageUrl = useCallback((product: Product): string => {
    if (productImages[product.id]) {
      return productImages[product.id];
    }
    if (product.imageUrl && !product.imageUrl.includes('placeholder')) {
      return product.imageUrl;
    }
    return DEFAULT_PRODUCT_IMAGE;
  }, [productImages]);

  // ---- Effects ----

  // Load product images when recommendations change
  useEffect(() => {
    const loadProductImages = async () => {
      const newImages: Record<string, string> = { ...productImages };
      let updated = false;

      for (const product of recommendedProducts) {
        if (newImages[product.id]) continue;

        if (product.imageUrl && !product.imageUrl.includes('placeholder')) {
          newImages[product.id] = product.imageUrl;
          updated = true;
          continue;
        }

        try {
          const imageUrl = await getProductImageUrl(product.id);
          if (imageUrl && !imageUrl.includes('placeholder')) {
            newImages[product.id] = imageUrl;
            updated = true;
          }
        } catch (error) {
          console.warn(`Failed to load image for ${product.id}:`, error);
        }
      }

      if (updated) {
        setProductImages(newImages);
      }
    };

    if (recommendedProducts.length > 0) {
      loadProductImages();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [recommendedProducts]);

  // Load images for all product recommendations across all messages (for inline cards)
  const loadAllRecommendationImages = useCallback(async (msgs: ChatMessage[]) => {
    const allProductNames = new Set<string>();
    msgs.forEach(msg => {
      if (msg.productRecommendations) {
        msg.productRecommendations.forEach(rec => allProductNames.add(rec.productName));
      }
    });

    if (allProductNames.size === 0) return;

    const matchedProducts = findProductsByNames(Array.from(allProductNames), products);
    const newImages: Record<string, string> = { ...productImages };
    let updated = false;

    for (const product of matchedProducts) {
      if (newImages[product.id]) continue;
      if (product.imageUrl && !product.imageUrl.includes('placeholder')) {
        newImages[product.id] = product.imageUrl;
        updated = true;
        continue;
      }
      try {
        const imageUrl = await getProductImageUrl(product.id);
        if (imageUrl && !imageUrl.includes('placeholder')) {
          newImages[product.id] = imageUrl;
          updated = true;
        }
      } catch (error) {
        console.warn(`Failed to load image for ${product.id}:`, error);
      }
    }

    if (updated) setProductImages(newImages);
  }, [products, productImages, findProductsByNames]);

  // Load pending images from sessionStorage (from Hero component)
  useEffect(() => {
    if (initialMessage) return;

    const pendingImages = sessionStorage.getItem('pendingChatImages');
    if (pendingImages) {
      try {
        const images = JSON.parse(pendingImages) as Omit<AttachedImage, 'file'>[];
        const attachedImages: AttachedImage[] = images.map(img => ({
          ...img,
          file: new File([], 'placeholder'),
        }));
        setUploadedImages(attachedImages);
        sessionStorage.removeItem('pendingChatImages');
      } catch (error) {
        console.error('Failed to load pending images:', error);
        sessionStorage.removeItem('pendingChatImages');
      }
    }
  }, [initialMessage]);

  // Load skin profile from UserPreferencesContext
  useEffect(() => {
    // skinProfile은 localStorage에서 즉시 로드됨
    if (skinProfile.completedQuiz) {
      // 퀴즈 완료된 프로필이 있으면 consultationState에 반영
      setConsultationState(prev => ({
        ...prev,
        collectedInfo: {
          ...prev.collectedInfo,
          skinType: baumannToConsultationSkinType(skinProfile.baumannType),
          baumannType: skinProfile.baumannType || undefined,
          concerns: skinProfile.concerns,
          allergies: skinProfile.allergies,
        },
        checklist: {
          ...prev.checklist,
          hasSkinType: true,
          hasConcerns: skinProfile.concerns.length > 0,
          hasAllergies: true,
        }
      }));
    }
    // 로그인 불필요 - 프로필 없어도 채팅 가능
    setIsLoadingProfile(false);
  }, [skinProfile]);

  // ChatMessage -> LocalMessage 변환 헬퍼
  const toLocalMessage = useCallback((msg: ChatMessage): chatHistory.LocalMessage => ({
    role: msg.role === 'model' ? 'assistant' : 'user',
    content: msg.text,
    timestamp: new Date(msg.timestamp).toISOString(),
    recommendations: msg.productRecommendations as unknown[] | undefined,
  }), []);

  // LocalMessage[] -> ChatMessage[] 변환 헬퍼
  const fromLocalMessages = useCallback((localMsgs: chatHistory.LocalMessage[]): ChatMessage[] => {
    return localMsgs.map(m => ({
      role: m.role === 'assistant' ? 'model' as const : 'user' as const,
      text: m.content,
      timestamp: new Date(m.timestamp).getTime(),
      ...(m.recommendations && m.recommendations.length > 0 && {
        productRecommendations: m.recommendations as unknown as ChatMessage['productRecommendations'],
      }),
    }));
  }, []);

  // Initialize conversation
  useEffect(() => {
    const initConversation = async () => {
      if (conversationInitialized.current || isLoadingProfile) return;

      conversationInitialized.current = true;

      // Load existing conversation from localStorage
      if (initialConversationId) {
        const localMsgs = chatHistory.getMessages(initialConversationId);
        if (localMsgs.length > 0) {
          const restoredMessages = fromLocalMessages(localMsgs);
          setMessages(restoredMessages);
          setCurrentConversationId(initialConversationId);

          // Restore product recommendations from the last message that has them
          for (let i = restoredMessages.length - 1; i >= 0; i--) {
            const msg = restoredMessages[i];
            if (msg.productRecommendations && msg.productRecommendations.length > 0) {
              setProductRecommendations(msg.productRecommendations);
              setRoutineSummary(msg.routineSummary);
              const productNames = msg.productRecommendations.map(r => r.productName);
              const foundProducts = findProductsByNames(productNames, products);
              if (foundProducts.length > 0) {
                setRecommendedProducts(foundProducts);
              }
              break;
            }
          }

          // Pre-load images for all inline product cards
          loadAllRecommendationImages(restoredMessages);
          setTimeout(() => scrollToBottom('auto'), 100);
          return;
        }
      }

      // If there's an initial message, start conversation
      if (initialMessage) {
        const newConvId = chatHistory.createConversation(initialMessage);
        setCurrentConversationId(newConvId);
        onConversationChange?.(newConvId);
        initialMessageSent.current = true;

        // Check for pending images from Hero/sessionStorage
        let pendingImages: AttachedImage[] = [];
        const pendingImagesStr = sessionStorage.getItem('pendingChatImages');
        if (pendingImagesStr) {
          try {
            const images = JSON.parse(pendingImagesStr) as Omit<AttachedImage, 'file'>[];
            pendingImages = images.map(img => ({
              ...img,
              file: new File([], 'placeholder'),
            }));
            sessionStorage.removeItem('pendingChatImages');
          } catch (e) {
            console.error('Failed to parse pending images:', e);
          }
        }

        const hasImages = pendingImages.length > 0;
        const messageTimestamp = Date.now();
        const userMsg: ChatMessage = {
          role: 'user',
          text: initialMessage,
          timestamp: messageTimestamp,
          hasImage: hasImages
        };
        setMessages([userMsg]);
        chatHistory.addMessage(newConvId, toLocalMessage(userMsg));

        if (hasImages) {
          setMessageImages(prev => new Map(prev).set(messageTimestamp, pendingImages));
        }

        // Send to AI with Agent Loop
        setIsThinking(true);
        try {
          const chatRes = await fetch('/api/chat', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              history: [],
              userMessage: initialMessage,
              locale,
              consultationState,
              images: hasImages ? pendingImages : undefined,
            }),
          });
          if (!chatRes.ok) throw new Error('Chat API error');
          const { response, searchedProducts: searchResults } = await chatRes.json() as {
            response: AgentResponse;
            rawText: string;
            searchedProducts?: Product[];
          };

          const newState = updateConsultationState(consultationState, response);
          setConsultationState(newState);

          const productPool = searchResults && searchResults.length > 0 ? searchResults : products;
          if (response.productRecommendations && response.productRecommendations.length > 0) {
            setProductRecommendations(response.productRecommendations);
            setRoutineSummary(response.routineSummary);
            const productNames = response.productRecommendations.map(r => r.productName);
            const foundProducts = findProductsByNames(productNames, productPool);
            if (foundProducts.length > 0) {
              setRecommendedProducts(foundProducts);
            }
          } else if (response.recommendedProducts && response.recommendedProducts.length > 0) {
            const foundProducts = findProductsByNames(response.recommendedProducts, productPool);
            if (foundProducts.length > 0) {
              setRecommendedProducts(foundProducts);
            }
          }

          const aiMsg: ChatMessage = {
            role: 'model',
            text: response.messageToUser,
            timestamp: Date.now(),
            ...(response.productRecommendations && response.productRecommendations.length > 0 && {
              productRecommendations: response.productRecommendations,
              routineSummary: response.routineSummary,
            }),
          };
          setMessages(prev => [...prev, aiMsg]);
          chatHistory.addMessage(newConvId, toLocalMessage(aiMsg));
        } catch (error) {
          console.error('Chat error:', error);
          setIsThinking(false);
          const errorMsg: ChatMessage = {
            role: 'model',
            text: "I'm sorry, I encountered an error processing your request. Please try sending your message again.",
            timestamp: Date.now(),
          };
          setMessages(prev => [...prev, errorMsg]);
        } finally {
          setIsThinking(false);
        }
        return;
      }

      // No initial message - show welcome
      const welcomeResponse = getWelcomeAgentResponse(locale, consultationState);
      setConsultationState(prev => ({
        ...prev,
        phase: welcomeResponse.currentPhase,
        checklist: welcomeResponse.checklist
      }));

      const welcomeMsg: ChatMessage = {
        role: 'model',
        text: welcomeResponse.messageToUser,
        timestamp: Date.now()
      };
      setMessages([welcomeMsg]);
    };

    initConversation();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [initialConversationId, locale, initialMessage, onConversationChange, products, isLoadingProfile, skinProfile, consultationState]);

  // Smart scroll when messages change (non-typing cases)
  const prevMessageCountRef = useRef(messages.length);
  useEffect(() => {
    const newCount = messages.length;
    const prevCount = prevMessageCountRef.current;
    prevMessageCountRef.current = newCount;

    if (newCount <= prevCount || newCount === 0) return;

    // After typing finished, the final AI message is added -> don't re-scroll
    if (justFinishedTyping.current) {
      justFinishedTyping.current = false;
      if (isUserScrolledUp()) notifyNewMessage();
      return;
    }

    const delta = newCount - prevCount;
    const lastMsg = messages[newCount - 1];

    // Bulk load (conversation switch) -> scroll to bottom immediately
    if (delta > 2) {
      setTimeout(() => scrollToBottom('auto'), 50);
      return;
    }

    // User message -> handled by isThinking effect
    if (lastMsg?.role === 'user') return;

    // AI/system message without typing (welcome, initial message)
    if (!isUserScrolledUp()) {
      setTimeout(() => {
        // For first message (welcome) or short system messages, just scroll to bottom
        if (prevCount === 0 || (lastMsg?.text && lastMsg.text.length < 200)) {
          scrollToBottom('smooth');
        } else {
          scrollToAIResponseStart();
        }
      }, 100);
    } else {
      notifyNewMessage();
    }
  }, [messages, scrollToBottom, scrollToAIResponseStart, isUserScrolledUp, notifyNewMessage]);

  // ---- Typing Effect ----
  const typeMessage = useCallback(async (fullText: string): Promise<void> => {
    if (typingRef.current) return;
    typingRef.current = true;
    setIsTyping(true);
    setTypingMessage('');

    const words = fullText.split(/(\s+)/);
    let currentText = '';

    for (const word of words) {
      if (!typingRef.current) break;
      currentText += word;
      setTypingMessage(currentText);
      await new Promise(resolve => setTimeout(resolve, 35));
    }

    typingRef.current = false;
    setIsTyping(false);
    setTypingMessage('');
  }, []);

  // ---- Handlers ----

  const handleSendMessage = async (messageText: string) => {
    const hasImages = uploadedImages.length > 0;
    if (!messageText.trim() && !hasImages) return;

    const imagesToSend = [...uploadedImages];
    setUploadedImages([]);

    const finalMessage = messageText.trim() || (hasImages ? 'Please identify this product.' : '');

    const messageTimestamp = Date.now();
    const userMsg: ChatMessage = {
      role: 'user',
      text: finalMessage,
      timestamp: messageTimestamp,
      hasImage: hasImages
    };
    setMessages(prev => [...prev, userMsg]);
    setInputValue('');
    setIsThinking(true);

    if (hasImages) {
      setMessageImages(prev => new Map(prev).set(messageTimestamp, imagesToSend));
    }

    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
    }

    let convId = currentConversationId;
    if (!convId) {
      convId = chatHistory.createConversation(messageText);
      setCurrentConversationId(convId);
      onConversationChange?.(convId);

      // 웰컴 메시지도 함께 저장
      const welcomeMsg = messages[0];
      if (welcomeMsg) {
        chatHistory.addMessage(convId, toLocalMessage(welcomeMsg));
      }
    }

    chatHistory.addMessage(convId, toLocalMessage(userMsg));

    try {
      const history = messages.map(m => ({ role: m.role, text: m.text }));

      const chatRes = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          history,
          userMessage: finalMessage,
          locale,
          consultationState,
          images: imagesToSend.length > 0 ? imagesToSend : undefined,
        }),
      });
      if (!chatRes.ok) throw new Error('Chat API error');
      const { response, searchedProducts: searchResults } = await chatRes.json() as {
        response: AgentResponse;
        rawText: string;
        searchedProducts?: Product[];
      };

      const newState = updateConsultationState(consultationState, response);
      setConsultationState(newState);

      const productPool = searchResults && searchResults.length > 0 ? searchResults : products;
      if (response.productRecommendations && response.productRecommendations.length > 0) {
        setProductRecommendations(response.productRecommendations);
        setRoutineSummary(response.routineSummary);

        const productNames = response.productRecommendations.map(r => r.productName);
        const foundProducts = findProductsByNames(productNames, productPool);
        if (foundProducts.length > 0) {
          setRecommendedProducts(foundProducts);
        }
      } else if (response.recommendedProducts && response.recommendedProducts.length > 0) {
        const foundProducts = findProductsByNames(response.recommendedProducts, productPool);
        if (foundProducts.length > 0) {
          setRecommendedProducts(foundProducts);
          setProductRecommendations([]);
          setRoutineSummary(undefined);
        }
      }

      setIsThinking(false);
      await typeMessage(response.messageToUser);

      const aiMsg: ChatMessage = {
        role: 'model',
        text: response.messageToUser,
        timestamp: Date.now(),
        ...(response.productRecommendations && response.productRecommendations.length > 0 && {
          productRecommendations: response.productRecommendations,
          routineSummary: response.routineSummary,
        }),
      };
      setMessages(prev => [...prev, aiMsg]);
      chatHistory.addMessage(convId, toLocalMessage(aiMsg));

    } catch (error) {
      console.error('Chat error:', error);
      setIsThinking(false);
      const errorMsg: ChatMessage = {
        role: 'model',
        text: "I'm sorry, something went wrong. Please try sending your message again. If the problem persists, try refreshing the page.",
        timestamp: Date.now(),
      };
      setMessages(prev => [...prev, errorMsg]);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    handleSendMessage(inputValue);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage(inputValue);
    }
  };

  const handleTextareaChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setInputValue(e.target.value);
    e.target.style.height = 'auto';
    const maxHeight = Math.min(window.innerHeight * 0.5, 500);
    e.target.style.height = Math.min(e.target.scrollHeight, maxHeight) + 'px';
  };

  // Open lightbox
  const openLightbox = useCallback((images: AttachedImage[], index: number = 0) => {
    setLightboxImages(images);
    setLightboxIndex(index);
  }, []);

  // Close lightbox
  const closeLightbox = useCallback(() => {
    setLightboxImages(null);
  }, []);

  const handleViewProductInternal = useCallback((product: Product) => {
    const pName = product.name?.toLowerCase().trim() || '';

    // Search latest state first (most likely match)
    let rec = productRecommendations.find(r => {
      const rName = r.productName.toLowerCase().trim();
      return rName === pName || pName.includes(rName) || rName.includes(pName);
    });

    // If not found, search all messages' productRecommendations (for inline cards)
    if (!rec) {
      for (let i = messages.length - 1; i >= 0; i--) {
        const msg = messages[i];
        if (msg.productRecommendations) {
          rec = msg.productRecommendations.find(r => {
            const rName = r.productName.toLowerCase().trim();
            return rName === pName || pName.includes(rName) || rName.includes(pName);
          });
          if (rec) break;
        }
      }
    }

    setSelectedProduct(product);
    setSelectedRecommendation(rec);
  }, [productRecommendations, messages]);

  const handleNewConversation = () => {
    conversationInitialized.current = false;
    initialMessageSent.current = false;
    setCurrentConversationId(undefined);
    setMessages([]);
    setRecommendedProducts([]);
    setProductRecommendations([]);
    setRoutineSummary(undefined);
    setIsSidebarOpen(false);

    onConversationChange?.(null);

    // 프로필이 없어도 채팅 가능 (프로필 있으면 개인화된 웰컴)
    const stateWithProfile: ConsultationState = {
      ...initialConsultationState,
      ...(hasCompletedQuiz && {
        collectedInfo: {
          ...initialConsultationState.collectedInfo,
          skinType: baumannToConsultationSkinType(skinProfile.baumannType),
          baumannType: skinProfile.baumannType || undefined,
          concerns: skinProfile.concerns,
          allergies: skinProfile.allergies,
        },
        checklist: {
          ...initialConsultationState.checklist,
          hasSkinType: true,
          hasConcerns: skinProfile.concerns.length > 0,
          hasAllergies: true,
        }
      }),
    };

    // Pass profile-aware state to get personalized welcome
    const welcomeResponse = getWelcomeAgentResponse(locale, stateWithProfile);

    setConsultationState({
      ...stateWithProfile,
      phase: welcomeResponse.currentPhase,
      checklist: {
        ...welcomeResponse.checklist,
        ...(hasCompletedQuiz && {
          hasSkinType: true,
          hasConcerns: skinProfile.concerns.length > 0,
          hasAllergies: true,
        }),
      }
    });

    const welcomeMsg: ChatMessage = {
      role: 'model',
      text: welcomeResponse.messageToUser,
      timestamp: Date.now()
    };
    setMessages([welcomeMsg]);
  };

  const handleSelectConversation = (convId: string) => {
    const localMsgs = chatHistory.getMessages(convId);
    if (localMsgs.length > 0) {
      const restoredMessages = fromLocalMessages(localMsgs);
      setMessages(restoredMessages);
      setCurrentConversationId(convId);

      // Restore product recommendations from the last message that has them
      let restored = false;
      for (let i = restoredMessages.length - 1; i >= 0; i--) {
        const msg = restoredMessages[i];
        if (msg.productRecommendations && msg.productRecommendations.length > 0) {
          setProductRecommendations(msg.productRecommendations);
          setRoutineSummary(msg.routineSummary);
          const productNames = msg.productRecommendations.map(r => r.productName);
          const foundProducts = findProductsByNames(productNames, products);
          if (foundProducts.length > 0) {
            setRecommendedProducts(foundProducts);
          }
          restored = true;
          break;
        }
      }
      if (!restored) {
        setRecommendedProducts([]);
        setProductRecommendations([]);
        setRoutineSummary(undefined);
      }

      // Pre-load images for all inline product cards
      loadAllRecommendationImages(restoredMessages);

      setIsSidebarOpen(false);
      onConversationChange?.(convId);
      setTimeout(() => scrollToBottom('auto'), 100);
    }
  };

  const formatTime = useCallback((timestamp: number) => {
    return new Date(timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  }, []);

  const handleCopyMessage = async (text: string, idx: number) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedMessageIdx(idx);
      setTimeout(() => setCopiedMessageIdx(null), 2000);
    } catch (err) {
      console.error('Failed to copy:', err);
    }
  };

  const handleShareMessage = async (text: string) => {
    if (navigator.share) {
      try {
        await navigator.share({ title: 'KOCO Beauty Advice', text });
      } catch {
        console.log('Share cancelled');
      }
    } else {
      handleCopyMessage(text, -1);
    }
  };

  // Simple markdown renderer for **bold** text
  const renderMarkdown = useCallback((text: string) => {
    const parts: (string | React.ReactElement)[] = [];
    let keyIndex = 0;
    const boldRegex = /\*\*([^*]+)\*\*/g;
    let lastIndex = 0;
    let match;

    while ((match = boldRegex.exec(text)) !== null) {
      if (match.index > lastIndex) {
        parts.push(text.slice(lastIndex, match.index));
      }
      parts.push(
        <strong key={`bold-${keyIndex++}`} className="font-semibold">
          {match[1]}
        </strong>
      );
      lastIndex = match.index + match[0].length;
    }

    if (lastIndex < text.length) {
      parts.push(text.slice(lastIndex));
    }

    return parts.length > 0 ? parts : text;
  }, []);

  // 카트 관련 no-op (카트 기능 제거됨, 하위 컴포넌트 props 호환용)
  const emptyCartItems = useMemo(() => [] as never[], []);
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const noopAddToCart = useCallback((_product?: unknown, _quantity?: unknown) => {}, []);

  // ---- Render ----

  return (
    <div className="h-screen bg-background overflow-hidden">
      {/* Sidebar */}
      <ChatSidebar
        isOpen={isSidebarOpen}
        onClose={() => setIsSidebarOpen(false)}
        currentConversationId={currentConversationId}
        onSelectConversation={handleSelectConversation}
        onNewConversation={handleNewConversation}
        cartItems={emptyCartItems}
        onViewCart={() => setIsSidebarOpen(false)}
        onCheckout={() => {
          setIsSidebarOpen(false);
          onCheckout();
        }}
      />

      {/* Main Chat Area */}
      <main className={`flex flex-col h-full relative transition-[margin] duration-300 ease-out ${isSidebarOpen ? 'md:ml-80' : 'md:ml-0'}`}>
        {/* Header */}
        <ChatHeader
          isSidebarOpen={isSidebarOpen}
          onToggleSidebar={() => setIsSidebarOpen(!isSidebarOpen)}
          consultationPhase={consultationState.phase}
          cartItems={emptyCartItems}
          cartTotal={0}
          onCheckout={onCheckout}
        />

        {/* Chat Stream + Scroll Controls */}
        <div className="flex-1 relative min-h-0 flex flex-col">
          <ChatMessageList
            ref={scrollRef}
            messages={messages}
            isLoadingProfile={isLoadingProfile}
            isThinking={isThinking}
            isTyping={isTyping}
            typingMessage={typingMessage}
            isRTL={isRTL}
            copiedMessageIdx={copiedMessageIdx}
            messageImages={messageImages}
            products={products}
            productImages={productImages}
            onViewProduct={handleViewProductInternal}
            onAddToCart={noopAddToCart}
            renderMarkdown={renderMarkdown}
            formatTime={formatTime}
            onCopyMessage={handleCopyMessage}
            onShareMessage={handleShareMessage}
            onOpenLightbox={openLightbox}
          >
            <ChatProductCards
              recommendedProducts={[]}
              productRecommendations={[]}
              routineSummary={undefined}
              products={products}
              productImages={productImages}
              cartItems={emptyCartItems}
              cartTotal={0}
              isThinking={isThinking}
              isTyping={isTyping}
              getImageUrl={getImageUrl}
              onViewProduct={handleViewProductInternal}
              onAddToCart={noopAddToCart}
              onCheckout={onCheckout}
            />
          </ChatMessageList>

          {/* Scroll Navigation Arrows */}
          <div
            className={`absolute z-10 flex flex-col gap-2 transition-opacity duration-200
              ${showScrollButtons ? 'opacity-100' : 'opacity-0 pointer-events-none'}
              ${isRTL ? 'left-3 md:left-6' : 'right-3 md:right-6'} bottom-4`}
          >
            {/* New message notification - bouncing arrow */}
            {showNewMessage && (
              <button
                onClick={() => scrollToBottom()}
                className="w-10 h-10 rounded-full bg-primary text-white shadow-lg
                  flex items-center justify-center animate-bounce
                  hover:bg-primary-hover transition-colors"
                aria-label="New message"
              >
                <span className="material-symbols-outlined text-xl">arrow_downward</span>
              </button>
            )}

            {/* Up arrow */}
            {!isAtTop && !showNewMessage && (
              <button
                onClick={scrollToTop}
                className="w-9 h-9 rounded-full bg-card/90 border border-border text-muted shadow-md
                  flex items-center justify-center hover:bg-surface hover:text-primary transition-colors"
                aria-label="Scroll to top"
              >
                <span className="material-symbols-outlined text-lg">arrow_upward</span>
              </button>
            )}

            {/* Down arrow */}
            {!isAtBottom && !showNewMessage && (
              <button
                onClick={() => scrollToBottom()}
                className="w-9 h-9 rounded-full bg-card/90 border border-border text-muted shadow-md
                  flex items-center justify-center hover:bg-surface hover:text-primary transition-colors"
                aria-label="Scroll to bottom"
              >
                <span className="material-symbols-outlined text-lg">arrow_downward</span>
              </button>
            )}
          </div>
        </div>

        {/* Input Area */}
        {!isLoadingProfile && (
          <ChatInputArea
            inputValue={inputValue}
            isThinking={isThinking}
            isRTL={isRTL}
            placeholder={placeholder}
            uploadedImages={uploadedImages}
            isDraggingOnInput={isDraggingOnInput}
            textareaRef={textareaRef}
            fileInputRef={fileInputRef}
            onInputChange={handleTextareaChange}
            onKeyPress={handleKeyPress}
            onSubmit={handleSubmit}
            onImagesChange={setUploadedImages}
            onSetDragging={setIsDraggingOnInput}
            onOpenLightbox={openLightbox}
          />
        )}
      </main>

      {/* Image Lightbox */}
      {lightboxImages && (
        <ImageLightbox
          images={lightboxImages}
          initialIndex={lightboxIndex}
          onClose={closeLightbox}
        />
      )}

      {/* Product Detail Modal - 정보 표시 전용, 카트 액션은 no-op */}
      {selectedProduct && (
        <ProductDetailModal
          product={selectedProduct}
          recommendation={selectedRecommendation}
          imageUrl={productImages[selectedProduct.id] || selectedProduct.imageUrl}
          onClose={() => {
            setSelectedProduct(null);
            setSelectedRecommendation(undefined);
          }}
          onAddToCart={noopAddToCart}
        />
      )}
    </div>
  );
};

export default ChatView;
