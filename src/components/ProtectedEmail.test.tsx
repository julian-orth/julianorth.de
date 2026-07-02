import { render, screen, waitFor } from "@testing-library/react";
import { describe, it, expect, afterEach } from "vitest";
import "@testing-library/jest-dom/vitest";
import { ProtectedEmail } from "./ProtectedEmail";

describe("ProtectedEmail", () => {
  afterEach(() => {
    document.body.innerHTML = "";
  });

  it("decodes and displays email after mount", async () => {
    const { container } = render(<ProtectedEmail />);
    await waitFor(() => {
      const link = container.querySelector("a");
      expect(link).toHaveAttribute("href", "mailto:kontakt@julianorth.de");
      expect(link).toHaveTextContent("kontakt@julianorth.de");
    });
  });

  it("renders custom children", async () => {
    const { container } = render(<ProtectedEmail>Contact Me</ProtectedEmail>);
    await waitFor(() => {
      expect(container.querySelector("a")).toHaveTextContent("Contact Me");
    });
  });

  it("includes subject in mailto link when provided", async () => {
    const { container } = render(
      <ProtectedEmail subject="Hello from website" />,
    );
    await waitFor(() => {
      const link = container.querySelector("a");
      expect(link).toHaveAttribute(
        "href",
        "mailto:kontakt@julianorth.de?subject=Hello%20from%20website",
      );
    });
  });

  it("applies custom className", async () => {
    const { container } = render(<ProtectedEmail className="custom-class" />);
    const link = container.querySelector("a");
    expect(link).toHaveClass("custom-class");
  });
});
