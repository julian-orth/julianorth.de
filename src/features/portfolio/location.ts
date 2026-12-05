import type { PanelId } from "./panels";
import type { ProjectId } from "@/content/projects";

/**
 * Deep links: the open drawer lives in the URL hash so that
 * `/#projekte/frontend-toolkit` opens a project directly and the browser's
 * back button closes drawers.
 */

const HASH_BY_PANEL: Record<PanelId, string> = {
  projects: "projekte",
  stack: "stack",
  experience: "lebenslauf",
  contact: "kontakt",
  imprint: "impressum",
  privacy: "datenschutz",
};

/** English aliases are accepted when reading, German names are written. */
const PANEL_BY_HASH: Record<string, PanelId> = {
  ...Object.fromEntries(
    Object.entries(HASH_BY_PANEL).map(([panel, hash]) => [hash, panel]),
  ),
  projects: "projects",
  resume: "experience",
  contact: "contact",
  imprint: "imprint",
  privacy: "privacy",
};

export type PanelLocation = {
  panel: PanelId | null;
  /** Project slug when the projects drawer shows a detail view. */
  projectId: string | null;
};

export function parseHash(hash: string): PanelLocation {
  const [panelPart = "", projectPart] = hash.replace(/^#/, "").split("/");
  const panel = PANEL_BY_HASH[panelPart.toLowerCase()] ?? null;
  const projectId = panel === "projects" && projectPart ? projectPart : null;
  return { panel, projectId };
}

export function buildHash(panel: PanelId | null, projectId?: ProjectId | null) {
  if (!panel) return "";
  const base = `#${HASH_BY_PANEL[panel]}`;
  return projectId ? `${base}/${projectId}` : base;
}

// --- tiny external store around window.location.hash -----------------------

const listeners = new Set<() => void>();

export function subscribeToHash(listener: () => void) {
  listeners.add(listener);
  window.addEventListener("hashchange", listener);
  window.addEventListener("popstate", listener);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("hashchange", listener);
    window.removeEventListener("popstate", listener);
  };
}

export const getHashSnapshot = () => window.location.hash;
export const getServerHashSnapshot = () => "";

/** Writes a new hash as a history entry and tells subscribers about it. */
export function navigateToHash(hash: string) {
  const url = `${window.location.pathname}${window.location.search}${hash}`;
  window.history.pushState(null, "", url);
  listeners.forEach((listener) => listener());
}
