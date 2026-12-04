import { cleanup, fireEvent } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import "@testing-library/jest-dom/vitest";
import { axe, toHaveNoViolations } from "jest-axe";
import { railTab, renderPortfolio, stageButton } from "./testUtils";

expect.extend(toHaveNoViolations);

vi.mock("next/navigation", () => ({
  usePathname: () => "/en",
  useRouter: () => ({ push: vi.fn() }),
}));

afterEach(cleanup);

describe("Portfolio accessibility", () => {
  it("has no axe violations on initial render", async () => {
    const { container } = renderPortfolio();
    expect(await axe(container)).toHaveNoViolations();
  });

  it.each(["Projects", "Stack", "Experience", "Contact"])(
    "has no axe violations with the %s panel open",
    async (name) => {
      const { container } = renderPortfolio();
      fireEvent.click(railTab(name));
      expect(await axe(container)).toHaveNoViolations();
    },
  );

  it("has no axe violations with the résumé open", async () => {
    const { container } = renderPortfolio();
    fireEvent.click(stageButton("View résumé"));
    expect(await axe(container)).toHaveNoViolations();
  });
});
