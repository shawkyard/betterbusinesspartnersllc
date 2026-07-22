/**
 * PagePickList — the interactive 20-page checklist used on the homepage.
 *
 * 10 audience-targeted sales pages (left column) + 10 standard pages (right column).
 * Visitor checks boxes, fills in contact info, hits "Get My 20 Pages — $395/mo".
 * Submission is posted to `trpc.pageBriefs.submit` so we have the full brief
 * on file BEFORE we start building.
 *
 * Pure white background. Pure black text. Orange accents. Mobile-stack.
 *
 * CANONICAL OFFER (May 2026):
 *   - $395 / month. $0 setup fee. 12-month initial agreement. 20 pages.
 *   - Both columns are fully editable / flexible — the prefill is suggestions only.
 */
import { useMemo, useState } from "react";
import { trpc } from "@/lib/trpc";
import { toast } from "sonner";

const FONT = "'Plus Jakarta Sans', sans-serif";
const ORANGE = "#F97316";
const BLACK = "#0a0a14";

// 10 starter sales-page audience suggestions. The buyer can rename any of these
// to their actual customer segments — they're suggestions, not a fixed list.
const SALES_AUDIENCE_SUGGESTIONS = [
  "Homeowners",
  "Property managers",
  "First-time buyers",
  "Small business owners",
  "Restaurants & hospitality",
  "Real estate investors",
  "Local government / municipal",
  "Insurance & claims",
  "Contractors / trades",
  "Schools & non-profits",
];

// 10 standard pages they can pick from. They check the 10 they want — the
// counter caps at 10 so they can't over-pick.
const STANDARD_PAGE_OPTIONS = [
  "Home",
  "About Us",
  "Contact Us",
  "Services",
  "Pricing",
  "FAQ",
  "Blog",
  "Testimonials",
  "Team",
  "Case Studies",
  "Process / How It Works",
  "Locations",
  "Resources / Downloads",
  "Careers",
  "Privacy Policy",
];

const MAX_SALES = 10;
const MAX_STANDARD = 10;

