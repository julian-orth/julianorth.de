"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import { useLocaleContext } from "@/app/[locale]/LocaleContext";
import styles from "./ImageLightbox.module.css";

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
      className={styles.backdrop}
      role="dialog"
      aria-modal="true"
      aria-label={title}
      onClick={onClose}
    >
      <button
        type="button"
        onClick={(event) => {
          event.stopPropagation();
          onClose();
        }}
        className={`${styles.control} ${styles.close}`}
        aria-label={t.lightbox.close}
        autoFocus
      >
        <X size={22} aria-hidden="true" />
      </button>

      {imageCount > 1 && (
        <>
          <button
            type="button"
            onClick={(event) => {
              event.stopPropagation();
              goToPrevious();
            }}
            className={`${styles.control} ${styles.previous}`}
            aria-label={t.lightbox.previous}
          >
            <ChevronLeft size={24} aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={(event) => {
              event.stopPropagation();
              goToNext();
            }}
            className={`${styles.control} ${styles.next}`}
            aria-label={t.lightbox.next}
          >
            <ChevronRight size={24} aria-hidden="true" />
          </button>
          <div className={styles.counter}>
            {activeIndex + 1} / {imageCount}
          </div>
        </>
      )}

      <div
        className={styles.stage}
        onClick={(event) => event.stopPropagation()}
      >
        <Image
          src={images[activeIndex]}
          alt={`${title} screenshot ${activeIndex + 1}`}
          width={1920}
          height={1080}
          sizes="100vw"
          className={styles.image}
          priority
        />
      </div>
    </div>
  );
}
