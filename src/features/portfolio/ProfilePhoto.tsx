"use client";

import { useEffect, useId, useRef, useState } from "react";
import Image from "next/image";
import styles from "./ProfilePhoto.module.css";

type ProfilePhotoProps = {
  /** Accessible name of the toggle, e.g. "Enlarge profile photo". */
  label: string;
};

/**
 * Small round avatar beside the name. A click opens the portrait right at
 * the avatar in a rounded card; a click anywhere else, Escape or a second
 * click closes it again.
 */
export function ProfilePhoto({ label }: ProfilePhotoProps) {
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const cardId = useId();

  useEffect(() => {
    if (!open) return;
    const onPointerDown = (event: PointerEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) setOpen(false);
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  return (
    <div ref={rootRef} className={styles.root}>
      <button
        type="button"
        className={styles.trigger}
        aria-label={label}
        aria-expanded={open}
        aria-controls={cardId}
        onClick={() => setOpen((value) => !value)}
      >
        {/* Decorative: the name right beside it already says who it is. */}
        <Image
          src="/images/julian-orth-avatar.jpg"
          alt=""
          width={400}
          height={400}
          sizes="44px"
          loading="eager"
          className={styles.avatar}
        />
      </button>

      {/* Always rendered so the open animation can run from the avatar. */}
      <div
        id={cardId}
        className={`${styles.card} ${open ? styles.cardOpen : ""}`}
        aria-hidden={!open}
        onClick={() => setOpen(false)}
      >
        <Image
          src="/images/julian-orth-portrait.jpg"
          alt="Julian Orth"
          width={600}
          height={800}
          sizes="240px"
          className={styles.portrait}
        />
      </div>
    </div>
  );
}
