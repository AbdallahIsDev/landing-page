import { describe, it, expect, beforeEach, afterEach } from "vitest";
import { render, screen, fireEvent, waitFor, within } from "@testing-library/react";
import App from "./App";
import { setReducedMotion } from "./test/setup";

/**
 * Smoke + interaction suite. Runs against the real App tree in jsdom.
 *
 * Most assertions run in reduced-motion mode (deterministic, no rAF
 * dependencies); one test exercises the full-motion path, where the
 * WebGL canvas is forced onto its error boundary (poster fallback).
 */

describe("Keystone landing page", () => {
  beforeEach(() => setReducedMotion(true));
  afterEach(() => setReducedMotion(false));

  it("renders the complete page skeleton", () => {
    render(<App />);

    // Nav
    expect(screen.getByRole("navigation", { name: "Main" })).toBeTruthy();
    expect(screen.getByRole("link", { name: /keystone — back to top/i })).toBeTruthy();

    // Hero
    const h1 = screen.getByRole("heading", { level: 1 });
    expect(h1.textContent).toContain("Build with certainty");
    expect(screen.getByText(/Start a free pilot/i)).toBeTruthy();
    // 3D fallback poster (WebGL stub throws → boundary → poster)
    expect(screen.getAllByLabelText(/Live site twin/i).length).toBeGreaterThan(0);

    // Default section set, in order
    const expectedHeadings = [
      "Everything the trailer never had.",
      "From the trailer to the boardroom.",
      "Live in a week. Not a quarter.",
      "The numbers from 4,200+ active sites.",
      "The people who run projects.",
      "Priced per active site. Scales with your pipeline.",
      "Asked on every site visit.",
      "Your next project can be the one that goes right.",
    ];
    for (const heading of expectedHeadings) {
      expect(screen.getByRole("heading", { name: heading })).toBeTruthy();
    }

    // Social proof + pricing + footer
    expect(screen.getByText(/Keeping 4,200\+ active sites in sync/i)).toBeTruthy();
    expect(screen.getByText("Field", { selector: "h3" })).toBeTruthy();
    expect(screen.getByRole("contentinfo")).toBeTruthy();
    expect(screen.getByText(/Made for builders, by builders/i)).toBeTruthy();
  });

  it("switches billing period and animates prices", () => {
    render(<App />);
    const monthlyBtn = screen.getByRole("button", { name: /monthly/i });
    fireEvent.click(monthlyBtn);
    expect(monthlyBtn.getAttribute("aria-pressed")).toBe("true");
    // Annual → monthly prices change ($49 vs $39 on Starter)
    expect(screen.getByText("$49", { selector: "span" })).toBeTruthy();
  });

  it("opens and closes the FAQ accordion", () => {
    render(<App />);
    const q = screen.getByRole("button", { name: /We run Procore and a thousand spreadsheets/i });
    expect(q.getAttribute("aria-expanded")).toBe("true"); // first item open by default

    fireEvent.click(q);
    expect(q.getAttribute("aria-expanded")).toBe("false");

    fireEvent.click(q);
    expect(q.getAttribute("aria-expanded")).toBe("true");
    expect(screen.getByText(/Most teams are live in an afternoon/i)).toBeTruthy();
  });

  it("validates and submits the lead-capture form", async () => {
    render(<App />);
    // Scope to the final-CTA card (the footer has its own newsletter input).
    const ctaSection = screen.getByRole("region", { name: /Your next project can be the one that goes right/i });
    const emailInput = within(ctaSection).getByLabelText(/Work email/i);
    const submit = within(ctaSection).getByRole("button", { name: /Send me the playbook/i });

    // invalid email → inline error
    fireEvent.change(emailInput, { target: { value: "not-an-email" } });
    fireEvent.click(submit);
    await waitFor(() => {
      expect(screen.getByRole("alert")).toBeTruthy();
    });

    // valid email → success state
    fireEvent.change(emailInput, { target: { value: "pm@hartwell.build" } });
    fireEvent.click(submit);
    await waitFor(() => {
      expect(screen.getByText(/You're in/i)).toBeTruthy();
    });
  });

  it("opens the mobile menu and closes it via Escape", async () => {
    render(<App />);
    const toggle = screen.getByRole("button", { name: /Open menu/i });
    fireEvent.click(toggle);

    const dialog = screen.getByRole("dialog", { name: "Mobile navigation" });
    expect(dialog).toBeTruthy();
    const link = within(dialog).getByRole("link", { name: /Pricing/i });
    expect(link).toBeTruthy();

    fireEvent.keyDown(window, { key: "Escape" });
    // The panel exits via AnimatePresence — wait for it to leave the DOM.
    await waitFor(() => expect(screen.queryByRole("dialog")).toBeNull());
  });

  it("renders and runs the full-motion path without crashing", async () => {
    setReducedMotion(false);
    const { unmount } = render(<App />);

    // jsdom has no layout, so SplitText's space handling can shuffle
    // whitespace — compare letters only (order of letters is preserved).
    const h1 = screen.getByRole("heading", { level: 1 });
    expect(h1.textContent?.replace(/\s+/g, "")).toBe("Buildwithcertainty.Finishwithmargin.");

    // Let the lazy 3D chunk resolve. In jsdom the WebGL stub throws and
    // the error boundary must keep the page alive; in a real browser the
    // canvas simply renders. Either way the hero panel (caption bar) must
    // survive. (No waitFor here — RTL's act wrapper hangs with the R3F
    // chunk in jsdom; a plain tick is sufficient for the smoke check.)
    await new Promise((resolve) => setTimeout(resolve, 400));
    expect(screen.getByRole("heading", { level: 1 })).toBeTruthy();
    expect(document.body.textContent).toContain("24,000 scan points");
    unmount();
  });
});
