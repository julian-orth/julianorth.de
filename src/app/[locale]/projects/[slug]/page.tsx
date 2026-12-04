import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";
import PageChrome from "@/components/PageChrome";
import ProjectImages from "@/components/ProjectImages";
import { caseStudyProjects, getProject } from "@/content/projects";
import { getSiteUrl } from "@/content/site";
import { getTranslations } from "@/i18n";
import { buildLocalizedPath, LOCALES } from "@/i18n/routing";
import styles from "./ProjectDetailPage.module.css";

type RouteParams = { slug: string; locale: string };

export async function generateStaticParams() {
  return LOCALES.flatMap((locale) =>
    caseStudyProjects.map((project) => ({ locale, slug: project.id })),
  );
}

export async function generateMetadata({
  params,
}: {
  params: Promise<RouteParams>;
}): Promise<Metadata> {
  const { slug, locale } = await params;
  const currentLocale = locale === "en" ? "en" : "de";
  const t = getTranslations(currentLocale);
  const project = getProject(slug);

  if (!project?.hasCaseStudy) {
    return {
      title: t.projectDetail.notFound,
      robots: { index: false, follow: false },
    };
  }

  const { title, description } = t.projects.items[project.id];
  const path = `/projects/${slug}`;
  const dePath = buildLocalizedPath("de", path);
  const enPath = buildLocalizedPath("en", path);
  const canonicalPath = buildLocalizedPath(currentLocale, path);
  const siteUrl = getSiteUrl();
  const ogImage = `${siteUrl}${project.images[0]}`;

  return {
    title: `${title} - ${t.projectDetail.projectDetails} | Julian Orth`,
    description,
    alternates: {
      canonical: canonicalPath,
      languages: { de: dePath, en: enPath, "x-default": dePath },
    },
    openGraph: {
      title,
      description,
      type: "article",
      locale: currentLocale,
      url: `${siteUrl}${canonicalPath}`,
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
  params: Promise<RouteParams>;
}) {
  const { slug, locale } = await params;
  const currentLocale = locale === "en" ? "en" : "de";
  const t = getTranslations(currentLocale);
  const project = getProject(slug);

  if (!project?.hasCaseStudy) notFound();

  const text = t.projects.items[project.id];
  const copy = t.projectDetail;

  return (
    <PageChrome>
      <article className={styles.article}>
        <header className={styles.hero}>
          <p className={styles.kicker}>
            {text.kind} · {project.year}
          </p>
          <h1 className={styles.title}>{text.title}</h1>
          <p className={styles.lead}>{text.description}</p>

          <div className={styles.actions}>
            {project.liveUrl ? (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={`${styles.action} ${styles.actionSolid}`}
              >
                {copy.liveDemo}
                <ArrowUpRight size={16} aria-hidden="true" />
              </a>
            ) : null}
            <a
              href={project.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={`${styles.action} ${styles.actionOutline}`}
            >
              {copy.viewCode}
              <ArrowUpRight size={16} aria-hidden="true" />
            </a>
          </div>
        </header>

        <dl className={styles.meta}>
          <div className={styles.metaItem}>
            <dt>{copy.year}</dt>
            <dd>{project.year}</dd>
          </div>
          <div className={styles.metaItem}>
            <dt>{copy.role}</dt>
            <dd>{text.role}</dd>
          </div>
          <div className={styles.metaItem}>
            <dt>{copy.technologies}</dt>
            <dd>
              <ul className={styles.tags}>
                {project.tags.map((tag) => (
                  <li key={tag}>{tag}</li>
                ))}
              </ul>
            </dd>
          </div>
        </dl>

        <ProjectImages
          images={[...project.images]}
          title={text.title}
          sectionTitle={copy.projectImages}
        />

        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>{copy.keyFeatures}</h2>
          <ol className={styles.features}>
            {text.features.map((feature, index) => (
              <li key={feature} className={styles.feature}>
                <span className={styles.featureIndex}>
                  {String(index + 1).padStart(2, "0")}
                </span>
                {feature}
              </li>
            ))}
          </ol>
        </section>

        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>
            {copy.technicalImplementation}
          </h2>
          <ul className={styles.technical}>
            {text.technical.map((detail) => (
              <li key={detail}>{detail}</li>
            ))}
          </ul>
        </section>

        <aside className={styles.callout}>
          <h2 className={styles.calloutTitle}>{copy.bottomHeading}</h2>
          <p>{copy.bottomCopy}</p>
          <div className={styles.actions}>
            {project.liveUrl ? (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={`${styles.action} ${styles.actionSolid}`}
              >
                {copy.visitLiveSite}
                <ArrowUpRight size={16} aria-hidden="true" />
              </a>
            ) : null}
            <a
              href={project.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={`${styles.action} ${styles.actionOutlineDark}`}
            >
              {copy.viewOnGitHub}
              <ArrowUpRight size={16} aria-hidden="true" />
            </a>
          </div>
        </aside>
      </article>
    </PageChrome>
  );
}
