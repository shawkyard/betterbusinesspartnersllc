/**
 * SectionArrow — a giant hand-drawn-style curved down arrow that lives BETWEEN
 * sections and sweeps the eye from one side of the page to the other, exactly
 * like the orange/blue marker arrows on trumpaccounts.gov.
 *
 * As of this revision, each arrow draws itself on as it scrolls into view.
 * The technique is the standard SVG "stroke-dasharray + stroke-dashoffset"
 * trick: while inactive, the arrow's dash offset equals the path length so
 * the line is fully hidden; when an IntersectionObserver fires, the offset
 * animates to 0 over a short transition, giving the illusion of being drawn
 * by an unseen marker. The arrowhead chevron animates a beat after the curve
 * so it lands like a flourish.
 *
 * Drop-in: this changes nothing else on the page. No colors, no layouts, no
 * spacing inside neighboring sections. Just a big arrow that draws itself.
 *
 * Accessibility: respects `prefers-reduced-motion` — for users with motion
 * sensitivity the arrow appears immediately, fully drawn, with no animation.
 *
 * Usage:
 *   <SomeBlackSection />
 *   <SectionArrow direction="right" bg="#000000" />   // bg matches PREVIOUS section
 *   <SomeWhiteSection />
 */

import { useEffect, useRef, useState } from "react";

const ORANGE = "#F97316";

export type SectionArrowProps = {
  direction?: "left" | "right";
  bg?: string;
  color?: string;
  height?: number;
  /**
   * How long the curve takes to draw on, in milliseconds. Default 900ms —
   * fast enough to keep up with scroll, slow enough to read as "drawing".
   */
  durationMs?: number;
  testId?: string;
};

// Approximate stroke length of the bezier curve. It does not need to be
// exact: it just needs to be ≥ the true path length so the dasharray fully
// hides the stroke before animation. We measure the real length on mount
// (see useEffect below) and overwrite this fallback.
const PATH_LENGTH_FALLBACK = 1500;

// Approximate stroke length of the chevron arrowhead (3 short segments).
const HEAD_LENGTH_FALLBACK = 120;

export default function SectionArrow({
  direction = "right",
  bg = "transparent",
  color = ORANGE,
  height = 240,
  durationMs = 900,
  testId,
}: SectionArrowProps) {
  const isRight = direction === "right";
  const path = isRight
    ? "M 120 30 C 200 220, 900 60, 1080 360"
    : "M 1080 30 C 1000 220, 300 60, 120 360";
  const head = isRight
    ? "M 1040 332 L 1080 372 L 1110 322"
    : "M 90 322 L 120 372 L 160 332";

  // ── Animation state ────────────────────────────────────────────────────
  // `drawn` flips to true once the arrow has scrolled into view. We then
  // animate dashoffset → 0 to reveal the stroke.
  const containerRef = useRef<HTMLDivElement | null>(null);
  const pathRef = useRef<SVGPathElement | null>(null);
  const headRef = useRef<SVGPathElement | null>(null);
  const [drawn, setDrawn] = useState(false);
  const [pathLen, setPathLen] = useState<number>(PATH_LENGTH_FALLBACK);
  const [headLen, setHeadLen] = useState<number>(HEAD_LENGTH_FALLBACK);
  const [reducedMotion, setReducedMotion] = useState<boolean>(false);

  // Measure the real path length once on mount so dasharray exactly matches
  // the stroke. Without this, dashoffset math would only "approximately" hide
  // the line and could leave a flicker at the start of the animation.
  useEffect(() => {
    if (pathRef.current) {
      try {
        const len = pathRef.current.getTotalLength();
        if (len && Number.isFinite(len)) setPathLen(len);
      } catch {
        // getTotalLength() can throw in some test environments — keep fallback.
      }
    }
    if (headRef.current) {
      try {
        const len = headRef.current.getTotalLength();
        if (len && Number.isFinite(len)) setHeadLen(len);
      } catch {
        // ignore — fallback dimensions still work
      }
    }
  }, []);

  // Honour the user's OS-level "reduce motion" setting. If they prefer less
  // motion, we skip the draw-on animation and show the arrow fully drawn.
  useEffect(() => {
    if (typeof window === "undefined" || !window.matchMedia) return;
    const mql = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReducedMotion(mql.matches);
    update();
    // `addEventListener` is the modern API; older Safari needs `addListener`.
    if (mql.addEventListener) {
      mql.addEventListener("change", update);
      return () => mql.removeEventListener("change", update);
    } else if ((mql as unknown as { addListener?: (l: () => void) => void }).addListener) {
      const legacy = mql as unknown as {
        addListener: (l: () => void) => void;
        removeListener: (l: () => void) => void;
      };
      legacy.addListener(update);
      return () => legacy.removeListener(update);
    }
  }, []);

  // Trigger the draw-on the first time the arrow scrolls into view. We use
  // IntersectionObserver so the work only happens when the arrow is actually
  // visible — no scroll listener overhead for off-screen arrows.
  useEffect(() => {
    if (!containerRef.current) return;
    if (reducedMotion) {
      // Skip the animation entirely — the arrow renders fully drawn.
      setDrawn(true);
      return;
    }
    if (typeof IntersectionObserver === "undefined") {
      // Older runtimes / SSR — just show the arrow drawn.
      setDrawn(true);
      return;
    }
    const node = containerRef.current;
    const obs = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setDrawn(true);
            obs.disconnect(); // animate once, then never again
            break;
          }
        }
      },
      { threshold: 0.25 },
    );
    obs.observe(node);
    return () => obs.disconnect();
  }, [reducedMotion]);

  // The chevron lands a beat after the curve so it reads as a flourish, not
  // a parallel scribble. 70% of the way through the curve feels right.
  const headDelayMs = Math.round(durationMs * 0.7);

  return (
    <div
      ref={containerRef}
      data-testid={testId || "section-arrow"}
      data-drawn={drawn ? "true" : "false"}
      aria-hidden="true"
      style={{
        background: bg,
        width: "100%",
        marginTop: -16,
        marginBottom: -16,
        overflow: "hidden",
      }}
    >
      <svg
        viewBox="0 0 1200 400"
        preserveAspectRatio="xMidYMid meet"
        width="100%"
        height={height}
        fill="none"
        stroke={color}
        strokeWidth={14}
        strokeLinecap="round"
        strokeLinejoin="round"
        role="presentation"
        style={{
          display: "block",
          filter: `drop-shadow(0 3px 0 rgba(0,0,0,0.18))`,
        }}
      >
        <path
          ref={pathRef}
          d={path}
          style={{
            strokeDasharray: pathLen,
            strokeDashoffset: drawn ? 0 : pathLen,
            transition: `stroke-dashoffset ${durationMs}ms cubic-bezier(0.65, 0, 0.35, 1)`,
          }}
        />
        <path
          ref={headRef}
          d={head}
          style={{
            strokeDasharray: headLen,
            strokeDashoffset: drawn ? 0 : headLen,
            transition: `stroke-dashoffset 320ms ease-out ${headDelayMs}ms`,
          }}
        />
      </svg>
    </div>
  );
}
