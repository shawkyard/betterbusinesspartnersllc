/**
 * Create Sales Kit — the guided 5-step builder.
 *
 *  1. Prospect      → who is this for (free entry or pull from CRM account)
 *  2. Collateral    → AI-ranked, rep-approved assets to include
 *  3. Pricing       → pick a LIVE master package (price snapshotted at build)
 *  4. Generate      → LLM writes proposal / email / text / follow-up
 *  5. Send & Track  → mint the tracked /k/:token link, log to CRM
 *
 * Pricing always reflects the current Master Pricing table at the moment the
 * kit is built, so reps can never send a stale number.
 */
import { useMemo, useState } from "react";
import { useLocation } from "wouter";
import { trpc } from "@/lib/trpc";
import PortalLayout from "@/components/PortalLayout";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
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
import {
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  Copy,
  DollarSign,
  ExternalLink,
  Loader2,
  Send,
  Sparkles,
  User,
  Wand2,
} from "lucide-react";

const usd = (cents: number) =>
  (cents / 100).toLocaleString("en-US", { style: "currency", currency: "USD", minimumFractionDigits: 0 });

const STEPS = ["Prospect", "Collateral", "Pricing", "Generate", "Send & Track"] as const;

type Prospect = {
  prospectName: string;
  prospectCompany: string;
  prospectEmail: string;
  prospectIndustry: string;
  prospectWebsite: string;
  accountId?: number;
  needs: string;
};

