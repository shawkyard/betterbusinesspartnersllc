/**
 * Tap & Earn Share Kit — the on-dashboard distribution toolkit for a partner.
 *
 * Replaces the old "ask Alma for a flyer" workflow with three native channels:
 *
 *   1. Copy link  — the canonical /refer/{slug} URL, ready to drop in any
 *                   email signature or DM.
 *   2. QR code    — auto-rendered to a canvas + downloadable as PNG. Print
 *                   it on a card, a yard sign, the back of a takeout menu.
 *   3. NFC tag    — uses the Web NFC API (Chrome on Android) to write the
 *                   referral URL to a blank NFC sticker. Phone taps the
 *                   sticker, the link opens, the cookie drops, the sale
 *                   gets attributed.
 *
 * All three channels point at the same /refer/{slug} URL, which sets the
 * 5-year `bbp_ref_slug` cookie via the existing PartnerCard component.
 */
import { useEffect, useMemo, useRef, useState } from "react";
import QRCode from "qrcode";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Copy,
  Download,
  Link as LinkIcon,
  Nfc,
  QrCode,
  Sparkles,
} from "lucide-react";

interface Props {
  /** Partner slug — used to build the canonical /refer/{slug} URL. */
  slug: string;
  /** Partner full name — used in the suggested message templates. */
  fullName: string;
}

