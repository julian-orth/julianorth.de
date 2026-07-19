import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import {
  ArrowUpRight,
  ArrowLeft,
  Calendar,
  Code2,
  Sparkles,
} from "lucide-react";
import ProjectImages from "@/components/ProjectImages";
import { getTranslations } from "@/i18n";
import { buildLocalizedPath } from "@/i18n/routing";
import styles from "./ProjectDetailPage.module.css";

interface ProjectData {
  slug: string;
  titleKey: string;
  descriptionKey: string;
  link: string;
  github: string;
  tags: string[];
  images: string[];
  featuresKey: string;
  technicalDetailsKey: string;
  year: string;
  roleKey: string;
}

const projects: ProjectData[] = [
  {
    slug: "ai-movie-recommender",
    titleKey: "movieRecommender",
    descriptionKey: "movieRecommenderDesc",
    link: "https://popcornai-ai-movie-recommender.vercel.app/",
    github: "https://github.com/julian-orth/ai-movie-recommender",
    tags: ["React", "TypeScript", "OpenAI", "Firebase"],
    images: [
      "/images/projects/popcornai_screenshot.png",
      "/images/projects/popcorinai_screenshot2.png",
    ],
    featuresKey: "movieRecommenderFeatures",
    technicalDetailsKey: "movieRecommenderTech",
    year: "2026",
    roleKey: "fullStackDev",
  },
  {
    slug: "frontend-toolkit",
    titleKey: "frontendToolkit",
    descriptionKey: "frontendToolkitDesc",
    link: "https://frontend-toolkit-vercel.vercel.app/",
    github: "https://github.com/julian-orth/frontend-toolkit",
    tags: ["React", "Next.js", "TypeScript", "Custom CSS"],
    images: [
      "/images/projects/developertools_screenshot2.png",
      "/images/projects/developertools_screenshot.png",
    ],
    featuresKey: "frontendToolkitFeatures",
    technicalDetailsKey: "frontendToolkitTech",
    year: "2025",
    roleKey: "fullStackDevDesign",
  },
];

