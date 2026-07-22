// ============================================================================
// BeforeAfterViewer — full-bleed wide before/after presentation
// ============================================================================
//
// Spec: SHOWCASE brief, page 25 — "Full-Width Visual Preview Module" + "wide
// browser-frame presentation" + "side-by-side and slider modes" + "desktop +
// mobile toggle" + "lazy-loaded approved imagery only."
//
// Behaviour:
//   • Two display modes: "split" (true side-by-side, both visible) and
//     "slider" (single frame with a draggable handle that wipes between
//     before and after, like classic real-estate photo viewers).
//   • Two device toggles: Desktop and Mobile, when corresponding images
//     exist on the case. Hidden when an image isn't provided.
//   • Each frame has a labeled chrome bar so the viewer always knows which
//     image is "Original" vs "BBP Concept" — never ambiguous.
//   • Source ledger row underneath shows the official URL + concept marker.
//   • Native lazy-loading (loading="lazy") on every <img>; no scroll
//     listeners, no JS-driven image loading.
//
// Why these defaults: the brief explicitly forbids fabricated imagery, so
// the chrome bars carry "Awaiting approved screenshot" text when an image
// is the neutral placeholder. We never present a placeholder as if it were
// the real screenshot.

import { useEffect, useId, useRef, useState } from "react";
import type { TransformationImage } from "@shared/transformations";

type DeviceFrame = "desktop" | "mobile";
type ViewMode = "split" | "slider";

type Side = {
  image: TransformationImage;
  /** Label rendered in the chrome bar above the image. */
  chromeLabel: string;
  /** Tone for the chrome bar: "before" muted gray, "after" brand-accent. */
  tone: "before" | "after";
};

export type BeforeAfterViewerProps = {
  /** Pair of before/after for the desktop frame. */
  desktop: { before: TransformationImage; after: TransformationImage };
  /** Optional pair of before/after for the mobile frame. */
  mobile?: { before: TransformationImage; after: TransformationImage };
  /** Optional source row (shown beneath the viewer). */
  source?: { officialUrl: string; conceptUrl?: string };
  /** Optional initial view mode. Defaults to "split". */
  initialMode?: ViewMode;
};

// ── Brand tokens (kept local so the component is self-contained) ────────────
const ORANGE = "#F97316";
const BG_DARK = "#0a0a0f";
const FONT = "'Plus Jakarta Sans', sans-serif";

// ── A single chrome-framed image (Original or Concept) ──────────────────────
function ChromeFrame({ side, deviceFrame }: { side: Side; deviceFrame: DeviceFrame }) {
  const isAfter = side.tone === "after";
  return (
    <div
      data-testid="ba-chrome-frame"
      data-tone={side.tone}
      style={{
        background: BG_DARK,
        borderRadius: deviceFrame === "desktop" ? 14 : 28,
        overflow: "hidden",
        border: `1px solid ${
          isAfter ? "rgba(249,115,22,0.45)" : "rgba(255,255,255,0.08)"
        }`,
        boxShadow: isAfter
          ? "0 30px 80px rgba(249,115,22,0.18), 0 0 0 1px rgba(249,115,22,0.25)"
          : "0 12px 40px rgba(0,0,0,0.4)",
      }}
    >
      {/* Chrome bar */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 10,
          padding: "10px 14px",
          background: isAfter ? "rgba(249,115,22,0.08)" : "rgba(255,255,255,0.03)",
          borderBottom: `1px solid ${
            isAfter ? "rgba(249,115,22,0.25)" : "rgba(255,255,255,0.06)"
          }`,
        }}
      >
        <span
          aria-hidden
          style={{ width: 9, height: 9, borderRadius: "50%", background: "#ff5f57" }}
        />
        <span
          aria-hidden
          style={{ width: 9, height: 9, borderRadius: "50%", background: "#febc2e" }}
        />
        <span
          aria-hidden
          style={{ width: 9, height: 9, borderRadius: "50%", background: "#28c840" }}
        />
        <span
          style={{
            marginLeft: 10,
            fontFamily: FONT,
            fontSize: 12,
            fontWeight: 700,
            letterSpacing: "0.06em",
            textTransform: "uppercase",
            color: isAfter ? ORANGE : "rgba(255,255,255,0.7)",
          }}
        >
          {side.chromeLabel}
        </span>
      </div>
      {/* Image */}
      <div style={{ background: "#050509" }}>
        <img
          src={side.image.url}
          alt={side.image.alt}
          loading="lazy"
          style={{
            display: "block",
            width: "100%",
            height: "auto",
            maxWidth: deviceFrame === "mobile" ? 380 : "100%",
            margin: deviceFrame === "mobile" ? "0 auto" : undefined,
          }}
        />
      </div>
    </div>
  );
}

