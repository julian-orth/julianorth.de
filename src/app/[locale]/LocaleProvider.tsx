"use client";

import { LocaleContext, LocaleContextType } from "./LocaleContext";
import React from "react";

export default function LocaleProvider({
  locale,
  t,
  children,
}: LocaleContextType & { children: React.ReactNode }) {
  return (
    <LocaleContext.Provider value={{ locale, t }}>
      {children}
    </LocaleContext.Provider>
  );
}
