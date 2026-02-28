'use client';

/**
 * 명동마트 Hero Section Component - Pink Theme
 * With image attachment support
 */

import React, { useState, useCallback, ClipboardEvent, DragEvent } from 'react';
import { useLocale } from '@/contexts/LocaleContext';
import { CHATBOT_NAME } from '@/config/constants';
import { AttachedImage } from '@/types';
import { ImageUploader, processImageFile } from '@/components/chat/ImageUploader';
import { ImageLightbox } from '@/components/chat/ImageLightbox';

interface HeroProps {
  onStartChat: (message: string, images?: AttachedImage[]) => void;
}

// Multilingual placeholders - more conversational
const PLACEHOLDERS: Record<string, string> = {
  'en': 'Tell me about your skin concerns...',
  'zh-CN': '告诉我你的皮肤问题...',
  'ja': 'あなたの肌の悩みを教えてください...',
  'fr': 'Parlez-moi de vos problèmes de peau...',
  'es': 'Cuéntame sobre tus problemas de piel...',
  'ar': 'أخبرني عن مشاكل بشرتك...',
  'ru': 'Расскажите о проблемах вашей кожи...',
};

// Example questions - focused on personal skin concerns
const EXAMPLE_QUESTIONS: Record<string, string[]> = {
  'en': [
    "I have oily skin with acne, what should I use?",
    "How do I get glass skin?",
    "My skin feels dry and tight after cleansing",
    "What's a good routine for sensitive skin?",
  ],
  'zh-CN': [
    "油性皮肤长痘痘该怎么办？",
    "如何获得水光肌？",
    "洗完脸后皮肤干燥紧绷",
    "敏感肌适合什么护肤程序？",
  ],
  'ja': [
    "脂性肌でニキビができやすいです",
    "ガラス肌になるには？",
    "洗顔後に肌が乾燥してつっぱる",
    "敏感肌向けのルーティンは？",
  ],
  'fr': [
    "J'ai la peau grasse avec de l'acné",
    "Comment obtenir une peau de verre?",
    "Ma peau est sèche après le nettoyage",
    "Routine pour peau sensible?",
  ],
  'es': [
    "Tengo piel grasa con acné",
    "¿Cómo conseguir glass skin?",
    "Mi piel se siente seca después de limpiar",
    "¿Rutina para piel sensible?",
  ],
  'ar': [
    "بشرتي دهنية مع حب الشباب",
    "كيف أحصل على بشرة زجاجية؟",
    "بشرتي جافة بعد التنظيف",
    "روتين للبشرة الحساسة؟",
  ],
  'ru': [
    "У меня жирная кожа с акне",
    "Как добиться стеклянной кожи?",
    "Кожа сухая после умывания",
    "Рутина для чувствительной кожи?",
  ],
};

