/**
 * <PartnerShareToolbar /> — Phase 6 of Partner Program 2.0
 *
 * Sits below the partner card on /refer/:slug (and the back-compat /p/:slug).
 * Gives the partner six one-tap share channels pre-filled with their own
 * referral URL + a polished message, plus a "Download QR (PNG)" action and
 * the native iOS/Android share sheet on mobile.
 *
 * Design intent: matches the dark-premium aesthetic of the card itself.
 * Buttons are tactile, brand-colored on hover, never noisy. Acronyms (QR,
 * vCard) are wrapped in <Definition> so the parent <Footnotes /> block can
 * collect them in the same numbered registry as the rest of the page.
 *
 * Critical contracts (locked by partnerShareToolbar.test.ts):
 *  - The share URL is always `${window.location.origin}/refer/{slug}`,
 *    never the legacy /p/{slug} alias. New shares only point at the
 *    canonical URL.
 *  - The QR download uses the public api.qrserver.com endpoint with the
 *    canonical share URL — no API key, no PII in querystring.
 *  - The vCard download points at the existing server endpoint
 *    `/api/referral-partners/:slug/contact.vcf` (already implemented in
 *    Phase 1 of the Partner Program).
 */
import { useCallback, useEffect, useMemo, useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Facebook,
  Linkedin,
  MessageCircle,
  Mail,
  QrCode,
  Share2,
  Copy,
  Check,
  Download,
} from "lucide-react";
import { Definition } from "@/components/Definition";

interface Props {
  slug: string;
  fullName: string;
  /** First-name version of the partner used in the share copy. */
  firstName?: string;
  /** Optional headline for the toolbar; defaults to "Share your card". */
  heading?: string;
}

function buildShareUrl(slug: string): string {
  if (typeof window === "undefined") return `/refer/${slug}`;
  return `${window.location.origin}/refer/${slug}`;
}

/**
 * Tiny X-style "twitter" glyph. Lucide ships `Twitter` but the rebranded
 * X mark is more on-brand for 2026; we draw it inline as an SVG so we don't
 * add a dependency just for one icon.
 */
function XGlyph({ size = 18 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231ZM17.084 19.77h1.833L7.084 4.126H5.117L17.084 19.77Z" />
    </svg>
  );
}

