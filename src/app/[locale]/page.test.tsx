import { render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import "@testing-library/jest-dom/vitest";
import Page from "./page";
import { LocaleContext } from "./LocaleContext";

const mockToggleTheme = vi.fn();

vi.mock("next/navigation", () => ({
  usePathname: () => "/en",
}));

vi.mock("./ThemeContext", () => ({
  useTheme: () => ({ theme: "light", toggleTheme: mockToggleTheme }),
}));

describe("Page header", () => {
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

  it("renders a visible theme toggle in the header", () => {
    const t = {
      page: {
        brand: "JO",
        fileTags: { home: "home", projects: "projects" },
        hero: {
          navAriaWork: "Work",
          navAriaAbout: "About",
          navAriaContact: "Contact",
          headlineLine1: "Hello",
          headlineLine2: "I build",
          headlineLine3: "things",
          headlineLine4: "for the web",
          greeting_intro: "Hi",
          introParagraph: "Welcome",
          basisLabel: "Basis",
          basisValue: "React",
          focusLabel: "Focus",
          focusValue: "UI",
          statusLabel: "Status",
          statusValue: "Open",
          viewProjectsCta: "Projects",
          requestCvCta: "Request CV",
        },
        projects: {
          movieRecommender: "Movie Recommender",
          kindProduct: "Product",
          movieRecommenderDesc: "Desc",
          frontendToolkit: "Frontend Toolkit",
          kindTool: "Tool",
          frontendToolkitDesc: "Desc",
          portfolioTitle: "Portfolio",
          kindExperiment: "Experiment",
          portfolioDescription: "Desc",
        },
        projectsHeading: "Projects",
        projects: {
          countLabel: "{current} items",
          viewAllLabel: "View all",
        },
      },
    } as any;

    render(
      <LocaleContext.Provider value={{ locale: "en", t }}>
        <Page />
      </LocaleContext.Provider>,
    );

    expect(
      screen.getByRole("button", { name: /toggle theme/i }),
    ).toBeInTheDocument();
  });
});
