import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import type { ReactNode } from "react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import "@testing-library/jest-dom/vitest";
import { axe, toHaveNoViolations } from "jest-axe";
import Page from "./page";
import LocaleLayout from "./layout";

expect.extend(toHaveNoViolations);

const mockToggleTheme = vi.fn();
const mockPush = vi.fn();

vi.mock("next/navigation", () => ({
  usePathname: () => "/en",
  useRouter: () => ({ push: mockPush }),
}));

vi.mock("./ThemeContext", () => ({
  ThemeProvider: ({ children }: { children: ReactNode }) => children,
  useTheme: () => ({ theme: "light", toggleTheme: mockToggleTheme }),
}));

describe("Page accessibility", () => {
  async function renderWithLayout() {
    const tree = await LocaleLayout({
      children: <Page />,
      params: Promise.resolve({ locale: "en" }),
    });

    return render(tree);
  }

  beforeEach(() => {
    mockToggleTheme.mockClear();

    class MockIntersectionObserver {
      observe() {}
      disconnect() {}
      unobserve() {}
    }

    vi.stubGlobal("IntersectionObserver", MockIntersectionObserver);
    vi.stubGlobal("scrollTo", vi.fn());

    Object.defineProperty(window, "matchMedia", {
      writable: true,
      value: vi.fn().mockImplementation((query: string) => ({
        matches: false,
        media: query,
        onchange: null,
        addListener: vi.fn(),
        removeListener: vi.fn(),
        addEventListener: vi.fn(),
        removeEventListener: vi.fn(),
        dispatchEvent: vi.fn(),
      })),
    });
  });

  afterEach(() => {
    cleanup();
  });

  it("has no critical axe violations on initial render", async () => {
    const { container } = await renderWithLayout();
    const results = await axe(container);

    expect(results).toHaveNoViolations();
  });

  it("has no critical axe violations with the CV dialog open", async () => {
    const { container } = await renderWithLayout();
    const [openCvButton] = screen.getAllByRole("button", {
      name: /request cv/i,
    });
    fireEvent.click(openCvButton);

    const dialog = screen.getByRole("dialog");
    expect(dialog).toBeInTheDocument();

    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });
});
