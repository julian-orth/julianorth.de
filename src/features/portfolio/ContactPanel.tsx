"use client";

import { ArrowRight } from "lucide-react";
import { EmailCopy } from "@/components/EmailCopy";
import { profileLinks } from "@/content/site";
import type { Locale } from "@/i18n/routing";
import type { Translations } from "@/i18n";
import { Drawer, revealStyle } from "./Drawer";
import { PanelHeader } from "./PanelHeader";
import { ContactForm } from "./ContactForm";
import { LegalLinks } from "./LegalLinks";
import type { LegalPanelId } from "./panels";
import shared from "./Portfolio.module.css";
import styles from "./ContactPanel.module.css";

type ContactPanelProps = {
  locale: Locale;
  t: Translations;
  open: boolean;
  onClose: () => void;
  onOpenExperience: () => void;
  onOpenLegal: (id: LegalPanelId) => void;
};

export function ContactPanel({
  locale,
  t,
  open,
  onClose,
  onOpenExperience,
  onOpenLegal,
}: ContactPanelProps) {
  const copy = t.contact;

  return (
    <Drawer
      id="contact"
      label={t.rail.items.contact}
      open={open}
      onDismiss={onClose}
    >
      <PanelHeader
        kicker={copy.kicker}
        title={
          <>
            {copy.heading}{" "}
            <em className={styles.accent}>{copy.headingAccent}</em>
          </>
        }
        titleClassName={styles.title}
        closeLabel={t.rail.closePanel.replace(
          "{section}",
          t.rail.items.contact,
        )}
        onClose={onClose}
      />
      <div className={shared.drawerScroll}>
        <div
          className={`${styles.columns} ${shared.reveal}`}
          style={revealStyle(1)}
        >
          <div className={styles.formColumn}>
            <ContactForm open={open} t={copy.form} />
          </div>

          <div className={styles.direct}>
            <span className={styles.label}>{copy.directLabel}</span>
            <EmailCopy variant="card" className={styles.email} />
            <ul className={styles.links}>
              <li>
                <a
                  href={profileLinks.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {copy.linkedin} ↗
                </a>
              </li>
              <li>
                <a
                  href={profileLinks.github}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {copy.github} ↗
                </a>
              </li>
              <li>
                <button
                  type="button"
                  className={styles.linkButton}
                  onClick={onOpenExperience}
                >
                  {copy.cv}
                  <ArrowRight size={18} strokeWidth={2} aria-hidden="true" />
                </button>
              </li>
            </ul>
          </div>
        </div>

        <div
          className={`${styles.legal} ${shared.reveal}`}
          style={revealStyle(2)}
        >
          <LegalLinks
            locale={locale}
            labels={t.footer}
            label={t.legal.kicker}
            className={styles.legalLinks}
            onOpen={onOpenLegal}
          />
          <span>
            {t.footer.copyright.replace(
              "{year}",
              String(new Date().getFullYear()),
            )}
          </span>
        </div>
      </div>
    </Drawer>
  );
}
