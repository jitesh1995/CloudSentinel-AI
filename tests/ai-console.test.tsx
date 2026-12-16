import { StrictMode } from "react";
import { act, cleanup, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { AIConsole } from "@/components/ai-console";

const FIRST = "Initializing Autonomous Agent...";
const LAST = "Resuming standard watch mode.";

// Math.random() is pinned to 0.5, so lines appear exactly 900 ms apart (0.5 * 800 + 500).
const STEP_MS = 900;
const LINE_COUNT = 11;

const advance = (ms: number) => act(() => vi.advanceTimersByTime(ms));
const timeOf = (text: string) =>
  screen.getByText(text, { exact: false }).parentElement?.firstElementChild?.textContent;

describe("AIConsole", () => {
  beforeEach(() => {
    vi.useFakeTimers({ now: new Date(2026, 0, 1, 12, 0, 0) });
    vi.spyOn(Math, "random").mockReturnValue(0.5);
  });

  afterEach(() => {
    cleanup();
    vi.useRealTimers();
    vi.restoreAllMocks();
  });

  it("reveals the lines one at a time", () => {
    render(<AIConsole />);
    expect(screen.queryByText(FIRST)).toBeNull();

    advance(STEP_MS);
    expect(screen.getByText(FIRST)).toBeTruthy();
    expect(screen.queryByText(LAST)).toBeNull();

    advance(STEP_MS * (LINE_COUNT - 1));
    expect(screen.getByText(LAST)).toBeTruthy();
  });

  it("shows each line once when Strict Mode mounts the component twice", () => {
    render(<AIConsole />, { wrapper: StrictMode });
    advance(STEP_MS * LINE_COUNT);

    expect(screen.getAllByText(FIRST)).toHaveLength(1);
    expect(screen.getAllByText(LAST)).toHaveLength(1);
  });

  it("keeps the time each line appeared when later lines re-render the list", () => {
    render(<AIConsole />);
    advance(STEP_MS);
    const firstSeenAt = timeOf(FIRST);

    advance(STEP_MS * (LINE_COUNT - 1));
    expect(timeOf(FIRST)).toBe(firstSeenAt);
    expect(timeOf(LAST)).not.toBe(firstSeenAt);
  });

  it("cancels pending lines when it unmounts", () => {
    const { unmount } = render(<AIConsole />);
    advance(STEP_MS);
    unmount();

    expect(vi.getTimerCount()).toBe(0);
  });
});
