"use client";

import React, { createContext, useContext } from "react";

export type LocaleContextType = {
  locale: string;
  t: any;
};

export const LocaleContext = createContext<LocaleContextType | undefined>(
  undefined
);

export function useLocaleContext() {
  const ctx = useContext(LocaleContext);
  if (!ctx) throw new Error("LocaleContext not found");
  return ctx;
}
