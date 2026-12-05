import type { ReactNode } from "react";

export type HeadingLevel = 2 | 3 | 4 | 5 | 6;

/** Heading whose level is decided by the caller, so content can be nested. */
export function Heading({
  level,
  className,
  children,
}: {
  level: HeadingLevel;
  className?: string;
  children: ReactNode;
}) {
  const Tag = `h${level}` as const;
  return <Tag className={className}>{children}</Tag>;
}

export function deeper(level: HeadingLevel, by = 1): HeadingLevel {
  return Math.min(level + by, 6) as HeadingLevel;
}
