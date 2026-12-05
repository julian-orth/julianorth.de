"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  useLayoutEffect,
  useRef,
  useState,
  type CSSProperties,
  type MouseEvent,
} from "react";
import { useLocaleContext } from "@/app/[locale]/LocaleContext";
import { LOCALES, buildLocalizedPath, type Locale } from "@/i18n/routing";
import styles from "./LocaleSwitch.module.css";

const DURATION = 560;
const GOO_ID = "locale-switch-goo";

/**
 * The switch remounts when the route changes language, so the running move is
 * kept here and the new instance picks it up where the old one left off.
 */
let motion: { from: number; to: number; start: number } | null = null;

function recordMove(from: number, to: number) {
  motion = { from, to, start: performance.now() };
}

const prefersReducedMotion = () =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/**
 * The active blob travels like chewing gum: the head springs to the new slot
 * while the tail stays behind, shrinks and snaps after it. A goo filter melts
 * both into one shape.
 */
function playMove(
  head: HTMLElement,
  tail: HTMLElement,
  from: number,
  to: number,
  elapsed: number,
) {
  const offset = `${(from - to) * 100}%`;
  const easing = "cubic-bezier(0.34, 1.45, 0.5, 1)";

  const animations = [
    head.animate(
      [
        { transform: `translateX(${offset}) scale(1)` },
        { transform: "translateX(0) scale(1.12, 0.86)", offset: 0.55 },
        { transform: "translateX(0) scale(1)" },
      ],
      { duration: DURATION, easing },
    ),
    tail.animate(
      [
        { transform: `translateX(${offset}) scale(1)` },
        {
          transform: `translateX(calc(${offset} * 0.7)) scale(0.75)`,
          offset: 0.35,
        },
        { transform: "translateX(0) scale(0.2)", offset: 0.7 },
        { transform: "translateX(0) scale(0)" },
      ],
      { duration: DURATION, easing: "cubic-bezier(0.6, 0, 0.3, 1)" },
    ),
  ];

  for (const animation of animations) animation.currentTime = elapsed;
}

/** Language switcher rendered as plain links so it works without JavaScript. */
export default function LocaleSwitch() {
  const { locale, t } = useLocaleContext();
  const pathname = usePathname() || "/";
  const { language } = t.common;
  const headRef = useRef<HTMLSpanElement>(null);
  const tailRef = useRef<HTMLSpanElement>(null);

  // Moves the blob right away on click, before the new page has loaded.
  const [pending, setPending] = useState<Locale | null>(null);
  const shown = pending ?? (locale as Locale);
  const activeIndex = LOCALES.indexOf(shown);

  useLayoutEffect(() => {
    const head = headRef.current;
    const tail = tailRef.current;
    if (!head || !tail || !motion || motion.to !== activeIndex) return;

    const elapsed = performance.now() - motion.start;
    if (elapsed >= DURATION || prefersReducedMotion()) return;
    playMove(head, tail, motion.from, motion.to, elapsed);
  }, [activeIndex]);

  const handleClick = (
    event: MouseEvent<HTMLAnchorElement>,
    target: Locale,
  ) => {
    if (target === shown || event.metaKey || event.ctrlKey || event.shiftKey) {
      return;
    }
    recordMove(activeIndex, LOCALES.indexOf(target));
    setPending(target);
  };

  return (
    <nav
      className={styles.switch}
      aria-label={language.label}
      style={{ "--active": activeIndex } as CSSProperties}
    >
      <svg className={styles.defs} aria-hidden="true" focusable="false">
        <filter id={GOO_ID}>
          <feGaussianBlur in="SourceGraphic" stdDeviation="3" result="blur" />
          <feColorMatrix
            in="blur"
            values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 20 -8"
            result="goo"
          />
          <feComposite in="SourceGraphic" in2="goo" operator="atop" />
        </filter>
      </svg>

      <span className={styles.goo} aria-hidden="true">
        <span ref={tailRef} className={`${styles.blob} ${styles.tail}`} />
        <span ref={headRef} className={`${styles.blob} ${styles.head}`} />
      </span>

      {LOCALES.map((target: Locale) => {
        const isCurrent = target === locale;
        const name = language.names[target];

        return (
          <Link
            key={target}
            href={buildLocalizedPath(target, pathname)}
            className={styles.link}
            hrefLang={target}
            data-active={target === shown || undefined}
            aria-current={isCurrent ? "true" : undefined}
            onClick={(event) => handleClick(event, target)}
          >
            {/* The accessible name starts with the visible code, so voice
                control ("click EN") matches it. */}
            {target.toUpperCase()}{" "}
            <span className="visually-hidden">
              {"– "}
              {isCurrent ? name : language.switchTo.replace("{language}", name)}
            </span>
          </Link>
        );
      })}
    </nav>
  );
}
