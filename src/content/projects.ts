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

export type ProjectId = "carbon-receipts" | "frontend-toolkit";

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
    id: "frontend-toolkit",
    year: "2025",
    tags: ["Next.js", "React", "TypeScript", "Tailwind"],
    liveUrl: "https://frontend-multi-tool.vercel.app",
    repoUrl: "https://github.com/julian-orth/frontend-multi-tool",
    images: [
      "/images/projects/toolkit-home.png",
      "/images/projects/toolkit-json.png",
      "/images/projects/toolkit-gradient.png",
      "/images/projects/toolkit-regex-light.png",
    ],
  },
];
