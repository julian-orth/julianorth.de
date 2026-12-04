import type { MouseEvent } from "react";
import type { Translations } from "@/i18n";
import { buildLocalizedPath, type Locale } from "@/i18n/routing";
import type { LegalPanelId } from "./panels";

type LegalLinksProps = {
  locale: Locale;
  labels: Translations["footer"];
  label: string;
  className?: string;
  onOpen: (id: LegalPanelId) => void;
};

const ROUTES: Record<LegalPanelId, string> = {
  imprint: "/impressum",
  privacy: "/datenschutz",
};

/**
 * Links to imprint and privacy. A plain click opens the matching drawer;
 * modified clicks (new tab, etc.) and no-JS visits use the standalone page.
 */
export function LegalLinks({
  locale,
  labels,
  label,
  className,
  onOpen,
}: LegalLinksProps) {
  const handleClick =
    (id: LegalPanelId) => (event: MouseEvent<HTMLAnchorElement>) => {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) {
        return;
      }
      event.preventDefault();
      onOpen(id);
    };

  return (
    <nav className={className} aria-label={label}>
      {(Object.keys(ROUTES) as LegalPanelId[]).map((id) => (
        <a
          key={id}
          href={buildLocalizedPath(locale, ROUTES[id])}
          onClick={handleClick(id)}
          aria-controls={`panel-${id}`}
        >
          {labels[id]}
        </a>
      ))}
    </nav>
  );
}
