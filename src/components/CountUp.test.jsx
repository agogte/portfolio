import { act, render, screen } from "@testing-library/react";
import { CountUp } from "./Signal";

const shown = (container) => container.querySelector('[aria-hidden="true"]');

describe("CountUp", () => {
  const original = window.matchMedia;

  afterEach(() => {
    window.matchMedia = original;
  });

  test("shows the final value straight away when motion is reduced", () => {
    window.matchMedia = window.__makeMatchMedia(true);

    const { container } = render(<CountUp value="99.99%" />);

    expect(shown(container)).toHaveTextContent("99.99%");
  });

  test.each([
    ["+40%", "+40%"],
    ["−35%", "−35%"],
    ["15+", "15+"],
  ])("keeps the prefix and suffix of %s", (value, expected) => {
    window.matchMedia = window.__makeMatchMedia(true);

    const { container } = render(<CountUp value={value} />);

    expect(shown(container)).toHaveTextContent(expected);
  });

  test("renders non-numeric values untouched", () => {
    render(<CountUp value="n/a" />);

    expect(screen.getByText("n/a")).toBeInTheDocument();
  });

  test("starts at zero until it scrolls into view", () => {
    const { container } = render(<CountUp value="+40%" />);

    expect(shown(container)).toHaveTextContent("+0%");
  });

  test("screen readers always get the final value, never the animation", () => {
    const { container } = render(<CountUp value="+40%" />);

    expect(screen.getByText("+40%")).toHaveClass("sr-only");
    expect(container.querySelector("[aria-label]")).toBeNull();
  });
});

describe("stat count-up", () => {
  const original = window.IntersectionObserver;
  let enterView;

  beforeEach(() => {
    vi.useFakeTimers({
      toFake: [
        "setTimeout",
        "clearTimeout",
        "requestAnimationFrame",
        "cancelAnimationFrame",
        "performance",
      ],
    });
    window.IntersectionObserver = class {
      constructor(callback) {
        enterView = () => act(() => callback([{ isIntersecting: true }]));
      }
      observe() {}
      disconnect() {}
    };
  });

  afterEach(() => {
    window.IntersectionObserver = original;
    vi.useRealTimers();
  });

  const advance = (ms) => act(() => vi.advanceTimersByTime(ms));

  test("counts up slowly enough to see, then replays on re-entry", () => {
    const { container } = render(<CountUp value="+40%" />);
    const shown = () =>
      parseInt(container.querySelector('[aria-hidden="true"]').textContent, 10);

    advance(3000);
    expect(shown()).toBe(0);

    enterView();
    advance(700);
    expect(shown()).toBeGreaterThan(0);
    expect(shown()).toBeLessThan(38);
    advance(2000);
    expect(shown()).toBe(40);

    enterView();
    expect(shown()).toBe(0);
    advance(3000);
    expect(shown()).toBe(40);
  });
});
