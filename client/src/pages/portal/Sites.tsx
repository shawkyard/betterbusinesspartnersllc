/**
 * Portal Sites & Apps — the BBP portfolio: every managed website / web app
 * with live links and status. Team members can add a new entry.
 */
import { useState } from "react";
import { trpc } from "@/lib/trpc";
import PortalLayout from "@/components/PortalLayout";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { ExternalLink, Loader2, Plus, Settings, Globe } from "lucide-react";
import { toast } from "sonner";

const STATUS_COLOR: Record<string, string> = {
  Live: "bg-emerald-500/15 text-emerald-300 border-emerald-500/30",
  "In Build": "bg-amber-500/15 text-amber-300 border-amber-500/30",
  Draft: "bg-slate-500/15 text-slate-300 border-slate-500/30",
  Paused: "bg-orange-500/15 text-orange-300 border-orange-500/30",
  Archived: "bg-rose-500/15 text-rose-300 border-rose-500/30",
};

const STATUSES = ["Live", "In Build", "Draft", "Paused", "Archived"] as const;
const KINDS = ["Website", "Web App", "Landing Page", "Tool"] as const;

function SitesInner() {
  const { data, isLoading } = trpc.portal.listSites.useQuery();
  const utils = trpc.useUtils();
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState({
    name: "",
    kind: "Website" as (typeof KINDS)[number],
    url: "",
    client: "",
    status: "Live" as (typeof STATUSES)[number],
    description: "",
  });

  const create = trpc.portal.createSite.useMutation({
    onSuccess: () => {
      toast.success("Site added");
      setOpen(false);
      setForm({
        name: "",
        kind: "Website",
        url: "",
        client: "",
        status: "Live",
        description: "",
      });
      utils.portal.listSites.invalidate();
    },
    onError: () => toast.error("Could not add site"),
  });

  if (isLoading) {
    return (
      <div className="flex h-64 items-center justify-center">
        <Loader2 className="h-6 w-6 animate-spin text-orange-400" />
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-6xl space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-extrabold tracking-tight">
            Sites &amp; Apps
          </h1>
          <p className="mt-1 text-sm text-muted-foreground">
            The full BBP portfolio of websites and web apps.
          </p>
        </div>
        <Button
          onClick={() => setOpen(true)}
          className="bg-orange-500 hover:bg-orange-600"
        >
          <Plus className="mr-1.5 h-4 w-4" /> Add Site
        </Button>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {(data ?? []).length === 0 && (
          <p className="text-sm text-muted-foreground">No sites yet.</p>
        )}
        {(data ?? []).map((s) => (
          <Card key={s.id} className="flex flex-col">
            <CardContent className="flex flex-1 flex-col gap-3 p-5">
              <div className="flex items-start justify-between gap-2">
                <div className="flex items-center gap-2">
                  <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-orange-500/15 text-orange-400">
                    <Globe className="h-4 w-4" />
                  </div>
                  <div>
                    <div className="font-semibold leading-tight">{s.name}</div>
                    <div className="text-xs text-muted-foreground">
                      {s.kind}
                      {s.client ? ` · ${s.client}` : ""}
                    </div>
                  </div>
                </div>
                <Badge
                  variant="outline"
                  className={STATUS_COLOR[s.status] ?? ""}
                >
                  {s.status}
                </Badge>
              </div>

              {s.description && (
                <p className="text-sm text-muted-foreground">{s.description}</p>
              )}
              {s.stack && (
                <span className="text-[11px] text-muted-foreground/70">
                  {s.stack}
                </span>
              )}

              <div className="mt-auto flex flex-wrap gap-2 pt-2">
                {s.url && (
                  <a
                    href={s.url}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 rounded-md border border-white/15 bg-white/5 px-2.5 py-1 text-xs hover:bg-white/10"
                  >
                    <ExternalLink className="h-3 w-3" /> Visit
                  </a>
                )}
                {s.adminUrl && (
                  <a
                    href={s.adminUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 rounded-md border border-white/15 bg-white/5 px-2.5 py-1 text-xs hover:bg-white/10"
                  >
                    <Settings className="h-3 w-3" /> Admin
                  </a>
                )}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Add Site / App</DialogTitle>
          </DialogHeader>
          <div className="space-y-3">
            <div>
              <Label>Name</Label>
              <Input
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                placeholder="e.g. GPS365"
                className="mt-1"
              />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <Label>Kind</Label>
                <Select
                  value={form.kind}
                  onValueChange={(v) =>
                    setForm({ ...form, kind: v as (typeof KINDS)[number] })
                  }
                >
                  <SelectTrigger className="mt-1">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {KINDS.map((k) => (
                      <SelectItem key={k} value={k}>
                        {k}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label>Status</Label>
                <Select
                  value={form.status}
                  onValueChange={(v) =>
                    setForm({
                      ...form,
                      status: v as (typeof STATUSES)[number],
                    })
                  }
                >
                  <SelectTrigger className="mt-1">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {STATUSES.map((k) => (
                      <SelectItem key={k} value={k}>
                        {k}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div>
              <Label>URL</Label>
              <Input
                value={form.url}
                onChange={(e) => setForm({ ...form, url: e.target.value })}
                placeholder="https://…"
                className="mt-1"
              />
            </div>
            <div>
              <Label>Client / Owner</Label>
              <Input
                value={form.client}
                onChange={(e) => setForm({ ...form, client: e.target.value })}
                className="mt-1"
              />
            </div>
            <div>
              <Label>Description</Label>
              <Textarea
                value={form.description}
                onChange={(e) =>
                  setForm({ ...form, description: e.target.value })
                }
                className="mt-1"
              />
            </div>
            <Button
              disabled={!form.name.trim() || create.isPending}
              onClick={() =>
                create.mutate({
                  name: form.name.trim(),
                  kind: form.kind,
                  url: form.url.trim() || undefined,
                  client: form.client.trim() || undefined,
                  status: form.status,
                  description: form.description.trim() || undefined,
                })
              }
              className="w-full bg-orange-500 hover:bg-orange-600"
            >
              {create.isPending ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                "Add Site"
              )}
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}

export default function PortalSites() {
  return (
    <PortalLayout>
      <SitesInner />
    </PortalLayout>
  );
}
