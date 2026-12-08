export type Project = {
  /** Stable id; doubles as the deep-link slug and the i18n item key. */
  id: ProjectId;
  year: string;
  tags: readonly string[];
  /** Public URL of the running project. Omitted when the project is this site. */
  liveUrl?: string;
  repoUrl: string;
  /** Screenshots, first one is used as the cover. */
  images: readonly string[];
};

export type ProjectId =
  "carbon-receipts" | "ai-movie-recommender" | "frontend-toolkit";

export const projects: readonly Project[] = [
  {
    id: "carbon-receipts",
    year: "2026",
    tags: ["React", "TypeScript", "Supabase", "Gemini"],
    liveUrl: "https://carbon-receipts.vercel.app",
    repoUrl: "https://github.com/julian-orth/carbon-receipts",
    images: [
      "/images/projects/carbon-dashboard.png",
      "/images/projects/carbon-review.png",
      "/images/projects/carbon-data-basis.png",
      "/images/projects/carbon-mobile.png",
    ],
  },
  {
    id: "ai-movie-recommender",
    year: "2026",
    tags: ["React", "TypeScript", "OpenAI", "Firebase"],
    liveUrl: "https://popcornai-ai-movie-recommender.vercel.app/",
    repoUrl: "https://github.com/julian-orth/ai-movie-recommender",
    images: [
      "/images/projects/popcornai_screenshot.png",
      "/images/projects/popcorinai_screenshot2.png",
      "/images/projects/popcorn-mood.png",
      "/images/projects/popcorn-about.png",
    ],
  },
  {
    id: "frontend-toolkit",
    year: "2025",
    tags: ["React", "Next.js", "TypeScript", "Custom CSS"],
    liveUrl: "https://frontend-multi-tool.vercel.app",
    repoUrl: "https://github.com/julian-orth/frontend-multi-tool",
    images: [
      "/images/projects/developertools_screenshot2.png",
      "/images/projects/developertools_screenshot.png",
      "/images/projects/toolkit-gradient.png",
      "/images/projects/toolkit-palettes.png",
    ],
  },
];
