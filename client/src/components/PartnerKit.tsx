/**
 * PartnerKit — shown right after a partner finishes /partners/apply.
 *
 * Gives them three copy-paste snippets they can send to people *today*:
 *   1. Quick SMS (one line)
 *   2. Email pitch (two paragraphs)
 *   3. Social post (LinkedIn / FB / IG caption)
 *
 * Each contains their unique /p/{slug} link so attribution is automatic.
 *
 * Zero dependencies beyond what the rest of the app uses.
 */
import { useState } from "react";
import { Copy, Check, Mail, MessageSquare, Share2 } from "lucide-react";
import { toast } from "sonner";

const FONT = "'Plus Jakarta Sans', sans-serif";
const ORANGE = "#F97316";
const DARK = "#0a0a14";

type Props = { slug: string };

const baseUrl = (slug: string) => `https://betterbusinesspartnersllc.com/refer/${slug}`;

const snippetSms = (slug: string) =>
  `Quick one — you ever feel like your website should be making you more money? Better Business Partners builds sales-focused sites for real businesses. $395/month · $0 setup. Here's mine: ${baseUrl(slug)}`;

const snippetEmail = (slug: string) =>
  `Subject: Could your website be making you more money?

Hey [Name],

Quick favor — I started recommending Better Business Partners because they actually build websites that sell. Not pretty brochures, not Fiverr fluff. Real sales pages for every type of customer you serve, an AI chatbot, plus monthly support.

$395/month · $0 setup fee · 12-month initial agreement. Take 60 seconds and look — no obligation:

${baseUrl(slug)}

Worst case you get a free Website Audience Audit. Best case it pays for itself in the first few months.

\u2014 [Your Name]`;

const snippetSocial = (slug: string) =>
  `If your website isn't bringing you leads, it's costing you money.

Better Business Partners builds sales pages tailored to *every* customer you serve. Real copy, real conversions, real money. $395/month · $0 setup.

Want one built for you? Start here: ${baseUrl(slug)}

#smallbusiness #marketing`;

function CopyBlock({
  icon,
  title,
  body,
  preview,
  onCopy,
}: {
  icon: React.ReactNode;
  title: string;
  body: string;
  preview: string;
  onCopy: () => void;
}) {
  const [copied, setCopied] = useState(false);
  return (
    <div
      style={{
        background: "white",
        borderRadius: 14,
        border: "1px solid #e5e7eb",
        padding: 18,
        display: "flex",
        flexDirection: "column",
        gap: 10,
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
        <div
          style={{
            width: 34,
            height: 34,
            borderRadius: 8,
            background: "rgba(249,115,22,0.1)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            color: ORANGE,
          }}
        >
          {icon}
        </div>
        <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: 15, color: DARK }}>{title}</div>
      </div>
      <p
        style={{
          fontFamily: FONT,
          fontSize: 13.5,
          color: "#4b5563",
          lineHeight: 1.55,
          margin: 0,
          background: "#f9fafb",
          padding: "12px 14px",
          borderRadius: 10,
          whiteSpace: "pre-wrap",
          maxHeight: 120,
          overflow: "hidden",
          position: "relative",
        }}
      >
        {preview}
        <span
          style={{
            position: "absolute",
            bottom: 0,
            left: 0,
            right: 0,
            height: 30,
            background: "linear-gradient(to bottom, transparent, #f9fafb)",
            pointerEvents: "none",
          }}
        />
      </p>
      <button
        type="button"
        onClick={() => {
          if (typeof navigator !== "undefined" && navigator.clipboard) {
            navigator.clipboard.writeText(body).then(
              () => {
                setCopied(true);
                onCopy();
                setTimeout(() => setCopied(false), 1800);
              },
              () => toast.error("Couldn't copy — long-press to copy manually."),
            );
          }
        }}
        style={{
          padding: "10px 14px",
          borderRadius: 10,
          background: copied ? "rgba(34,197,94,0.12)" : DARK,
          color: copied ? "#16a34a" : "white",
          border: "none",
          fontFamily: FONT,
          fontWeight: 800,
          fontSize: 13.5,
          cursor: "pointer",
          display: "inline-flex",
          alignItems: "center",
          justifyContent: "center",
          gap: 8,
          transition: "background 0.15s ease",
        }}
        aria-label={`Copy ${title.toLowerCase()}`}
      >
        {copied ? <Check size={14} /> : <Copy size={14} />} {copied ? "Copied" : `Copy ${title.toLowerCase()}`}
      </button>
    </div>
  );
}

export default function PartnerKit({ slug }: Props) {
  return (
    <section style={{ padding: "0 24px 60px", background: "#fafafa" }}>
      <div
        style={{
          maxWidth: 1020,
          margin: "0 auto",
          background: "white",
          borderRadius: 20,
          padding: 28,
          border: "2px solid rgba(249,115,22,0.18)",
          boxShadow: "0 18px 50px rgba(0,0,0,0.06)",
        }}
      >
        <div style={{ textAlign: "center", marginBottom: 18 }}>
          <div
            style={{
              fontFamily: FONT,
              fontSize: 11.5,
              fontWeight: 800,
              letterSpacing: "0.16em",
              textTransform: "uppercase",
              color: ORANGE,
              marginBottom: 6,
            }}
          >
            Your Partner Kit
          </div>
          <h2
            style={{
              fontFamily: FONT,
              fontWeight: 900,
              fontSize: "clamp(22px, 3vw, 30px)",
              color: DARK,
              margin: 0,
              letterSpacing: "-0.02em",
            }}
          >
            Send your first referral in the next 2 minutes
          </h2>
          <p
            style={{
              fontFamily: FONT,
              fontSize: 14.5,
              color: "#6b7280",
              maxWidth: 540,
              margin: "8px auto 0",
              lineHeight: 1.55,
            }}
          >
            Three pre-written messages. Copy. Send. Get paid when they sign up.
          </p>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
            gap: 14,
          }}
        >
          <CopyBlock
            icon={<MessageSquare size={16} />}
            title="Quick SMS"
            preview={snippetSms(slug)}
            body={snippetSms(slug)}
            onCopy={() => toast.success("SMS copied. Open Messages and paste.")}
          />
          <CopyBlock
            icon={<Mail size={16} />}
            title="Email pitch"
            preview={snippetEmail(slug)}
            body={snippetEmail(slug)}
            onCopy={() => toast.success("Email copied. Open Gmail and paste.")}
          />
          <CopyBlock
            icon={<Share2 size={16} />}
            title="Social post"
            preview={snippetSocial(slug)}
            body={snippetSocial(slug)}
            onCopy={() => toast.success("Social post copied. Drop it on LinkedIn or FB.")}
          />
        </div>

        <div
          style={{
            marginTop: 18,
            padding: "12px 16px",
            background: "#fff7ed",
            borderRadius: 12,
            fontFamily: FONT,
            fontSize: 13,
            color: "#9a3412",
            textAlign: "center",
          }}
        >
          Tip: top partners send 3-5 of these the first week. <strong>You earn ongoing commission on every $395/mo bill for the life of the client.</strong>
        </div>
      </div>
    </section>
  );
}
