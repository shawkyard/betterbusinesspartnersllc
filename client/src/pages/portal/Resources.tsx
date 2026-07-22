/**
 * Portal Resources — shared docs, SOPs, templates and links for the team,
 * grouped by category. Team members can add a resource.
 */
import { useMemo, useState } from "react";
import { trpc } from "@/lib/trpc";
import PortalLayout from "@/components/PortalLayout";
import { Card, CardContent } from "@/components/ui/card";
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
import { ExternalLink, FileText, Loader2, Plus } from "lucide-react";
import { toast } from "sonner";

function ResourcesInner() {
  const { data, isLoading } = trpc.portal.listResources.useQuery();
  const utils = trpc.useUtils();
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState({
    title: "",
    category: "General",
    url: "",
    description: "",
  });

  const create = trpc.portal.createResource.useMutation({
    onSuccess: () => {
      toast.success("Resource added");
      setOpen(false);
      setForm({ title: "", category: "General", url: "", description: "" });
      utils.portal.listResources.invalidate();
    },
    onError: () => toast.error("Could not add resource"),
  });

  const grouped = useMemo(() => {
    const map: Record<string, NonNullable<typeof data>> = {};
    for (const r of data ?? []) {
      (map[r.category] ??= []).push(r);
    }
    return map;
  }, [data]);

  if (isLoading) {
    return (
      <div className="flex h-64 items-center justify-center">
        <Loader2 className="h-6 w-6 animate-spin text-orange-400" />
      </div>
    );
  }

  const categories = Object.keys(grouped).sort();

  return (
    <div className="mx-auto max-w-5xl space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-extrabold tracking-tight">Resources</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            SOPs, templates, brand assets and key links for the team.
          </p>
        </div>
        <Button
          onClick={() => setOpen(true)}
          className="bg-orange-500 hover:bg-orange-600"
        >
          <Plus className="mr-1.5 h-4 w-4" /> Add Resource
        </Button>
      </div>

      {categories.length === 0 && (
        <p className="text-sm text-muted-foreground">No resources yet.</p>
      )}

      {categories.map((cat) => (
        <div key={cat}>
          <h2 className="mb-3 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
            {cat}
          </h2>
          <div className="grid gap-3 md:grid-cols-2">
            {grouped[cat].map((r) => (
              <Card key={r.id}>
                <CardContent className="flex items-start gap-3 p-4">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-orange-500/15 text-orange-400">
                    <FileText className="h-4 w-4" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="font-semibold leading-tight">{r.title}</div>
                    {r.description && (
                      <p className="mt-0.5 text-sm text-muted-foreground">
                        {r.description}
                      </p>
                    )}
                    {r.url && (
                      <a
                        href={r.url}
                        target="_blank"
                        rel="noreferrer"
                        className="mt-2 inline-flex items-center gap-1 text-xs text-orange-400 hover:underline"
                      >
                        <ExternalLink className="h-3 w-3" /> Open
                      </a>
                    )}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      ))}

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Add Resource</DialogTitle>
          </DialogHeader>
          <div className="space-y-3">
            <div>
              <Label>Title</Label>
              <Input
                value={form.title}
                onChange={(e) => setForm({ ...form, title: e.target.value })}
                className="mt-1"
              />
            </div>
            <div>
              <Label>Category</Label>
              <Input
                value={form.category}
                onChange={(e) => setForm({ ...form, category: e.target.value })}
                placeholder="e.g. SOP, Template, Brand Asset, Link"
                className="mt-1"
              />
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
              disabled={!form.title.trim() || create.isPending}
              onClick={() =>
                create.mutate({
                  title: form.title.trim(),
                  category: form.category.trim() || "General",
                  url: form.url.trim() || undefined,
                  description: form.description.trim() || undefined,
                })
              }
              className="w-full bg-orange-500 hover:bg-orange-600"
            >
              {create.isPending ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                "Add Resource"
              )}
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}

export default function PortalResources() {
  return (
    <PortalLayout>
      <ResourcesInner />
    </PortalLayout>
  );
}
