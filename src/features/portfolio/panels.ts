/** Panels reachable from the tab rail, in display order. */
export const RAIL_PANELS = [
  "projects",
  "stack",
  "experience",
  "contact",
] as const;

/** Panels opened from links only (imprint, privacy). */
export const LEGAL_PANELS = ["imprint", "privacy"] as const;

export type RailPanelId = (typeof RAIL_PANELS)[number];
export type LegalPanelId = (typeof LEGAL_PANELS)[number];
export type PanelId = RailPanelId | LegalPanelId;

/** Number shown next to each rail tab. */
export const PANEL_NUMBER: Record<RailPanelId, string> = {
  projects: "01",
  stack: "02",
  experience: "03",
  contact: "04",
};
