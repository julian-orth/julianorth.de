"use client";
import { useState, useEffect, ReactNode } from "react";

export function ProtectedEmail({
  className,
  children,
  subject,
}: {
  className?: string;
  children?: ReactNode;
  subject?: string;
}) {
  const [email, setEmail] = useState("");
  const fallbackLabel = "kontakt [at] julianorth [dot] de";

  useEffect(() => {
    const emailCharCodes = [
      107, 111, 110, 116, 97, 107, 116, 64, 106, 117, 108, 105, 97, 110, 111,
      114, 116, 104, 46, 100, 101,
    ];
    setEmail(String.fromCharCode(...emailCharCodes));
  }, []);

  const mailtoUrl = email
    ? subject
      ? `mailto:${email}?subject=${encodeURIComponent(subject)}`
      : `mailto:${email}`
    : undefined;

  return (
    <a href={mailtoUrl} className={className}>
      {children || email || fallbackLabel}
    </a>
  );
}
