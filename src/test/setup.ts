import { vi } from "vitest";

/**
 * jsdom polyfills — the pieces a real browser has that jsdom lacks.
 * Kept in one place so the test files stay focused on behavior.
 */

let reducedMotion = false;
export function setReducedMotion(value: boolean) {
  reducedMotion = value;
}

Object.defineProperty(window, "matchMedia", {
  writable: true,
  value: vi.fn().mockImplementation((query: string) => ({
    matches: reducedMotion && query.includes("prefers-reduced-motion"),
    media: query,
    onchange: null,
    addListener: vi.fn(),
    removeListener: vi.fn(),
    addEventListener: vi.fn(),
    removeEventListener: vi.fn(),
    dispatchEvent: vi.fn(),
  })),
});

class IntersectionObserverStub {
  readonly root = null;
  readonly rootMargin = "";
  readonly thresholds = [];
  observe() {}
  unobserve() {}
  disconnect() {}
  takeRecords() {
    return [];
  }
}
Object.defineProperty(window, "IntersectionObserver", {
  writable: true,
  value: IntersectionObserverStub,
});

class ResizeObserverStub {
  observe() {}
  unobserve() {}
  disconnect() {}
}
Object.defineProperty(window, "ResizeObserver", {
  writable: true,
  value: ResizeObserverStub,
});

// jsdom has no layout engine; these are no-ops in tests.
window.scrollTo = vi.fn() as never;
Element.prototype.scrollIntoView = vi.fn() as never;

// WebGL is unavailable in jsdom — force the R3F canvas to hit its error
// boundary so the poster fallback path is exercised in tests.
HTMLCanvasElement.prototype.getContext = (() => {
  throw new Error("WebGL unavailable in test environment");
}) as never;
