'use client';

/**
 * ImageUploader Component
 * - Supports file selection, drag & drop, clipboard paste
 * - Compresses images using browser-image-compression
 * - Converts to base64 for Gemini API
 */

import React, { useState, useRef, useCallback, DragEvent } from 'react';
import imageCompression from 'browser-image-compression';
import { AttachedImage } from '@/types';

// Compression options
const MAX_SIZE_MB = 2;
const MAX_WIDTH_OR_HEIGHT = 1920;

interface ImageUploaderProps {
  images: AttachedImage[];
  onImagesChange: (images: AttachedImage[]) => void;
  maxImages?: number;
  disabled?: boolean;
  showButton?: boolean; // Show upload button when no images
}

export function ImageUploader({
  images,
  onImagesChange,
  maxImages = 3,
  disabled = false,
  showButton = true,
}: ImageUploaderProps) {
  const [isProcessing, setIsProcessing] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Compress and process image file
  const processImage = useCallback(async (file: File): Promise<AttachedImage | null> => {
    try {
      // Validate file type
      if (!file.type.startsWith('image/')) {
        console.warn('Invalid file type:', file.type);
        return null;
      }

      // Compress image (useWebWorker: false to avoid CSP issues)
      const options = {
        maxSizeMB: MAX_SIZE_MB,
        maxWidthOrHeight: MAX_WIDTH_OR_HEIGHT,
        useWebWorker: false,
        fileType: file.type as 'image/jpeg' | 'image/png' | 'image/webp',
      };

      const compressedFile = await imageCompression(file, options);

      // Create preview URL
      const previewUrl = URL.createObjectURL(compressedFile);

      // Convert to base64 for API submission
      const base64 = await new Promise<string>((resolve, reject) => {
        const reader = new FileReader();
        reader.onloadend = () => {
          const result = reader.result as string;
          // Extract base64 data (remove data:image/xxx;base64, prefix)
          const base64Data = result.split(',')[1];
          resolve(base64Data);
        };
        reader.onerror = reject;
        reader.readAsDataURL(compressedFile);
      });

      return {
        id: `img-${Date.now()}-${Math.random().toString(36).substring(7)}`,
        file: compressedFile,
        previewUrl,
        base64,
        mimeType: compressedFile.type,
      };
    } catch (error) {
      console.error('Error processing image:', error);
      return null;
    }
  }, []);

  // Handle file selection
  const handleFiles = useCallback(async (files: FileList | File[]) => {
    if (disabled || isProcessing) return;

    const fileArray = Array.from(files);
    const remainingSlots = maxImages - images.length;

    if (remainingSlots <= 0) {
      console.warn('Maximum images reached');
      return;
    }

    // Only process up to remaining slots
    const filesToProcess = fileArray
      .filter(f => f.type.startsWith('image/'))
      .slice(0, remainingSlots);

    if (filesToProcess.length === 0) return;

    setIsProcessing(true);
    try {
      const processedImages = await Promise.all(
        filesToProcess.map(processImage)
      );

      const validImages = processedImages.filter(
        (img): img is AttachedImage => img !== null
      );

      if (validImages.length > 0) {
        onImagesChange([...images, ...validImages]);
      }
    } finally {
      setIsProcessing(false);
    }
  }, [disabled, isProcessing, maxImages, images, processImage, onImagesChange]);

  // Handle drag events
  const handleDragOver = useCallback((e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    if (!disabled) {
      setIsDragging(true);
    }
  }, [disabled]);

  const handleDragLeave = useCallback((e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
  }, []);

  const handleDrop = useCallback((e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);

    if (disabled) return;

    const files = e.dataTransfer.files;
    if (files.length > 0) {
      handleFiles(files);
    }
  }, [disabled, handleFiles]);

  // Handle file input change
  const handleFileInputChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files && files.length > 0) {
      handleFiles(files);
    }
    // Reset input value to allow selecting the same file again
    e.target.value = '';
  }, [handleFiles]);

  // Remove image
  const removeImage = useCallback((imageId: string) => {
    const imageToRemove = images.find((img) => img.id === imageId);
    if (imageToRemove) {
      URL.revokeObjectURL(imageToRemove.previewUrl);
    }
    onImagesChange(images.filter((img) => img.id !== imageId));
  }, [images, onImagesChange]);

  // Open file picker
  const openFilePicker = useCallback(() => {
    if (!disabled && fileInputRef.current) {
      fileInputRef.current.click();
    }
  }, [disabled]);

  const canAddMore = images.length < maxImages;

  return (
    <div
      className="relative"
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
    >
      {/* Hidden file input */}
      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        multiple
        onChange={handleFileInputChange}
        className="hidden"
        disabled={disabled || !canAddMore}
      />

      {/* Image previews */}
      {images.length > 0 && (
        <div className="flex flex-wrap gap-2 mb-2">
          {images.map((image) => (
            <div
              key={image.id}
              className="group relative w-16 h-16 overflow-hidden rounded-lg border-2 border-border bg-surface"
            >
              <img
                src={image.previewUrl}
                alt="Preview"
                className="w-full h-full object-cover"
              />
              <button
                type="button"
                onClick={() => removeImage(image.id)}
                className="absolute top-0.5 right-0.5 w-5 h-5 bg-red-500 hover:bg-red-600 text-white rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                aria-label="Remove image"
                disabled={disabled}
              >
                <span className="material-symbols-outlined text-[14px]">close</span>
              </button>
            </div>
          ))}

          {/* Add more button */}
          {canAddMore && (
            <button
              type="button"
              onClick={openFilePicker}
              disabled={disabled || isProcessing}
              className="flex w-16 h-16 items-center justify-center rounded-lg border-2 border-dashed border-border text-muted transition-colors hover:border-primary hover:text-primary disabled:opacity-50 disabled:cursor-not-allowed"
              aria-label="Add more images"
            >
              {isProcessing ? (
                <div className="w-5 h-5 border-2 border-muted border-t-transparent rounded-full animate-spin" />
              ) : (
                <span className="material-symbols-outlined text-[24px]">add_photo_alternate</span>
              )}
            </button>
          )}
        </div>
      )}

      {/* Upload button (shown when no images and showButton is true) */}
      {images.length === 0 && showButton && (
        <button
          type="button"
          onClick={openFilePicker}
          disabled={disabled || isProcessing}
          className={`p-2 md:p-3 text-muted hover:text-primary-hover hover:bg-surface rounded-xl transition-colors ${
            isDragging ? 'bg-surface text-primary' : ''
          } disabled:opacity-50 disabled:cursor-not-allowed`}
          title="Upload Image (or drag & drop, Ctrl+V)"
        >
          {isProcessing ? (
            <div className="w-5 h-5 md:w-6 md:h-6 border-2 border-muted border-t-transparent rounded-full animate-spin" />
          ) : (
            <span className="material-symbols-outlined text-[20px] md:text-[24px]">image</span>
          )}
        </button>
      )}

      {/* Drag overlay */}
      {isDragging && (
        <div className="pointer-events-none absolute inset-0 z-50 flex items-center justify-center rounded-lg border-2 border-dashed border-primary bg-surface/80">
          <div className="flex flex-col items-center gap-2 text-primary">
            <span className="material-symbols-outlined text-[32px]">upload</span>
            <span className="text-sm font-medium">Drop image here</span>
          </div>
        </div>
      )}
    </div>
  );
}

// Export process function for external use (paste handling)
export async function processImageFile(file: File): Promise<AttachedImage | null> {
  try {
    if (!file.type.startsWith('image/')) {
      return null;
    }

    const options = {
      maxSizeMB: MAX_SIZE_MB,
      maxWidthOrHeight: MAX_WIDTH_OR_HEIGHT,
      useWebWorker: false,
      fileType: file.type as 'image/jpeg' | 'image/png' | 'image/webp',
    };

    const compressedFile = await imageCompression(file, options);
    const previewUrl = URL.createObjectURL(compressedFile);

    const base64 = await new Promise<string>((resolve, reject) => {
      const reader = new FileReader();
      reader.onloadend = () => {
        const result = reader.result as string;
        const base64Data = result.split(',')[1];
        resolve(base64Data);
      };
      reader.onerror = reject;
      reader.readAsDataURL(compressedFile);
    });

    return {
      id: `img-${Date.now()}-${Math.random().toString(36).substring(7)}`,
      file: compressedFile,
      previewUrl,
      base64,
      mimeType: compressedFile.type,
    };
  } catch (error) {
    console.error('Error processing image:', error);
    return null;
  }
}

export default ImageUploader;