export default function PagePickList() {
  // Audience picks — start with 10 empty slots, prefilled with placeholders the
  // user can either keep, edit, or clear.
  const [sales, setSales] = useState<string[]>(() => [...SALES_AUDIENCE_SUGGESTIONS]);

  // Standard pages: which of the 15 options are ticked. Default — Home + About +
  // Contact + Services + Pricing + FAQ + Blog + Testimonials + Team + Process
  // (the most common 10).
  const [standardPicks, setStandardPicks] = useState<Set<string>>(() =>
    new Set([
      "Home",
      "About Us",
      "Contact Us",
      "Services",
      "Pricing",
      "FAQ",
      "Blog",
      "Testimonials",
      "Team",
      "Process / How It Works",
    ])
  );

  // Contact info
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [businessName, setBusinessName] = useState("");
  const [industry, setIndustry] = useState("");
  const [notes, setNotes] = useState("");

  const submit = trpc.pageBriefs.submit.useMutation({
    onSuccess: () => {
      toast.success("Brief received — Alma will reach out within one business day.");
      // Open Stripe checkout in a new tab on success
      window.open("/start?paid=1", "_blank");
    },
    onError: (e) => {
      toast.error(e.message || "Couldn't send — please try again.");
    },
  });

  const salesCount = useMemo(() => sales.filter((s) => s.trim().length > 0).length, [sales]);
  const standardCount = standardPicks.size;

  const toggleStandard = (page: string) => {
    setStandardPicks((prev) => {
      const next = new Set(prev);
      if (next.has(page)) {
        next.delete(page);
      } else if (next.size < MAX_STANDARD) {
        next.add(page);
      } else {
          toast.message(`You've already picked ${MAX_STANDARD} pages on this side. Uncheck one to swap — or move it to the other column.`);
      }
      return next;
    });
  };

  const updateSales = (idx: number, value: string) => {
    setSales((prev) => {
      const next = [...prev];
      next[idx] = value;
      return next;
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !email.includes("@")) {
      toast.error("Please enter a valid email so we can reach you.");
      return;
    }
    submit.mutate({
      email,
      name: name || undefined,
      phone: phone || undefined,
      businessName: businessName || undefined,
      industry: industry || undefined,
      salesAudiences: sales.filter((s) => s.trim().length > 0).slice(0, MAX_SALES),
      standardPages: Array.from(standardPicks).slice(0, MAX_STANDARD),
      notes: notes || undefined,
    });
  };

  return (
    <form onSubmit={handleSubmit} style={{ maxWidth: 1100, margin: "0 auto" }}>
      {/* Counter strip */}
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          gap: 24,
          marginBottom: 32,
          flexWrap: "wrap",
        }}
      >
        <Counter label="Sales pages" count={salesCount} max={MAX_SALES} />
        <Counter label="Standard pages" count={standardCount} max={MAX_STANDARD} />
        <Counter label="Total" count={salesCount + standardCount} max={20} highlight />
      </div>

      {/* Two columns */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: 32,
          marginBottom: 32,
        }}
        className="picklist-grid"
      >
        {/* Left: sales audiences (editable) */}
        <div>
          <h3 style={{ fontFamily: FONT, fontWeight: 800, fontSize: 22, color: BLACK, margin: "0 0 6px" }}>
            10 audience-targeted sales pages
          </h3>
          <p style={{ fontFamily: FONT, fontSize: 14, color: "#555", margin: "0 0 18px" }}>
            One page per customer type. Type your real audiences — these are just starters.
          </p>
          {sales.map((s, i) => (
            <div key={i} style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 10 }}>
              <span
                style={{
                  fontFamily: FONT,
                  fontWeight: 800,
                  color: ORANGE,
                  width: 28,
                  fontSize: 14,
                  textAlign: "right",
                }}
              >
                {i + 1}.
              </span>
              <input
                type="text"
                value={s}
                maxLength={60}
                onChange={(e) => updateSales(i, e.target.value)}
                placeholder={`Customer type #${i + 1}`}
                style={{
                  flex: 1,
                  padding: "11px 14px",
                  borderRadius: 8,
                  border: "1.5px solid #e5e7eb",
                  fontFamily: FONT,
                  fontSize: 14,
                  background: "#fff",
                  color: BLACK,
                  outline: "none",
                }}
                onFocus={(e) => (e.currentTarget.style.borderColor = ORANGE)}
                onBlur={(e) => (e.currentTarget.style.borderColor = "#e5e7eb")}
              />
            </div>
          ))}
        </div>

        {/* Right: standard pages (checkbox pick list) */}
        <div>
          <h3 style={{ fontFamily: FONT, fontWeight: 800, fontSize: 22, color: BLACK, margin: "0 0 6px" }}>
            Pick your 10 standard pages
          </h3>
          <p style={{ fontFamily: FONT, fontSize: 14, color: "#555", margin: "0 0 18px" }}>
            Check the 10 you want. We pre-picked the most common — uncheck and swap any.
          </p>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "8px 12px" }}>
            {STANDARD_PAGE_OPTIONS.map((p) => {
              const checked = standardPicks.has(p);
              return (
                <label
                  key={p}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 8,
                    padding: "10px 12px",
                    border: checked ? `1.5px solid ${ORANGE}` : "1.5px solid #e5e7eb",
                    background: checked ? "rgba(249,115,22,0.06)" : "#fff",
                    borderRadius: 8,
                    cursor: "pointer",
                    fontFamily: FONT,
                    fontSize: 14,
                    color: BLACK,
                    transition: "all .15s",
                    userSelect: "none",
                  }}
                >
                  <input
                    type="checkbox"
                    checked={checked}
                    onChange={() => toggleStandard(p)}
                    style={{ width: 16, height: 16, accentColor: ORANGE, cursor: "pointer" }}
                  />
                  {p}
                </label>
              );
            })}
          </div>
        </div>
      </div>

      {/* Contact + submit */}
      <div
        style={{
          padding: 28,
          background: "#fafafa",
          border: "1.5px solid #e5e7eb",
          borderRadius: 14,
        }}
      >
        <h3 style={{ fontFamily: FONT, fontWeight: 800, fontSize: 22, color: BLACK, margin: "0 0 6px" }}>
          Where do we send your 20-page draft?
        </h3>
        <p style={{ fontFamily: FONT, fontSize: 14, color: "#555", margin: "0 0 20px" }}>
