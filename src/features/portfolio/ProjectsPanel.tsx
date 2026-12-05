"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { projects, type Project } from "@/content/projects";
import { profileLinks } from "@/content/site";
import { buildLocalizedPath, type Locale } from "@/i18n/routing";
import type { Translations } from "@/i18n";
import { Drawer, revealStyle } from "./Drawer";
import { PanelHeader } from "./PanelHeader";
import { useSheetDismiss } from "./sheetGesture";
import { useFocusScope } from "./useFocusScope";
import shared from "./Portfolio.module.css";
import styles from "./ProjectsPanel.module.css";

type ProjectsPanelProps = {
  locale: Locale;
  t: Translations;
  open: boolean;
  /** Index of the project whose detail view is shown, or null for the list. */
  detailIndex: number | null;
  onOpenDetail: (index: number) => void;
  onCloseDetail: () => void;
  onClose: () => void;
};

const PREVIEW_ITEMS = 3;

export function ProjectsPanel({
  locale,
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

  return (
    <Drawer id="projects" label={t.rail.items.projects} open={open} onDismiss={onClose}>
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
          locale={locale}
          t={t}
          project={projects[activeIndex]}
          index={activeIndex}
          onBack={onCloseDetail}
          onNext={() => onOpenDetail((activeIndex + 1) % projects.length)}
        />
      </article>
    </Drawer>
  );
}

type ProjectDetailProps = {
  locale: Locale;
  t: Translations;
  project: Project;
  index: number;
  onBack: () => void;
  onNext: () => void;
};

function ProjectDetail({
  locale,
  t,
  project,
  index,
  onBack,
  onNext,
}: ProjectDetailProps) {
  const copy = t.projects;
  const text = copy.items[project.id];
  const cover = project.images[0];

  return (
    <div className={styles.detailScroll}>
      <div className={styles.detailTop}>
        <button
          type="button"
          className={styles.backButton}
          onClick={onBack}
          data-detail-back
        >
          <ArrowLeft size={16} strokeWidth={2} aria-hidden="true" />
          {copy.allProjects}
        </button>
        <span className={styles.detailMeta}>
          {copy.counter
            .replace("{current}", String(index + 1).padStart(2, "0"))
            .replace("{total}", String(projects.length).padStart(2, "0"))}
          {" · "}
          {text.kind} · {project.year}
        </span>
      </div>

      <h3 className={styles.detailTitle}>{text.title}</h3>

      {cover ? (
        <div className={styles.cover}>
          <Image
            src={cover}
            alt={copy.screenshotAlt.replace("{title}", text.title)}
            fill
            sizes="(max-width: 900px) 100vw, 820px"
            className={styles.coverImage}
          />
        </div>
      ) : null}

      <p className={styles.lead}>{text.description}</p>

      <dl className={styles.fields}>
        <div className={styles.field}>
          <dt>{copy.fields.role}</dt>
          <dd>{text.role}</dd>
        </div>
        <div className={styles.field}>
          <dt>{copy.fields.highlights}</dt>
          <dd>
            <ul className={styles.bullets}>
              {text.features.slice(0, PREVIEW_ITEMS).map((feature) => (
                <li key={feature}>{feature}</li>
              ))}
            </ul>
          </dd>
        </div>
        <div className={styles.field}>
          <dt>{copy.fields.implementation}</dt>
          <dd>
            <ul className={styles.bullets}>
              {text.technical.slice(0, PREVIEW_ITEMS).map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </dd>
        </div>
      </dl>

      <div className={styles.detailFooter}>
        <ul className={styles.tags} aria-label={t.projectDetail.technologies}>
          {project.tags.map((tag) => (
            <li key={tag}>{tag}</li>
          ))}
        </ul>
        <div className={styles.links}>
          {project.liveUrl ? (
            <a href={project.liveUrl} target="_blank" rel="noopener noreferrer">
              {copy.live} ↗
            </a>
          ) : null}
          <a href={project.repoUrl} target="_blank" rel="noopener noreferrer">
            {copy.code} ↗
          </a>
          {project.hasCaseStudy ? (
            <Link href={buildLocalizedPath(locale, `/projects/${project.id}`)}>
              {copy.caseStudy}
            </Link>
          ) : null}
          <button type="button" className={styles.nextButton} onClick={onNext}>
            {copy.nextProject}
            <ArrowRight size={16} strokeWidth={2} aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
}
