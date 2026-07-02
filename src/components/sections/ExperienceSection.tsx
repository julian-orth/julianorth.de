"use client";

import { Briefcase, MapPin, Calendar, GraduationCap } from "lucide-react";

interface Job {
  title: string;
  company: string;
  location: string;
  period: string;
  highlightsBold: string[];
  highlightsRest: string[];
}

interface Degree {
  degree: string;
  institution: string;
  location: string;
  period: string;
  field: string;
}

interface ExperienceSectionProps {
  t: {
    page: {
      experienceHeading: string;
      experience: {
        intro: string;
        jobs: Job[];
      };
      education?: {
        heading: string;
        intro: string;
        degrees: Degree[];
      };
    };
  };
}

export function ExperienceSection({ t }: ExperienceSectionProps) {
  return (
    <section id="experience" className="mb-20 sm:mb-32">
      <div className="max-w-5xl mx-auto px-6 sm:px-10">
        <div className="text-center mb-8 sm:mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold mb-3 sm:mb-4 text-gray-900 dark:text-white">
            {t.page.experienceHeading}
          </h2>
          <p className="text-gray-600 dark:text-gray-400 text-base sm:text-lg">
            {t.page.experience.intro}
          </p>
        </div>

        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-purple-500 via-blue-500 to-purple-500 hidden md:block" />

          <div className="space-y-4 sm:space-y-6">
            {t.page.experience.jobs.map((job: Job, index: number) => (
              <div
                key={index}
                className="group relative bg-gradient-to-br from-gray-100 to-gray-50 dark:from-gray-900 dark:to-gray-800 border border-gray-200 dark:border-gray-800 rounded-xl sm:rounded-2xl p-4 sm:p-6 hover:border-purple-400 dark:hover:border-purple-500/50 transition-all duration-300 md:ml-20"
              >
                {/* Timeline dot */}
                <div className="absolute -left-[4.0rem] top-6 w-8 h-8 bg-gradient-to-br from-purple-600 to-blue-600 rounded-full border-4 border-white dark:border-gray-900 hidden md:flex items-center justify-center">
                  <Briefcase className="w-4 h-4 text-white" />
                </div>

                <div className="absolute inset-0 bg-gradient-to-br from-purple-600/0 to-blue-600/0 group-hover:from-purple-600/5 group-hover:to-blue-600/5 rounded-2xl transition-all duration-300" />

                <div className="relative">
                  <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-2 sm:gap-3 mb-3 sm:mb-4">
                    <div>
                      <h3 className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white mb-1.5 group-hover:text-purple-600 dark:group-hover:text-purple-400 transition-colors">
                        {job.title}
                      </h3>
                      <div className="flex flex-wrap items-center gap-2 sm:gap-3 text-sm sm:text-base text-gray-600 dark:text-gray-400">
                        <div className="flex items-center gap-1.5 sm:gap-2">
                          <Briefcase className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-blue-500" />
                          <span className="font-medium text-blue-600 dark:text-blue-400">
                            {job.company}
                          </span>
                        </div>
                        <div className="flex items-center gap-1.5 sm:gap-2">
                          <MapPin className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-purple-500" />
                          <span>{job.location}</span>
                        </div>
                      </div>
                    </div>
                    <div className="inline-flex items-center gap-1 sm:gap-1.5 px-2.5 sm:px-3 py-1 sm:py-1.5 bg-purple-500/10 rounded-full border border-purple-500/20 text-purple-600 dark:text-purple-400 font-medium whitespace-nowrap text-xs sm:text-sm self-start">
                      <Calendar className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
                      {job.period}
                    </div>
                  </div>

                  <ul className="space-y-2">
                    {job.highlightsBold &&
                      job.highlightsRest &&
                      job.highlightsBold.map((bold: string, hIndex: number) => (
                        <li
                          key={hIndex}
                          className="flex items-start gap-2.5 text-gray-600 dark:text-gray-400 text-sm leading-relaxed"
                        >
                          <div className="flex-shrink-0 w-5 h-5 rounded-full bg-blue-500/10 flex items-center justify-center mt-1">
                            <div className="w-1.5 h-1.5 bg-blue-500 rounded-full" />
                          </div>
                          <span>
                            <span className="font-bold text-gray-800 dark:text-gray-200">
                              {bold}
                            </span>
                            <span> – {job.highlightsRest[hIndex]}</span>
                          </span>
                        </li>
                      ))}
                  </ul>
                </div>
              </div>
            ))}

            {/* Education Section Header */}
            <div className="relative md:ml-20 pt-6 sm:pt-8 pb-2 text-center">
              <h3 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white mb-2">
                {t.page.education?.heading}
              </h3>
              <p className="text-sm sm:text-base text-gray-600 dark:text-gray-400">
                {t.page.education?.intro}
              </p>
            </div>

            {/* Education degrees */}
            {t.page.education &&
              t.page.education.degrees.map((degree: Degree, index: number) => (
                <div
                  key={`edu-${index}`}
                  className="group relative bg-gradient-to-br from-gray-100 to-gray-50 dark:from-gray-900 dark:to-gray-800 border border-gray-200 dark:border-gray-800 rounded-xl sm:rounded-2xl p-4 sm:p-6 hover:border-blue-400 dark:hover:border-blue-500/50 transition-all duration-300 md:ml-20"
                >
                  {/* Timeline dot */}
                  <div className="absolute -left-[4.0rem] top-6 w-8 h-8 bg-gradient-to-br from-blue-600 to-purple-600 rounded-full border-4 border-white dark:border-gray-900 hidden md:flex items-center justify-center">
                    <GraduationCap className="w-4 h-4 text-white" />
                  </div>

                  <div className="absolute inset-0 bg-gradient-to-br from-blue-600/0 to-purple-600/0 group-hover:from-blue-600/5 group-hover:to-purple-600/5 rounded-2xl transition-all duration-300" />

                  <div className="relative">
                    <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-2 sm:gap-3 mb-3">
                      <div>
                        <h3 className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white mb-1.5 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                          {degree.degree}
                        </h3>
                        <div className="flex flex-wrap items-center gap-2 sm:gap-3 text-sm sm:text-base text-gray-600 dark:text-gray-400">
                          <div className="flex items-center gap-1.5 sm:gap-2">
                            <GraduationCap className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-blue-500" />
                            <span className="font-medium text-blue-600 dark:text-blue-400">
                              {degree.institution}
                            </span>
                          </div>
                          <div className="flex items-center gap-1.5 sm:gap-2">
                            <MapPin className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-purple-500" />
                            <span>{degree.location}</span>
                          </div>
                        </div>
                      </div>
                      <div className="inline-flex items-center gap-1 sm:gap-1.5 px-2.5 sm:px-3 py-1 sm:py-1.5 bg-blue-500/10 rounded-full border border-blue-500/20 text-blue-600 dark:text-blue-400 font-medium whitespace-nowrap text-xs sm:text-sm self-start">
                        <Calendar className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
                        {degree.period}
                      </div>
                    </div>

                    <p className="text-sm sm:text-base text-gray-600 dark:text-gray-400 leading-relaxed">
                      {degree.field}
                    </p>
                  </div>
                </div>
              ))}
          </div>
        </div>
      </div>
    </section>
  );
}