export default function TapAndEarnShareKit({ slug, fullName }: Props) {
  const referUrl = useMemo(() => {
    if (typeof window === "undefined") return `/refer/${slug}`;
    return `${window.location.origin}/refer/${slug}`;
  }, [slug]);

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [qrDataUrl, setQrDataUrl] = useState<string>("");
  const [nfcSupported, setNfcSupported] = useState<boolean>(false);
  const [nfcWriting, setNfcWriting] = useState<boolean>(false);

  useEffect(() => {
    setNfcSupported(typeof window !== "undefined" && "NDEFReader" in window);
  }, []);

  // Render QR to both a visible canvas (for crisp on-screen display) and a
  // hidden data URL (for the download-as-PNG button).
  useEffect(() => {
    if (!canvasRef.current) return;
    void QRCode.toCanvas(canvasRef.current, referUrl, {
      width: 240,
      margin: 1,
      color: { dark: "#0a0a14", light: "#ffffff" },
      errorCorrectionLevel: "H",
    });
    void QRCode.toDataURL(referUrl, {
      width: 1024,
      margin: 2,
      color: { dark: "#0a0a14", light: "#ffffff" },
      errorCorrectionLevel: "H",
    }).then(setQrDataUrl);
  }, [referUrl]);

  async function copyLink() {
    try {
      await navigator.clipboard.writeText(referUrl);
      toast.success("Link copied to clipboard");
    } catch {
      toast.error("Browser blocked clipboard access — copy it manually below.");
    }
  }

  function downloadQrPng() {
    if (!qrDataUrl) {
      toast.error("QR is still rendering — try again in a moment.");
      return;
    }
    const a = document.createElement("a");
    a.href = qrDataUrl;
    a.download = `bbp-refer-${slug}.png`;
    a.click();
    toast.success("QR downloaded — print it anywhere.");
  }

  async function writeToNfcTag() {
    if (!("NDEFReader" in window)) {
      toast.error("This browser doesn't support Web NFC. Use Chrome on Android.");
      return;
    }
    try {
      setNfcWriting(true);
      // @ts-expect-error — NDEFReader is a Web NFC API not in lib.dom yet.
      const reader = new window.NDEFReader();
      await reader.write({
        records: [{ recordType: "url", data: referUrl }],
      });
      toast.success(
        "Tag written. Anyone who taps it will land on your referral page."
      );
    } catch (err) {
      const msg = err instanceof Error ? err.message : "NFC write failed";
      toast.error(msg);
    } finally {
      setNfcWriting(false);
    }
  }

  return (
    <Card className="border-white/10 bg-gradient-to-br from-[#1a1428] via-[#13101e] to-[#0e0c18]">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-base">
          <Sparkles className="h-4 w-4 text-orange-300" /> Tap &amp; Earn — share kit
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* ── Copy link row ──────────────────────────────────────── */}
        <div>
          <div className="mb-2 flex items-center gap-2 text-xs uppercase tracking-wide text-white/40">
            <LinkIcon className="h-3.5 w-3.5" /> Your referral link
          </div>
          <div className="flex flex-col gap-2 sm:flex-row">
            <input
              readOnly
              value={referUrl}
              onFocus={(e) => e.currentTarget.select()}
              className="flex-1 rounded-lg border border-white/10 bg-black/40 px-3 py-2.5 font-mono text-xs text-white/85 focus:outline-none focus:ring-2 focus:ring-orange-500/40"
            />
            <Button
              onClick={copyLink}
              className="bg-orange-500 hover:bg-orange-600"
            >
              <Copy className="mr-1.5 h-4 w-4" /> Copy link
            </Button>
          </div>
          <p className="mt-2 text-xs text-white/45">
            Drop this in your email signature, LinkedIn, text messages, or DMs.
            Every site that signs up after clicking it earns you ongoing commission on every $395/mo bill for the lifetime of the client.
          </p>
        </div>

        {/* ── QR + NFC grid ──────────────────────────────────────── */}
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {/* QR */}
          <div className="rounded-xl border border-white/10 bg-black/30 p-5">
            <div className="mb-3 flex items-center gap-2 text-xs uppercase tracking-wide text-white/50">
              <QrCode className="h-3.5 w-3.5" /> Print QR code
            </div>
            <div className="flex items-center gap-4">
              <div className="flex-shrink-0 rounded-lg bg-white p-2">
                <canvas ref={canvasRef} className="block h-[120px] w-[120px]" />
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-sm text-white/70">
                  Print this on business cards, door hangers, takeout menus —
                  anywhere a phone camera can see it.
                </p>
                <Button
                  onClick={downloadQrPng}
                  variant="outline"
                  className="mt-3 border-white/15 bg-transparent text-white hover:bg-white/10"
                >
                  <Download className="mr-1.5 h-4 w-4" /> Download PNG
                </Button>
              </div>
            </div>
          </div>

          {/* NFC */}
          <div className="rounded-xl border border-white/10 bg-black/30 p-5">
            <div className="mb-3 flex items-center gap-2 text-xs uppercase tracking-wide text-white/50">
              <Nfc className="h-3.5 w-3.5" /> Program an NFC sticker
            </div>
            <p className="text-sm text-white/70">
              Hold a blank NFC tag against your phone, hit the button, and the
              sticker now opens your referral page when anyone taps it.
            </p>
            <Button
              onClick={writeToNfcTag}
              disabled={!nfcSupported || nfcWriting}
              className="mt-3 bg-emerald-500 hover:bg-emerald-600 disabled:cursor-not-allowed disabled:opacity-50"
            >
              <Nfc className="mr-1.5 h-4 w-4" />
              {nfcWriting ? "Hold tag steady…" : "Write to NFC tag"}
            </Button>
            {!nfcSupported && (
              <p className="mt-2 text-xs text-amber-300/80">
                Web NFC needs Chrome on Android. On iPhone, the QR code above
                does the same job — your customers' iPhones tap the QR.
              </p>
            )}
          </div>
        </div>

        {/* ── Suggested message ──────────────────────────────────── */}
        <div className="rounded-xl border border-white/10 bg-white/[0.02] p-4">
          <div className="mb-2 text-xs uppercase tracking-wide text-white/40">
            Suggested message
          </div>
          <p className="font-mono text-xs leading-relaxed text-white/75">
            Hey — quick one. I'm working with Better Business Partners and they're
            building 20-page websites for $395/month with $0 setup fee. They
            offer a free Website Audience Audit before you commit. If you want
            to see what they'd build for you, here's my link: {referUrl}
            <br />— {fullName}
          </p>
          <Button
            variant="outline"
            size="sm"
            onClick={() => {
              const text = `Hey — quick one. I'm working with Better Business Partners and they're building 20-page websites for $395/month with $0 setup fee. They offer a free Website Audience Audit before you commit. If you want to see what they'd build for you, here's my link: ${referUrl}\n— ${fullName}`;
              navigator.clipboard.writeText(text).then(
                () => toast.success("Message copied"),
                () => toast.error("Couldn't copy — select the text and copy manually."),
              );
            }}
            className="mt-3 border-white/15 bg-transparent text-white hover:bg-white/10"
          >
            <Copy className="mr-1.5 h-4 w-4" /> Copy message
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
