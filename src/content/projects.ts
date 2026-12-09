export type Project = {
  /** Stable id; doubles as the deep-link slug and the i18n item key. */
  id: ProjectId;
  year: string;
  tags: readonly string[];
  /** Public URL of the running project. Omitted when the project is this site. */
  liveUrl?: string;
  repoUrl: string;
  /** Screenshots; the first is the cover unless there is a video. */
  images: readonly string[];
  /** Short silent screencast of the running app, shown as the cover. */
  video?: { src: string; poster: string };
};

export type ProjectId = "carbon-receipts" | "frontend-toolkit";

export const projects: readonly Project[] = [
  {
    id: "carbon-receipts",
    year: "2026",
    tags: ["React", "TypeScript", "Supabase", "Gemini"],
    liveUrl: "https://carbon-receipts.vercel.app",
    repoUrl: "https://github.com/julian-orth/carbon-receipts",
    video: {
      src: "/videos/projects/carbon-demo.mp4",
      poster: "/videos/projects/carbon-demo-poster.jpg",
    },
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
    video: {
      src: "/videos/projects/toolkit-demo.mp4",
      poster: "/videos/projects/toolkit-demo-poster.jpg",
    },
    images: [
      "/images/projects/toolkit-home.png",
      "/images/projects/toolkit-json.png",
      "/images/projects/toolkit-gradient.png",
      "/images/projects/toolkit-regex-light.png",
    ],
  },
];
