"use client";

import { useState } from "react";
import { Copy } from "lucide-react";
import { ProtectedEmail, getProtectedEmail } from "@/components/ProtectedEmail";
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

const COPIED_FEEDBACK_MS = 1800;

export function ContactPanel({
  locale,
  t,
  open,
  onClose,
  onOpenExperience,
  onOpenLegal,
}: ContactPanelProps) {
  const copy = t.contact;
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(getProtectedEmail());
      setCopied(true);
      window.setTimeout(() => setCopied(false), COPIED_FEEDBACK_MS);
    } catch {
      // Clipboard access can be denied; the mailto link remains available.
    }
  };

  return (
    <Drawer id="contact" label={t.rail.items.contact} open={open}>
      <div className={shared.drawerScroll}>
        <PanelHeader
          title={
            <>
              {copy.heading} <em>{copy.headingAccent}</em>
            </>
          }
          titleClassName={styles.title}
          closeLabel={t.rail.closePanel.replace(
            "{section}",
            t.rail.items.contact,
          )}
          onClose={onClose}
        />

        <div
          className={`${styles.columns} ${shared.reveal}`}
          style={revealStyle(1)}
        >
          <div className={styles.formColumn}>
            <ContactForm t={copy.form} />
          </div>

          <div className={styles.direct}>
            <span className={styles.label}>{copy.directLabel}</span>
            <ProtectedEmail
              className={styles.email}
              subject={copy.emailSubject}
            />
            <button
              type="button"
              className={styles.copyButton}
              onClick={copyEmail}
            >
              <Copy size={15} strokeWidth={2} aria-hidden="true" />
              <span aria-live="polite">
                {copied ? copy.copied : copy.copyEmail}
              </span>
            </button>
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
