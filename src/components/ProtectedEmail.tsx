"use client";
import { type MouseEvent, type ReactNode } from "react";

export function ProtectedEmail({
  className,
  children,
  subject,
  onClick,
}: {
  className?: string;
  children?: ReactNode;
  subject?: string;
  onClick?: () => void;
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

  const handleClick = (event: MouseEvent<HTMLAnchorElement>) => {
    if (!onClick) return;
    event.preventDefault();
    onClick();
  };

  return (
    <a href={mailtoUrl || "#"} className={className} onClick={handleClick}>
      {children || email || fallbackLabel}
    </a>
  );
}