// ── Slider mode — overlay the after image on top, clip width by handle ─────
function SliderFrame({
  before,
  after,
  deviceFrame,
}: {
  before: Side;
  after: Side;
  deviceFrame: DeviceFrame;
}) {
  const [pct, setPct] = useState(50);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const draggingRef = useRef(false);
  const sliderId = useId();

  // Track-level pointer move while dragging anywhere on the page.
  useEffect(() => {
    function onMove(e: PointerEvent) {
      if (!draggingRef.current || !trackRef.current) return;
      const rect = trackRef.current.getBoundingClientRect();
      const next = ((e.clientX - rect.left) / rect.width) * 100;
      setPct(Math.max(0, Math.min(100, next)));
    }
    function onUp() {
      draggingRef.current = false;
    }
    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerup", onUp);
    return () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
    };
  }, []);

  return (
    <div data-testid="ba-slider-frame" data-device={deviceFrame}>
      {/* Captioned label row */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          marginBottom: 10,
          fontFamily: FONT,
          fontSize: 12,
          fontWeight: 700,
          letterSpacing: "0.06em",
          textTransform: "uppercase",
          color: "rgba(255,255,255,0.7)",
        }}
      >
        <span>{before.chromeLabel}</span>
        <span style={{ color: ORANGE }}>{after.chromeLabel}</span>
      </div>
      <div
        ref={trackRef}
        role="slider"
        tabIndex={0}
        aria-label="Before/after comparison slider"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={Math.round(pct)}
        aria-controls={sliderId}
        onKeyDown={(e) => {
          if (e.key === "ArrowLeft") setPct((p) => Math.max(0, p - 4));
          if (e.key === "ArrowRight") setPct((p) => Math.min(100, p + 4));
        }}
        onPointerDown={(e) => {
          if (!trackRef.current) return;
          draggingRef.current = true;
          const rect = trackRef.current.getBoundingClientRect();
          setPct(Math.max(0, Math.min(100, ((e.clientX - rect.left) / rect.width) * 100)));
        }}
        style={{
          position: "relative",
          width: "100%",
          maxWidth: deviceFrame === "mobile" ? 420 : "100%",
          margin: deviceFrame === "mobile" ? "0 auto" : undefined,
          borderRadius: deviceFrame === "desktop" ? 14 : 28,
          overflow: "hidden",
          touchAction: "none",
          userSelect: "none",
          cursor: "ew-resize",
          border: "1px solid rgba(249,115,22,0.35)",
          boxShadow: "0 30px 80px rgba(249,115,22,0.15)",
        }}
        id={sliderId}
      >
        {/* Before image — full width baseline. */}
        <img
          src={before.image.url}
          alt={before.image.alt}
          loading="lazy"
          style={{ display: "block", width: "100%", height: "auto" }}
        />
        {/* After image — clipped from left up to pct%. */}
        <div
          aria-hidden
          style={{
            position: "absolute",
            inset: 0,
            clipPath: `inset(0 ${100 - pct}% 0 0)`,
            transition: draggingRef.current ? "none" : "clip-path 80ms linear",
          }}
        >
          <img
            src={after.image.url}
            alt={after.image.alt}
            loading="lazy"
            style={{ display: "block", width: "100%", height: "auto" }}
          />
        </div>
        {/* Handle */}
        <div
          aria-hidden
          style={{
            position: "absolute",
            top: 0,
            bottom: 0,
            left: `${pct}%`,
            width: 2,
            background: ORANGE,
            transform: "translateX(-1px)",
          }}
        />
        <div
          aria-hidden
          style={{
            position: "absolute",
            top: "50%",
            left: `${pct}%`,
            transform: "translate(-50%, -50%)",
            width: 36,
            height: 36,
            borderRadius: "50%",
            background: ORANGE,
            color: "white",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontFamily: FONT,
            fontWeight: 900,
            fontSize: 14,
            boxShadow: "0 0 0 4px rgba(249,115,22,0.25)",
          }}
        >
          ⇆
        </div>
      </div>
    </div>
  );
}

