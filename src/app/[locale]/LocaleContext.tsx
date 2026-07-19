"use client";

import { createContext, useContext } from "react";
import type { Translations } from "@/i18n";

export type LocaleContextType = {
  locale: string;
  t: Translations;
};

export const LocaleContext = createContext<LocaleContextType | undefined>(
  undefined,
);

export function useLocaleContext() {
  const ctx = useContext(LocaleContext);
  if (!ctx) throw new Error("LocaleContext not found");
  return ctx;
}
