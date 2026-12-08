import {
  act,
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

/** A row in the projects list (the detail's switcher repeats the titles). */
const projectRow = (name: RegExp) =>
  within(screen.getAllByRole("list", { hidden: true })[0]).getByRole("button", {
    name,
  });

afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
  window.history.replaceState(null, "", "/");
});

describe("Portfolio shell", () => {
  it("shows the stage with the headline and four section tabs", () => {
    renderPortfolio();

    expect(
      screen.getByRole("heading", { level: 1, name: /modern web apps/i }),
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

    fireEvent.click(projectRow(/Frontend Multitool/));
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
    fireEvent.click(projectRow(/Carbon Receipts/));

    const detail = screen.getByRole("article", { hidden: true });
    expect(
      within(detail).getByRole("heading", { name: "Carbon Receipts" }),
    ).toBeInTheDocument();

    fireEvent.click(
      within(detail).getByRole("button", { name: /next project/i }),
    );
    expect(
      within(detail).getByRole("heading", { name: "Frontend Multitool" }),
    ).toBeInTheDocument();
  });

  it("switches projects from the detail's navigation", () => {
    renderPortfolio();
    fireEvent.click(stageButton("View projects"));
    fireEvent.click(projectRow(/Carbon Receipts/));

    const detail = screen.getByRole("article", { hidden: true });
    const nav = within(detail).getByRole("navigation", {
      name: /switch between projects/i,
    });
    expect(
      within(nav).getByRole("button", { name: /Carbon Receipts/ }),
    ).toHaveAttribute("aria-current", "true");

    fireEvent.click(
      within(nav).getByRole("button", { name: /Frontend Multitool/ }),
    );
    expect(window.location.hash).toBe("#projekte/frontend-toolkit");
    expect(
      within(detail).getByRole("heading", { name: "Frontend Multitool" }),
    ).toBeInTheDocument();
    expect(
      within(detail).getByRole("link", { name: /view live/i }),
    ).toHaveAttribute("href", expect.stringContaining("vercel.app"));
  });

  it("opens the contact drawer from the stage call to action", () => {
    renderPortfolio();

    fireEvent.click(stageButton("Get in touch"));
    expect(railTab("Contact")).toHaveAttribute("aria-expanded", "true");
    expect(isInert(panel("Contact"))).toBe(false);
  });

  it("shows the résumé with profile, stations and education", () => {
    renderPortfolio();
    fireEvent.click(railTab("CV"));

    const resume = panel("CV");
    ["Profile", "Experience", "Education"].forEach((name) =>
      expect(within(resume).getByRole("heading", { name })).toBeInTheDocument(),
    );
  });

  it("does not state anything about the current job situation", () => {
    renderPortfolio();
    expect(screen.queryByText(/full-time|open to|available for/i)).toBeNull();
  });

  it("opens imprint and privacy as drawers from the stage links", () => {
    renderPortfolio();
    const legal = within(screen.getByRole("main")).getByRole("navigation", {
      name: "Legal",
    });

    const imprintLink = within(legal).getByRole("link", { name: "Imprint" });
    expect(imprintLink).toHaveAttribute("href", "/en/impressum");

    fireEvent.click(imprintLink);
    expect(isInert(panel("Imprint"))).toBe(false);

    fireEvent.keyDown(window, { key: "Escape" });
    expect(isInert(panel("Imprint"))).toBe(true);
  });

  it("numbers the rail tabs from 01", () => {
    renderPortfolio();
    const rail = screen.getByRole("navigation", { name: "Sections" });
    expect(rail.textContent).toMatch(/^01Projects02Stack03CV04Contact$/);
  });

  it("lists every stack rule with its tools", () => {
    renderPortfolio();
    fireEvent.click(railTab("Stack"));

    expect(
      screen.getByRole("heading", { name: "Test behavior", hidden: true }),
    ).toBeInTheDocument();
    expect(screen.getByText("Playwright")).toBeInTheDocument();
  });

  it("expands and collapses experience entries", () => {
    renderPortfolio();
    fireEvent.click(railTab("CV"));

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
      within(nav).getByRole("link", { name: "DE – Switch to German" }),
    ).toHaveAttribute("href", "/");
    expect(
      within(nav).getByRole("link", { name: "EN – English" }),
    ).toHaveAttribute("aria-current", "true");
  });
});