export default function PartnerShareToolbar({
  slug,
  fullName,
  firstName,
  heading = "Share your card",
}: Props) {
  const [copied, setCopied] = useState(false);
  const [canNativeShare, setCanNativeShare] = useState(false);

  const url = useMemo(() => buildShareUrl(slug), [slug]);
  const displayFirst = (firstName || fullName.split(/\s+/)[0] || "").trim();

  // Pre-baked copy. Kept first-person from the partner so it reads as if
  // they wrote it themselves — that matters for LinkedIn deliverability.
  const shareText = useMemo(() => {
    const intro = displayFirst
      ? `Hi — it's ${displayFirst}.`
      : `Hi from Better Business Partners.`;
    return `${intro} I help service businesses turn their site into a 24/7 lead engine. If you want a free Executive Audience-Page Audit (24-hour turnaround, zero cost), here's my card:`;
  }, [displayFirst]);

  useEffect(() => {
    if (typeof navigator !== "undefined" && typeof navigator.share === "function") {
      setCanNativeShare(true);
    }
  }, []);

  const handleCopy = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Fallback for very old browsers — open the URL in a prompt so the
      // partner can copy manually. Better than silent failure.
      window.prompt("Copy your card URL", url);
    }
  }, [url]);

  const handleNativeShare = useCallback(async () => {
    try {
      await navigator.share({
        title: `${fullName} — Better Business Partners`,
        text: shareText,
        url,
      });
    } catch {
      // user-cancelled or unsupported — silently ignore
    }
  }, [url, fullName, shareText]);

  const qrSrc = useMemo(
    () =>
      `https://api.qrserver.com/v1/create-qr-code/?size=512x512&margin=12&data=${encodeURIComponent(
        url
      )}`,
    [url]
  );

  const handleQrDownload = useCallback(async () => {
    try {
      const resp = await fetch(qrSrc);
      if (!resp.ok) throw new Error("QR fetch failed");
      const blob = await resp.blob();
      const blobUrl = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = blobUrl;
      a.download = `${slug}-bbp-card-qr.png`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      URL.revokeObjectURL(blobUrl);
    } catch {
      // Last-resort fallback: open the QR image in a new tab so the partner
      // can save it manually.
      window.open(qrSrc, "_blank", "noopener,noreferrer");
    }
  }, [qrSrc, slug]);

  // Pre-built share intents per channel. Keeping these as full URLs (not
  // window.open with separate args) means the test file can assert the
  // exact href shape.
  const channels = useMemo(
    () => [
      {
        key: "facebook",
        label: "Facebook",
        href: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`,
        icon: <Facebook className="h-4 w-4" />,
        bg: "hover:bg-[#1877F2]/15 hover:border-[#1877F2]/40",
      },
      {
        key: "linkedin",
        label: "LinkedIn",
        href: `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`,
        icon: <Linkedin className="h-4 w-4" />,
        bg: "hover:bg-[#0A66C2]/15 hover:border-[#0A66C2]/40",
      },
      {
        key: "x",
        label: "X",
        href: `https://twitter.com/intent/tweet?text=${encodeURIComponent(
          shareText
        )}&url=${encodeURIComponent(url)}`,
        icon: <XGlyph size={14} />,
        bg: "hover:bg-white/15 hover:border-white/30",
      },
      {
        key: "whatsapp",
        label: "WhatsApp",
        href: `https://wa.me/?text=${encodeURIComponent(`${shareText} ${url}`)}`,
        icon: <MessageCircle className="h-4 w-4" />,
        bg: "hover:bg-[#25D366]/15 hover:border-[#25D366]/40",
      },
      {
        key: "sms",
        // sms: scheme behaves well on iOS + Android. The `?body=` separator is
        // recognized by both iMessage and Google Messages.
        label: "SMS",
        href: `sms:?&body=${encodeURIComponent(`${shareText} ${url}`)}`,
        icon: <MessageCircle className="h-4 w-4" />,
        bg: "hover:bg-emerald-400/15 hover:border-emerald-400/40",
      },
      {
        key: "email",
        label: "Email",
        href: `mailto:?subject=${encodeURIComponent(
          `${fullName} — Better Business Partners`
        )}&body=${encodeURIComponent(`${shareText}\n\n${url}`)}`,
        icon: <Mail className="h-4 w-4" />,
        bg: "hover:bg-orange-400/15 hover:border-orange-400/40",
      },
    ],
    [url, shareText, fullName]
  );

  return (
    <section
      data-testid="partner-share-toolbar"
      aria-labelledby="share-heading"
      className="mt-6 rounded-2xl border border-white/10 bg-white/[0.03] p-5"
    >
      <div className="mb-4 flex items-center justify-between gap-3">
        <h3 id="share-heading" className="text-sm font-semibold text-white/85">
          {heading}
        </h3>
        {canNativeShare && (
          <Button
            data-testid="share-native-button"
            size="sm"
            variant="outline"
            onClick={handleNativeShare}
            className="border-orange-500/40 bg-orange-500/10 text-orange-200 hover:bg-orange-500/20"
          >
            <Share2 className="mr-1.5 h-3.5 w-3.5" />
            Share via phone
          </Button>
        )}
      </div>

      {/* Channel grid — 3 cols on mobile, 6 on tablet+ */}
      <div className="grid grid-cols-3 gap-2 sm:grid-cols-6">
        {channels.map((c) => (
          <a
            key={c.key}
            data-testid={`share-channel-${c.key}`}
            href={c.href}
            target={c.key === "sms" || c.key === "email" ? undefined : "_blank"}
            rel={c.key === "sms" || c.key === "email" ? undefined : "noopener noreferrer"}
            className={`flex flex-col items-center justify-center gap-1.5 rounded-xl border border-white/10 bg-white/[0.04] px-2 py-3 text-xs text-white/85 transition ${c.bg}`}
          >
            <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-white/5 text-white">
              {c.icon}
            </span>
            {c.label}
          </a>
        ))}
      </div>

      {/* Copy + QR row */}
      <div className="mt-4 flex flex-col gap-2 sm:flex-row">
        <div className="flex flex-1 items-center gap-2 rounded-lg border border-white/10 bg-black/40 px-3 py-2 text-xs text-white/70">
          <span className="truncate" data-testid="share-canonical-url">{url}</span>
          <button
            data-testid="share-copy-button"
            onClick={handleCopy}
            className="ml-auto inline-flex items-center gap-1 rounded-md border border-white/10 bg-white/[0.04] px-2 py-1 text-[11px] text-white/80 hover:bg-white/10"
          >
            {copied ? (
              <>
                <Check className="h-3 w-3 text-emerald-400" /> Copied
              </>
            ) : (
              <>
                <Copy className="h-3 w-3" /> Copy
              </>
            )}
          </button>
        </div>
        <Button
          data-testid="share-qr-download"
          variant="outline"
          onClick={handleQrDownload}
          className="border-white/15 bg-white/[0.04] text-white/90 hover:bg-white/10"
        >
          <Download className="mr-1.5 h-3.5 w-3.5" />
          Download{" "}
          <Definition
            term="Quick Response code"
            abbr="QR"
            body="A scannable square barcode. Phones aim the camera at it, and the camera app opens the encoded URL — no typing. Printing this QR on a business card or flyer turns offline contact into a link to your /refer page."
          />
        </Button>
        <Button
          asChild
          variant="outline"
          data-testid="share-vcard-download"
          className="border-white/15 bg-white/[0.04] text-white/90 hover:bg-white/10"
        >
          <a
            href={`/api/referral-partners/${slug}/contact.vcf`}
            download={`${slug}-bbp-contact.vcf`}
          >
            <QrCode className="mr-1.5 h-3.5 w-3.5" />
            Save my{" "}
            <Definition
              term="Virtual Contact File"
              abbr="vCard"
              body="A small .vcf file the phone's Contacts app recognizes. Tapping it adds your name, title, phone, email, and the URL of this referral card straight into the recipient's address book."
            />
          </a>
        </Button>
      </div>

      <p className="mt-3 text-[11px] leading-relaxed text-white/45">
        Every visit drops a 5-year first-touch cookie. If they buy anytime in
        the next 5 years — even from a different device — you still get credit.
      </p>
    </section>
  );
}
