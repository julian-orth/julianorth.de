import { fireEvent, render, screen } from "@testing-library/react";
import type { ReactNode } from "react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import "@testing-library/jest-dom/vitest";
import Page from "./page";
import LocaleLayout from "./layout";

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

describe("Page header", () => {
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

  it("renders a visible theme toggle in the header", async () => {
    await renderWithLayout();

    expect(
      screen.getByRole("button", { name: /toggle theme/i }),
    ).toBeInTheDocument();
  });

  it("returns focus to the mobile menu toggle after closing the overlay", async () => {
    const { container } = await renderWithLayout();

    const menuButton = container.querySelector(
      ".mobile-menu-toggle",
    ) as HTMLButtonElement | null;

    expect(menuButton).toBeInTheDocument();

    if (!menuButton) {
      throw new Error("Expected mobile menu toggle to exist");
    }

    fireEvent.click(menuButton);

    const overlay = container.querySelector(
      ".mobile-menu-overlay",
    ) as HTMLButtonElement | null;
    expect(overlay).toBeInTheDocument();

    if (!overlay) {
      throw new Error("Expected mobile menu overlay to exist");
    }

    fireEvent.click(overlay);

    expect(menuButton).toHaveFocus();
    expect(menuButton).toHaveAttribute("aria-expanded", "false");
  });
});
