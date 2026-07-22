/**
 * ShareDialog — a rep picks collateral (campaign videos, landing page, sites,
 * reports, marketing files) and generates a single trackable share link for a
 * prospect. When the prospect opens it and later buys, the rep gets credit.
 *
 * The generated link is /s/:token. The public share page drops the
 * `bbp_share_token` + `bbp_ref_slug` cookies so the Stripe webhook can attribute
 * the purchase back to this rep.
 */
import { useEffect, useMemo, useState } from "react";
import { trpc } from "@/lib/trpc";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { toast } from "sonner";
import { Check, Copy, Link2, Loader2, Plus, Send } from "lucide-react";

export type ShareItem = { type: string; label: string; url: string };

export function ShareDialog({
  open,
  onOpenChange,
  campaignId,
  defaultTitle,
  presetItems = [],
  defaultRepId,
}: {
  open: boolean;
  onOpenChange: (v: boolean) => void;
  campaignId?: number;
  defaultTitle?: string;
  presetItems?: ShareItem[];
  defaultRepId?: number;
}) {
  const utils = trpc.useUtils();
  const reps = trpc.portal.listReps.useQuery(undefined, { enabled: open });
  const createShare = trpc.portal.createShare.useMutation();

  const [repId, setRepId] = useState<string>("");
  const [prospectName, setProspectName] = useState("");
  const [prospectEmail, setProspectEmail] = useState("");
  const [prospectCompany, setProspectCompany] = useState("");
  const [message, setMessage] = useState("");
  const [selected, setSelected] = useState<Record<number, boolean>>({});
  const [extraLabel, setExtraLabel] = useState("");
  const [extraUrl, setExtraUrl] = useState("");
  const [items, setItems] = useState<ShareItem[]>(presetItems);
  const [generatedToken, setGeneratedToken] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  // Reset state whenever the dialog opens with new preset items.
  useEffect(() => {
    if (open) {
      setItems(presetItems);
      setSelected(Object.fromEntries(presetItems.map((_, i) => [i, true])));
      setGeneratedToken(null);
      setProspectName("");
      setProspectEmail("");
      setProspectCompany("");
      setMessage("");
      if (defaultRepId) setRepId(String(defaultRepId));
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open]);

  const shareUrl = useMemo(() => {
    if (!generatedToken) return "";
    return `${window.location.origin}/s/${generatedToken}`;
  }, [generatedToken]);

  function addExtra() {
    if (!extraUrl.trim()) return;
    const next = [...items, { type: "link", label: extraLabel.trim() || extraUrl.trim(), url: extraUrl.trim() }];
    setItems(next);
    setSelected((s) => ({ ...s, [next.length - 1]: true }));
    setExtraLabel("");
    setExtraUrl("");
  }

  async function generate() {
    const chosen = items.filter((_, i) => selected[i]);
    if (!repId) {
      toast.error("Pick which rep this is from");
      return;
    }
    if (chosen.length === 0) {
      toast.error("Select at least one item to share");
      return;
    }
    try {
      const res = await createShare.mutateAsync({
        repId: Number(repId),
        prospectName: prospectName || undefined,
        prospectEmail: prospectEmail || undefined,
        prospectCompany: prospectCompany || undefined,
        title: defaultTitle,
        message: message || undefined,
        campaignId,
        items: chosen,
      });
      setGeneratedToken(res.token);
      utils.portal.listShares.invalidate();
      utils.portal.listReps.invalidate();
      toast.success("Share link created");
    } catch {
      toast.error("Could not create the share link");
    }
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-lg">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Send className="h-5 w-5 text-orange-400" /> Share to a prospect
          </DialogTitle>
          <DialogDescription>
            Generate one trackable link with the collateral below. When the prospect buys, the rep
            gets credit.
          </DialogDescription>
        </DialogHeader>

        {generatedToken ? (
          <div className="space-y-4">
            <div className="rounded-lg border border-green-400/30 bg-green-400/10 p-3 text-sm text-green-200">
              Link created. Send this to your prospect — opens and purchases are tracked to the rep.
            </div>
            <div className="flex items-center gap-2">
              <Input readOnly value={shareUrl} className="bg-white/5 text-xs" />
              <Button
                onClick={() => {
                  navigator.clipboard.writeText(shareUrl);
                  setCopied(true);
                  toast.success("Link copied");
                  setTimeout(() => setCopied(false), 1500);
                }}
                className="bg-orange-500 hover:bg-orange-600"
              >
                {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
              </Button>
            </div>
            <Button
              variant="outline"
              className="w-full border-white/15 bg-white/5"
              onClick={() => window.open(shareUrl, "_blank")}
            >
              <Link2 className="mr-1.5 h-4 w-4" /> Preview the prospect page
            </Button>
            <DialogFooter>
              <Button variant="ghost" onClick={() => onOpenChange(false)}>
                Done
              </Button>
            </DialogFooter>
          </div>
        ) : (
          <div className="space-y-4">
            <div className="space-y-1.5">
              <Label>From (sales rep)</Label>
              <Select value={repId} onValueChange={setRepId}>
                <SelectTrigger className="bg-white/5">
                  <SelectValue placeholder="Choose a rep" />
                </SelectTrigger>
                <SelectContent>
                  {reps.data?.map((r) => (
                    <SelectItem key={r.id} value={String(r.id)}>
                      {r.name} ({r.referralCode})
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1.5">
                <Label>Prospect name</Label>
                <Input
                  value={prospectName}
                  onChange={(e) => setProspectName(e.target.value)}
                  placeholder="Optional"
                  className="bg-white/5"
                />
              </div>
              <div className="space-y-1.5">
                <Label>Company</Label>
                <Input
                  value={prospectCompany}
                  onChange={(e) => setProspectCompany(e.target.value)}
                  placeholder="Optional"
                  className="bg-white/5"
                />
              </div>
            </div>
            <div className="space-y-1.5">
              <Label>Prospect email</Label>
              <Input
                type="email"
                value={prospectEmail}
                onChange={(e) => setProspectEmail(e.target.value)}
                placeholder="Helps match the purchase to this rep"
                className="bg-white/5"
              />
            </div>

            <div className="space-y-2">
              <Label>What to include</Label>
              <div className="space-y-2 rounded-lg border border-white/10 p-3">
                {items.length === 0 && (
                  <p className="text-xs text-muted-foreground">Add at least one link below.</p>
                )}
                {items.map((it, i) => (
                  <label key={i} className="flex items-start gap-2 text-sm">
                    <Checkbox
                      checked={!!selected[i]}
                      onCheckedChange={(v) => setSelected((s) => ({ ...s, [i]: !!v }))}
                      className="mt-0.5"
                    />
                    <span className="min-w-0">
                      <span className="block truncate font-medium">{it.label}</span>
                      <span className="block truncate text-xs text-muted-foreground">{it.url}</span>
                    </span>
                  </label>
                ))}
              </div>
              <div className="flex items-end gap-2">
                <div className="flex-1 space-y-1">
                  <Input
                    value={extraLabel}
                    onChange={(e) => setExtraLabel(e.target.value)}
                    placeholder="Label (e.g. ROI Report)"
                    className="bg-white/5 text-xs"
                  />
                  <Input
                    value={extraUrl}
                    onChange={(e) => setExtraUrl(e.target.value)}
                    placeholder="https://…"
                    className="bg-white/5 text-xs"
                  />
                </div>
                <Button
                  type="button"
                  variant="outline"
                  className="border-white/15 bg-white/5"
                  onClick={addExtra}
                >
                  <Plus className="h-4 w-4" />
                </Button>
              </div>
            </div>

            <div className="space-y-1.5">
              <Label>Personal note (optional)</Label>
              <Textarea
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Shown at the top of the prospect's page"
                className="bg-white/5"
              />
            </div>

            <DialogFooter>
              <Button
                onClick={generate}
                disabled={createShare.isPending}
                className="bg-orange-500 hover:bg-orange-600"
              >
                {createShare.isPending ? (
                  <Loader2 className="mr-1.5 h-4 w-4 animate-spin" />
                ) : (
                  <Send className="mr-1.5 h-4 w-4" />
                )}
                Create share link
              </Button>
            </DialogFooter>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}
