import { render, screen, within } from "@testing-library/react";
import LocaleProvider from "@/app/[locale]/LocaleProvider";
import { getTranslations } from "@/i18n";
import type { Locale } from "@/i18n/routing";
import { Portfolio } from "./Portfolio";

export function renderPortfolio(locale: Locale = "en") {
  return render(
    <LocaleProvider locale={locale} t={getTranslations(locale)}>
      <Portfolio />
    </LocaleProvider>,
  );
}

export function railTab(name: string) {
  return within(screen.getByRole("navigation", { name: "Sections" })).getByRole(
    "button",
    { name },
  );
}

export function stageButton(name: string) {
  return within(screen.getByRole("main", { hidden: true })).getByRole(
    "button",
    { name, hidden: true },
  );
}
