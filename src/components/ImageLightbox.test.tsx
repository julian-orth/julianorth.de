import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import "@testing-library/jest-dom/vitest";
import ImageLightbox from "./ImageLightbox";

const mockLocaleText = {
  lightbox: {
    close: "Close lightbox",
    previous: "Previous image",
    next: "Next image",
    playVideo: "Play video",
    pauseVideo: "Pause video",
    seekVideo: "Video position",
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

  describe("Touch swipe", () => {
    const stageOf = (container: HTMLElement) =>
      container.querySelector("[data-slot]")!.parentElement!
        .parentElement as HTMLElement;

    const swipe = (
      stage: HTMLElement,
      points: number[],
      options: { pointerType?: string; y?: number[] } = {},
    ) => {
      const { pointerType = "touch", y = [] } = options;
      fireEvent.pointerDown(stage, {
        pointerId: 1,
        pointerType,
        clientX: points[0],
        clientY: y[0] ?? 300,
      });
      points.slice(1).forEach((x, i) =>
        fireEvent.pointerMove(stage, {
          pointerId: 1,
          pointerType,
          clientX: x,
          clientY: y[i + 1] ?? 300,
        }),
      );
      fireEvent.pointerUp(stage, {
        pointerId: 1,
        pointerType,
        clientX: points[points.length - 1],
        clientY: y[points.length - 1] ?? 300,
      });
    };

    it("goes to the next image on a swipe to the left", async () => {
      const { container } = render(<ImageLightbox {...defaultProps} />);
      swipe(stageOf(container), [300, 280, 200, 100]);
      await waitFor(() =>
        expect(screen.getByText("2 / 3")).toBeInTheDocument(),
      );
      expect(mockOnClose).not.toHaveBeenCalled();
    });

    it("goes to the previous image on a swipe to the right, wrapping round", async () => {
      const { container } = render(<ImageLightbox {...defaultProps} />);
      swipe(stageOf(container), [100, 120, 200, 300]);
      await waitFor(() =>
        expect(screen.getByText("3 / 3")).toBeInTheDocument(),
      );
    });

    it("stays put on a mostly vertical drag", async () => {
      const { container } = render(<ImageLightbox {...defaultProps} />);
      swipe(stageOf(container), [200, 205, 210], { y: [100, 160, 260] });
      await new Promise((resolve) => setTimeout(resolve, 450));
      expect(screen.getByText("1 / 3")).toBeInTheDocument();
    });

    it("leaves mouse drags alone", async () => {
      const { container } = render(<ImageLightbox {...defaultProps} />);
      swipe(stageOf(container), [300, 200, 100], { pointerType: "mouse" });
      await new Promise((resolve) => setTimeout(resolve, 450));
      expect(screen.getByText("1 / 3")).toBeInTheDocument();
    });

    it("swipes both ways between just two images", async () => {
      const { container } = render(
        <ImageLightbox {...defaultProps} images={["/a.jpg", "/b.jpg"]} />,
      );
      expect(container.querySelectorAll("[data-slot]")).toHaveLength(2);
      swipe(stageOf(container), [100, 120, 200, 300]);
      await waitFor(() =>
        expect(screen.getByText("2 / 2")).toBeInTheDocument(),
      );
      swipe(stageOf(container), [300, 280, 200, 100]);
      await waitFor(() =>
        expect(screen.getByText("1 / 2")).toBeInTheDocument(),
      );
    });

    it("renders the slides beside the current one hidden from assistive tech", () => {
      const { container } = render(<ImageLightbox {...defaultProps} />);
      const slots = container.querySelectorAll("[data-slot]");
      expect(slots).toHaveLength(3);
      expect(screen.getAllByRole("img")).toHaveLength(1);
      expect(container.querySelectorAll("[data-slot][inert]")).toHaveLength(2);
    });

    it("swipes from the video to the first image", async () => {
      const { container } = render(
        <ImageLightbox
          {...defaultProps}
          video={{
            src: "/demo.mp4",
            poster: "/demo.jpg",
            label: "Demo",
            autoPlay: false,
          }}
        />,
      );
      swipe(stageOf(container), [300, 280, 200, 100]);
      await waitFor(() =>
        expect(screen.getByText("2 / 4")).toBeInTheDocument(),
      );
      expect(screen.getByRole("img")).toHaveAttribute(
        "alt",
        "Test Project screenshot 1",
      );
    });
  });

  describe("Video slide", () => {
    const video = {
      src: "/demo.mp4",
      poster: "/demo.jpg",
      label: "Video: Test Project in action",
      autoPlay: false,
    };

    it("shows the video first, before the images", () => {
      render(<ImageLightbox {...defaultProps} video={video} />);
      expect(screen.getByText("1 / 4")).toBeInTheDocument();
      expect(
        screen.getByLabelText("Video: Test Project in action"),
      ).toBeInTheDocument();
      expect(screen.queryByRole("img")).not.toBeInTheDocument();
    });

    it("moves on from the video to the first image", async () => {
      render(<ImageLightbox {...defaultProps} video={video} />);
      fireEvent.keyDown(window, { key: "ArrowRight" });
      await waitFor(() => {
        expect(screen.getByText("2 / 4")).toBeInTheDocument();
      });
      expect(screen.getByRole("img")).toHaveAttribute(
        "alt",
        "Test Project screenshot 1",
      );
      expect(
        screen.queryByLabelText("Video: Test Project in action"),
      ).not.toBeInTheDocument();
    });

    it("toggles playback with its own button", () => {
      const play = vi
        .spyOn(HTMLMediaElement.prototype, "play")
        .mockImplementation(function (this: HTMLMediaElement) {
          this.dispatchEvent(new Event("play"));
          return Promise.resolve();
        });
      render(<ImageLightbox {...defaultProps} video={video} />);
      fireEvent.click(screen.getByRole("button", { name: "Play video" }));
      expect(play).toHaveBeenCalled();
      expect(
        screen.getByRole("button", { name: "Pause video" }),
      ).toBeInTheDocument();
      play.mockRestore();
    });

    it("seeks through the video with the progress slider", () => {
      render(<ImageLightbox {...defaultProps} video={video} />);
      const videoElement = screen.getByLabelText(
        "Video: Test Project in action",
      ) as HTMLVideoElement;
      Object.defineProperty(videoElement, "duration", { value: 40 });
      fireEvent.change(screen.getByRole("slider", { name: "Video position" }), {
        target: { value: "500" },
      });
      expect(videoElement.currentTime).toBe(20);
    });

    it("opens on an image when asked to", () => {
      render(
        <ImageLightbox {...defaultProps} video={video} currentIndex={2} />,
      );
      expect(screen.getByText("3 / 4")).toBeInTheDocument();
      expect(screen.getByRole("img")).toHaveAttribute(
        "alt",
        "Test Project screenshot 2",
      );
    });
  });
});
