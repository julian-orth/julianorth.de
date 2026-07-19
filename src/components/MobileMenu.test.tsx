import { render, screen, fireEvent } from "@testing-library/react";
import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import "@testing-library/jest-dom/vitest";
import MobileMenu from "./MobileMenu";

// Mock Next.js navigation
const mockPush = vi.fn();
let mockPathname = "/en";

vi.mock("next/navigation", () => ({
  useRouter: () => ({ push: mockPush }),
  usePathname: () => mockPathname,
}));

// Mock ThemeContext
const mockToggleTheme = vi.fn();
vi.mock("../app/[locale]/ThemeContext", () => ({
  useTheme: () => ({ theme: "light", toggleTheme: mockToggleTheme }),
}));

const mockLocaleText = {
  page: {
    header: {
      themeToggle: "Toggle theme",
      languageSelector: "Choose language",
      languageLabels: {
        de: "German",
        en: "English",
      },
      switchToLanguage: "Switch to {language}",
      homeLink: "Home",
      mobileMenu: {
        open: "Open menu",
        close: "Close menu",
      },
    },
  },
};

vi.mock("../app/[locale]/LocaleContext", () => ({
  useLocaleContext: () => ({ locale: "en", t: mockLocaleText }),
}));

// Mock LocaleToggle component
vi.mock("./LocaleToggle", () => ({
  default: () => <div data-testid="locale-toggle">LocaleToggle</div>,
}));

describe("MobileMenu", () => {
  const mockTranslations = {
    nav: {
      about: "About",
      experience: "Experience",
      projects: "Projects",
      contact: "Contact",
      toggleTheme: "Toggle theme",
    },
  };

  const defaultProps = {
    locale: "en",
    t: mockTranslations,
  };

  beforeEach(() => {
    mockPush.mockClear();
    mockToggleTheme.mockClear();
    mockPathname = "/en";
    document.body.innerHTML = "";
    document.cookie = "";
  });

  afterEach(() => {
    document.body.innerHTML = "";
  });

  it("renders menu toggle button", () => {
    const { container } = render(<MobileMenu {...defaultProps} />);

    const menuButton = screen.getByLabelText("Open menu");
    expect(menuButton).toBeInTheDocument();

    // Check menu is closed - panel should have opacity-0 class
    const panel = container.querySelector(".lg\\:hidden.fixed.top-20");
    expect(panel).toHaveClass("opacity-0");
  });

  it("opens menu when toggle button is clicked", () => {
    const { container } = render(<MobileMenu {...defaultProps} />);

    const menuButton = screen.getByLabelText("Open menu");
    fireEvent.click(menuButton);

    // Check menu is open - panel should have opacity-100 class
    const panel = container.querySelector(".lg\\:hidden.fixed.top-20");
    expect(panel).toHaveClass("opacity-100");

    // Use getAllByText to handle multiple instances
    const aboutLinks = screen.getAllByText("About");
    expect(aboutLinks.length).toBeGreaterThan(0);
  });

  it("toggles theme when theme button is clicked", () => {
    render(<MobileMenu {...defaultProps} />);

    const menuButton = screen.getByLabelText("Open menu");
    fireEvent.click(menuButton);

    const themeButtons = screen.getAllByLabelText("Toggle theme");
    fireEvent.click(themeButtons[0]);

    expect(mockToggleTheme).toHaveBeenCalledTimes(1);
  });

  it("exposes the active theme state on the theme toggle", () => {
    render(<MobileMenu {...defaultProps} />);

    const themeButtons = screen.getAllByLabelText("Toggle theme");
    expect(themeButtons[0]).toHaveAttribute("data-theme", "light");
  });

  describe("Locale Switching", () => {
    it("switches locale and sets cookie", () => {
      render(<MobileMenu {...defaultProps} locale="en" />);

      const menuButton = screen.getByLabelText("Open menu");
      fireEvent.click(menuButton);

      const germanFlag = screen.getByLabelText("German");
      fireEvent.click(germanFlag);

      // Check cookie was set
      expect(document.cookie).toContain("locale=de");

      // Check navigation was called
      expect(mockPush).toHaveBeenCalledWith("/");
    });

    it("does not switch locale when clicking current locale", () => {
      render(<MobileMenu {...defaultProps} locale="en" />);

      const menuButton = screen.getByLabelText("Open menu");
      fireEvent.click(menuButton);

      const englishFlag = screen.getByLabelText("English");
      fireEvent.click(englishFlag);

      expect(mockPush).not.toHaveBeenCalled();
    });

    it("closes menu after switching locale", () => {
      const { container } = render(
        <MobileMenu {...defaultProps} locale="en" />,
      );

      const menuButton = screen.getByLabelText("Open menu");
      fireEvent.click(menuButton);

      const germanFlag = screen.getByLabelText("German");
      fireEvent.click(germanFlag);

      // Check menu is closed
      const panel = container.querySelector(".lg\\:hidden.fixed.top-20");
      expect(panel).toHaveClass("opacity-0");
    });
  });

  it("renders home link with correct locale", () => {
    render(<MobileMenu {...defaultProps} />);

    const homeLinks = screen.getAllByLabelText("Home");
    expect(homeLinks[0]).toHaveAttribute("href", "/en");
  });

  it("includes LocaleToggle component", () => {
    render(<MobileMenu {...defaultProps} />);

    const menuButton = screen.getByLabelText("Open menu");
    fireEvent.click(menuButton);

    expect(screen.getByTestId("locale-toggle")).toBeInTheDocument();
  });
});