// ── Toggle pill row ─────────────────────────────────────────────────────────
function TogglePill({
  testId,
  options,
  value,
  onChange,
}: {
  testId: string;
  options: { value: string; label: string }[];
  value: string;
  onChange: (v: string) => void;
}) {
  return (
    <div
      data-testid={testId}
      style={{
        display: "inline-flex",
        background: "rgba(255,255,255,0.04)",
        border: "1px solid rgba(255,255,255,0.08)",
        borderRadius: 100,
        padding: 4,
        gap: 4,
      }}
    >
      {options.map((opt) => {
        const active = opt.value === value;
        return (
          <button
            key={opt.value}
            type="button"
            data-testid={`${testId}-${opt.value}`}
            data-active={active}
            onClick={() => onChange(opt.value)}
            style={{
              border: "none",
              background: active ? ORANGE : "transparent",
              color: active ? "white" : "rgba(255,255,255,0.7)",
              padding: "6px 14px",
              borderRadius: 100,
              fontFamily: FONT,
              fontWeight: 700,
              fontSize: 13,
              cursor: "pointer",
            }}
          >
            {opt.label}
          </button>
        );
      })}
    </div>
  );
}

// ── Main viewer ─────────────────────────────────────────────────────────────
export default function BeforeAfterViewer({
  desktop,
  mobile,
  source,
  initialMode = "split",
}: BeforeAfterViewerProps) {
  const [mode, setMode] = useState<ViewMode>(initialMode);
  const [device, setDevice] = useState<DeviceFrame>("desktop");
  const hasMobile = !!mobile;

  const pair = device === "mobile" && mobile ? mobile : desktop;
  const beforeSide: Side = {
    image: pair.before,
    chromeLabel: pair.before.label ?? "Original Public Website",
    tone: "before",
  };
  const afterSide: Side = {
    image: pair.after,
    chromeLabel: pair.after.label ?? "BBP Concept",
    tone: "after",
  };

  return (
    <div data-testid="before-after-viewer" style={{ width: "100%" }}>
      {/* Toggle row */}
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          gap: 12,
          alignItems: "center",
          justifyContent: "center",
          marginBottom: 24,
        }}
      >
        <TogglePill
          testId="ba-mode-toggle"
          value={mode}
          onChange={(v) => setMode(v as ViewMode)}
          options={[
            { value: "split", label: "Side-by-side" },
            { value: "slider", label: "Slider" },
          ]}
        />
        {hasMobile && (
          <TogglePill
            testId="ba-device-toggle"
            value={device}
            onChange={(v) => setDevice(v as DeviceFrame)}
            options={[
              { value: "desktop", label: "Desktop" },
              { value: "mobile", label: "Mobile" },
            ]}
          />
        )}
      </div>

      {/* Frames */}
      {mode === "split" ? (
        <div
          style={{
            display: "grid",
            gridTemplateColumns: device === "mobile" ? "1fr 1fr" : "1fr 1fr",
            gap: 24,
            alignItems: "start",
          }}
        >
          <ChromeFrame side={beforeSide} deviceFrame={device} />
          <ChromeFrame side={afterSide} deviceFrame={device} />
        </div>
      ) : (
        <SliderFrame before={beforeSide} after={afterSide} deviceFrame={device} />
      )}

      {/* Source ledger */}
      {source && (
        <div
          style={{
            marginTop: 22,
            padding: "12px 16px",
            background: "rgba(255,255,255,0.03)",
            border: "1px solid rgba(255,255,255,0.06)",
            borderRadius: 10,
            fontFamily: FONT,
            fontSize: 13,
            color: "rgba(255,255,255,0.65)",
            display: "flex",
            flexWrap: "wrap",
            gap: 14,
            alignItems: "center",
          }}
        >
          <span style={{ fontWeight: 700, color: "white" }}>Source:</span>
          <a
            href={source.officialUrl}
            target="_blank"
            rel="noopener noreferrer"
            style={{ color: ORANGE, textDecoration: "underline" }}
          >
            Official website
          </a>
          {source.conceptUrl && (
            <>
              <span aria-hidden style={{ opacity: 0.4 }}>·</span>
              <a
                href={source.conceptUrl}
                target="_blank"
                rel="noopener noreferrer"
                style={{ color: ORANGE, textDecoration: "underline" }}
              >
                Published concept
              </a>
            </>
          )}
          <span aria-hidden style={{ opacity: 0.4 }}>·</span>
          <span>Imagery from approved sources only.</span>
        </div>
      )}
    </div>
  );
}
