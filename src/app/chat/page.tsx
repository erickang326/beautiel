'use client';

/**
 * Chat Page - AI Skincare Consultant
 * 로그인 없이 사용 가능
 */

import { useSearchParams, useRouter } from 'next/navigation';
import { Suspense, useEffect, useState } from 'react';
import { ChatView } from '@/components/chat';
import { Product } from '@/types/product';
import { getDisplayedProducts } from '@/services/unifiedProductService';

function ChatContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const [products, setProducts] = useState<Product[]>([]);
  const [isLoadingProducts, setIsLoadingProducts] = useState(true);

  const initialMessage = searchParams.get('message') || undefined;
  // Support both 'id' (from MyPage) and 'conversationId' parameters
  // If initialMessage exists, ignore conversationId (start fresh conversation)
  const conversationId = initialMessage
    ? undefined
    : (searchParams.get('id') || searchParams.get('conversationId') || undefined);

  useEffect(() => {
    const loadProducts = async () => {
      try {
        const displayed = await getDisplayedProducts();
        // DisplayProduct → Product 변환
        const mapped: Product[] = displayed.map(p => ({
          id: p.barcode,
          name: p.name,
          price: p.price,
          category: (p.category || 'Other') as any,
          description: p.koreanName || p.description || '',
          imageUrl: p.imageUrl,
          tagline: p.brand || 'K-Beauty',
          features: p.features || [],
          ingredients: p.ingredients ? p.ingredients.split(',').map(s => s.trim()) : [],
          suitableFor: p.suitableFor || [],
          brand: p.brand,
          stockQuantity: p.stockQuantity,
          status: p.status,
          source: p.productSource,
          priceRange: p.priceRange,
          createdAt: new Date(),
          updatedAt: new Date(),
        }));
        setProducts(mapped);
      } catch (err) {
        console.error('Failed to load products:', err);
      }
      setIsLoadingProducts(false);
    };
    loadProducts();
  }, []);

  const handleBack = () => {
    router.push('/');
  };

  const handleCheckout = () => {
    router.push('/shop');
  };

  const handleConversationChange = (newConversationId: string | null) => {
    // Update URL without navigation
    const url = new URL(window.location.href);

    if (newConversationId === null) {
      // New chat - clear all parameters
      url.searchParams.delete('message');
      url.searchParams.delete('id');
      url.searchParams.delete('conversationId');
    } else {
      // Update conversation ID, remove message param
      url.searchParams.delete('message');
      url.searchParams.set('conversationId', newConversationId);
    }

    window.history.replaceState({}, '', url.toString());
  };

  if (isLoadingProducts) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="flex flex-col items-center gap-4">
          <div className="w-12 h-12 border-4 border-[#f4258c]/20 border-t-[#f4258c] rounded-full animate-spin" />
          <p className="text-muted">Loading...</p>
        </div>
      </div>
    );
  }

  return (
    <ChatView
      products={products}
      initialMessage={initialMessage}
      conversationId={conversationId}
      onBack={handleBack}
      onCheckout={handleCheckout}
      onConversationChange={handleConversationChange}
    />
  );
}

export default function ChatPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="w-12 h-12 border-4 border-[#f4258c]/20 border-t-[#f4258c] rounded-full animate-spin" />
      </div>
    }>
      <ChatContent />
    </Suspense>
  );
}
