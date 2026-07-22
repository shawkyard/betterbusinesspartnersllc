/**
 * Definition.tsx — NASA-grade footnote treatment for acronyms and jargon.
 *
 * Usage
 * ─────────────────────────────────────────────────────────────────────────
 * Wrap any page (or section) in a <DefinitionsProvider>. Anywhere inside,
 * place a <Definition term="..." abbr="..." body="..." /> the first time an
 * acronym appears. The first occurrence renders the full term, the
 * abbreviation in parentheses, a tiny "i" emblem, and a superscript footnote
 * number. Subsequent occurrences with the same abbr render just the
 * abbreviation linked to the same numbered footnote — no duplication.
 *
 * At the bottom of the page, render <Footnotes /> to get a "Definitions &
 * References" block with back-link anchors that read like a published
 * whitepaper.
 *
 * Per the May 23 2026 user requirement: every acronym on every new page is
 * defined on first mention with this exact treatment. Subsequent mentions
 * may use the abbreviation alone.
 */
import {
  createContext,
  type ReactNode,
  useContext,
  useMemo,
  useRef,
  useState,
} from "react";

type FootnoteEntry = {
  num: number;
  term: string;
  abbr: string;
  body: string;
};

type DefinitionsContextValue = {
  /** Register an acronym on first mention; return its footnote number. */
  register: (term: string, abbr: string, body: string) => number;
  /** Read the full list, used by <Footnotes />. */
  list: () => FootnoteEntry[];
};

const DefinitionsContext = createContext<DefinitionsContextValue | null>(null);

/**
 * <DefinitionsProvider> wraps any page or section. All <Definition>s and the
 * <Footnotes /> consumer must be inside.
 */
export function DefinitionsProvider({ children }: { children: ReactNode }) {
  // We use a ref for the live registry so children registering during render
  // don't loop, plus a counter in state to trigger <Footnotes /> re-render
  // once all definitions have been registered.
  const registry = useRef<Map<string, FootnoteEntry>>(new Map());
  const [version, setVersion] = useState(0);

  const value = useMemo<DefinitionsContextValue>(
    () => ({
      register: (term, abbr, body) => {
        const key = abbr.toLowerCase();
        const existing = registry.current.get(key);
        if (existing) return existing.num;
        const num = registry.current.size + 1;
        registry.current.set(key, { num, term, abbr, body });
        // Defer state update to after render so we don't violate React rules.
        queueMicrotask(() => setVersion(v => v + 1));
        return num;
      },
      list: () => Array.from(registry.current.values()).sort((a, b) => a.num - b.num),
    }),
    [version]
  );

  return (
    <DefinitionsContext.Provider value={value}>
      {children}
    </DefinitionsContext.Provider>
  );
}

/**
 * <Definition term="Call to Action" abbr="CTA" body="The button or link...">
 *
 * First occurrence of a given `abbr` (case-insensitive) renders:
 *   Call to Action (CTA) ⓘ ¹
 * Subsequent occurrences render:
 *   CTA ¹
 *
 * The superscript is a link to the numbered footnote at the bottom of the
 * page rendered by <Footnotes />.
 */
export function Definition({
  term,
  abbr,
  body,
}: {
  term: string;
  abbr: string;
  body: string;
}) {
  const ctx = useContext(DefinitionsContext);
  if (!ctx) {
    // Graceful degradation if used outside a provider: just render the term.
    return <span>{term} ({abbr})</span>;
  }

  // Has this abbr been seen before this point? We check by attempting to
  // register and comparing the returned num against the current registry
  // size before the call. Cleanest is to inspect the list first.
  const before = ctx.list().find(e => e.abbr.toLowerCase() === abbr.toLowerCase());
  const num = ctx.register(term, abbr, body);
  const isFirst = !before;

  const anchor = `#fn-${abbr.toLowerCase()}`;
  const supId = `fnref-${abbr.toLowerCase()}-${num}`;

  if (isFirst) {
    return (
      <span style={{ whiteSpace: "nowrap" }}>
        {term}{" "}
        <span style={{ whiteSpace: "nowrap" }}>
          ({abbr})
          {" "}
          <span
            aria-hidden="true"
            title={body}
            style={{
              display: "inline-flex",
              alignItems: "center",
              justifyContent: "center",
              width: 12,
              height: 12,
              borderRadius: "50%",
              background: "rgba(249, 115, 22, 0.15)",
              color: "#f97316",
              fontSize: 9,
              fontWeight: 800,
              border: "1px solid rgba(249, 115, 22, 0.45)",
              lineHeight: 1,
              verticalAlign: "middle",
              cursor: "help",
            }}
          >
            i
          </span>
          <sup id={supId}>
            <a
              href={anchor}
              style={{ color: "#f97316", textDecoration: "none", fontWeight: 700 }}
            >
              {num}
            </a>
          </sup>
        </span>
      </span>
    );
  }

  return (
    <span style={{ whiteSpace: "nowrap" }}>
      {abbr}
      <sup id={supId}>
        <a
          href={anchor}
          style={{ color: "#f97316", textDecoration: "none", fontWeight: 700 }}
        >
          {num}
        </a>
      </sup>
    </span>
  );
}

/**
 * <Footnotes /> renders the "Definitions & References" block at the bottom
 * of the page. It's a no-op until at least one <Definition> has registered.
 */
export function Footnotes({
  title = "Definitions & References",
  dark = false,
}: {
  title?: string;
  dark?: boolean;
}) {
  const ctx = useContext(DefinitionsContext);
  if (!ctx) return null;
  const entries = ctx.list();
  if (entries.length === 0) return null;

  const labelColor = dark ? "rgba(255,255,255,0.85)" : "#111";
  const bodyColor = dark ? "rgba(255,255,255,0.65)" : "#444";
  const borderColor = dark ? "rgba(255,255,255,0.12)" : "#e5e5e5";
  const accentColor = "#f97316";

  return (
    <aside
      data-testid="page-footnotes"
      style={{
        marginTop: 64,
        paddingTop: 32,
        borderTop: `1px solid ${borderColor}`,
        fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif",
      }}
    >
      <h2
        style={{
          fontSize: 13,
          fontWeight: 800,
          letterSpacing: "0.12em",
          textTransform: "uppercase",
          color: accentColor,
          margin: "0 0 16px",
        }}
      >
        {title}
      </h2>
      <ol
        style={{
          listStyle: "none",
          padding: 0,
          margin: 0,
          display: "grid",
          gap: 12,
        }}
      >
        {entries.map(e => (
          <li
            key={e.abbr}
            id={`fn-${e.abbr.toLowerCase()}`}
            style={{
              fontSize: 14,
              lineHeight: 1.6,
              color: bodyColor,
              display: "flex",
              gap: 10,
            }}
          >
            <span
              aria-hidden="true"
              style={{
                flexShrink: 0,
                color: accentColor,
                fontWeight: 800,
                minWidth: 22,
              }}
            >
              {e.num}.
            </span>
            <span>
              <strong style={{ color: labelColor }}>
                {e.term} ({e.abbr})
              </strong>{" "}
              — {e.body}{" "}
              <a
                href={`#fnref-${e.abbr.toLowerCase()}-${e.num}`}
                aria-label={`Back to ${e.abbr} reference`}
                style={{
                  color: accentColor,
                  textDecoration: "none",
                  fontSize: 12,
                }}
              >
                ↩
              </a>
            </span>
          </li>
        ))}
      </ol>
    </aside>
  );
}
