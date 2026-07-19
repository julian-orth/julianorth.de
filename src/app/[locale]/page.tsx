"use client";

import { useContext, useEffect, useMemo, useState } from "react";
import { LocaleContext } from "./LocaleContext";
import { ContactDialog } from "./home/ContactDialog";
import { CvDialog } from "./home/CvDialog";
import { HomeSections } from "./home/HomeSections";
import type { HomeProject } from "./home/types";

export default function Page() {
  const localeContext = useContext(LocaleContext);
  if (!localeContext) throw new Error("LocaleContext not found");
  const { t } = localeContext;
  const [dialogOpen, setDialogOpen] = useState(false);
  const [contactDialogOpen, setContactDialogOpen] = useState(false);

  const openCvDialog = () => setDialogOpen(true);
  const openContactDialog = () => setContactDialogOpen(true);

  const closeCvDialog = () => setDialogOpen(false);
  const closeContactDialog = () => setContactDialogOpen(false);

  useEffect(() => {
    if (!dialogOpen && !contactDialogOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setDialogOpen(false);
        setContactDialogOpen(false);
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [contactDialogOpen, dialogOpen]);

  useEffect(() => {
    const navLinks = Array.from(
      document.querySelectorAll<HTMLElement>("#site-navigation a"),
    );
    const sections = ["work", "about", "contact"];
    const sectionElements = sections
      .map((id) => document.getElementById(id))
      .filter(Boolean) as HTMLElement[];
    const linkBySectionId = new Map<string, HTMLElement>();

    navLinks.forEach((link) => {
      const href = link.getAttribute("href") || "";
      const anchor = href.split("#")[1];
      if (anchor) {
        linkBySectionId.set(anchor, link);
      }
    });

    if (!navLinks.length || !sectionElements.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const link = linkBySectionId.get(entry.target.id);
          if (!link) return;
          if (entry.isIntersecting) {
            navLinks.forEach((item) => item.removeAttribute("data-active"));
            link.setAttribute("data-active", "true");
          }
        });
      },
      { rootMargin: "-45% 0px -45% 0px", threshold: 0 },
    );

    sectionElements.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  const projects = useMemo(
    (): HomeProject[] => [
      {
        title: t.page.projects.movieRecommender,
        kind: t.page.projects.kindProduct,
        description: t.page.projects.movieRecommenderDesc,
        tags: ["React", "TypeScript", "OpenAI", "Firebase"],
        link: "https://popcornai-ai-movie-recommender.vercel.app/",
        github: "https://github.com/julian-orth/ai-movie-recommender",
      },
      {
        title: t.page.projects.frontendToolkit,
        kind: t.page.projects.kindTool,
        description: t.page.projects.frontendToolkitDesc,
        tags: ["React", "Next.js", "TypeScript", "Custom CSS"],
        link: "https://frontend-toolkit-vercel.vercel.app/",
        github: "https://github.com/julian-orth/frontend-toolkit",
      },
      {
        title: t.page.projects.portfolioTitle,
        kind: t.page.projects.kindExperiment,
        description: t.page.projects.portfolioDescription,
        tags: ["Next.js", "TypeScript", "Framer Motion", "Sanity"],
        link: "#",
        github: "https://github.com/julian-orth/portfolio-2026-2",
      },
    ],
    [
      t.page.projects.movieRecommender,
      t.page.projects.movieRecommenderDesc,
      t.page.projects.frontendToolkit,
      t.page.projects.frontendToolkitDesc,
      t.page.projects.kindProduct,
      t.page.projects.kindTool,
      t.page.projects.kindExperiment,
      t.page.projects.portfolioTitle,
      t.page.projects.portfolioDescription,
    ],
  );

  const pageTranslations = t.page;

  return (
    <>
      <HomeSections
        page={pageTranslations}
        projects={projects}
        onOpenCvDialog={openCvDialog}
        onOpenContactDialog={openContactDialog}
      />
      {dialogOpen ? (
        <CvDialog page={pageTranslations} onClose={closeCvDialog} />
      ) : null}
      {contactDialogOpen ? (
        <ContactDialog page={pageTranslations} onClose={closeContactDialog} />
      ) : null}
    </>
  );
}
