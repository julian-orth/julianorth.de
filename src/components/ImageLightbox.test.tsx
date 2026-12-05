import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import "@testing-library/jest-dom/vitest";
import ImageLightbox from "./ImageLightbox";

const mockLocaleText = {
  lightbox: {
    close: "Close lightbox",
    previous: "Previous image",
    next: "Next image",
  },
};

vi.mock("../app/[locale]/LocaleContext", () => ({
  useLocaleContext: () => ({ locale: "en", t: mockLocaleText }),
}));

describe("ImageLightbox", () => {
  const mockImages = ["/image1.jpg", "/image2.jpg", "/image3.jpg"];
  const mockOnClose = vi.fn();
  const defaultProps = {
    images: mockImages,
    currentIndex: 0,
    onClose: mockOnClose,
    title: "Test Project",
  };

  beforeEach(() => {
    mockOnClose.mockClear();
  });

  afterEach(() => {
    document.body.innerHTML = "";
    document.body.style.overflow = "";
  });

  it("prevents body scroll when mounted", () => {
    render(<ImageLightbox {...defaultProps} />);
    expect(document.body.style.overflow).toBe("hidden");
  });

  it("restores body scroll on unmount", () => {
    document.body.style.overflow = "auto";
    const { unmount } = render(<ImageLightbox {...defaultProps} />);
    expect(document.body.style.overflow).toBe("hidden");
    unmount();
    expect(document.body.style.overflow).toBe("auto");
  });

  describe("Keyboard Navigation", () => {
    it("closes lightbox on Escape key", () => {
      render(<ImageLightbox {...defaultProps} />);
      fireEvent.keyDown(window, { key: "Escape" });
      expect(mockOnClose).toHaveBeenCalled();
    });

    it("navigates to next image on ArrowRight", async () => {
      render(<ImageLightbox {...defaultProps} />);
      const counter = screen.getByText("1 / 3");
      expect(counter).toBeInTheDocument();

      fireEvent.keyDown(window, { key: "ArrowRight" });

      await waitFor(() => {
        expect(screen.getByText("2 / 3")).toBeInTheDocument();
      });
    });

    it("navigates to previous image on ArrowLeft", async () => {
      render(<ImageLightbox {...defaultProps} currentIndex={1} />);
      expect(screen.getByText("2 / 3")).toBeInTheDocument();

      fireEvent.keyDown(window, { key: "ArrowLeft" });

      await waitFor(() => {
        expect(screen.getByText("1 / 3")).toBeInTheDocument();
      });
    });

    it("wraps to last image when pressing ArrowLeft on first image", async () => {
      render(<ImageLightbox {...defaultProps} currentIndex={0} />);
      expect(screen.getByText("1 / 3")).toBeInTheDocument();

      fireEvent.keyDown(window, { key: "ArrowLeft" });

      await waitFor(() => {
        expect(screen.getByText("3 / 3")).toBeInTheDocument();
      });
    });

    it("wraps to first image when pressing ArrowRight on last image", async () => {
      render(<ImageLightbox {...defaultProps} currentIndex={2} />);
      expect(screen.getByText("3 / 3")).toBeInTheDocument();

      fireEvent.keyDown(window, { key: "ArrowRight" });

      await waitFor(() => {
        expect(screen.getByText("1 / 3")).toBeInTheDocument();
      });
    });
  });

  describe("Button Navigation", () => {
    it("navigates using next button", async () => {
      render(<ImageLightbox {...defaultProps} />);
      const nextButton = screen.getByLabelText("Next image");

      fireEvent.click(nextButton);

      await waitFor(() => {
        expect(screen.getByText("2 / 3")).toBeInTheDocument();
      });
    });

    it("navigates using previous button", async () => {
      render(<ImageLightbox {...defaultProps} currentIndex={1} />);
      const prevButton = screen.getByLabelText("Previous image");

      fireEvent.click(prevButton);

      await waitFor(() => {
        expect(screen.getByText("1 / 3")).toBeInTheDocument();
      });
    });

    it("stops event propagation on navigation buttons", () => {
      render(<ImageLightbox {...defaultProps} />);
      const nextButton = screen.getByLabelText("Next image");

      fireEvent.click(nextButton);

      // onClose should not be called when clicking navigation
      expect(mockOnClose).not.toHaveBeenCalled();
    });
  });

  describe("Close Behavior", () => {
    it("closes when clicking close button", () => {
      render(<ImageLightbox {...defaultProps} />);
      const closeButton = screen.getByLabelText("Close lightbox");

      fireEvent.click(closeButton);

      expect(mockOnClose).toHaveBeenCalledTimes(1);
    });

    it("closes when clicking backdrop", () => {
      const { container } = render(<ImageLightbox {...defaultProps} />);
      const backdrop = container.firstChild as HTMLElement;

      fireEvent.click(backdrop);

      expect(mockOnClose).toHaveBeenCalledTimes(1);
    });
  });

  describe("Single Image Mode", () => {
    it("hides navigation buttons when only one image", () => {
      render(<ImageLightbox {...defaultProps} images={["/single.jpg"]} />);

      expect(screen.queryByLabelText("Next image")).not.toBeInTheDocument();
      expect(screen.queryByLabelText("Previous image")).not.toBeInTheDocument();
    });

    it("hides image counter when only one image", () => {
      render(<ImageLightbox {...defaultProps} images={["/single.jpg"]} />);

      expect(screen.queryByText(/\/ 1/)).not.toBeInTheDocument();
    });

    it("renders nothing when image list is empty", () => {
      const { container } = render(
        <ImageLightbox {...defaultProps} images={[]} />,
      );

      expect(container.firstChild).toBeNull();
    });
  });

  describe("Event Cleanup", () => {
    it("removes keyboard event listeners on unmount", () => {
      const removeEventListenerSpy = vi.spyOn(window, "removeEventListener");
      const { unmount } = render(<ImageLightbox {...defaultProps} />);

      unmount();

      expect(removeEventListenerSpy).toHaveBeenCalledWith(
        "keydown",
        expect.any(Function),
        true,
      );
    });

    it("keeps Escape from reaching listeners behind the lightbox", () => {
      const behind = vi.fn();
      window.addEventListener("keydown", behind);
      const { unmount } = render(<ImageLightbox {...defaultProps} />);

      fireEvent.keyDown(window, { key: "Escape" });

      expect(mockOnClose).toHaveBeenCalled();
      expect(behind).not.toHaveBeenCalled();
      unmount();
      window.removeEventListener("keydown", behind);
    });
  });
});
