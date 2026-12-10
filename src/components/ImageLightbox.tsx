"use client";

import { useState, useEffect, useRef } from "react";
import Image from "next/image";
import { X, ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
import { useLocaleContext } from "@/app/[locale]/LocaleContext";
import styles from "./ImageLightbox.module.css";

/** A screencast shown as the first slide, before the images. */
export interface LightboxVideo {
  src: string;
  poster: string;
  label: string;
  /** Where to pick up, so the video continues from the cover. */
  startTime?: number;
  autoPlay?: boolean;
}

interface ImageLightboxProps {
  images: string[];
  video?: LightboxVideo;
  /** Slide index; with a video, slide 0 is the video and images follow. */
  currentIndex: number;
  onClose: () => void;
  title: string;
}

export default function ImageLightbox({
  images,
  video,
  currentIndex,
  onClose,
  title,
}: ImageLightboxProps) {
  const { t } = useLocaleContext();
  const offset = video ? 1 : 0;
  const imageCount = images.length + offset;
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
          dialogRef.current.querySelectorAll<HTMLElement>("button, input"),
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
        {video && activeIndex === 0 ? (
          <VideoSlide video={video} />
        ) : (
          <Image
            key={images[activeIndex - offset]}
            src={images[activeIndex - offset]}
            alt={`${title} screenshot ${activeIndex - offset + 1}`}
            width={1920}
            height={1080}
            sizes={zoomed ? "1920px" : "100vw"}
            className={styles.image}
            priority
            onLoad={(event) => setRatio(event.currentTarget)}
            onClick={() => setZoomed((value) => !value)}
          />
        )}
      </div>
    </div>
  );
}

/**
 * Hands the shown media's aspect ratio to the CSS, which fits it into the
 * stage at full size with nothing but the media inside the rounded corners.
 */
function setRatio(element: HTMLElement, width?: number, height?: number) {
  const media = element as HTMLImageElement;
  const w = width ?? media.naturalWidth;
  const h = height ?? media.naturalHeight;
  if (w > 0 && h > 0) element.style.setProperty("--ratio", String(w / h));
}

/** Silent looping screencast with play/pause and a seekable progress bar. */
function VideoSlide({ video }: { video: LightboxVideo }) {
  const { t } = useLocaleContext();
  const ref = useRef<HTMLVideoElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);
  const fillRef = useRef<HTMLSpanElement>(null);
  const seekRef = useRef<HTMLInputElement>(null);
  const [playing, setPlaying] = useState(false);
  const { startTime = 0, autoPlay = true } = video;

  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    if (startTime > 0) element.currentTime = startTime;
    // Autoplay may be refused (or, in tests, missing): the poster stays then.
    if (autoPlay) Promise.resolve(element.play?.()).catch(() => undefined);
  }, [startTime, autoPlay]);

  // The bar follows every frame; timeupdate alone would move it in jumps.
  useEffect(() => {
    let frame = 0;
    const draw = () => {
      const element = ref.current;
      if (element && element.duration > 0) {
        const share = element.currentTime / element.duration;
        fillRef.current?.style.setProperty("transform", `scaleX(${share})`);
        if (seekRef.current && document.activeElement !== seekRef.current) {
          seekRef.current.value = String(Math.round(share * 1000));
        }
      }
      frame = requestAnimationFrame(draw);
    };
    frame = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(frame);
  }, []);

  const toggle = () => {
    const element = ref.current;
    if (!element) return;
    if (element.paused)
      Promise.resolve(element.play?.()).catch(() => undefined);
    else element.pause();
  };

  const seek = (value: string) => {
    const element = ref.current;
    if (!element || !(element.duration > 0)) return;
    element.currentTime = (Number(value) / 1000) * element.duration;
  };

  return (
    <>
      <div ref={frameRef} className={styles.videoFrame}>
        <video
          ref={ref}
          className={styles.video}
          src={video.src}
          poster={video.poster}
          aria-label={video.label}
          muted
          loop
          playsInline
          preload="auto"
          disablePictureInPicture
          onClick={toggle}
          onLoadedMetadata={(event) => {
            const { videoWidth, videoHeight } = event.currentTarget;
            if (frameRef.current)
              setRatio(frameRef.current, videoWidth, videoHeight);
          }}
          onPlay={() => setPlaying(true)}
          onPause={() => setPlaying(false)}
        />
        <div className={styles.progress}>
          <span className={styles.progressTrack} aria-hidden="true">
            <span ref={fillRef} className={styles.progressFill} />
          </span>
          <input
            ref={seekRef}
            type="range"
            min={0}
            max={1000}
            step={1}
            defaultValue={0}
            className={styles.seek}
            aria-label={t.lightbox.seekVideo}
            onChange={(event) => seek(event.currentTarget.value)}
          />
        </div>
      </div>
      <button
        type="button"
        onClick={toggle}
        className={`${styles.control} ${styles.videoToggle}`}
        aria-label={playing ? t.lightbox.pauseVideo : t.lightbox.playVideo}
      >
        {playing ? (
          <Pause size={20} aria-hidden="true" />
        ) : (
          <Play size={20} aria-hidden="true" />
        )}
      </button>
    </>
  );
}
