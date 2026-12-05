import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { renderToString } from "react-dom/server";
import { afterEach, describe, expect, it, vi } from "vitest";
import "@testing-library/jest-dom/vitest";
import LocaleProvider from "@/app/[locale]/LocaleProvider";
import { getTranslations } from "@/i18n";
import { EmailCopy } from "./EmailCopy";

const ADDRESS = "kontakt@julianorth.de";

function withLocale(ui: React.ReactElement) {
  return (
    <LocaleProvider locale="en" t={getTranslations("en")}>
      {ui}
    </LocaleProvider>
  );
}

function mockClipboard(writeText: (text: string) => Promise<void>) {
  const spy = vi.fn(writeText);
  Object.defineProperty(navigator, "clipboard", {
    value: { writeText: spy },
    configurable: true,
  });
  return spy;
}

describe("EmailCopy", () => {
  afterEach(() => {
    cleanup();
    vi.restoreAllMocks();
  });

  it("keeps the address out of the server-rendered HTML", () => {
    const html = renderToString(withLocale(<EmailCopy variant="card" />));
    expect(html).not.toContain(ADDRESS);
    expect(html).not.toContain("mailto:");
  });

  it("shows the address as plain text once mounted", () => {
    const { container } = render(withLocale(<EmailCopy variant="card" />));
    expect(screen.getByText(ADDRESS)).toBeInTheDocument();
    expect(container.querySelector("a")).toBeNull();
  });

  it("copies the address and confirms it", async () => {
    render(withLocale(<EmailCopy variant="card" />));
    const writeText = mockClipboard(() => Promise.resolve());

    fireEvent.click(screen.getByRole("button", { name: "Copy email" }));

    expect(writeText).toHaveBeenCalledWith(ADDRESS);
    expect(
      await screen.findByRole("button", { name: "Copied" }),
    ).toBeInTheDocument();
    expect(screen.getByRole("status")).toHaveTextContent(
      "Email address copied to clipboard",
    );
  });

  it("selects the address when the clipboard is unavailable", async () => {
    render(withLocale(<EmailCopy />));
    mockClipboard(() => Promise.reject(new Error("denied")));

    fireEvent.click(screen.getByRole("button", { name: "Copy email" }));

    expect(
      await screen.findByText(/Couldn't copy/, { selector: "[role=status]" }),
    ).toBeInTheDocument();
    expect(window.getSelection()?.toString()).toBe(ADDRESS);
  });
});
