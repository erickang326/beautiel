'use client';

import { useState, useRef, useEffect } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import { ChatView } from '@/components/chat';
import { getDisplayedProducts } from '@/services/unifiedProductService';
import { Product } from '@/types/product';

/**
 * ChatWidget - Floating chat button and popup window
 * Reuses ChatView but in a popup overlay
 */
export default function ChatWidget() {
    const [isOpen, setIsOpen] = useState(false);
    const [products, setProducts] = useState<Product[]>([]);
    const widgetRef = useRef<HTMLDivElement>(null);
    const router = useRouter();
    const pathname = usePathname();

    const toggleChat = () => {
        setIsOpen(prev => !prev);
    };

    // Load products for ChatView context
    useEffect(() => {
        const loadProducts = async () => {
            try {
                const unifiedData = await getDisplayedProducts();
                // Map DisplayProduct to Product
                const mappedProducts: Product[] = unifiedData.map(p => ({
                    id: p.barcode,
                    name: p.name,
                    price: p.price,
                    category: (p.category || 'Other') as any,
                    description: p.koreanName || p.description || '',
                    imageUrl: p.imageUrl,
                    tagline: p.brand || 'K-Beauty',
                    features: [],
                    ingredients: p.ingredients ? p.ingredients.split(',') : [],
                    suitableFor: [],
                    brand: p.brand,
                    stockQuantity: p.stockQuantity,
                    status: p.status,
                    source: p.productSource,
                    priceRange: p.priceRange,
                    createdAt: new Date(),
                    updatedAt: new Date()
                }));
                // Only set products if we have them
                if (mappedProducts.length > 0) {
                    setProducts(mappedProducts);
                }
            } catch (err) {
                console.error('Failed to load products for chat:', err);
            }
        };

        if (isOpen && products.length === 0) {
            loadProducts();
        }
    }, [isOpen]); // Only load when opened

    // Close when clicking outside on desktop
    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (widgetRef.current && !widgetRef.current.contains(event.target as Node) && isOpen) {
                // Only close on desktop to avoid closing by mistake on mobile touch
                if (window.innerWidth >= 768) {
                    setIsOpen(false);
                }
            }
        };

        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, [isOpen]);

    // Only show on /shop pages
    if (!pathname?.startsWith('/shop')) return null;

    return (
        <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end pointer-events-none" ref={widgetRef}>

            {/* Chat Popup Window */}
            {isOpen && (
                <div className={`
          pointer-events-auto shadow-2xl bg-card
          transition-all duration-300 ease-in-out origin-bottom-right overflow-hidden
          
          /* Mobile: Full Screen */
          fixed inset-0 w-full h-full md:static md:w-[400px] md:h-[600px] md:rounded-2xl md:mb-4
          flex flex-col border border-gray-100
        `}>
                    {/* Header */}
                    <div className="flex items-center justify-between px-4 py-3 bg-[#1c0d14] text-white shrink-0 z-20">
                        <div className="flex items-center gap-2">
                            <span className="material-symbols-outlined text-pink-400">smart_toy</span>
                            <span className="font-bold text-sm">KOCO AI Assistant</span>
                        </div>
                        <button
                            onClick={toggleChat}
                            className="p-1 rounded-full hover:bg-white/10 transition-colors"
                        >
                            <span className="material-symbols-outlined text-xl">close</span>
                        </button>
                    </div>

                    {/* Chat Content - Wrapping ChatView */}
                    {/* We hide the internal Sidebar (aside) and Header (header) of ChatView to fit the widget */}
                    <div className="flex-1 overflow-hidden relative bg-[#fff8f5] [&>div]:h-full [&>div]:!p-0 [&_aside]:!hidden [&_header]:!hidden">
                        <ChatView
                            products={products}
                            onBack={toggleChat}
                            onCheckout={() => {
                                router.push('/cart');
                            }}
                        />
                    </div>
                </div>
            )}

            {/* Floating Button */}
            <button
                onClick={toggleChat}
                className={`
          pointer-events-auto
          flex items-center gap-2 pl-4 pr-5 py-3 
          bg-[#1c0d14] text-white rounded-full shadow-lg 
          hover:shadow-xl hover:scale-105 active:scale-95
          transition-all duration-300 animate-bounce-subtle
          ${isOpen ? 'bg-pink-600' : ''}
        `}
            >
                <span className="material-symbols-outlined text-pink-400 text-2xl">
                    {isOpen ? 'chat_bubble' : 'smart_toy'}
                </span>
                <span className="font-bold">
                    {isOpen ? 'Close Chat' : 'Ask KOCO'}
                </span>
            </button>

        </div>
    );
}
