"use client";

import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { useParams } from "next/navigation";
import { buildLocalizedPath } from "../../i18n/routing";

interface Project {
  titleKey: string;
  descriptionKey: string;
  link: string;
  github?: string;
  tags: string[];
  detailsLink?: string;
  image: string;
}

const projects: Project[] = [
  {
    titleKey: "movieRecommender",
    descriptionKey: "movieRecommenderDesc",
    link: "https://popcornai-ai-movie-recommender.vercel.app/",
    github: "https://github.com/julian-orth/ai-movie-recommender",
    tags: ["React", "TypeScript", "OpenAI", "Firebase"],
    detailsLink: "/projects/ai-movie-recommender",
    image: "/images/projects/popcornai_screenshot.png",
  },
  {
    titleKey: "frontendToolkit",
    descriptionKey: "frontendToolkitDesc",
    link: "https://frontend-toolkit-vercel.vercel.app/",
    github: "https://github.com/julian-orth/frontend-toolkit",
    tags: ["React", "Next.js", "TypeScript", "Custom CSS"],
    detailsLink: "/projects/frontend-toolkit",
    image: "/images/projects/developertools_screenshot2.png",
  },
];

interface ProjectsSectionProps {
  t: {
    page: {
      projectsHeading: string;
      projectsSubheading: string;
      projects: {
        movieRecommender: string;
        movieRecommenderDesc: string;
        frontendToolkit: string;
        frontendToolkitDesc: string;
      };
      demo: string;
      viewDetails: string;
    };
  };
}

export function ProjectsSection({ t }: ProjectsSectionProps) {
  const params = useParams();
  const localeParam = params?.locale;
  const locale =
    (Array.isArray(localeParam) ? localeParam[0] : localeParam) === "en"
      ? "en"
      : "de";

  return (
    <section id="projects" className="mb-20 sm:mb-32">
      <div className="max-w-5xl mx-auto px-6 sm:px-10">
        <div className="text-center mb-8 sm:mb-12 lg:mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-3 sm:mb-4 text-gray-900 dark:text-white">
            {t.page.projectsHeading}
          </h2>
          <p className="text-gray-600 dark:text-gray-400 text-base sm:text-lg max-w-2xl mx-auto">
            {t.page.projectsSubheading}
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-4 sm:gap-6 lg:gap-8">
          {projects.map((project) => (
            <article
              key={project.titleKey}
              className="group bg-gray-100 dark:bg-gray-900 rounded-xl sm:rounded-2xl overflow-hidden border border-gray-200 dark:border-gray-800 hover:border-gray-300 dark:hover:border-gray-700 transition-all duration-300"
            >
              {/* Project screenshot */}
              <Link
                href={buildLocalizedPath(locale, project.detailsLink || "/")}
                className="block relative bg-gray-200 dark:bg-gray-800 overflow-hidden"
              >
                <Image
                  src={project.image}
                  alt={
                    t.page.projects[
                      project.titleKey as keyof typeof t.page.projects
                    ]
                  }
                  width={800}
                  height={600}
                  className="w-full h-auto object-contain group-hover:scale-[1.02] transition-transform duration-300"
                />
              </Link>

              <div className="p-6">
                {/* Title */}
                <Link
                  href={buildLocalizedPath(locale, project.detailsLink || "/")}
                  className="block mb-3"
                >
                  <h3 className="text-2xl font-bold text-gray-900 dark:text-white group-hover:text-purple-600 dark:group-hover:text-purple-400 transition-colors">
                    {
                      t.page.projects[
                        project.titleKey as keyof typeof t.page.projects
                      ]
                    }
                  </h3>
                </Link>

                <p className="text-sm sm:text-base text-gray-600 dark:text-gray-400 mb-3 sm:mb-4 leading-relaxed">
                  {
                    t.page.projects[
                      project.descriptionKey as keyof typeof t.page.projects
                    ]
                  }
                </p>

                {/* Tech stack tags */}
                <div className="flex flex-wrap gap-1.5 sm:gap-2 mb-4 sm:mb-6">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2 sm:px-3 py-0.5 sm:py-1 text-xs sm:text-sm bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 rounded-md sm:rounded-lg border border-gray-300 dark:border-gray-700"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Divider */}
                <div className="border-t border-gray-200 dark:border-gray-800 my-4 sm:my-6" />

                {/* Action buttons */}
                <div className="flex flex-wrap gap-2 sm:gap-3">
                  {/* Details link */}
                  <Link
                    href={buildLocalizedPath(locale, project.detailsLink || "/")}
                    className="flex items-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-1.5 sm:py-2 bg-purple-600 hover:bg-purple-500 text-white text-sm sm:text-base rounded-lg font-medium transition-colors"
                  >
                    <span>{t.page.viewDetails}</span>
                    <ArrowUpRight className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                  </Link>

                  {/* Live demo */}
                  {project.link !== "#" && (
                    <a
                      href={project.link}
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-center gap-2 px-4 py-2 bg-gray-200 dark:bg-gray-800 hover:bg-gray-300 dark:hover:bg-gray-700 text-gray-900 dark:text-white rounded-lg font-medium transition-colors"
                    >
                      <ArrowUpRight className="w-4 h-4" />
                      <span>{t.page.demo}</span>
                    </a>
                  )}

                  {/* GitHub */}
                  {project.github && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-center gap-2 px-4 py-2 bg-gray-200 dark:bg-gray-800 hover:bg-gray-300 dark:hover:bg-gray-700 text-gray-900 dark:text-white rounded-lg font-medium transition-colors"
                    >
                      <ArrowUpRight className="w-4 h-4" />
                      <span>GitHub</span>
                    </a>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
