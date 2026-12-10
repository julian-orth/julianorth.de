"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Maximize2,
  Pause,
  Play,
} from "lucide-react";
import ImageLightbox, { type LightboxVideo } from "@/components/ImageLightbox";
import { projects, type Project } from "@/content/projects";
import { profileLinks } from "@/content/site";
import type { Translations } from "@/i18n";
import { Drawer, revealStyle } from "./Drawer";
import { PanelHeader } from "./PanelHeader";
import { useSheetDismiss } from "./sheetGesture";
import { useFocusScope } from "./useFocusScope";
import shared from "./Portfolio.module.css";
import styles from "./ProjectsPanel.module.css";

type ProjectsPanelProps = {
  t: Translations;
  open: boolean;
  /** Index of the project whose detail view is shown, or null for the list. */
  detailIndex: number | null;
  onOpenDetail: (index: number) => void;
  onCloseDetail: () => void;
  onClose: () => void;
};

export function ProjectsPanel({
  t,
  open,
  detailIndex,
  onOpenDetail,
  onCloseDetail,
  onClose,
}: ProjectsPanelProps) {
  const copy = t.projects;
  const detailRef = useRef<HTMLElement>(null);
  const detailOpen = detailIndex !== null;
  const activeIndex = detailIndex ?? 0;
  useFocusScope(open && detailOpen, detailRef, "[data-detail-back]");
  // On small screens the detail is a sheet of its own: swiping it down goes
  // back to the list, not all the way out.
  useSheetDismiss(detailRef, open && detailOpen, onCloseDetail);

  // A project opened again (or after the drawer was closed) starts at the
  // top; switching projects remounts the detail and starts there anyway.
  useLayoutEffect(() => {
    if (!open || !detailOpen) return;
    // detailScroll composes scrollArea, so the name holds two classes.
    const scroller = detailRef.current?.querySelector<HTMLElement>(
      `.${styles.detailScroll.split(" ")[0]}`,
    );
    if (scroller) scroller.scrollTop = 0;
  }, [open, detailOpen]);

  return (
    <Drawer
      id="projects"
      label={t.rail.items.projects}
      open={open}
      onDismiss={onClose}
    >
      <div
        className={`${shared.drawerBody} ${styles.list} ${detailOpen ? styles.listDimmed : ""}`}
        inert={detailOpen}
      >
        <PanelHeader
          kicker={copy.kicker}
          title={copy.heading}
          closeLabel={t.rail.closePanel.replace(
            "{section}",
            t.rail.items.projects,
          )}
          onClose={onClose}
        />
        <div className={shared.drawerScroll}>
          <ul className={styles.rows}>
            {projects.map((project, index) => {
              const text = copy.items[project.id];
              return (
                <li
                  key={project.id}
                  className={shared.reveal}
                  style={revealStyle(index + 1)}
                >
                  <button
                    type="button"
                    className={styles.row}
                    onClick={() => onOpenDetail(index)}
                  >
                    <span className={styles.rowNumber}>
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span className={styles.rowTitle}>{text.title}</span>
                    <span className={styles.rowTeaser}>{text.description}</span>
                    <span className={styles.rowMore}>
                      {copy.details}
                      <ArrowRight
                        size={16}
                        strokeWidth={2}
                        aria-hidden="true"
                      />
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
          <a
            className={styles.allRepos}
            href={profileLinks.github}
            target="_blank"
            rel="noopener noreferrer"
          >
            {copy.moreOnGithub}
            <ArrowUpRight size={16} strokeWidth={2} aria-hidden="true" />
          </a>
        </div>
      </div>

      <article
        ref={detailRef}
        className={`${styles.detail} ${detailOpen ? styles.detailOpen : ""}`}
        aria-label={copy.items[projects[activeIndex].id].title}
        inert={!detailOpen}
      >
        <ProjectDetail
          key={projects[activeIndex].id}
          t={t}
          project={projects[activeIndex]}
          index={activeIndex}
          active={open && detailOpen}
          onBack={onCloseDetail}
          onSelect={onOpenDetail}
        />
      </article>
    </Drawer>
  );
}

type ProjectDetailProps = {
  t: Translations;
  project: Project;
  index: number;
  /** The detail is on screen: only then may a video play. */
  active: boolean;
  onBack: () => void;
  onSelect: (index: number) => void;
};

function ProjectDetail({
  t,
  project,
  index,
  active,
  onBack,
  onSelect,
}: ProjectDetailProps) {
  const copy = t.projects;
  const text = copy.items[project.id];
  const nextIndex = (index + 1) % projects.length;
  const nextTitle = copy.items[projects[nextIndex].id].title;
  const switcherRef = useRef<HTMLElement>(null);
  const implementationRef = useRef<HTMLDivElement>(null);

  const jumpToImplementation = () => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    implementationRef.current?.scrollIntoView({
      behavior: reduced.matches ? "auto" : "smooth",
      block: "start",
    });
    implementationRef.current?.focus({ preventScroll: true });
  };

  // On narrow screens the switcher scrolls sideways: bring the current
  // project's tab into view without moving the page.
  useEffect(() => {
    const nav = switcherRef.current;
    const current = nav?.querySelector<HTMLElement>('[aria-current="true"]');
    if (!nav || !current) return;
    nav.scrollLeft =
      current.offsetLeft - (nav.clientWidth - current.offsetWidth) / 2;
  }, []);

  return (
    <>
      <div className={styles.detailTop}>
        <button
          type="button"
          className={styles.backButton}
          onClick={onBack}
          data-detail-back
        >
          <ArrowLeft size={16} strokeWidth={2} aria-hidden="true" />
          <span className={styles.backLabel}>{copy.allProjects}</span>
        </button>
        <nav
          ref={switcherRef}
          className={styles.switcher}
          aria-label={copy.switcherLabel}
        >
          {projects.map((item, itemIndex) => (
            <button
              key={item.id}
              type="button"
              className={styles.switch}
              aria-current={itemIndex === index ? "true" : undefined}
              onClick={() => {
                if (itemIndex !== index) onSelect(itemIndex);
              }}
            >
              <span className={styles.switchNumber}>
                {String(itemIndex + 1).padStart(2, "0")}
              </span>
              <span className={styles.switchTitle}>
                {copy.items[item.id].title}
              </span>
            </button>
          ))}
        </nav>
      </div>

      <div className={styles.detailScroll}>
        <header className={styles.hero}>
          <p className={styles.detailMeta}>
            <span>{text.kind}</span>
            <span aria-hidden="true">/</span>
            <span>{project.year}</span>
          </p>
          <h3 className={styles.detailTitle}>{text.title}</h3>
          <p className={styles.lead}>{text.description}</p>
          <div className={styles.actions}>
            {project.liveUrl ? (
              <a
                className={styles.actionPrimary}
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                {copy.live}
                <ArrowUpRight size={18} strokeWidth={2.2} aria-hidden="true" />
              </a>
            ) : null}
            <a
              className={styles.actionSecondary}
              href={project.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              {copy.code}
              <ArrowUpRight size={18} strokeWidth={2.2} aria-hidden="true" />
            </a>
            <ul className={styles.tags} aria-label={copy.technologies}>
              {project.tags.map((tag) => (
                <li key={tag}>{tag}</li>
              ))}
            </ul>
          </div>
          <button
            type="button"
            className={styles.jump}
            onClick={jumpToImplementation}
          >
            {copy.fields.implementation}
            <ArrowDown size={14} strokeWidth={2.2} aria-hidden="true" />
          </button>
        </header>

        <Gallery
          t={t}
          images={project.images}
          video={project.video}
          active={active}
          title={text.title}
        />

        <ItemSection
          label={copy.fields.highlights}
          items={text.features}
          variant="grid"
        />
        <div ref={implementationRef} tabIndex={-1}>
          <ItemSection
            label={copy.fields.implementation}
            items={text.technical}
            variant="rows"
          />
        </div>

        <button
          type="button"
          className={styles.nextProject}
          onClick={() => onSelect(nextIndex)}
        >
          <span className={styles.nextLabel}>{copy.nextProject}</span>
          <span className={styles.nextTitle}>
            {nextTitle}
            <ArrowRight size={28} strokeWidth={2} aria-hidden="true" />
          </span>
        </button>
      </div>
    </>
  );
}

type GalleryProps = {
  t: Translations;
  images: readonly string[];
  video?: Project["video"];
  active: boolean;
  title: string;
};

/**
 * Cover (a screencast when there is one, else the first screenshot) with the
 * screenshots as tiles below; every screenshot zooms.
 */
function Gallery({ t, images, video, active, title }: GalleryProps) {
  const copy = t.projects;
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  // Where the cover video was when it was enlarged.
  const [videoState, setVideoState] = useState<{
    time: number;
    playing: boolean;
  }>({ time: 0, playing: true });
  const triggerRef = useRef<HTMLButtonElement | null>(null);

  if (images.length === 0 && !video) return null;
  // With a video as the cover, every screenshot becomes a tile.
  const firstThumb = video ? 0 : 1;
  // In the lightbox the video comes first, so the images move up one slide.
  const slideOffset = video ? 1 : 0;

  const open = (index: number, trigger: HTMLButtonElement) => {
    triggerRef.current = trigger;
    setOpenIndex(index + slideOffset);
  };
  const enlargeVideo = (
    trigger: HTMLButtonElement,
    state: { time: number; playing: boolean },
  ) => {
    triggerRef.current = trigger;
    setVideoState(state);
    setOpenIndex(0);
  };
  const lightboxVideo: LightboxVideo | undefined = video
    ? {
        src: video.src,
        poster: video.poster,
        label: copy.video.replace("{title}", title),
        startTime: videoState.time,
        autoPlay: videoState.playing,
      }
    : undefined;
  const close = () => {
    setOpenIndex(null);
    triggerRef.current?.focus({ preventScroll: true });
  };
  const alt = (index: number) =>
    copy.screenshotAlt
      .replace("{title}", title)
      .replace("{index}", String(index + 1));
  const zoomLabel = (index: number) =>
    copy.zoomImage.replace("{index}", String(index + 1));

  return (
    <section className={styles.gallery} aria-label={copy.screenshots}>
      {video ? (
        <VideoCover
          t={t}
          video={video}
          active={active && openIndex === null}
          title={title}
          onEnlarge={enlargeVideo}
        />
      ) : (
        <button
          type="button"
          className={styles.cover}
          onClick={(event) => open(0, event.currentTarget)}
          aria-label={zoomLabel(0)}
        >
          <Image
            src={images[0]}
            alt={alt(0)}
            fill
            sizes="(max-width: 900px) 100vw, 820px"
            className={styles.coverImage}
          />
          <span className={styles.zoomBadge} aria-hidden="true">
            <Maximize2 size={14} strokeWidth={2.2} />
            {copy.zoom}
          </span>
        </button>
      )}
      {images.length > firstThumb ? (
        <ul
          className={`${styles.thumbs} ${images.length - firstThumb === 4 ? styles.thumbsFour : ""}`}
        >
          {images.slice(firstThumb).map((src, offset) => {
            const imageIndex = offset + firstThumb;
            return (
              <li key={src}>
                <button
                  type="button"
                  className={styles.thumb}
                  onClick={(event) => open(imageIndex, event.currentTarget)}
                  aria-label={zoomLabel(imageIndex)}
                >
                  <Image
                    src={src}
                    alt={alt(imageIndex)}
                    fill
                    sizes="200px"
                    className={styles.thumbImage}
                  />
                  <span className={styles.thumbZoom} aria-hidden="true">
                    <Maximize2 size={14} strokeWidth={2.2} />
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      ) : null}
      {openIndex !== null
        ? createPortal(
            <ImageLightbox
              images={[...images]}
              video={lightboxVideo}
              currentIndex={openIndex}
              onClose={close}
              title={title}
            />,
            document.body,
          )
        : null}
    </section>
  );
}

/** Autoplay may be refused (or, in tests, missing): the poster stays then. */
function play(element: HTMLVideoElement) {
  Promise.resolve(element.play?.()).catch(() => undefined);
}

type VideoCoverProps = {
  t: Translations;
  video: NonNullable<Project["video"]>;
  active: boolean;
  title: string;
  /** Opens the video in the lightbox, where it continues from here. */
  onEnlarge: (
    trigger: HTMLButtonElement,
    state: { time: number; playing: boolean },
  ) => void;
};

/**
 * Silent looping screencast. It loads and plays only while the detail is on
 * screen; with reduced motion or data saving it waits for a click on play.
 */
function VideoCover({ t, video, active, title, onEnlarge }: VideoCoverProps) {
  const copy = t.projects;
  const ref = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  // A pause by the visitor sticks until they press play again.
  const pausedByUser = useRef(false);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    if (!active) {
      element.pause();
      return;
    }
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const saveData = (
      navigator as Navigator & { connection?: { saveData?: boolean } }
    ).connection?.saveData;
    if (reduced.matches || saveData || pausedByUser.current) return;
    play(element);
  }, [active]);

  const toggle = () => {
    const element = ref.current;
    if (!element) return;
    if (element.paused) {
      pausedByUser.current = false;
      play(element);
    } else {
      pausedByUser.current = true;
      element.pause();
    }
  };

  const enlarge = (trigger: HTMLButtonElement) => {
    const element = ref.current;
    // The lightbox carries on as the cover was: playing, or paused (by the
    // visitor, reduced motion or data saving).
    onEnlarge(trigger, {
      time: element?.currentTime ?? 0,
      playing: element ? !element.paused : false,
    });
  };

  return (
    <figure className={`${styles.cover} ${styles.videoCover}`}>
      <video
        ref={ref}
        className={styles.coverVideo}
        src={video.src}
        poster={video.poster}
        aria-label={copy.video.replace("{title}", title)}
        muted
        loop
        playsInline
        preload="none"
        disablePictureInPicture
        onClick={toggle}
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
      />
      <button
        type="button"
        className={`${styles.videoButton} ${styles.videoToggle}`}
        onClick={toggle}
        aria-label={playing ? copy.pauseVideo : copy.playVideo}
      >
        {playing ? (
          <Pause size={14} strokeWidth={2.2} aria-hidden="true" />
        ) : (
          <Play size={14} strokeWidth={2.2} aria-hidden="true" />
        )}
      </button>
      <button
        type="button"
        className={`${styles.videoButton} ${styles.zoomBadge}`}
        onClick={(event) => enlarge(event.currentTarget)}
        aria-label={copy.enlargeVideo}
      >
        <Maximize2 size={14} strokeWidth={2.2} aria-hidden="true" />
        {copy.zoom}
      </button>
    </figure>
  );
}

type ItemSectionProps = {
  label: string;
  items: readonly string[];
  /** grid: numbered tiles; rows: a numbered spec sheet. */
  variant: "grid" | "rows";
};

/** "Name – explanation" items get the name set apart. */
function splitItem(item: string) {
  const match = item.match(/^(.{2,40}?)\s[–—]\s(.+)$/);
  return match
    ? { name: match[1], rest: match[2] }
    : { name: null, rest: item };
}

function ItemSection({ label, items, variant }: ItemSectionProps) {
  return (
    <section className={styles.itemSection} aria-label={label}>
      <h4 className={styles.itemHead}>{label}</h4>
      <ol className={variant === "grid" ? styles.itemGrid : styles.itemRows}>
        {items.map((item, itemIndex) => {
          const { name, rest } =
            variant === "grid" ? splitItem(item) : { name: null, rest: item };
          return (
            <li key={item} className={styles.item}>
              <span className={styles.itemNumber} aria-hidden="true">
                {String(itemIndex + 1).padStart(2, "0")}
              </span>
              <span className={styles.itemText}>
                {name ? <strong>{name}</strong> : null}
                {rest}
              </span>
            </li>
          );
        })}
      </ol>
    </section>
  );
}
