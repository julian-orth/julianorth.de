"use client";

import {
  useState,
  useEffect,
  useRef,
  type CSSProperties,
  type PointerEvent,
} from "react";
import { flushSync } from "react-dom";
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
  // With two slides the one neighbour sits on the side the finger reveals.
  const [neighbourSide, setNeighbourSide] = useState<1 | -1>(1);
  const dialogRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const gesture = useRef<Gesture | null>(null);
  // Ends a running swipe animation at once (commits its slide change).
  const settleRef = useRef<((commit?: boolean) => void) | null>(null);
  const suppressClickUntil = useRef(0);

  const wrap = (index: number) => (index + imageCount) % imageCount;
  const settle = () => settleRef.current?.();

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
      if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
        settleRef.current?.();
      }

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

  // A swipe still sliding when the lightbox closes must not commit afterwards.
  useEffect(() => () => settleRef.current?.(false), []);

  const goToPrevious = () => {
    if (imageCount < 2) return;
    settle();
    setZoomed(false);
    setActiveIndex((prev) => (prev === 0 ? imageCount - 1 : prev - 1));
  };

  const goToNext = () => {
    if (imageCount < 2) return;
    settle();
    setZoomed(false);
    setActiveIndex((prev) => (prev === imageCount - 1 ? 0 : prev + 1));
  };

  const setTrack = (dx: number, transition = "none") => {
    const track = trackRef.current;
    if (!track) return;
    track.style.transition = transition;
    track.style.transform = dx === 0 ? "" : `translate3d(${dx}px, 0, 0)`;
  };

  /**
   * Slides the track to `target` and, for a swipe that changes the slide,
   * commits the new index once it is there. The commit and the reset of the
   * track happen in one frame, so the neighbour that slid in simply stays.
   */
  const animateTo = (
    from: number,
    target: number,
    step: 0 | 1 | -1,
    velocity: number,
  ) => {
    const track = trackRef.current;
    if (!track) return;
    const reduced = window.matchMedia?.(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    const distance = Math.abs(target - from);
    const speed = Math.max(Math.abs(velocity), 1.4);
    const duration =
      reduced || distance < 1
        ? 0
        : Math.min(Math.max(distance / speed, 150), 320);

    let timer = 0;
    const finish = (commit = true) => {
      if (settleRef.current !== finish) return;
      settleRef.current = null;
      window.clearTimeout(timer);
      track.removeEventListener("transitionend", onEnd);
      track.style.willChange = "";
      if (!commit) return;
      if (step !== 0) {
        flushSync(() => {
          setActiveIndex((prev) => (prev + step + imageCount) % imageCount);
          setZoomed(false);
        });
      }
      setTrack(0);
    };
    const onEnd = (event: TransitionEvent) => {
      if (event.target === track && event.propertyName === "transform")
        finish();
    };
    settleRef.current = finish;
    if (duration === 0) {
      finish();
      return;
    }
    track.addEventListener("transitionend", onEnd);
    // transitionend can go missing (tab hidden, nothing to animate).
    timer = window.setTimeout(() => finish(), duration + 80);
    setTrack(target, `transform ${duration}ms cubic-bezier(0.2, 0.75, 0.3, 1)`);
  };

  const onPointerDown = (event: PointerEvent<HTMLDivElement>) => {
    // Touch and pen only; a mouse keeps the buttons, keys and click to zoom.
    if (event.pointerType === "mouse" || imageCount < 2 || zoomed) return;
    if (gesture.current) {
      // A second finger: no swipe, let the browser have the pinch.
      cancelGesture();
      return;
    }
    if ((event.target as Element).closest("button, input")) return;
    // Pinch-zoomed page: one finger pans the zoomed view instead.
    if ((window.visualViewport?.scale ?? 1) > 1.01) return;
    settle();
    gesture.current = {
      id: event.pointerId,
      x0: event.clientX,
      y0: event.clientY,
      dx: 0,
      locked: false,
      samples: [{ t: event.timeStamp, x: event.clientX }],
    };
  };

  const onPointerMove = (event: PointerEvent<HTMLDivElement>) => {
    const g = gesture.current;
    if (!g || event.pointerId !== g.id) return;
    const dx = event.clientX - g.x0;
    const dy = event.clientY - g.y0;
    if (!g.locked) {
      if (Math.abs(dx) < 8 && Math.abs(dy) < 8) return;
      if (Math.abs(dy) >= Math.abs(dx)) {
        gesture.current = null;
        return;
      }
      g.locked = true;
      // Start from here, so the slide does not jump by the slop.
      g.x0 = event.clientX;
      stageRef.current?.setPointerCapture?.(event.pointerId);
      if (trackRef.current) trackRef.current.style.willChange = "transform";
    }
    g.dx = event.clientX - g.x0;
    if (imageCount === 2 && g.dx !== 0) {
      const side = g.dx < 0 ? 1 : -1;
      if (side !== neighbourSide) flushSync(() => setNeighbourSide(side));
    }
    g.samples.push({ t: event.timeStamp, x: event.clientX });
    while (g.samples.length > 2 && event.timeStamp - g.samples[0].t > 100)
      g.samples.shift();
    setTrack(g.dx);
  };

  const onPointerUp = (event: PointerEvent<HTMLDivElement>) => {
    const g = gesture.current;
    if (!g || event.pointerId !== g.id) return;
    gesture.current = null;
    if (!g.locked) return;
    suppressClickUntil.current = event.timeStamp + 400;
    const first = g.samples[0];
    const elapsed = event.timeStamp - first.t;
    const velocity = elapsed > 0 ? (event.clientX - first.x) / elapsed : 0;
    const width =
      (stageRef.current?.clientWidth ?? window.innerWidth) + SLIDE_GAP;
    const flick =
      Math.abs(velocity) > 0.35 &&
      Math.abs(g.dx) > 24 &&
      Math.sign(velocity) === Math.sign(g.dx);
    const far =
      Math.abs(g.dx) > width * 0.22 && Math.sign(velocity) !== -Math.sign(g.dx);
    if (flick || far) {
      const direction = g.dx < 0 ? 1 : -1;
      animateTo(g.dx, -direction * width, direction, velocity);
    } else {
      animateTo(g.dx, 0, 0, velocity);
    }
  };

  const cancelGesture = () => {
    const g = gesture.current;
    gesture.current = null;
    if (g?.locked) animateTo(g.dx, 0, 0, 0);
  };

  // The current slide and the ones beside it, sorted so React never moves the
  // DOM node of the slide being shown (that would pause its video).
  const slots: { index: number; position: number }[] = [
    { index: activeIndex, position: 0 },
  ];
  if (imageCount === 2) {
    slots.push({ index: wrap(activeIndex + 1), position: neighbourSide });
  } else if (imageCount > 2) {
    slots.push(
      { index: wrap(activeIndex - 1), position: -1 },
      { index: wrap(activeIndex + 1), position: 1 },
    );
  }
  slots.sort((a, b) => a.index - b.index);

  const renderSlide = (index: number, current: boolean) => {
    if (video && index === 0) {
      return current ? (
        <VideoSlide video={video} />
      ) : (
        // A still of the video beside the current slide; it starts playing
        // once it has been swiped in. Same URL as the video's poster.
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={video.poster}
          alt=""
          className={`${styles.image} ${styles.still}`}
          onLoad={(event) => setRatio(event.currentTarget)}
        />
      );
    }
    return (
      <Image
        src={images[index - offset]}
        alt={`${title} screenshot ${index - offset + 1}`}
        width={1920}
        height={1080}
        sizes={current && zoomed ? "1920px" : "100vw"}
        className={styles.image}
        loading="eager"
        fetchPriority={current ? "high" : "low"}
        onLoad={(event) => setRatio(event.currentTarget)}
        onClick={current ? () => setZoomed((value) => !value) : undefined}
      />
    );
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
        ref={stageRef}
        className={styles.stage}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={cancelGesture}
        // Taking the capture fires this on the image that held the touch's
        // implicit capture; only the stage itself losing it ends the swipe.
        onLostPointerCapture={(event) => {
          if (
            event.target === event.currentTarget &&
            gesture.current?.id === event.pointerId
          ) {
            cancelGesture();
          }
        }}
        // Only the media keeps the lightbox open; the space around it closes.
        onClick={(event) => {
          if (event.timeStamp < suppressClickUntil.current) {
            event.stopPropagation();
            return;
          }
          const target = event.target as HTMLElement;
          if (!("slot" in target.dataset) && target !== trackRef.current) {
            event.stopPropagation();
          }
        }}
      >
        <div ref={trackRef} className={styles.track}>
          {slots.map(({ index, position }) => (
            <div
              key={index}
              data-slot=""
              className={`${styles.slot} ${position === 0 && zoomed ? styles.zoomed : ""}`}
              style={{ "--position": position } as CSSProperties}
              aria-hidden={position !== 0 || undefined}
              inert={position !== 0}
            >
              {renderSlide(index, position === 0)}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/** Space between two slides while swiping, in px (matches the CSS). */
const SLIDE_GAP = 24;

interface Gesture {
  id: number;
  x0: number;
  y0: number;
  dx: number;
  /** Set once the finger has clearly moved sideways. */
  locked: boolean;
  /** Recent positions, for the release velocity. */
  samples: { t: number; x: number }[];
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
