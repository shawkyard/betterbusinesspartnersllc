/**
 * /admin/site-builder — internal tool to stamp out a new customer
 * audience-page site from a short brief. Uses trpc.siteBuilder.generateFromBrief
 * and renders a preview at /demo/_preview/:token.
 */
import { useState } from "react";
import { trpc } from "@/lib/trpc";
import { Loader2, Plus, X, ExternalLink, Wand2 } from "lucide-react";

const PRESET_VERTICALS = [
  "Mortgage Brokerage",
  "Real Estate Brokerage",
  "Auto Dealership",
  "HVAC / Plumbing / Local Service",
  "Healthcare / Medical Practice",
  "Manufacturer / B2B Industrial",
  "Credit Reporting Agency",
  "Software / SaaS / Tech Startup",
  "Restaurant",
  "Logistics / Trucking",
];

export default function AdminSiteBuilder() {
  const [businessName, setBusinessName] = useState("");
  const [vertical, setVertical] = useState(PRESET_VERTICALS[0]);
  const [city, setCity] = useState("Sacramento, CA");
  const [founderName, setFounderName] = useState("");
  const [founderYear, setFounderYear] = useState("2018");
  const [brandPrimary, setBrandPrimary] = useState("#F97316");
  const [contactPhone, setContactPhone] = useState("801-624-8688");
  const [contactEmail, setContactEmail] = useState("hello@example.com");
  const [audienceInput, setAudienceInput] = useState("");
  const [audiences, setAudiences] = useState<string[]>([
    "First-Time Buyers",
    "Self-Employed",
    "VA / Veterans",
    "Refinance Shoppers",
    "Real Estate Investors",
  ]);

  const [token, setToken] = useState<string | null>(null);
  const generate = trpc.siteBuilder.generateFromBrief.useMutation({
    onSuccess: (res) => {
      setToken(res.token);
    },
  });

  const addAudience = () => {
    const a = audienceInput.trim();
    if (!a) return;
    setAudiences((prev) => Array.from(new Set([...prev, a])));
    setAudienceInput("");
  };

  const removeAudience = (a: string) => {
    setAudiences((prev) => prev.filter((x) => x !== a));
  };

  const onGenerate = () => {
    setToken(null);
    generate.mutate({
      businessName,
      vertical,
      brandPrimary,
      audiences,
      founderName: founderName || "Owner",
      founderYear,
      contactPhone,
      contactEmail,
      city,
    });
  };

  const canGenerate =
    businessName.trim().length > 1 &&
    audiences.length >= 3 &&
    audiences.length <= 18 &&
    !generate.isPending;

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container max-w-5xl py-12">
        <div className="mb-8">
          <div className="text-xs font-bold tracking-widest text-orange-600 mb-2">
            INTERNAL · STAFF ONLY
          </div>
          <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight text-gray-900">
            Site Builder
          </h1>
          <p className="text-gray-600 mt-2 max-w-2xl">
            Generate a complete audience-first customer site from a 30-second brief. The output is a fully-templated demo we can show the prospect and ship in 48 hours.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          <Card title="Business basics">
            <Field label="Business name">
              <input
                value={businessName}
                onChange={(e) => setBusinessName(e.target.value)}
                placeholder="ACME Mortgage"
                className="input"
              />
            </Field>
            <Field label="Vertical">
              <select
                value={vertical}
                onChange={(e) => setVertical(e.target.value)}
                className="input"
              >
                {PRESET_VERTICALS.map((v) => (
                  <option key={v} value={v}>{v}</option>
                ))}
              </select>
            </Field>
            <Field label="City">
              <input
                value={city}
                onChange={(e) => setCity(e.target.value)}
                placeholder="Sacramento, CA"
                className="input"
              />
            </Field>
            <Field label="Brand primary color">
              <div className="flex items-center gap-2">
                <input
                  type="color"
                  value={brandPrimary}
                  onChange={(e) => setBrandPrimary(e.target.value)}
                  className="h-10 w-14 rounded border border-gray-300"
                />
                <input
                  value={brandPrimary}
                  onChange={(e) => setBrandPrimary(e.target.value)}
                  className="input flex-1"
                />
              </div>
            </Field>
          </Card>

          <Card title="Founder & contact">
            <Field label="Founder / owner name">
              <input
                value={founderName}
                onChange={(e) => setFounderName(e.target.value)}
                placeholder="Maurice Williams"
                className="input"
              />
            </Field>
            <Field label="Year founded">
              <input
                value={founderYear}
                onChange={(e) => setFounderYear(e.target.value)}
                className="input"
              />
            </Field>
            <Field label="Contact phone">
              <input
                value={contactPhone}
                onChange={(e) => setContactPhone(e.target.value)}
                className="input"
              />
            </Field>
            <Field label="Contact email">
              <input
                value={contactEmail}
                onChange={(e) => setContactEmail(e.target.value)}
                className="input"
              />
            </Field>
          </Card>
        </div>

        <Card title={`Audiences (${audiences.length})`} className="mt-6">
          <p className="text-sm text-gray-600 mb-3">
            One dedicated landing page is built per audience. Aim for 6–12.
          </p>
          <div className="flex flex-wrap gap-2 mb-3">
            {audiences.map((a) => (
              <span
                key={a}
                className="inline-flex items-center gap-1.5 rounded-full bg-orange-50 border border-orange-200 px-3 py-1.5 text-sm font-medium text-orange-900"
              >
                {a}
                <button
                  onClick={() => removeAudience(a)}
                  className="text-orange-600 hover:text-orange-900"
                >
                  <X size={14} />
                </button>
              </span>
            ))}
          </div>
          <div className="flex gap-2">
            <input
              value={audienceInput}
              onChange={(e) => setAudienceInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && addAudience()}
              placeholder="Type an audience and press Enter"
              className="input flex-1"
            />
            <button
              onClick={addAudience}
              className="inline-flex items-center gap-1.5 rounded-lg bg-gray-900 text-white px-4 py-2.5 text-sm font-semibold hover:bg-gray-800"
            >
              <Plus size={16} /> Add
            </button>
          </div>
        </Card>

        <div className="mt-8 flex flex-wrap items-center gap-3">
          <button
            onClick={onGenerate}
            disabled={!canGenerate}
            className="inline-flex items-center gap-2 rounded-xl px-6 py-3 font-bold text-white shadow disabled:opacity-50 disabled:cursor-not-allowed"
            style={{
              background:
                "linear-gradient(135deg, #F97316, #ea580c)",
            }}
          >
            {generate.isPending ? (
              <>
                <Loader2 className="animate-spin" size={16} /> Generating customer site…
              </>
            ) : (
              <>
                <Wand2 size={16} /> Generate Customer Site
              </>
            )}
          </button>
          {token && (
            <a
              href={`/demo/_preview/${token}`}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-xl px-5 py-3 bg-gray-900 text-white font-semibold hover:bg-gray-800"
            >
              Open Preview <ExternalLink size={14} />
            </a>
          )}
          {generate.error && (
            <p className="text-sm text-red-600 font-medium">
              {generate.error.message}
            </p>
          )}
        </div>
      </div>

      {/* tiny utility classes */}
      <style>{`
        .input { width: 100%; border: 1px solid #d1d5db; border-radius: 8px; padding: 9px 12px; font-size: 14px; background: #fff; outline: none; }
        .input:focus { border-color: #F97316; box-shadow: 0 0 0 3px rgba(249,115,22,0.15); }
      `}</style>
    </div>
  );
}

function Card({ title, children, className = "" }: { title: string; children: React.ReactNode; className?: string }) {
  return (
    <div className={`bg-white rounded-2xl border border-gray-200 p-6 ${className}`}>
      <h2 className="text-lg font-bold text-gray-900 mb-4">{title}</h2>
      <div className="space-y-3">{children}</div>
    </div>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="text-xs font-semibold uppercase tracking-wide text-gray-500 mb-1.5 block">
        {label}
      </span>
      {children}
    </label>
  );
}