const Hero: React.FC<HeroProps> = ({ onStartChat }) => {
  const { locale, isRTL } = useLocale();
  const [inputValue, setInputValue] = useState('');
  const [uploadedImages, setUploadedImages] = useState<AttachedImage[]>([]);
  const [isDraggingOnInput, setIsDraggingOnInput] = useState(false);
  const [lightboxImages, setLightboxImages] = useState<AttachedImage[] | null>(null);
  const [lightboxIndex, setLightboxIndex] = useState(0);
  const MAX_IMAGES = 3;

  const placeholder = PLACEHOLDERS[locale] || PLACEHOLDERS['en'];
  const questions = EXAMPLE_QUESTIONS[locale] || EXAMPLE_QUESTIONS['en'];

  // Handle paste event for clipboard images
  const handlePaste = useCallback(async (e: ClipboardEvent<HTMLInputElement>) => {
    const items = e.clipboardData?.items;
    if (!items) return;

    const imageItems = Array.from(items).filter(item => item.type.startsWith('image/'));
    if (imageItems.length === 0) return;

    e.preventDefault();

    const remainingSlots = MAX_IMAGES - uploadedImages.length;
    if (remainingSlots <= 0) return;

    for (const item of imageItems.slice(0, remainingSlots)) {
      const file = item.getAsFile();
      if (file) {
        const processed = await processImageFile(file);
        if (processed) {
          setUploadedImages(prev => [...prev.slice(0, MAX_IMAGES - 1), processed]);
        }
      }
    }
  }, [uploadedImages.length]);

  // Handle drag over on input
  const handleInputDragOver = useCallback((e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.dataTransfer.types.includes('Files')) {
      setIsDraggingOnInput(true);
    }
  }, []);

  // Handle drag leave on input
  const handleInputDragLeave = useCallback((e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDraggingOnInput(false);
  }, []);

  // Handle drop on input
  const handleInputDrop = useCallback(async (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDraggingOnInput(false);

    const files = Array.from(e.dataTransfer.files).filter(f => f.type.startsWith('image/'));
    if (files.length === 0) return;

    const remainingSlots = MAX_IMAGES - uploadedImages.length;
    if (remainingSlots <= 0) return;

    for (const file of files.slice(0, remainingSlots)) {
      const processed = await processImageFile(file);
      if (processed) {
        setUploadedImages(prev => [...prev.slice(0, MAX_IMAGES - 1), processed]);
      }
    }
  }, [uploadedImages.length]);

  // Open lightbox
  const openLightbox = useCallback((images: AttachedImage[], index: number) => {
    setLightboxImages(images);
    setLightboxIndex(index);
  }, []);

  // Close lightbox
  const closeLightbox = useCallback(() => {
    setLightboxImages(null);
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (inputValue.trim() || uploadedImages.length > 0) {
      onStartChat(inputValue.trim(), uploadedImages.length > 0 ? uploadedImages : undefined);
      setInputValue('');
      setUploadedImages([]);
    }
  };

  return (
    <div className="w-full">
      {/* Hero Section */}
      <section className="relative min-h-[80vh] flex items-center justify-center px-4 py-16 lg:py-24 bg-gradient-to-b from-background to-card">
        {/* Background decoration */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-20 right-[10%] w-72 h-72 bg-[#f4258c]/20 rounded-full blur-3xl" />
          <div className="absolute bottom-20 left-[10%] w-96 h-96 bg-pink-200/20 rounded-full blur-3xl" />
        </div>

        <div className="relative z-10 w-full max-w-4xl mx-auto text-center px-2">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 mb-8 rounded-full bg-card border border-border shadow-sm">
            <span className="material-symbols-outlined text-primary text-lg">verified</span>
            <span className="text-sm font-medium text-foreground">
              Authentic K-Beauty from Seoul
            </span>
          </div>

          {/* Main Heading */}
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-foreground leading-tight mb-6">
            Your skin is unique.
            <br />
            <span className="text-primary">Your routine should be too.</span>
          </h1>

          {/* Subheading */}
          <p className="text-lg sm:text-xl text-muted max-w-xl mx-auto mb-10 leading-relaxed">
            Stop guessing. Tell {CHATBOT_NAME} your skin concerns, and get a personalized Korean skincare routine—curated by experts, shipped directly from Korea.
          </p>

          {/* Input Box with Image Upload */}
          <form onSubmit={handleSubmit} className="w-full max-w-3xl mx-auto mb-8">
            {/* Image Previews (above input) */}
            {uploadedImages.length > 0 && (
              <div className="flex flex-wrap gap-2 mb-3 justify-center">
                {uploadedImages.map((image, idx) => (
                  <div
                    key={image.id}
                    className="group relative w-16 h-16 overflow-hidden rounded-lg border-2 border-border bg-surface cursor-pointer"
                    onClick={() => openLightbox(uploadedImages, idx)}
                  >
                    <img
                      src={image.previewUrl}
                      alt="Preview"
                      className="w-full h-full object-cover"
                    />
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        URL.revokeObjectURL(image.previewUrl);
                        setUploadedImages(prev => prev.filter(img => img.id !== image.id));
                      }}
                      className="absolute top-0.5 right-0.5 w-5 h-5 bg-red-500 hover:bg-red-600 text-white rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                      aria-label="Remove image"
                    >
                      <span className="material-symbols-outlined text-[14px]">close</span>
                    </button>
                  </div>
                ))}
                {uploadedImages.length < MAX_IMAGES && (
                  <ImageUploader
                    images={[]}
                    onImagesChange={(newImages) => {
                      setUploadedImages(prev => [...prev, ...newImages].slice(0, MAX_IMAGES));
                    }}
                    maxImages={MAX_IMAGES - uploadedImages.length}
                    showButton={true}
                  />
                )}
              </div>
            )}

            <div
              className={`flex items-center gap-3 bg-card rounded-full shadow-lg border px-4 py-2 transition-shadow focus-within:shadow-xl ${
                isDraggingOnInput
                  ? 'border-primary bg-surface/50'
                  : 'border-border focus-within:border-primary/30'
              }`}
              onDragOver={handleInputDragOver}
              onDragLeave={handleInputDragLeave}
              onDrop={handleInputDrop}
            >
              {/* Image upload button */}
              {uploadedImages.length === 0 && (
                <ImageUploader
                  images={uploadedImages}
                  onImagesChange={setUploadedImages}
                  maxImages={MAX_IMAGES}
                  showButton={true}
                />
              )}
              <input
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && !e.shiftKey) {
                    e.preventDefault();
                    handleSubmit(e);
                  }
                }}
                onPaste={handlePaste}
                placeholder={placeholder}
                className="flex-1 px-2 py-3 text-base sm:text-lg text-foreground placeholder:text-muted/60 bg-transparent border-0 focus:ring-0 focus:outline-none"
                dir={isRTL ? 'rtl' : 'ltr'}
              />
              <button
                type="submit"
                disabled={!inputValue.trim() && uploadedImages.length === 0}
                className="flex items-center justify-center w-12 h-12 rounded-full bg-primary text-white transition-all hover:bg-primary-hover disabled:opacity-40 disabled:cursor-not-allowed active:scale-95 shrink-0"
              >
                <span className="material-symbols-outlined text-xl">send</span>
              </button>
            </div>
          </form>

          {/* Example Questions */}
          <div className="space-y-3">
            <p className="text-sm text-muted">Try asking:</p>
            <div className="flex flex-wrap justify-center gap-2">
              {questions.map((question, idx) => (
                <button
                  key={idx}
                  onClick={() => setInputValue(question)}
                  className="px-4 py-2 text-sm text-foreground bg-card rounded-full border border-border hover:border-primary hover:text-primary transition-colors shadow-sm"
                >
                  {question}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Image Lightbox */}
      {lightboxImages && (
        <ImageLightbox
          images={lightboxImages}
          initialIndex={lightboxIndex}
          onClose={closeLightbox}
        />
      )}

      {/* Value Proposition - Simplified */}
      <section className="w-full py-16 bg-card border-t border-border/30">
        <div className="max-w-4xl mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-2xl sm:text-3xl font-bold text-foreground mb-4">
              Why trust us with your skin?
            </h2>
            <p className="text-muted max-w-xl mx-auto">
              We&apos;re not just another K-Beauty store. We&apos;re Korean skincare experts who&apos;ve been in the industry for over a decade.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Personalized */}
            <div className="text-center p-6">
              <div className="w-14 h-14 mx-auto mb-4 rounded-2xl bg-surface flex items-center justify-center">
                <span className="material-symbols-outlined text-2xl text-primary">psychology</span>
              </div>
              <h3 className="text-lg font-bold text-foreground mb-2">Personalized for You</h3>
              <p className="text-sm text-muted leading-relaxed">
                No more &quot;bestseller&quot; lists. We recommend products based on YOUR skin type, concerns, and goals.
              </p>
            </div>

            {/* 100% Authentic */}
            <div className="text-center p-6">
              <div className="w-14 h-14 mx-auto mb-4 rounded-2xl bg-surface flex items-center justify-center">
                <span className="material-symbols-outlined text-2xl text-primary">verified</span>
              </div>
              <h3 className="text-lg font-bold text-foreground mb-2">100% Authentic</h3>
              <p className="text-sm text-muted leading-relaxed">
                Fake K-Beauty is everywhere. Every product we ship is sourced directly from Korean brands. Guaranteed.
              </p>
            </div>

            {/* Direct from Korea */}
            <div className="text-center p-6">
              <div className="w-14 h-14 mx-auto mb-4 rounded-2xl bg-surface flex items-center justify-center">
                <span className="material-symbols-outlined text-2xl text-primary">flight_takeoff</span>
              </div>
              <h3 className="text-lg font-bold text-foreground mb-2">Direct from Seoul</h3>
              <p className="text-sm text-muted leading-relaxed">
                Your products are carefully packaged and shipped directly from Korea to your doorstep.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Hero;
