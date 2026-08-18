import { act, fireEvent, render, screen } from "@testing-library/react";
import { useRef } from "react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { ThemeProvider, useTheme } from "@/contexts/ThemeContext";

const ThemeTrigger = () => {
  const buttonRef = useRef<HTMLButtonElement>(null);
  const { toggleTheme } = useTheme();

  return (
    <button ref={buttonRef} type="button" onClick={() => toggleTheme(buttonRef)}>
      Change theme
    </button>
  );
};

describe("theme transition", () => {
  beforeEach(() => {
    vi.useFakeTimers();
    vi.stubGlobal("requestAnimationFrame", (callback: FrameRequestCallback) =>
      window.setTimeout(() => callback(performance.now()), 0),
    );
  });

  afterEach(() => {
    act(() => vi.runAllTimers());
    vi.unstubAllGlobals();
    vi.useRealTimers();
    document.querySelector("[data-theme-wash]")?.remove();
    document.documentElement.classList.remove("theme-transitioning", "light");
  });

  it("uses a translucent radial wash instead of an opaque cover", () => {
    render(
      <ThemeProvider>
        <ThemeTrigger />
      </ThemeProvider>,
    );

    fireEvent.click(screen.getByRole("button", { name: "Change theme" }));

    const wash = document.querySelector<HTMLElement>("[data-theme-wash]");
    expect(wash).toBeInTheDocument();
    expect(wash).toHaveClass("theme-wash");
    expect(wash?.style.getPropertyValue("--theme-wash-color")).toContain("0.13");
    expect(wash?.style.getPropertyValue("--theme-halo-color")).toContain("0.05");
    expect(document.documentElement).toHaveClass("theme-transitioning");
  });
});