$395 / month. $0 setup fee. 12-month initial agreement. We start building the day you pay. The $395 monthly covers domain hosting, updates, the Alma AI Assistant, 1 consulting hour with the BBP team, and ongoing optimization.
        </p>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: 12,
            marginBottom: 12,
          }}
          className="picklist-contact-grid"
        >
          <Input value={name} onChange={setName} placeholder="Your name" />
          <Input value={email} onChange={setEmail} placeholder="Email *" type="email" required />
          <Input value={phone} onChange={setPhone} placeholder="Phone (optional)" type="tel" />
          <Input value={businessName} onChange={setBusinessName} placeholder="Business name" />
          <Input value={industry} onChange={setIndustry} placeholder="Industry (e.g. plumbing, real estate, SaaS)" />
        </div>
        <textarea
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          placeholder="Anything else we should know? (Optional — domain you'd like, current site URL, special audiences, etc.)"
          rows={3}
          style={{
            width: "100%",
            padding: "11px 14px",
            borderRadius: 8,
            border: "1.5px solid #e5e7eb",
            fontFamily: FONT,
            fontSize: 14,
            background: "#fff",
            color: BLACK,
            outline: "none",
            resize: "vertical",
            marginBottom: 18,
          }}
        />
        <button
          type="submit"
          disabled={submit.isPending}
          style={{
            width: "100%",
            padding: "18px 28px",
            background: submit.isPending
              ? "#aaa"
              : `linear-gradient(135deg, ${ORANGE}, #ea580c)`,
            color: "#fff",
            fontFamily: FONT,
            fontWeight: 900,
            fontSize: 18,
            border: "none",
            borderRadius: 12,
            cursor: submit.isPending ? "wait" : "pointer",
            boxShadow: "0 10px 28px rgba(249,115,22,0.45)",
            letterSpacing: "0.01em",
          }}
        >
          {submit.isPending ? "Sending your brief..." : "Get My 20 Pages — $395/mo"}
        </button>
        <p
          style={{
            fontFamily: FONT,
            fontSize: 12,
            color: "#777",
            textAlign: "center",
            margin: "12px 0 0",
          }}
        >
$395 today gets us building. Same $395 every month, billed flat with $0 setup fee on a 12-month initial agreement.
        </p>
      </div>

      <style>{`
        @media (max-width: 760px) {
          .picklist-grid { grid-template-columns: 1fr !important; gap: 28px !important; }
          .picklist-contact-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </form>
  );
}

function Counter({
  label,
  count,
  max,
  highlight,
}: {
  label: string;
  count: number;
  max: number;
  highlight?: boolean;
}) {
  const full = count >= max;
  return (
    <div
      style={{
        fontFamily: FONT,
        fontSize: 13,
        padding: "8px 16px",
        borderRadius: 100,
        background: highlight ? BLACK : full ? "rgba(34,197,94,0.12)" : "rgba(0,0,0,0.05)",
        color: highlight ? "#fff" : full ? "#16a34a" : "#444",
        fontWeight: 700,
        border: highlight ? `1.5px solid ${ORANGE}` : "1.5px solid transparent",
      }}
    >
      {label}: <span style={{ fontWeight: 900 }}>{count}/{max}</span>
    </div>
  );
}

function Input({
  value,
  onChange,
  placeholder,
  type = "text",
  required,
}: {
  value: string;
  onChange: (v: string) => void;
  placeholder: string;
  type?: string;
  required?: boolean;
}) {
  return (
    <input
      type={type}
      value={value}
      onChange={(e) => onChange(e.target.value)}
      placeholder={placeholder}
      required={required}
      style={{
        width: "100%",
        padding: "11px 14px",
        borderRadius: 8,
        border: "1.5px solid #e5e7eb",
        fontFamily: FONT,
        fontSize: 14,
        background: "#fff",
        color: BLACK,
        outline: "none",
      }}
      onFocus={(e) => (e.currentTarget.style.borderColor = ORANGE)}
      onBlur={(e) => (e.currentTarget.style.borderColor = "#e5e7eb")}
    />
  );
}
