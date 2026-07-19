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
  const projectTexts = t.page.projects as Record<string, string>;
  const project = projects.find((entry) => entry.slug === slug);

  if (!project) {
    return {
      title: t.page.projectDetail.notFound,
    };
  }

  return {
    title: `${projectTexts[project.titleKey] || project.titleKey} – ${t.page.projectDetail.projectDetails} | Julian Orth`,
    description: projectTexts[project.descriptionKey] || project.descriptionKey,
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
    <main className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-50 dark:from-gray-950 dark:via-gray-900 dark:to-gray-950 pt-24">
      <div className="max-w-6xl mx-auto px-4 sm:px-8 py-16">
        <Link
          href={`${buildLocalizedPath(currentLocale, "/")}#projects`}
          className="inline-flex items-center gap-2 text-gray-600 dark:text-gray-400 hover:text-purple-600 dark:hover:text-purple-400 transition-colors mb-8 group"
        >
          <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
          {detailTexts.backToProjects}
        </Link>

        <div className="mb-12">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-2 h-12 bg-gradient-to-b from-purple-500 to-blue-500 rounded-full" />
            <h1 className="text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-600 via-blue-600 to-pink-600 dark:from-purple-400 dark:via-blue-400 dark:to-pink-400">
              {title}
            </h1>
          </div>
          <p className="text-xl text-gray-700 dark:text-gray-300 leading-relaxed max-w-3xl">
            {description}
          </p>

          <div className="flex flex-wrap gap-4 mt-8">
            <a
              href={project.link}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-500 hover:to-blue-500 text-white rounded-xl font-medium transition-all hover:scale-105 shadow-lg shadow-purple-500/25"
            >
              <ArrowUpRight className="w-5 h-5" />
              {detailTexts.liveDemo}
            </a>
            <a
              href={project.github}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-2 px-6 py-3 bg-gray-200 dark:bg-gray-800 hover:bg-gray-300 dark:hover:bg-gray-700 text-gray-900 dark:text-white rounded-xl font-medium transition-all hover:scale-105"
            >
              <ArrowUpRight className="w-5 h-5" />
              {detailTexts.viewCode}
            </a>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-6 mb-12">
          <div className="bg-gradient-to-br from-gray-100 to-gray-50 dark:from-gray-900 dark:to-gray-800 border border-gray-200 dark:border-gray-800 rounded-2xl p-6">
            <div className="flex items-center gap-3 mb-2">
              <Calendar className="w-5 h-5 text-purple-600 dark:text-purple-400" />
              <h3 className="font-semibold text-gray-700 dark:text-gray-300">
                {detailTexts.year}
              </h3>
            </div>
            <p className="text-2xl font-bold text-gray-900 dark:text-white">
              {project.year}
            </p>
          </div>
          <div className="bg-gradient-to-br from-gray-100 to-gray-50 dark:from-gray-900 dark:to-gray-800 border border-gray-200 dark:border-gray-800 rounded-2xl p-6">
            <div className="flex items-center gap-3 mb-2">
              <Code2 className="w-5 h-5 text-blue-600 dark:text-blue-400" />
              <h3 className="font-semibold text-gray-700 dark:text-gray-300">
                {detailTexts.role}
              </h3>
            </div>
            <p className="text-2xl font-bold text-gray-900 dark:text-white">
              {role}
            </p>
          </div>
          <div className="bg-gradient-to-br from-gray-100 to-gray-50 dark:from-gray-900 dark:to-gray-800 border border-gray-200 dark:border-gray-800 rounded-2xl p-6">
            <div className="flex items-center gap-3 mb-2">
              <Sparkles className="w-5 h-5 text-pink-600 dark:text-pink-400" />
              <h3 className="font-semibold text-gray-700 dark:text-gray-300">
                {detailTexts.technologies}
              </h3>
            </div>
            <div className="flex flex-wrap gap-2 mt-3">
              {project.tags.map((tag) => (
                <span
                  key={tag}
                  className="px-3 py-1 text-sm bg-purple-100 dark:bg-purple-500/10 text-purple-700 dark:text-purple-300 rounded-full border border-purple-200 dark:border-purple-500/20"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="border-t border-gray-200 dark:border-gray-800 mb-12" />

        <ProjectImages
          images={project.images}
          title={title}
          sectionTitle={detailTexts.projectImages}
        />

        <section className="mb-12">
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">
            {detailTexts.keyFeatures}
          </h2>
          <div className="grid md:grid-cols-2 gap-4">
            {features.map((feature, index) => (
              <div
                key={index}
                className="flex items-start gap-3 bg-gradient-to-br from-gray-100 to-gray-50 dark:from-gray-900 dark:to-gray-800 border border-gray-200 dark:border-gray-800 rounded-xl p-4 hover:border-purple-400 dark:hover:border-purple-500/50 transition-colors"
              >
                <div className="w-6 h-6 rounded-full bg-gradient-to-br from-purple-500 to-blue-500 flex items-center justify-center flex-shrink-0 mt-0.5">
                  <span className="text-white text-xs font-bold">
                    {index + 1}
                  </span>
                </div>
                <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                  {feature}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">
            {detailTexts.technicalImplementation}
          </h2>
          <div className="bg-gradient-to-br from-gray-100 to-gray-50 dark:from-gray-900 dark:to-gray-800 border border-gray-200 dark:border-gray-800 rounded-2xl p-8">
            <ul className="space-y-4">
              {technicalDetails.map((detail, index) => (
                <li key={index} className="flex items-start gap-3">
                  <div className="w-2 h-2 rounded-full bg-blue-500 dark:bg-blue-400 mt-2 flex-shrink-0" />
                  <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                    {detail}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <div className="bg-gradient-to-r from-purple-100 via-blue-100 to-pink-100 dark:from-purple-900/20 dark:via-blue-900/20 dark:to-pink-900/20 border border-purple-200 dark:border-purple-500/30 rounded-2xl p-8 text-center">
          <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
            {detailTexts.bottomHeading}
          </h3>
          <p className="text-gray-700 dark:text-gray-400 mb-6">
            {detailTexts.bottomCopy}
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <a
              href={project.link}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-500 hover:to-blue-500 text-white rounded-xl font-medium transition-all hover:scale-105"
            >
              <ArrowUpRight className="w-5 h-5" />
              {detailTexts.visitLiveSite}
            </a>
            <a
              href={project.github}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-2 px-6 py-3 bg-gray-200 dark:bg-gray-800 hover:bg-gray-300 dark:hover:bg-gray-700 text-gray-900 dark:text-white rounded-xl font-medium transition-all hover:scale-105"
            >
              <ArrowUpRight className="w-5 h-5" />
              {detailTexts.viewOnGitHub}
            </a>
          </div>
        </div>
      </div>
    </main>
  );
}