export default function CreateKit() {
  const [, navigate] = useLocation();
  const [step, setStep] = useState(0);

  const [prospect, setProspect] = useState<Prospect>({
    prospectName: "",
    prospectCompany: "",
    prospectEmail: "",
    prospectIndustry: "",
    prospectWebsite: "",
    needs: "",
  });
  const [selectedAssetIds, setSelectedAssetIds] = useState<number[]>([]);
  const [packageSlug, setPackageSlug] = useState<string>("");
  const [introMessage, setIntroMessage] = useState("");
  const [campaign, setCampaign] = useState("");
  const [generateMaterials, setGenerateMaterials] = useState(true);
  const [builtKit, setBuiltKit] = useState<any>(null);

  const accounts = trpc.salescrm.listAccounts.useQuery(undefined, { staleTime: 30_000 });
  const packages = trpc.pricing.listPackages.useQuery(undefined, { staleTime: 30_000 });
  const recommend = trpc.salescrm.recommendCollateral.useQuery(
    { industry: prospect.prospectIndustry || undefined, needs: prospect.needs || undefined },
    { enabled: step >= 1, staleTime: 15_000 },
  );

  const buildKit = trpc.salescrm.buildKit.useMutation();

  const selectedPackage = useMemo(
    () => (packages.data ?? []).find((p: any) => p.slug === packageSlug),
    [packages.data, packageSlug],
  );

  const toggleAsset = (id: number) =>
    setSelectedAssetIds(prev => (prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]));

  function applyAccount(accountId: string) {
    const acc = (accounts.data ?? []).find((a: any) => String(a.id) === accountId);
    if (!acc) return;
    setProspect(p => ({
      ...p,
      accountId: acc.id,
      prospectCompany: acc.businessName ?? p.prospectCompany,
      prospectIndustry: acc.industry ?? p.prospectIndustry,
      prospectWebsite: acc.website ?? p.prospectWebsite,
      prospectEmail: acc.mainEmail ?? p.prospectEmail,
    }));
    toast.success(`Loaded ${acc.businessName} from CRM`);
  }

  async function handleBuild(send: boolean) {
    try {
      const title =
        `${prospect.prospectCompany || prospect.prospectName || "Prospect"} — ${selectedPackage?.name ?? "Sales Kit"}`.slice(
          0,
          240,
        );
      const kit = await buildKit.mutateAsync({
        title,
        prospectName: prospect.prospectName || undefined,
        prospectCompany: prospect.prospectCompany || undefined,
        prospectEmail: prospect.prospectEmail || undefined,
        prospectIndustry: prospect.prospectIndustry || undefined,
        prospectWebsite: prospect.prospectWebsite || undefined,
        accountId: prospect.accountId,
        assetIds: selectedAssetIds,
        packageSlug: packageSlug || undefined,
        introMessage: introMessage || undefined,
        campaign: campaign || undefined,
        generateMaterials,
        send,
        origin: window.location.origin,
      });
      setBuiltKit(kit);
      setStep(4);
      toast.success(send ? "Kit built & marked sent" : "Kit generated");
    } catch (e: any) {
      toast.error(e?.message ?? "Failed to build kit");
    }
  }

  const canNext =
    step === 0
      ? Boolean(prospect.prospectCompany || prospect.prospectName)
      : step === 1
        ? selectedAssetIds.length > 0
        : true;

  const kitUrl = builtKit ? `${window.location.origin}/k/${builtKit.token}` : "";

  return (
    <PortalLayout>
      <div className="mx-auto max-w-5xl">
        {/* header */}
        <div className="mb-6 flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-orange-500/15">
            <Sparkles className="h-5 w-5 text-orange-400" />
          </div>
          <div>
            <h1 className="text-2xl font-extrabold tracking-tight">Create Sales Kit</h1>
            <p className="text-sm text-muted-foreground">
              Bundle the right examples + live pricing into one tracked link for a prospect.
            </p>
          </div>
        </div>

        {/* stepper */}
        <div className="mb-8 flex items-center gap-2">
          {STEPS.map((s, i) => (
            <div key={s} className="flex flex-1 items-center gap-2">
              <button
                onClick={() => i < step && setStep(i)}
                className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-xs font-bold transition-colors ${
                  i < step
                    ? "bg-orange-500 text-white"
                    : i === step
                      ? "bg-orange-500/20 text-orange-300 ring-2 ring-orange-500"
                      : "bg-muted text-muted-foreground"
                }`}
              >
                {i < step ? <Check className="h-4 w-4" /> : i + 1}
              </button>
              <span className={`hidden text-xs font-medium sm:block ${i === step ? "text-foreground" : "text-muted-foreground"}`}>
                {s}
              </span>
              {i < STEPS.length - 1 && <div className="h-px flex-1 bg-border" />}
            </div>
          ))}
        </div>

        {/* ── STEP 1: PROSPECT ── */}
        {step === 0 && (
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-lg">
                <User className="h-4 w-4 text-orange-400" /> Who is this kit for?
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {(accounts.data?.length ?? 0) > 0 && (
                <div>
                  <Label className="text-xs text-muted-foreground">Pull from CRM (optional)</Label>
                  <Select onValueChange={applyAccount}>
                    <SelectTrigger className="mt-1">
                      <SelectValue placeholder="Select an existing account…" />
                    </SelectTrigger>
                    <SelectContent>
                      {(accounts.data ?? []).map((a: any) => (
                        <SelectItem key={a.id} value={String(a.id)}>
                          {a.businessName}
                          {a.industry ? ` · ${a.industry}` : ""}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              )}
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <Label className="text-xs text-muted-foreground">Business / Company</Label>
                  <Input
                    className="mt-1"
                    value={prospect.prospectCompany}
                    onChange={e => setProspect({ ...prospect, prospectCompany: e.target.value })}
                    placeholder="Acme Roofing"
                  />
                </div>
                <div>
                  <Label className="text-xs text-muted-foreground">Contact name</Label>
                  <Input
                    className="mt-1"
                    value={prospect.prospectName}
                    onChange={e => setProspect({ ...prospect, prospectName: e.target.value })}
                    placeholder="Jane Doe"
                  />
                </div>
                <div>
                  <Label className="text-xs text-muted-foreground">Email</Label>
                  <Input
                    className="mt-1"
                    value={prospect.prospectEmail}
                    onChange={e => setProspect({ ...prospect, prospectEmail: e.target.value })}
                    placeholder="jane@acme.com"
                  />
                </div>
                <div>
                  <Label className="text-xs text-muted-foreground">Industry</Label>
                  <Input
                    className="mt-1"
                    value={prospect.prospectIndustry}
                    onChange={e => setProspect({ ...prospect, prospectIndustry: e.target.value })}
                    placeholder="Roofing / Home Services"
                  />
                </div>
                <div className="sm:col-span-2">
                  <Label className="text-xs text-muted-foreground">Current website (optional)</Label>
                  <Input
                    className="mt-1"
                    value={prospect.prospectWebsite}
                    onChange={e => setProspect({ ...prospect, prospectWebsite: e.target.value })}
                    placeholder="https://acmeroofing.com"
                  />
                </div>
                <div className="sm:col-span-2">
                  <Label className="text-xs text-muted-foreground">What do they need? (drives recommendations)</Label>
                  <Textarea
                    className="mt-1"
                    rows={3}
                    value={prospect.needs}
                    onChange={e => setProspect({ ...prospect, needs: e.target.value })}
                    placeholder="Needs more inbound leads, outdated site, wants an AI receptionist to book jobs…"
                  />
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        {/* ── STEP 2: COLLATERAL ── */}
        {step === 1 && (
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-lg">
                <Wand2 className="h-4 w-4 text-orange-400" /> Recommended collateral
                <span className="ml-2 text-xs font-normal text-muted-foreground">
                  {selectedAssetIds.length} selected
                </span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              {recommend.isLoading ? (
                <div className="flex items-center gap-2 py-8 text-sm text-muted-foreground">
                  <Loader2 className="h-4 w-4 animate-spin" /> Ranking the best examples…
                </div>
              ) : (recommend.data?.length ?? 0) === 0 ? (
                <div className="rounded-lg border border-dashed p-8 text-center text-sm text-muted-foreground">
                  No rep-approved collateral yet. Add some in the Collateral Library first.
                </div>
              ) : (
                <div className="grid gap-3 sm:grid-cols-2">
                  {(recommend.data ?? []).map((a: any) => {
                    const checked = selectedAssetIds.includes(a.id);
                    return (
                      <button
                        key={a.id}
                        onClick={() => toggleAsset(a.id)}
                        className={`flex gap-3 rounded-xl border p-3 text-left transition-all ${
                          checked ? "border-orange-500 bg-orange-500/5" : "border-border hover:border-orange-500/40"
                        }`}
                      >
                        <Checkbox checked={checked} className="mt-1" />
                        {a.screenshotUrl ? (
                          <img src={a.screenshotUrl} alt="" className="h-16 w-24 shrink-0 rounded-md object-cover" />
                        ) : (
                          <div className="flex h-16 w-24 shrink-0 items-center justify-center rounded-md bg-muted text-[10px] text-muted-foreground">
                            {a.assetType}
                          </div>
                        )}
                        <div className="min-w-0">
                          <div className="flex items-center gap-1.5">
                            <span className="truncate text-sm font-semibold">{a.name}</span>
                            {a.featured && <Badge className="bg-orange-500/15 text-orange-300">Featured</Badge>}
                          </div>
                          <p className="line-clamp-2 text-xs text-muted-foreground">{a.shortSummary}</p>
                          <div className="mt-1 flex flex-wrap gap-1">
                            {(a.capabilityTags ?? []).slice(0, 3).map((t: string) => (
                              <span key={t} className="rounded bg-muted px-1.5 py-0.5 text-[10px] text-muted-foreground">
                                {t}
                              </span>
                            ))}
                          </div>
                        </div>
                      </button>
                    );
                  })}
                </div>
              )}
            </CardContent>
          </Card>
        )}

        {/* ── STEP 3: PRICING ── */}
        {step === 2 && (
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-lg">
                <DollarSign className="h-4 w-4 text-orange-400" /> Attach live pricing
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <p className="text-xs text-muted-foreground">
                Prices are pulled live from Master Pricing and snapshotted onto the kit when you build it.
              </p>
              {packages.isLoading ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <div className="grid gap-3 sm:grid-cols-2">
                  <button
                    onClick={() => setPackageSlug("")}
                    className={`rounded-xl border p-4 text-left transition-all ${
                      packageSlug === "" ? "border-orange-500 bg-orange-500/5" : "border-border hover:border-orange-500/40"
                    }`}
                  >
                    <div className="text-sm font-semibold">No package (collateral only)</div>
                    <div className="text-xs text-muted-foreground">Send examples without a price.</div>
                  </button>
                  {(packages.data ?? [])
                    .filter((p: any) => p.active)
                    .map((p: any) => {
                      const active = packageSlug === p.slug;
                      const setup = p.promoSetupCents > 0 ? p.promoSetupCents : p.setupCents;
                      const monthly = p.promoMonthlyCents > 0 ? p.promoMonthlyCents : p.monthlyCents;
                      return (
                        <button
                          key={p.slug}
                          onClick={() => setPackageSlug(p.slug)}
                          className={`rounded-xl border p-4 text-left transition-all ${
                            active ? "border-orange-500 bg-orange-500/5" : "border-border hover:border-orange-500/40"
                          }`}
                        >
                          <div className="flex items-center justify-between">
                            <span className="text-sm font-semibold">{p.name}</span>
                            {p.featured && <Badge className="bg-orange-500/15 text-orange-300">Popular</Badge>}
                          </div>
                          <div className="mt-1 text-sm text-orange-300">
                            {setup > 0 && <span>{usd(setup)} setup</span>}
                            {setup > 0 && monthly > 0 && <span> + </span>}
                            {monthly > 0 && <span>{usd(monthly)}/mo</span>}
                            {setup === 0 && monthly === 0 && <span>Custom quote</span>}
                          </div>
                          {p.tagline && <p className="mt-1 line-clamp-2 text-xs text-muted-foreground">{p.tagline}</p>}
                        </button>
                      );
                    })}
                </div>
              )}
            </CardContent>
          </Card>
        )}

        {/* ── STEP 4: GENERATE ── */}
        {step === 3 && (
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-lg">
                <Wand2 className="h-4 w-4 text-orange-400" /> Personalize & generate
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label className="text-xs text-muted-foreground">Intro message (shown on the kit page)</Label>
                <Textarea
                  className="mt-1"
                  rows={3}
                  value={introMessage}
                  onChange={e => setIntroMessage(e.target.value)}
                  placeholder="Hi Jane — here are a few examples close to what I'd build for Acme, plus straightforward pricing."
                />
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <Label className="text-xs text-muted-foreground">Campaign / source (optional)</Label>
                  <Input className="mt-1" value={campaign} onChange={e => setCampaign(e.target.value)} placeholder="spring-outreach" />
                </div>
                <label className="flex items-center gap-2 self-end pb-2 text-sm">
                  <Checkbox checked={generateMaterials} onCheckedChange={v => setGenerateMaterials(Boolean(v))} />
                  Auto-write proposal, email & text with AI
                </label>
              </div>

              {/* summary */}
              <div className="rounded-xl border bg-muted/30 p-4 text-sm">
                <div className="mb-2 font-semibold">Kit summary</div>
                <ul className="space-y-1 text-muted-foreground">
                  <li>
                    Prospect: <span className="text-foreground">{prospect.prospectCompany || prospect.prospectName || "—"}</span>
                  </li>
                  <li>
                    Collateral: <span className="text-foreground">{selectedAssetIds.length} item(s)</span>
                  </li>
                  <li>
                    Package:{" "}
                    <span className="text-foreground">
                      {selectedPackage ? selectedPackage.name : "None (collateral only)"}
                    </span>
                  </li>
                </ul>
              </div>

              <div className="flex flex-wrap gap-2">
                <Button
                  variant="outline"
                  className="border-border"
                  disabled={buildKit.isPending}
                  onClick={() => handleBuild(false)}
                >
                  {buildKit.isPending ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Wand2 className="mr-2 h-4 w-4" />}
                  Generate draft
                </Button>
                <Button
                  className="bg-orange-500 hover:bg-orange-600"
                  disabled={buildKit.isPending}
                  onClick={() => handleBuild(true)}
                >
                  {buildKit.isPending ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Send className="mr-2 h-4 w-4" />}
                  Build & mark sent
                </Button>
              </div>
            </CardContent>
          </Card>
        )}

        {/* ── STEP 5: SEND & TRACK ── */}
        {step === 4 && builtKit && (
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-lg">
                <CheckCircle2 className="h-5 w-5 text-green-500" /> Your tracked kit is ready
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label className="text-xs text-muted-foreground">Shareable tracked link</Label>
                <div className="mt-1 flex gap-2">
                  <Input readOnly value={kitUrl} className="font-mono text-sm" />
                  <Button
                    variant="outline"
                    className="border-border"
                    onClick={() => {
                      navigator.clipboard.writeText(kitUrl);
                      toast.success("Link copied");
                    }}
                  >
                    <Copy className="h-4 w-4" />
                  </Button>
                  <Button variant="outline" className="border-border" onClick={() => window.open(kitUrl, "_blank")}>
                    <ExternalLink className="h-4 w-4" />
                  </Button>
                </div>
                <p className="mt-1 text-xs text-muted-foreground">
                  Opens, clicks, pricing views, and checkouts on this link are tracked back to you.
                </p>
              </div>

              {builtKit.emailBody && (
                <div>
                  <Label className="text-xs text-muted-foreground">Generated email</Label>
                  <Textarea readOnly rows={6} className="mt-1 text-sm" value={builtKit.emailBody} />
                </div>
              )}
              {builtKit.textBody && (
                <div>
                  <Label className="text-xs text-muted-foreground">Generated text message</Label>
                  <Textarea readOnly rows={2} className="mt-1 text-sm" value={builtKit.textBody} />
                </div>
              )}

              <div className="flex flex-wrap gap-2 pt-2">
                <Button className="bg-orange-500 hover:bg-orange-600" onClick={() => navigate("/team/kits")}>
                  View Sales Kit History
                </Button>
                <Button
                  variant="outline"
                  className="border-border"
                  onClick={() => {
                    setBuiltKit(null);
                    setSelectedAssetIds([]);
                    setPackageSlug("");
                    setIntroMessage("");
                    setProspect({
                      prospectName: "",
                      prospectCompany: "",
                      prospectEmail: "",
                      prospectIndustry: "",
                      prospectWebsite: "",
                      needs: "",
                    });
                    setStep(0);
                  }}
                >
                  Build another
                </Button>
              </div>
            </CardContent>
          </Card>
        )}

        {/* nav */}
        {step < 4 && (
          <div className="mt-6 flex items-center justify-between">
            <Button
              variant="outline"
              className="border-border"
              disabled={step === 0}
              onClick={() => setStep(s => Math.max(0, s - 1))}
            >
              <ArrowLeft className="mr-2 h-4 w-4" /> Back
            </Button>
            {step < 3 && (
              <Button
                className="bg-orange-500 hover:bg-orange-600"
                disabled={!canNext}
                onClick={() => setStep(s => Math.min(3, s + 1))}
              >
                Next <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            )}
          </div>
        )}
      </div>
    </PortalLayout>
  );
}
