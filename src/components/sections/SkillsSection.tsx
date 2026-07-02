"use client";

import {
  Code2,
  Database,
  Wrench,
  Server,
  Sparkles,
  LucideIcon,
} from "lucide-react";

interface Skill {
  category: string;
  icon: LucideIcon;
  items: string[];
}

const skills: Skill[] = [
  {
    category: "Frontend",
    icon: Code2,
    items: [
      "React",
      "Next.js",
      "TypeScript",
      "Vite",
      "Tailwind CSS",
      "shadcn/ui",
      "Syncfusion",
    ],
  },
  {
    category: "State & Data",
    icon: Database,
    items: ["Redux", "TanStack Query", "React Hook Form"],
  },
  {
    category: "Backend & Middleware",
    icon: Server,
    items: ["Express.js", "REST APIs"],
  },
  {
    category: "Testing & CI/CD",
    icon: Wrench,
    items: [
      "Vitest",
      "Playwright",
      "ESLint / Prettier",
      "CI/CD (Azure)",
      "Git",
      "Docker",
      "Sentry",
      "Vercel",
    ],
  },
  {
    category: "AI Tools",
    icon: Sparkles,
    items: ["OpenWebUI", "Ollama", "OpenRouter"],
  },
];

interface SkillsSectionProps {
  t: {
    page: {
      skillsHeading: string;
      skillsDescription: string;
    };
  };
}

export function SkillsSection({ t }: SkillsSectionProps) {
  return (
    <section id="skills" className="mb-20 sm:mb-32">
      <div className="max-w-5xl mx-auto px-6 sm:px-10">
        <div className="text-center mb-8 sm:mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold mb-3 sm:mb-4 text-gray-900 dark:text-white">
            {t.page.skillsHeading}
          </h2>
          <p className="text-gray-600 dark:text-gray-400 text-base sm:text-lg">
            {t.page.skillsDescription}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 lg:gap-8">
          {skills.map((skill) => {
            const IconComponent = skill.icon;
            return (
              <div
                key={skill.category}
                className="group relative bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900/50 dark:to-gray-800/50 backdrop-blur-sm border border-gray-200 dark:border-gray-800 rounded-xl sm:rounded-2xl p-5 sm:p-6 lg:p-8 hover:border-purple-400 dark:hover:border-purple-500/50 hover:shadow-2xl hover:shadow-purple-500/10 transition-all duration-500"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-purple-600/0 to-blue-600/0 group-hover:from-purple-600/10 group-hover:to-blue-600/10 rounded-2xl transition-all duration-500" />

                <div className="relative">
                  {/* Icon & Title */}
                  <div className="flex items-center gap-2 sm:gap-3 mb-4 sm:mb-6">
                    <div className="p-2 sm:p-3 bg-gradient-to-br from-purple-500/20 to-blue-500/20 rounded-lg sm:rounded-xl group-hover:scale-110 transition-transform duration-300">
                      <IconComponent className="w-5 h-5 sm:w-6 sm:h-6 text-purple-600 dark:text-purple-400" />
                    </div>
                    <h3 className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                      {skill.category}
                    </h3>
                  </div>

                  {/* Skills as Pills/Tags */}
                  <div className="flex flex-wrap gap-2">
                    {skill.items.map((item) => (
                      <span
                        key={item}
                        className="px-3 py-1.5 bg-white dark:bg-gray-800/60 border border-gray-300 dark:border-gray-700 rounded-lg text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700/60 hover:border-purple-400 dark:hover:border-purple-500/50 hover:text-gray-900 dark:hover:text-white transition-all duration-300 cursor-default"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
