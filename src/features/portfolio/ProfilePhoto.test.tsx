import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import "@testing-library/jest-dom/vitest";
import { ProfilePhoto } from "./ProfilePhoto";

const LABEL = "Enlarge profile photo";

describe("ProfilePhoto", () => {
  afterEach(() => {
    cleanup();
  });

  it("starts closed", () => {
    render(<ProfilePhoto label={LABEL} />);
    expect(screen.getByRole("button", { name: LABEL })).toHaveAttribute(
      "aria-expanded",
      "false",
    );
    expect(screen.queryByRole("img", { name: "Julian Orth" })).toBeNull();
  });

  it("opens the portrait on click and closes on a second click", () => {
    render(<ProfilePhoto label={LABEL} />);
    const button = screen.getByRole("button", { name: LABEL });

    fireEvent.click(button);
    expect(button).toHaveAttribute("aria-expanded", "true");
    expect(screen.getByRole("img", { name: "Julian Orth" })).toBeInTheDocument();

    fireEvent.click(button);
    expect(button).toHaveAttribute("aria-expanded", "false");
  });

  it("closes on Escape and on a click outside", () => {
    render(<ProfilePhoto label={LABEL} />);
    const button = screen.getByRole("button", { name: LABEL });

    fireEvent.click(button);
    fireEvent.keyDown(document, { key: "Escape" });
    expect(button).toHaveAttribute("aria-expanded", "false");

    fireEvent.click(button);
    fireEvent.pointerDown(document.body);
    expect(button).toHaveAttribute("aria-expanded", "false");
  });
});
