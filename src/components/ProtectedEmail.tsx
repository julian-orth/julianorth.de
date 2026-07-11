"use client";
import { type ReactNode } from "react";

export function ProtectedEmail({
  className,
  children,
  subject,
  onClick,
  textOnly,
}: {
  className?: string;
  children?: ReactNode;
  subject?: string;
  onClick?: () => void;
  textOnly?: boolean;
}) {
  const fallbackLabel = "kontakt [at] julianorth [dot] de";

  const emailCharCodes = [
    107, 111, 110, 116, 97, 107, 116, 64, 106, 117, 108, 105, 97, 110, 111, 114,
    116, 104, 46, 100, 101,
  ];
  const email = String.fromCharCode(...emailCharCodes);

  const mailtoUrl = subject
    ? `mailto:${email}?subject=${encodeURIComponent(subject)}`
    : `mailto:${email}`;

  if (onClick) {
    return (
      <button type="button" className={className} onClick={onClick}>
        {children || email || fallbackLabel}
      </button>
    );
  }

  if (textOnly) {
    return (
      <span className={className}>{children || email || fallbackLabel}</span>
    );
  }

  return (
    <a href={mailtoUrl || "#"} className={className}>
      {children || email || fallbackLabel}
    </a>
  );
}
