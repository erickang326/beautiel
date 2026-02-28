'use client';

/**
 * ChatInputArea - Text input, image upload preview, drag-drop, send button
 */

import React, { useCallback, ClipboardEvent, DragEvent } from 'react';
import { AttachedImage } from '@/types';
import { ImageUploader, processImageFile } from './ImageUploader';
import { CHATBOT_NAME } from '@/config/constants';

export interface ChatInputAreaProps {
  inputValue: string;
  isThinking: boolean;
  isRTL: boolean;
  placeholder: string;
  uploadedImages: AttachedImage[];
  isDraggingOnInput: boolean;
  textareaRef: React.RefObject<HTMLTextAreaElement | null>;
  fileInputRef: React.RefObject<HTMLInputElement | null>;
  onInputChange: (e: React.ChangeEvent<HTMLTextAreaElement>) => void;
  onKeyPress: (e: React.KeyboardEvent) => void;
  onSubmit: (e: React.FormEvent) => void;
  onImagesChange: React.Dispatch<React.SetStateAction<AttachedImage[]>>;
  onSetDragging: (dragging: boolean) => void;
  onOpenLightbox: (images: AttachedImage[], index: number) => void;
}

const ChatInputArea: React.FC<ChatInputAreaProps> = ({
  inputValue,
  isThinking,
  isRTL,
  placeholder,
  uploadedImages,
  isDraggingOnInput,
  textareaRef,
  fileInputRef,
  onInputChange,
  onKeyPress,
  onSubmit,
  onImagesChange,
  onSetDragging,
  onOpenLightbox,
}) => {

  // Image paste handler (Ctrl+V)
  const handlePaste = useCallback(async (e: ClipboardEvent<HTMLTextAreaElement>) => {
    if (isThinking) return;

    const items = e.clipboardData.items;
    const imageFiles: File[] = [];

    for (let i = 0; i < items.length; i++) {
      const item = items[i];
      if (item.type.startsWith('image/')) {
        const file = item.getAsFile();
        if (file) imageFiles.push(file);
      }
    }

    if (imageFiles.length > 0) {
      e.preventDefault();
      const remainingSlots = 3 - uploadedImages.length;
      const filesToProcess = imageFiles.slice(0, remainingSlots);

      const processed = await Promise.all(filesToProcess.map(processImageFile));
      const validImages = processed.filter((img): img is AttachedImage => img !== null);

      if (validImages.length > 0) {
        onImagesChange((prev) => [...prev, ...validImages]);
      }
    }
  }, [isThinking, uploadedImages.length, onImagesChange]);

  // Input area drag handlers
  const handleInputDragOver = useCallback((e: DragEvent<HTMLDivElement>) => {
    if (isThinking) return;
    e.preventDefault();
    e.stopPropagation();
    onSetDragging(true);
  }, [isThinking, onSetDragging]);

  const handleInputDragLeave = useCallback((e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    onSetDragging(false);
  }, [onSetDragging]);

  const handleInputDrop = useCallback(async (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    onSetDragging(false);

    if (isThinking) return;

    const files = e.dataTransfer.files;
    if (files.length > 0) {
      const imageFiles = Array.from(files).filter((f) => f.type.startsWith('image/'));
      const remainingSlots = 3 - uploadedImages.length;
      const filesToProcess = imageFiles.slice(0, remainingSlots);

      if (filesToProcess.length > 0) {
        const processed = await Promise.all(filesToProcess.map(processImageFile));
        const validImages = processed.filter((img): img is AttachedImage => img !== null);

        if (validImages.length > 0) {
          onImagesChange((prev) => [...prev, ...validImages]);
        }
      }
    }
  }, [isThinking, uploadedImages.length, onImagesChange, onSetDragging]);

  const handleFileInputChange = useCallback(async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files && files.length > 0) {
      const remainingSlots = 3 - uploadedImages.length;
      const filesToProcess = Array.from(files)
        .filter(f => f.type.startsWith('image/'))
        .slice(0, remainingSlots);
      const processed = await Promise.all(filesToProcess.map(processImageFile));
      const validImages = processed.filter((img): img is AttachedImage => img !== null);
      if (validImages.length > 0) {
        onImagesChange(prev => [...prev, ...validImages]);
      }
    }
    e.target.value = '';
  }, [uploadedImages.length, onImagesChange]);

  return (
    <div className="absolute bottom-0 left-0 right-0 p-3 md:p-4 bg-gradient-to-t from-background via-background to-transparent pt-8 md:pt-10">
      <form onSubmit={onSubmit} className="max-w-7xl mx-auto">
        <div
          className={`bg-card border-2 shadow-lg rounded-2xl p-2 md:p-3 transition-colors ${
            isDraggingOnInput
              ? 'border-primary bg-surface/50'
              : 'border-border focus-within:border-primary'
          }`}
          onDragOver={handleInputDragOver}
          onDragLeave={handleInputDragLeave}
          onDrop={handleInputDrop}
        >
          {/* Image previews */}
          {uploadedImages.length > 0 && (
            <div className="border-b border-border pb-2 mb-2">
              <div className="flex flex-wrap gap-2">
                {uploadedImages.map((img, idx) => (
                  <div
                    key={img.id}
                    className="group relative w-16 h-16 overflow-hidden rounded-lg border-2 border-border cursor-pointer"
                    onClick={() => onOpenLightbox(uploadedImages, idx)}
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={img.previewUrl}
                      alt="Preview"
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-black/30 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                      <span className="material-symbols-outlined text-white text-[20px]">zoom_in</span>
                    </div>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        URL.revokeObjectURL(img.previewUrl);
                        onImagesChange(prev => prev.filter(i => i.id !== img.id));
                      }}
                      className="absolute top-0.5 right-0.5 w-5 h-5 bg-red-500 hover:bg-red-600 text-white rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                    >
                      <span className="material-symbols-outlined text-[14px]">close</span>
                    </button>
                  </div>
                ))}
                {uploadedImages.length < 3 && (
                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    className="w-16 h-16 border-2 border-dashed border-border rounded-lg flex items-center justify-center text-muted hover:border-primary hover:text-primary transition-colors"
                  >
                    <span className="material-symbols-outlined text-[24px]">add_photo_alternate</span>
                  </button>
                )}
              </div>
            </div>
          )}

          {/* Drag overlay */}
          {isDraggingOnInput && (
            <div className="absolute inset-0 z-10 flex items-center justify-center rounded-2xl bg-surface/90 border-2 border-dashed border-primary">
              <div className="flex flex-col items-center gap-2 text-primary">
                <span className="material-symbols-outlined text-[32px]">upload</span>
                <span className="text-sm font-medium">Drop image here</span>
              </div>
            </div>
          )}

          <div className="flex items-end gap-1 md:gap-2">
            {/* Image upload button (hidden when images exist) */}
            {uploadedImages.length === 0 && (
              <ImageUploader
                images={uploadedImages}
                onImagesChange={onImagesChange}
                maxImages={3}
                disabled={isThinking}
                showButton={true}
              />
            )}

            {/* Hidden file input for additional images */}
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              multiple
              className="hidden"
              onChange={handleFileInputChange}
            />

            <div className="flex-1 py-2 md:py-3 min-w-0">
              <textarea
                ref={textareaRef}
                value={inputValue}
                onChange={onInputChange}
                onKeyDown={onKeyPress}
                onPaste={handlePaste}
                className="w-full bg-transparent border-0 outline-none focus:ring-0 focus:outline-none p-0 text-foreground placeholder:text-muted resize-none text-[15px] md:text-[17px] leading-relaxed min-h-[40px] md:min-h-[48px]"
                placeholder={uploadedImages.length > 0 ? 'Add a message or send image...' : placeholder}
                rows={1}
                style={{ maxHeight: '30vh' }}
                dir={isRTL ? 'rtl' : 'ltr'}
              />
            </div>

            <div className="flex items-center shrink-0 pb-0.5">
              <button
                type="button"
                className="hidden md:block p-3 text-muted hover:text-primary-hover hover:bg-surface rounded-xl transition-colors"
                title="Voice Input"
              >
                <span className="material-symbols-outlined text-[24px]">mic</span>
              </button>

              <button
                type="submit"
                disabled={(!inputValue.trim() && uploadedImages.length === 0) || isThinking}
                className="p-2 md:p-3 bg-primary hover:bg-primary-hover text-white rounded-xl shadow-sm transition-colors group disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <span className="material-symbols-outlined text-[20px] md:text-[24px] group-hover:translate-x-0.5 transition-transform">
                  arrow_upward
                </span>
              </button>
            </div>
          </div>
        </div>

        <div className="text-center mt-1.5 md:mt-2">
          <p className="text-[10px] md:text-[11px] text-muted">
            {CHATBOT_NAME} uses Agent Loop for better recommendations.
          </p>
        </div>
      </form>
    </div>
  );
};

export default React.memo(ChatInputArea);