describe("Deep links", () => {
  it("opens a drawer from the URL hash", () => {
    window.history.replaceState(null, "", "/#stack");
    renderPortfolio();

    expect(isInert(panel("Stack"))).toBe(false);
    expect(railTab("Stack")).toHaveAttribute("aria-expanded", "true");
  });

  it("opens a project detail view from the URL hash", () => {
    window.history.replaceState(null, "", "/#projekte/frontend-toolkit");
    renderPortfolio();

    const detail = screen.getByRole("article", { hidden: true });
    expect(isInert(detail)).toBe(false);
    expect(
      within(detail).getByRole("heading", { name: "Frontend Multitool" }),
    ).toBeInTheDocument();
  });

  it("accepts English aliases and ignores unknown hashes", () => {
    window.history.replaceState(null, "", "/#resume");
    renderPortfolio();
    expect(isInert(panel("CV"))).toBe(false);
    cleanup();

    window.history.replaceState(null, "", "/#nonsense");
    renderPortfolio();
    expect(isInert(panel("CV"))).toBe(true);
  });

  it("writes the open drawer and project into the URL", () => {
    renderPortfolio();

    fireEvent.click(railTab("Projects"));
    expect(window.location.hash).toBe("#projekte");

    fireEvent.click(projectRow(/Frontend Multitool/));
    expect(window.location.hash).toBe("#projekte/frontend-toolkit");

    fireEvent.keyDown(window, { key: "Escape" });
    expect(window.location.hash).toBe("#projekte");

    fireEvent.keyDown(window, { key: "Escape" });
    expect(window.location.hash).toBe("");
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
    // Nothing is posted; only the form token may have been requested.
    expect(
      fetchSpy.mock.calls.filter(([, init]) => init?.method === "POST"),
    ).toHaveLength(0);
  });

  it("submits valid input to /api/contact and confirms", async () => {
    vi.useFakeTimers({ shouldAdvanceTime: true });
    const fetchSpy = vi
      .spyOn(globalThis, "fetch")
      .mockImplementation(async (_url, init) =>
        init?.method === "POST"
          ? new Response(JSON.stringify({ ok: true }))
          : new Response(JSON.stringify({ token: "signed-token" })),
      );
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

    // The form waits until its token is old enough for the server.
    await act(() => vi.advanceTimersByTimeAsync(4000));

    await waitFor(() =>
      expect(screen.getByText("Message sent")).toBeInTheDocument(),
    );
    const post = fetchSpy.mock.calls.find(
      ([, init]) => init?.method === "POST",
    );
    expect(post?.[0]).toBe("/api/contact");
    expect(JSON.parse(post?.[1]?.body as string)).toMatchObject({
      name: "Ada",
      email: "ada@example.com",
      message: "Hello",
      token: "signed-token",
    });
    vi.useRealTimers();
  });

  it("validates a field when it loses focus, not while typing", () => {
    openContact();
    const email = screen.getByLabelText("Email");

    fireEvent.change(email, { target: { value: "ada@" } });
    expect(screen.queryByText(/valid email/)).not.toBeInTheDocument();

    fireEvent.blur(email);
    expect(screen.getByText(/valid email/)).toBeInTheDocument();
    expect(email).toHaveAttribute("aria-invalid", "true");

    // The message clears as soon as the value is fixed.
    fireEvent.change(email, { target: { value: "ada@example.com" } });
    expect(screen.queryByText(/valid email/)).not.toBeInTheDocument();
  });

  it("counts message characters and flags going over the limit", () => {
    openContact();
    const message = screen.getByLabelText("Message");
    expect(screen.getByText("0 / 1500")).toBeInTheDocument();

    fireEvent.change(message, { target: { value: "Hello" } });
    expect(screen.getByText("5 / 1500")).toBeInTheDocument();

    fireEvent.change(message, { target: { value: "x".repeat(1501) } });
    fireEvent.blur(message);
    expect(screen.getByText("1501 / 1500")).toBeInTheDocument();
    expect(screen.getByText(/under 1500/)).toBeInTheDocument();
  });
});
