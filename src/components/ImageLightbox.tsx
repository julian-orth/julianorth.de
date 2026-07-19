"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import { useLocaleContext } from "../app/[locale]/LocaleContext";

interface ImageLightboxProps {
  images: string[];
  currentIndex: number;
  onClose: () => void;
  title: string;
}

export default function ImageLightbox({
  images,
  currentIndex,
  onClose,
  title,
}: ImageLightboxProps) {
  const { t } = useLocaleContext();
  const imageCount = images.length;
  const safeInitialIndex =
    imageCount > 0 ? Math.min(Math.max(currentIndex, 0), imageCount - 1) : 0;
  const [activeIndex, setActiveIndex] = useState(safeInitialIndex);

  // Handle keyboard shortcuts while the lightbox is open.
  useEffect(() => {
    const handleKeyboard = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
        return;
      }

      if (imageCount < 2) return;

      if (event.key === "ArrowLeft") {
        event.preventDefault();
        setActiveIndex((prev) => (prev === 0 ? imageCount - 1 : prev - 1));
      }

      if (event.key === "ArrowRight") {
        event.preventDefault();
        setActiveIndex((prev) => (prev === imageCount - 1 ? 0 : prev + 1));
      }
    };
    window.addEventListener("keydown", handleKeyboard);
    return () => window.removeEventListener("keydown", handleKeyboard);
  }, [imageCount, onClose]);

  // Prevent body scroll when lightbox is open
  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, []);

  const goToPrevious = () => {
    if (imageCount < 2) return;
    setActiveIndex((prev) => (prev === 0 ? imageCount - 1 : prev - 1));
  };

  const goToNext = () => {
    if (imageCount < 2) return;
    setActiveIndex((prev) => (prev === imageCount - 1 ? 0 : prev + 1));
  };

  if (imageCount === 0) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-black/95 dark:bg-black/95 backdrop-blur-sm flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      onClick={onClose}
    >
      {/* Close button */}
      <button
        onClick={(event) => {
          event.stopPropagation();
          onClose();
        }}
        className="absolute top-4 right-4 p-2 bg-gray-200 dark:bg-white/10 hover:bg-gray-300 dark:hover:bg-white/20 rounded-full transition-colors z-10"
        aria-label={t.page.lightbox.close}
      >
        <X className="w-6 h-6 text-gray-900 dark:text-white" />
      </button>

      {/* Navigation buttons */}
      {imageCount > 1 && (
        <>
          <button
            onClick={(e) => {
              e.stopPropagation();
              goToPrevious();
            }}
            className="absolute left-4 top-1/2 -translate-y-1/2 p-3 bg-gray-200 dark:bg-white/10 hover:bg-gray-300 dark:hover:bg-white/20 rounded-full transition-colors z-10"
            aria-label={t.page.lightbox.previous}
          >
            <ChevronLeft className="w-6 h-6 text-gray-900 dark:text-white" />
          </button>
          <button
            onClick={(e) => {
              e.stopPropagation();
              goToNext();
            }}
            className="absolute right-4 top-1/2 -translate-y-1/2 p-3 bg-gray-200 dark:bg-white/10 hover:bg-gray-300 dark:hover:bg-white/20 rounded-full transition-colors z-10"
            aria-label={t.page.lightbox.next}
          >
            <ChevronRight className="w-6 h-6 text-gray-900 dark:text-white" />
          </button>
        </>
      )}

      {/* Image counter */}
      {imageCount > 1 && (
        <div className="absolute top-4 left-1/2 -translate-x-1/2 px-4 py-2 bg-gray-200 dark:bg-white/10 backdrop-blur-md rounded-full text-gray-900 dark:text-white text-sm z-10">
          {activeIndex + 1} / {imageCount}
        </div>
      )}

      {/* Main image */}
      <div
        className="relative max-w-7xl w-full h-full flex items-center justify-center"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="relative w-full h-full flex items-center justify-center">
          <Image
            src={images[activeIndex]}
            alt={`${title} screenshot ${activeIndex + 1}`}
            width={1920}
            height={1080}
            sizes="100vw"
            className="max-w-full max-h-[90vh] w-auto h-auto object-contain rounded-lg shadow-2xl"
            priority
          />
        </div>
      </div>
    </div>
  );
}
