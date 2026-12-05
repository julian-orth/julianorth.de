"use client";

import { ImprintContent } from "@/features/legal/ImprintContent";
import { PrivacyContent } from "@/features/legal/PrivacyContent";
import type { Translations } from "@/i18n";
import { Drawer, revealStyle } from "./Drawer";
import { PanelHeader } from "./PanelHeader";
import type { LegalPanelId } from "./panels";
import shared from "./Portfolio.module.css";

type LegalPanelProps = {
  id: LegalPanelId;
  t: Translations;
  open: boolean;
  onClose: () => void;
};

/** Imprint or privacy policy as a drawer; same content as the standalone page. */
export function LegalPanel({ id, t, open, onClose }: LegalPanelProps) {
  const title = id === "imprint" ? t.imprint.title : t.privacy.title;

  return (
    <Drawer id={id} label={title} open={open} onDismiss={onClose}>
      <PanelHeader
        kicker={t.legal.kicker}
        title={title}
        closeLabel={t.rail.closePanel.replace("{section}", title)}
        onClose={onClose}
      />
      <div className={shared.drawerScroll}>
        <div className={shared.reveal} style={revealStyle(1)}>
          {id === "imprint" ? (
            <ImprintContent t={t.imprint} level={3} />
          ) : (
            <PrivacyContent t={t.privacy} level={3} />
          )}
        </div>
      </div>
    </Drawer>
  );
}
