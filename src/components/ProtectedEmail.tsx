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

  useEffect(() => {
    // Base64 verschlüsselt: "kontakt@julianorth.de"
    const encoded = "a29udGFrdEBqdWxpYW5vcnRoLmRl";
    const decoded = atob(encoded);
    setEmail(decoded);
  }, []);

  const mailtoUrl = subject
    ? `mailto:${email}?subject=${encodeURIComponent(subject)}`
    : `mailto:${email}`;

  return (
    <a href={mailtoUrl} className={className}>
      {children || email || "E-Mail laden..."}
    </a>
  );
}
