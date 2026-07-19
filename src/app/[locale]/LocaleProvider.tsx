"use client";

import { LocaleContext, LocaleContextType } from "./LocaleContext";
import React from "react";
import { useEffect } from "react";

export default function LocaleProvider({
  locale,
  t,
  children,
}: LocaleContextType & { children: React.ReactNode }) {
  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);

  return (
    <LocaleContext.Provider value={{ locale, t }}>
      {children}
    </LocaleContext.Provider>
  );
}
