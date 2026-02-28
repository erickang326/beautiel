'use client';

/**
 * Beautiel Home Page - 상담 중심 랜딩 페이지
 * AI 스킨케어 상담 플랫폼의 메인 랜딩 페이지
 */

import { useRouter } from 'next/navigation';
import { Navbar, Footer } from '@/components/layout';
import Hero from '@/components/Hero';
import { AttachedImage } from '@/types';

export default function Home() {
  const router = useRouter();

  // Hero에서 사용자가 메시지를 입력하면 /chat 페이지로 이동
  const handleStartChat = (message: string, images?: AttachedImage[]) => {
    // 이미지가 있으면 sessionStorage에 저장 (/chat 페이지에서 사용)
    if (images && images.length > 0) {
      const serializedImages = images.map(img => ({
        id: img.id,
        previewUrl: img.previewUrl,
        base64: img.base64,
        mimeType: img.mimeType,
      }));
      sessionStorage.setItem('pendingChatImages', JSON.stringify(serializedImages));
    } else {
      sessionStorage.removeItem('pendingChatImages');
    }

    const encodedMessage = encodeURIComponent(message);
    router.push(`/chat?message=${encodedMessage}`);
  };

  return (
    <div className="min-h-screen flex flex-col">
      {/* 네비게이션 */}
      <Navbar />

      {/* 메인 콘텐츠 */}
      <main className="flex-1">
        {/* 히어로 섹션 - AI 상담 입력 */}
        <Hero onStartChat={handleStartChat} />

        {/* How It Works 섹션 - 3단계 안내 */}
        <section className="w-full py-20 bg-background">
          <div className="max-w-5xl mx-auto px-6">
            <div className="text-center mb-14">
              <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">
                How It Works
              </h2>
              <p className="text-muted max-w-xl mx-auto text-lg">
                Get your personalized K-Beauty routine in 3 simple steps.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {/* Step 1: Take Quiz */}
              <div className="relative text-center p-8 rounded-2xl bg-card border border-border/50 shadow-sm hover:shadow-md transition-shadow">
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 w-8 h-8 rounded-full bg-primary text-white text-sm font-bold flex items-center justify-center shadow-md">
                  1
                </div>
                <div className="w-16 h-16 mx-auto mb-5 rounded-2xl bg-surface flex items-center justify-center">
                  <span className="material-symbols-outlined text-3xl text-primary">quiz</span>
                </div>
                <h3 className="text-lg font-bold text-foreground mb-3">Take the Skin Quiz</h3>
                <p className="text-sm text-muted leading-relaxed">
                  Answer a few quick questions about your skin type, concerns, and goals. It only takes 2 minutes.
                </p>
              </div>

              {/* Step 2: Chat with AI */}
              <div className="relative text-center p-8 rounded-2xl bg-card border border-border/50 shadow-sm hover:shadow-md transition-shadow">
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 w-8 h-8 rounded-full bg-primary text-white text-sm font-bold flex items-center justify-center shadow-md">
                  2
                </div>
                <div className="w-16 h-16 mx-auto mb-5 rounded-2xl bg-surface flex items-center justify-center">
                  <span className="material-symbols-outlined text-3xl text-primary">smart_toy</span>
                </div>
                <h3 className="text-lg font-bold text-foreground mb-3">Chat with AI Consultant</h3>
                <p className="text-sm text-muted leading-relaxed">
                  Our AI skincare expert, KOCO, analyzes your skin profile and recommends products tailored just for you.
                </p>
              </div>

              {/* Step 3: Get Routine */}
              <div className="relative text-center p-8 rounded-2xl bg-card border border-border/50 shadow-sm hover:shadow-md transition-shadow">
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 w-8 h-8 rounded-full bg-primary text-white text-sm font-bold flex items-center justify-center shadow-md">
                  3
                </div>
                <div className="w-16 h-16 mx-auto mb-5 rounded-2xl bg-surface flex items-center justify-center">
                  <span className="material-symbols-outlined text-3xl text-primary">spa</span>
                </div>
                <h3 className="text-lg font-bold text-foreground mb-3">Get Your Routine</h3>
                <p className="text-sm text-muted leading-relaxed">
                  Receive a complete step-by-step Korean skincare routine with product recommendations you can trust.
                </p>
              </div>
            </div>

            {/* CTA 버튼 */}
            <div className="text-center mt-12">
              <button
                onClick={() => router.push('/quiz')}
                className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-primary text-white font-semibold text-lg hover:bg-primary-hover transition-colors shadow-lg hover:shadow-xl active:scale-[0.98]"
              >
                <span className="material-symbols-outlined text-xl">arrow_forward</span>
                Start Your Skin Quiz
              </button>
            </div>
          </div>
        </section>

        {/* Why K-Beauty 섹션 */}
        <section className="w-full py-20 bg-card border-t border-border/30">
          <div className="max-w-5xl mx-auto px-6">
            <div className="text-center mb-14">
              <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">
                Why K-Beauty?
              </h2>
              <p className="text-muted max-w-2xl mx-auto text-lg">
                Korean skincare isn&apos;t just a trend — it&apos;s a philosophy built on science, layering, and self-care rituals perfected over decades.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {/* Innovation */}
              <div className="p-6 rounded-2xl bg-background border border-border/40 hover:border-primary/30 transition-colors">
                <div className="w-12 h-12 mb-4 rounded-xl bg-surface flex items-center justify-center">
                  <span className="material-symbols-outlined text-2xl text-primary">science</span>
                </div>
                <h3 className="text-base font-bold text-foreground mb-2">Innovation First</h3>
                <p className="text-sm text-muted leading-relaxed">
                  Korea invests more in skincare R&D than any other country. Ingredients like snail mucin and centella were pioneered here.
                </p>
              </div>

              {/* Layering Philosophy */}
              <div className="p-6 rounded-2xl bg-background border border-border/40 hover:border-primary/30 transition-colors">
                <div className="w-12 h-12 mb-4 rounded-xl bg-surface flex items-center justify-center">
                  <span className="material-symbols-outlined text-2xl text-primary">layers</span>
                </div>
                <h3 className="text-base font-bold text-foreground mb-2">The Layering Method</h3>
                <p className="text-sm text-muted leading-relaxed">
                  The multi-step routine ensures each product works synergistically — cleanse, tone, treat, moisturize, and protect.
                </p>
              </div>

              {/* Gentle Formulas */}
              <div className="p-6 rounded-2xl bg-background border border-border/40 hover:border-primary/30 transition-colors">
                <div className="w-12 h-12 mb-4 rounded-xl bg-surface flex items-center justify-center">
                  <span className="material-symbols-outlined text-2xl text-primary">eco</span>
                </div>
                <h3 className="text-base font-bold text-foreground mb-2">Gentle Yet Effective</h3>
                <p className="text-sm text-muted leading-relaxed">
                  K-Beauty focuses on nourishing the skin barrier rather than stripping it. Gentle formulas deliver real, lasting results.
                </p>
              </div>

              {/* Affordable Quality */}
              <div className="p-6 rounded-2xl bg-background border border-border/40 hover:border-primary/30 transition-colors">
                <div className="w-12 h-12 mb-4 rounded-xl bg-surface flex items-center justify-center">
                  <span className="material-symbols-outlined text-2xl text-primary">diamond</span>
                </div>
                <h3 className="text-base font-bold text-foreground mb-2">Premium, Not Pricey</h3>
                <p className="text-sm text-muted leading-relaxed">
                  High-quality ingredients and advanced formulations at a fraction of Western luxury brand prices.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* AdSense 광고 영역 (비활성화 상태)
        <div
          className="w-full max-w-5xl mx-auto px-6 py-8"
          data-ad-slot="beautiel-home-bottom"
          data-ad-format="auto"
          data-full-width-responsive="true"
        >
          Google AdSense 광고가 여기에 표시됩니다
        </div>
        */}
      </main>

      {/* 푸터 */}
      <Footer />
    </div>
  );
}
