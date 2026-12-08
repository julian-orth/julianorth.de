"use client";

import { useState, useEffect, useRef } from "react";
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
  const [zoomed, setZoomed] = useState(false);
  const dialogRef = useRef<HTMLDivElement>(null);

  // Keyboard shortcuts while the lightbox is open. Listening in the capture
  // phase and stopping the event keeps Escape from also closing whatever
  // panel the lightbox was opened from.
  useEffect(() => {
    const handleKeyboard = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.stopPropagation();
        onClose();
        return;
      }

      // Keep Tab cycling through the lightbox's own controls.
      if (event.key === "Tab" && dialogRef.current) {
        const controls = Array.from(
          dialogRef.current.querySelectorAll<HTMLElement>("button"),
        );
        if (controls.length === 0) return;
        const first = controls[0];
        const last = controls[controls.length - 1];
        const active = document.activeElement;
        const inside = dialogRef.current.contains(active);
        if (event.shiftKey && (active === first || !inside)) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && (active === last || !inside)) {
          event.preventDefault();
          first.focus();
        }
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
    window.addEventListener("keydown", handleKeyboard, true);
    return () => window.removeEventListener("keydown", handleKeyboard, true);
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
    setZoomed(false);
    setActiveIndex((prev) => (prev === 0 ? imageCount - 1 : prev - 1));
  };

  const goToNext = () => {
    if (imageCount < 2) return;
    setZoomed(false);
    setActiveIndex((prev) => (prev === imageCount - 1 ? 0 : prev + 1));
  };

  if (imageCount === 0) return null;

  return (
    <div
      ref={dialogRef}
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
          <div className={styles.counter} aria-live="polite">
            {activeIndex + 1} / {imageCount}
          </div>
        </>
      )}

      <div
        className={`${styles.stage} ${zoomed ? styles.zoomed : ""}`}
        // Only the image keeps the lightbox open; the space around it closes.
        onClick={(event) => {
          if (event.target !== event.currentTarget) event.stopPropagation();
        }}
      >
        <Image
          src={images[activeIndex]}
          alt={`${title} screenshot ${activeIndex + 1}`}
          width={1920}
          height={1080}
          sizes={zoomed ? "1920px" : "100vw"}
          className={styles.image}
          priority
          onClick={() => setZoomed((value) => !value)}
        />
      </div>
    </div>
  );
}
