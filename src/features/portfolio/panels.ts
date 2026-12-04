export const PANEL_IDS = [
  "projects",
  "stack",
  "experience",
  "contact",
] as const;

export type PanelId = (typeof PANEL_IDS)[number];

/** Number shown next to each rail tab; 01 is the stage itself. */
export const PANEL_NUMBER: Record<PanelId, string> = {
  projects: "02",
  stack: "03",
  experience: "04",
  contact: "05",
};