export async function generateStaticParams() {
  const locales = ["de", "en"];

  return locales.flatMap((locale) =>
    projects.map((project) => ({
      locale,
      slug: project.slug,
    })),
  );
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string; locale: string }>;
}): Promise<Metadata> {
  const { slug, locale } = await params;
  const currentLocale = locale === "en" ? "en" : "de";
  const t = getTranslations(currentLocale);
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://julianorth.de";
  const projectTexts = t.page.projects as Record<string, string>;
  const project = projects.find((entry) => entry.slug === slug);

  if (!project) {
    return {
      title: t.page.projectDetail.notFound,
      robots: {
        index: false,
        follow: false,
      },
    };
  }

  const title = projectTexts[project.titleKey] || project.titleKey;
  const description =
    projectTexts[project.descriptionKey] || project.descriptionKey;
  const dePath = buildLocalizedPath("de", `/projects/${slug}`);
  const enPath = buildLocalizedPath("en", `/projects/${slug}`);
  const canonicalPath = buildLocalizedPath(currentLocale, `/projects/${slug}`);
  const canonicalUrl = `${siteUrl}${canonicalPath}`;
  const ogImage = `${siteUrl}${project.images[0]}`;

  return {
    title: `${title} - ${t.page.projectDetail.projectDetails} | Julian Orth`,
    description,
    alternates: {
      canonical: canonicalPath,
      languages: {
        de: dePath,
        en: enPath,
        "x-default": dePath,
      },
    },
    openGraph: {
      title,
      description,
      type: "article",
      locale: currentLocale,
      url: canonicalUrl,
      images: [
        {
          url: ogImage,
          width: 1600,
          height: 900,
          alt: `${title} preview image`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [ogImage],
    },
  };
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string; locale: string }>;
}) {
  const { slug, locale } = await params;
  const currentLocale = locale === "en" ? "en" : "de";
  const t = getTranslations(currentLocale);
  const projectTexts = t.page.projects as Record<string, string>;
  const detailTexts = t.page.projectDetail;
  const roleTexts = detailTexts.roles as Record<string, string>;
  const featureTexts = detailTexts.features as Record<string, string[]>;
  const technicalTexts = detailTexts.technicalDetails as Record<
    string,
    string[]
  >;
  const project = projects.find((entry) => entry.slug === slug);

  if (!project) {
    notFound();
  }

  const title = projectTexts[project.titleKey] || project.titleKey;
  const description =
    projectTexts[project.descriptionKey] || project.descriptionKey;
  const role = roleTexts[project.roleKey] || project.roleKey;
  const features = featureTexts[project.featuresKey] || [];
  const technicalDetails = technicalTexts[project.technicalDetailsKey] || [];

  return (
    <main className={styles.page}>
      <div className={styles.container}>
        <Link
          href={`${buildLocalizedPath(currentLocale, "/")}#projects`}
          className={styles.backLink}
        >
          <ArrowLeft size={18} aria-hidden="true" />
          {detailTexts.backToProjects}
        </Link>

        <div className={styles.hero}>
          <h1 className={styles.heroTitle}>{title}</h1>
          <p className={styles.heroLead}>{description}</p>

          <div className={styles.heroActions}>
            <a
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.heroAction}
            >
              <ArrowUpRight size={16} aria-hidden="true" />
              {detailTexts.liveDemo}
            </a>
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.heroActionGhost}
            >
              <ArrowUpRight size={16} aria-hidden="true" />
              {detailTexts.viewCode}
            </a>
          </div>
        </div>

        <div className={styles.metaGrid}>
          <section className={styles.metaCard} aria-label={detailTexts.year}>
            <div className={styles.metaCardHead}>
              <Calendar size={16} aria-hidden="true" />
              <h2>{detailTexts.year}</h2>
            </div>
            <p className={styles.metaCardValue}>{project.year}</p>
          </section>
          <section className={styles.metaCard} aria-label={detailTexts.role}>
            <div className={styles.metaCardHead}>
              <Code2 size={16} aria-hidden="true" />
              <h2>{detailTexts.role}</h2>
            </div>
            <p className={styles.metaCardValue}>{role}</p>
          </section>
          <section
            className={styles.metaCard}
            aria-label={detailTexts.technologies}
          >
            <div className={styles.metaCardHead}>
              <Sparkles size={16} aria-hidden="true" />
              <h2>{detailTexts.technologies}</h2>
            </div>
            <div className={styles.tagList}>
              {project.tags.map((tag) => (
                <span key={tag} className={styles.tag}>
                  {tag}
                </span>
              ))}
            </div>
          </section>
        </div>

        <hr className={styles.divider} />

        <ProjectImages
          images={project.images}
          title={title}
          sectionTitle={detailTexts.projectImages}
        />

        <section className={styles.section}>
          <h2 className={styles.sectionHeading}>{detailTexts.keyFeatures}</h2>
          <div className={styles.featureGrid}>
            {features.map((feature, index) => (
              <article key={feature} className={styles.featureItem}>
                <span className={styles.featureIndex}>{index + 1}</span>
                <p className={styles.featureText}>{feature}</p>
              </article>
            ))}
          </div>
        </section>

        <section className={styles.section}>
          <h2 className={styles.sectionHeading}>
            {detailTexts.technicalImplementation}
          </h2>
          <div className={styles.technicalPanel}>
            <ul className={styles.technicalList}>
              {technicalDetails.map((detail) => (
                <li key={detail} className={styles.technicalItem}>
                  <span className={styles.bullet} aria-hidden="true" />
                  <p className={styles.technicalText}>{detail}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className={styles.callout}>
          <h2 className={styles.calloutTitle}>{detailTexts.bottomHeading}</h2>
          <p className={styles.calloutCopy}>{detailTexts.bottomCopy}</p>
          <div className={styles.calloutActions}>
            <a
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.heroAction}
            >
              <ArrowUpRight size={16} aria-hidden="true" />
              {detailTexts.visitLiveSite}
            </a>
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.heroActionGhost}
            >
              <ArrowUpRight size={16} aria-hidden="true" />
              {detailTexts.viewOnGitHub}
            </a>
          </div>
        </section>
      </div>
    </main>
  );
}
