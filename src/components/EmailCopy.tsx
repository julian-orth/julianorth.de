"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { Check, Copy } from "lucide-react";
import { useLocaleContext } from "@/app/[locale]/LocaleContext";
import styles from "./EmailCopy.module.css";

/**
 * The address is kept as character codes and only assembled in the browser,
 * so it never appears in the server-rendered HTML that crawlers index.
 */
const EMAIL_CHAR_CODES = [
  107, 111, 110, 116, 97, 107, 116, 64, 106, 117, 108, 105, 97, 110, 111, 114,
  116, 104, 46, 100, 101,
];

export function decodeEmail(): string {
  return String.fromCharCode(...EMAIL_CHAR_CODES);
}

const FEEDBACK_MS = 2200;

const noopSubscribe = () => () => {};

/** False during server rendering and hydration, true once mounted. */
function useIsClient() {
  return useSyncExternalStore(
    noopSubscribe,
    () => true,
    () => false,
  );
}

type Status = "idle" | "copied" | "failed";

type EmailCopyProps = {
  /** `card` for the contact panel, `inline` for running text. */
  variant?: "card" | "inline";
  className?: string;
};

/**
 * Shows the contact address as plain text (no mailto link) with a button
 * that copies it to the clipboard and confirms the result.
 */
export function EmailCopy({ variant = "inline", className }: EmailCopyProps) {
  const { t } = useLocaleContext();
  const labels = t.common.email;
  const isClient = useIsClient();
  const email = isClient ? decodeEmail() : "";

  const [status, setStatus] = useState<Status>("idle");
  const addressRef = useRef<HTMLSpanElement>(null);
  const timerRef = useRef<number | undefined>(undefined);

  useEffect(() => () => window.clearTimeout(timerRef.current), []);

  const showStatus = (next: Status) => {
    setStatus(next);
    window.clearTimeout(timerRef.current);
    timerRef.current = window.setTimeout(() => setStatus("idle"), FEEDBACK_MS);
  };

  const selectAddress = () => {
    const node = addressRef.current;
    const selection = window.getSelection();
    if (!node || !selection) return;
    const range = document.createRange();
    range.selectNodeContents(node);
    selection.removeAllRanges();
    selection.addRange(range);
  };

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      showStatus("copied");
    } catch {
      // Clipboard access can be denied (permissions, insecure context):
      // select the address instead so it can be copied by hand.
      selectAddress();
      showStatus("failed");
    }
  };

  const copied = status === "copied";
  const Icon = copied ? Check : Copy;
  const buttonText = copied ? labels.copied : labels.copy;

  return (
    <span
      className={`${styles.root} ${styles[variant]} ${className ?? ""}`}
      data-status={status}
    >
      <span
        ref={addressRef}
        className={styles.address}
        aria-busy={!isClient || undefined}
      >
        {email}
      </span>

      <button
        type="button"
        className={styles.button}
        onClick={copy}
        disabled={!isClient}
        aria-label={variant === "inline" ? labels.copy : undefined}
      >
        <Icon
          key={status}
          className={styles.icon}
          size={variant === "card" ? 17 : 15}
          strokeWidth={2.2}
          aria-hidden="true"
        />
        {variant === "card" ? (
          <span className={styles.buttonText}>{buttonText}</span>
        ) : (
          copied && (
            <span className={styles.buttonText} aria-hidden="true">
              {labels.copied}
            </span>
          )
        )}
      </button>

      <span className="visually-hidden" role="status">
        {status === "copied" && labels.copiedAnnouncement}
        {status === "failed" && labels.copyFailed}
      </span>
      {status === "failed" && (
        <span className={styles.hint} aria-hidden="true">
          {labels.copyFailed}
        </span>
      )}
    </span>
  );
}
