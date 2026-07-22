/**
 * Sales Reps — per-rep performance (shares sent, opens, closes, revenue,
 * commission) plus add-a-rep and a quick Share Center. Designed so future
 * partners can be added as reps with their own referral code.
 */
import { useMemo, useState } from "react";
import { trpc } from "@/lib/trpc";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { toast } from "sonner";
import { BarChart3, Loader2, Plus, Send, UserPlus } from "lucide-react";
import { ShareDialog } from "./_ShareDialog";
import PortalLayout from "@/components/PortalLayout";

function money(cents: number) {
  return `$${(cents / 100).toLocaleString(undefined, { maximumFractionDigits: 0 })}`;
}

export default function Reps() {
  return (
    <PortalLayout>
      <RepsInner />
    </PortalLayout>
  );
}

function RepsInner() {
  const reps = trpc.portal.listReps.useQuery();
  const shares = trpc.portal.listShares.useQuery(undefined);
  const utils = trpc.useUtils();
  const createRep = trpc.portal.createRep.useMutation();

  const [addOpen, setAddOpen] = useState(false);
  const [shareOpen, setShareOpen] = useState(false);
  const [shareRepId, setShareRepId] = useState<number | undefined>(undefined);

  const [name, setName] = useState("");
  const [code, setCode] = useState("");
  const [email, setEmail] = useState("");
  const [rate, setRate] = useState("20");

  const totals = useMemo(() => {
    const d = reps.data ?? [];
    return {
      shares: d.reduce((s, r) => s + r.sharesCount, 0),
      closes: d.reduce((s, r) => s + r.closesCount, 0),
      revenue: d.reduce((s, r) => s + r.revenueCents, 0),
      commission: d.reduce((s, r) => s + r.commissionCents, 0),
    };
  }, [reps.data]);

  async function addRep() {
    if (!name.trim() || !code.trim()) {
      toast.error("Name and referral code are required");
      return;
    }
    try {
      await createRep.mutateAsync({
        name: name.trim(),
        referralCode: code.trim().toLowerCase(),
        email: email.trim() || undefined,
        commissionRateBps: Math.round(Number(rate || "0") * 100),
      });
      utils.portal.listReps.invalidate();
      setAddOpen(false);
      setName("");
      setCode("");
      setEmail("");
      setRate("20");
      toast.success("Rep added");
    } catch (e: any) {
      toast.error(e?.message?.includes("Duplicate") ? "That referral code is taken" : "Could not add rep");
    }
  }

  return (
    <div className="mx-auto max-w-6xl space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="flex items-center gap-2 text-2xl font-extrabold tracking-tight">
            <BarChart3 className="h-6 w-6 text-orange-400" /> Sales Reps
          </h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Send collateral to prospects and earn credit when they buy. Each rep has a unique
            referral code for attribution.
          </p>
        </div>
        <div className="flex gap-2">
          <Button
            variant="outline"
            className="border-white/15 bg-white/5"
            onClick={() => {
              setShareRepId(undefined);
              setShareOpen(true);
            }}
          >
            <Send className="mr-1.5 h-4 w-4" /> New share
          </Button>
          <Dialog open={addOpen} onOpenChange={setAddOpen}>
            <DialogTrigger asChild>
              <Button className="bg-orange-500 hover:bg-orange-600">
                <UserPlus className="mr-1.5 h-4 w-4" /> Add rep
              </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-md">
              <DialogHeader>
                <DialogTitle>Add a sales rep / partner</DialogTitle>
              </DialogHeader>
              <div className="space-y-3">
                <div className="space-y-1.5">
                  <Label>Name</Label>
                  <Input value={name} onChange={(e) => setName(e.target.value)} className="bg-white/5" />
                </div>
                <div className="space-y-1.5">
                  <Label>Referral code</Label>
                  <Input
                    value={code}
                    onChange={(e) => setCode(e.target.value.toLowerCase().replace(/[^a-z0-9-]/g, ""))}
                    placeholder="e.g. jordan-s"
                    className="bg-white/5"
                  />
                  <p className="text-xs text-muted-foreground">Lowercase letters, numbers, hyphens.</p>
                </div>
                <div className="space-y-1.5">
                  <Label>Email (optional)</Label>
                  <Input value={email} onChange={(e) => setEmail(e.target.value)} className="bg-white/5" />
                </div>
                <div className="space-y-1.5">
                  <Label>Commission rate (%)</Label>
                  <Input
                    type="number"
                    value={rate}
                    onChange={(e) => setRate(e.target.value)}
                    className="bg-white/5"
                  />
                </div>
              </div>
              <DialogFooter>
                <Button
                  onClick={addRep}
                  disabled={createRep.isPending}
                  className="bg-orange-500 hover:bg-orange-600"
                >
                  {createRep.isPending ? <Loader2 className="mr-1.5 h-4 w-4 animate-spin" /> : <Plus className="mr-1.5 h-4 w-4" />}
                  Add rep
                </Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </div>
      </div>

      {/* Totals */}
      <div className="grid gap-3 sm:grid-cols-4">
        {[
          { label: "Shares sent", value: totals.shares.toLocaleString() },
          { label: "Closes", value: totals.closes.toLocaleString() },
          { label: "Revenue", value: money(totals.revenue) },
          { label: "Commission", value: money(totals.commission) },
        ].map((s) => (
          <Card key={s.label} className="border-white/10 bg-white/5">
            <CardContent className="py-4">
              <p className="text-xs text-muted-foreground">{s.label}</p>
              <p className="mt-1 text-2xl font-extrabold tracking-tight">{s.value}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Rep table */}
      <Card className="border-white/10 bg-white/5">
        <CardHeader className="pb-2">
          <CardTitle className="text-base">Rep leaderboard</CardTitle>
        </CardHeader>
        <CardContent className="overflow-x-auto p-0">
          {reps.isLoading ? (
            <div className="flex justify-center py-10">
              <Loader2 className="h-5 w-5 animate-spin text-orange-400" />
            </div>
          ) : (
            <Table>
              <TableHeader>
                <TableRow className="border-white/10 hover:bg-transparent">
                  <TableHead>Rep</TableHead>
                  <TableHead>Code</TableHead>
                  <TableHead className="text-right">Shares</TableHead>
                  <TableHead className="text-right">Opens</TableHead>
                  <TableHead className="text-right">Closes</TableHead>
                  <TableHead className="text-right">Revenue</TableHead>
                  <TableHead className="text-right">Commission</TableHead>
                  <TableHead className="text-right">Rate</TableHead>
                  <TableHead></TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {reps.data?.map((r) => (
                  <TableRow key={r.id} className="border-white/10">
                    <TableCell className="font-medium">
                      {r.name}
                      {!r.active && (
                        <Badge variant="outline" className="ml-2 border-white/20 text-[10px] text-white/50">
                          inactive
                        </Badge>
                      )}
                    </TableCell>
                    <TableCell>
                      <code className="rounded bg-black/40 px-1.5 py-0.5 text-xs text-orange-300">
                        {r.referralCode}
                      </code>
                    </TableCell>
                    <TableCell className="text-right">{r.sharesCount}</TableCell>
                    <TableCell className="text-right">{r.opensCount}</TableCell>
                    <TableCell className="text-right">{r.closesCount}</TableCell>
                    <TableCell className="text-right text-green-300">{money(r.revenueCents)}</TableCell>
                    <TableCell className="text-right font-medium text-orange-300">
                      {money(r.commissionCents)}
                    </TableCell>
                    <TableCell className="text-right text-xs text-muted-foreground">
                      {((r.commissionRateBps ?? 0) / 100).toFixed(0)}%
                    </TableCell>
                    <TableCell className="text-right">
                      <Button
                        size="sm"
                        variant="outline"
                        className="h-7 border-white/15 bg-white/5 text-xs"
                        onClick={() => {
                          setShareRepId(r.id);
                          setShareOpen(true);
                        }}
                      >
                        Share
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          )}
        </CardContent>
      </Card>

      {/* Recent shares */}
      <Card className="border-white/10 bg-white/5">
        <CardHeader className="pb-2">
          <CardTitle className="text-base">Recent shares</CardTitle>
        </CardHeader>
        <CardContent className="overflow-x-auto p-0">
          {shares.isLoading ? (
            <div className="flex justify-center py-10">
              <Loader2 className="h-5 w-5 animate-spin text-orange-400" />
            </div>
          ) : !shares.data?.length ? (
            <p className="py-8 text-center text-sm text-muted-foreground">No shares yet.</p>
          ) : (
            <Table>
              <TableHeader>
                <TableRow className="border-white/10 hover:bg-transparent">
                  <TableHead>Prospect</TableHead>
                  <TableHead>Rep</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="text-right">Opens</TableHead>
                  <TableHead className="text-right">Revenue</TableHead>
                  <TableHead>Link</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {shares.data.slice(0, 25).map((s) => (
                  <TableRow key={s.id} className="border-white/10">
                    <TableCell className="font-medium">
                      {s.prospectName || s.prospectEmail || "—"}
                      {s.prospectCompany && (
                        <span className="block text-xs text-muted-foreground">{s.prospectCompany}</span>
                      )}
                    </TableCell>
                    <TableCell>
                      <code className="text-xs text-orange-300">{s.repReferralCode}</code>
                    </TableCell>
                    <TableCell>
                      <Badge
                        variant="outline"
                        className={
                          s.status === "converted"
                            ? "border-green-400/30 text-green-300"
                            : s.status === "opened"
                              ? "border-blue-400/30 text-blue-300"
                              : "border-white/20 text-white/60"
                        }
                      >
                        {s.status}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-right">{s.opens ?? 0}</TableCell>
                    <TableCell className="text-right text-green-300">
                      {s.revenueCents ? money(s.revenueCents) : "—"}
                    </TableCell>
                    <TableCell>
                      <Button
                        size="sm"
                        variant="ghost"
                        className="h-7 text-xs"
                        onClick={() => {
                          navigator.clipboard.writeText(`${window.location.origin}/s/${s.token}`);
                          toast.success("Link copied");
                        }}
                      >
                        Copy
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          )}
        </CardContent>
      </Card>

      <ShareDialog
        open={shareOpen}
        onOpenChange={setShareOpen}
        defaultRepId={shareRepId}
        presetItems={[]}
      />
    </div>
  );
}
