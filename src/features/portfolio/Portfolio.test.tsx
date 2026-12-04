import {
  cleanup,
  fireEvent,
  screen,
  waitFor,
  within,
} from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import "@testing-library/jest-dom/vitest";
import { railTab, renderPortfolio, stageButton } from "./testUtils";

vi.mock("next/navigation", () => ({
  usePathname: () => "/en",
  useRouter: () => ({ push: vi.fn() }),
}));

const isInert = (element: HTMLElement) => element.hasAttribute("inert");

const panel = (name: RegExp | string) =>
  screen.getByRole("region", { name, hidden: true });

afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
});

describe("Portfolio shell", () => {
  it("shows the stage with the headline and four section tabs", () => {
    renderPortfolio();

    expect(
      screen.getByRole("heading", { level: 1, name: /i build interfaces/i }),
    ).toBeInTheDocument();

    const rail = screen.getByRole("navigation", { name: "Sections" });
    expect(within(rail).getAllByRole("button")).toHaveLength(4);
  });

  it("keeps every panel inert until its tab is opened", () => {
    renderPortfolio();

    expect(isInert(panel("Projects"))).toBe(true);
    expect(isInert(panel("Contact"))).toBe(true);

    const tab = railTab("Projects");
    expect(tab).toHaveAttribute("aria-expanded", "false");

    fireEvent.click(tab);
    expect(tab).toHaveAttribute("aria-expanded", "true");
    expect(isInert(panel("Projects"))).toBe(false);

    fireEvent.click(tab);
    expect(tab).toHaveAttribute("aria-expanded", "false");
    expect(isInert(panel("Projects"))).toBe(true);
  });

  it("opens one panel at a time", () => {
    renderPortfolio();

    fireEvent.click(railTab("Stack"));
    fireEvent.click(railTab("Contact"));

    expect(isInert(panel("Stack"))).toBe(true);
    expect(isInert(panel("Contact"))).toBe(false);
  });

  it("makes the stage inert while a panel is open", () => {
    renderPortfolio();
    const main = screen.getByRole("main");

    expect(isInert(main)).toBe(false);
    fireEvent.click(stageButton("View projects"));
    expect(isInert(main)).toBe(true);
  });

  it("peels layers off with Escape: detail, then panel", () => {
    renderPortfolio();
    fireEvent.click(stageButton("View projects"));

    fireEvent.click(screen.getByRole("button", { name: /Frontend Toolkit/ }));
    const detail = screen.getByRole("article", { hidden: true });
    expect(isInert(detail)).toBe(false);

    fireEvent.keyDown(window, { key: "Escape" });
    expect(isInert(detail)).toBe(true);
    expect(isInert(panel("Projects"))).toBe(false);

    fireEvent.keyDown(window, { key: "Escape" });
    expect(isInert(panel("Projects"))).toBe(true);
  });

  it("cycles through projects with the next button", () => {
    renderPortfolio();
    fireEvent.click(stageButton("View projects"));
    fireEvent.click(
      screen.getByRole("button", { name: /AI Movie Recommender/ }),
    );

    const detail = screen.getByRole("article", { hidden: true });
    expect(
      within(detail).getByRole("heading", { name: "AI Movie Recommender" }),
    ).toBeInTheDocument();

    fireEvent.click(
      within(detail).getByRole("button", { name: /next project/i }),
    );
    expect(
      within(detail).getByRole("heading", { name: "Frontend Toolkit" }),
    ).toBeInTheDocument();
  });

  it("opens the résumé from the stage and closes it with Escape", () => {
    renderPortfolio();
    const dialog = screen.getByRole("dialog", { hidden: true });
    expect(isInert(dialog)).toBe(true);

    fireEvent.click(stageButton("View résumé"));
    expect(isInert(dialog)).toBe(false);
    expect(
      within(dialog).getByRole("heading", { name: "Julian Orth" }),
    ).toBeInTheDocument();

    fireEvent.keyDown(window, { key: "Escape" });
    expect(isInert(dialog)).toBe(true);
  });

  it("switches stack groups", () => {
    renderPortfolio();
    fireEvent.click(railTab("Stack"));

    const quality = screen.getByRole("button", { name: /quality/i });
    expect(quality).toHaveAttribute("aria-pressed", "false");

    fireEvent.click(quality);
    expect(quality).toHaveAttribute("aria-pressed", "true");
    expect(screen.getByText(/Vitest · Testing Library/)).toBeInTheDocument();
  });

  it("expands and collapses experience entries", () => {
    renderPortfolio();
    fireEvent.click(railTab("Experience"));

    const toggles = screen
      .getAllByRole("button", { expanded: false, hidden: true })
      .filter((button) =>
        button.getAttribute("aria-controls")?.startsWith("job-"),
      );
    expect(toggles.length).toBeGreaterThan(0);

    fireEvent.click(toggles[0]);
    expect(toggles[0]).toHaveAttribute("aria-expanded", "true");
  });

  it("offers a link to the other language", () => {
    renderPortfolio();
    const nav = screen.getByRole("navigation", { name: "Choose language" });

    expect(
      within(nav).getByRole("link", { name: "Switch to German" }),
    ).toHaveAttribute("href", "/");
    expect(within(nav).getByRole("link", { name: "English" })).toHaveAttribute(
      "aria-current",
      "true",
    );
  });
});

describe("Contact form", () => {
  const openContact = () => {
    renderPortfolio();
    fireEvent.click(railTab("Contact"));
  };

  it("shows validation errors and does not call the API", () => {
    const fetchSpy = vi.spyOn(globalThis, "fetch");
    openContact();

    fireEvent.click(screen.getByRole("button", { name: "Send message" }));

    expect(screen.getByText("Please enter your name.")).toBeInTheDocument();
    expect(
      screen.getByText("Please enter your email address."),
    ).toBeInTheDocument();
    expect(screen.getByText("Please enter a message.")).toBeInTheDocument();
    expect(fetchSpy).not.toHaveBeenCalled();
  });

  it("submits valid input to /api/contact and confirms", async () => {
    const fetchSpy = vi
      .spyOn(globalThis, "fetch")
      .mockResolvedValue(new Response(JSON.stringify({ ok: true })));
    openContact();

    fireEvent.change(screen.getByLabelText("Name"), {
      target: { value: "Ada" },
    });
    fireEvent.change(screen.getByLabelText("Email"), {
      target: { value: "ada@example.com" },
    });
    fireEvent.change(screen.getByLabelText("Message"), {
      target: { value: "Hello" },
    });
    fireEvent.click(screen.getByRole("button", { name: "Send message" }));

    await waitFor(() =>
      expect(screen.getByText("Message sent")).toBeInTheDocument(),
    );
    expect(fetchSpy).toHaveBeenCalledWith(
      "/api/contact",
      expect.objectContaining({ method: "POST" }),
    );
  });
});
