"use client";

import { Check, ChevronDown } from "lucide-react";

interface AboutSectionProps {
  t: {
    page: {
      aboutHeading: string;
      about: {
        paragraph: string;
        highlights: string;
        bulletsBold: string[];
        bulletsRest: string[];
        viewTechStack: string;
        years_experience: string;
        frontend_development: string;
      };
    };
  };
}

export function AboutSection({ t }: AboutSectionProps) {
  return (
    <section id="about" className="mb-16 sm:mb-32">
      <div className="max-w-5xl mx-auto px-6 sm:px-10">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-start">
          <div>
            <h2 className="text-3xl sm:text-4xl font-bold mb-4 sm:mb-6 text-gray-900 dark:text-white">
              {t.page.aboutHeading}
            </h2>
            <p className="text-base sm:text-lg text-gray-600 dark:text-gray-400 leading-relaxed mb-4 sm:mb-6">
              {t.page.about.paragraph}
            </p>
            <div className="space-y-2 sm:space-y-3">
              <p className="text-gray-700 dark:text-gray-300 font-medium text-sm sm:text-base">
                {t.page.about.highlights}
              </p>
              <ul className="space-y-2 sm:space-y-2.5">
                {t.page.about.bulletsBold &&
                  t.page.about.bulletsRest &&
                  t.page.about.bulletsBold.map((bold: string, i: number) => (
                    <li
                      key={bold + i}
                      className="flex items-start gap-2 sm:gap-3 text-gray-600 dark:text-gray-400 text-sm sm:text-base"
                    >
                      <Check className="w-5 h-5 sm:w-6 sm:h-6 text-purple-500 flex-shrink-0 mt-0.5" />
                      <span>
                        <span className="font-bold text-gray-800 dark:text-gray-200">
                          {bold}
                        </span>
                        <span> – {t.page.about.bulletsRest[i]}</span>
                      </span>
                    </li>
                  ))}
              </ul>
              <a
                href="#skills"
                className="inline-flex items-center gap-2 mt-3 sm:mt-4 text-sm sm:text-base text-purple-600 dark:text-purple-400 hover:text-purple-700 dark:hover:text-purple-300 transition-colors font-medium group"
              >
                {t.page.about.viewTechStack}
                <ChevronDown className="w-4 h-4 group-hover:translate-y-0.5 transition-transform" />
              </a>
            </div>
          </div>
          <div className="bg-white dark:bg-gray-900 rounded-xl border-2 border-gray-200 dark:border-gray-800 p-8 sm:p-10 shadow-sm">
            <div className="text-center space-y-6">
              {/* Counter */}
              <div>
                <div className="text-6xl sm:text-7xl font-bold text-gray-900 dark:text-white tracking-tight">
                  7+
                </div>
              </div>

              {/* Description */}
              <div className="space-y-2">
                <div className="text-xl sm:text-2xl font-semibold text-gray-800 dark:text-gray-200">
                  {t.page.about.years_experience}
                </div>
                <div className="text-sm sm:text-base text-gray-600 dark:text-gray-400 uppercase tracking-widest font-medium">
                  {t.page.about.frontend_development}
                </div>
              </div>

              {/* Subtle accent line */}
              <div className="pt-4">
                <div className="w-16 h-1 bg-gradient-to-r from-purple-600 to-blue-600 dark:from-purple-500 dark:to-blue-500 mx-auto"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
