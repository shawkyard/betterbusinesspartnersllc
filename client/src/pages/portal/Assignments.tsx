/**
 * Portal Assignments — jobs/tasks for the team. List, filter (mine/all),
 * create, and change status/priority.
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
import { Loader2, Plus } from "lucide-react";
import { toast } from "sonner";

const STATUSES = [
  "Assigned",
  "In Progress",
  "Submitted",
  "Approved",
  "Blocked",
] as const;
const PRIORITIES = ["Low", "Normal", "High", "Urgent"] as const;

const STATUS_COLOR: Record<string, string> = {
  Assigned: "bg-sky-500/15 text-sky-300 border-sky-500/30",
  "In Progress": "bg-amber-500/15 text-amber-300 border-amber-500/30",
  Submitted: "bg-violet-500/15 text-violet-300 border-violet-500/30",
  Approved: "bg-emerald-500/15 text-emerald-300 border-emerald-500/30",
  Blocked: "bg-rose-500/15 text-rose-300 border-rose-500/30",
};
const PRIORITY_COLOR: Record<string, string> = {
  Low: "text-slate-400",
  Normal: "text-sky-300",
  High: "text-amber-300",
  Urgent: "text-rose-300",
};

const TEAM = [
  { username: "scott", name: "Scott Hawkyard" },
  { username: "jeff", name: "Jeff Gardner" },
  { username: "tom", name: "Tom Hawkyard" },
  { username: "alma", name: "Alma Dubon" },
  { username: "brad", name: "Brad Falagan" },
  { username: "avery", name: "Avery Fowler" },
];

function AssignmentsInner() {
  const [mineOnly, setMineOnly] = useState(false);
  const { data, isLoading } = trpc.portal.listAssignments.useQuery({ mineOnly });
  const utils = trpc.useUtils();
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState({
    title: "",
    description: "",
    assignee: "unassigned",
    priority: "Normal" as (typeof PRIORITIES)[number],
  });

  const invalidate = () => {
    utils.portal.listAssignments.invalidate();
    utils.portal.summary.invalidate();
  };

  const create = trpc.portal.createAssignment.useMutation({
    onSuccess: () => {
      toast.success("Assignment created");
      setOpen(false);
      setForm({ title: "", description: "", assignee: "unassigned", priority: "Normal" });
      invalidate();
    },
    onError: () => toast.error("Could not create assignment"),
  });

  const update = trpc.portal.updateAssignment.useMutation({
    onSuccess: () => invalidate(),
    onError: () => toast.error("Update failed"),
  });

  if (isLoading) {
    return (
      <div className="flex h-64 items-center justify-center">
        <Loader2 className="h-6 w-6 animate-spin text-orange-400" />
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-5xl space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-extrabold tracking-tight">Assignments</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Track work across the team.
          </p>
        </div>
        <Button
          onClick={() => setOpen(true)}
          className="bg-orange-500 hover:bg-orange-600"
        >
          <Plus className="mr-1.5 h-4 w-4" /> New Assignment
        </Button>
      </div>

      <div className="flex gap-2">
        <Button
          size="sm"
          variant={mineOnly ? "outline" : "default"}
          onClick={() => setMineOnly(false)}
        >
          All
        </Button>
        <Button
          size="sm"
          variant={mineOnly ? "default" : "outline"}
          onClick={() => setMineOnly(true)}
        >
          Assigned to me
        </Button>
      </div>

      <div className="space-y-3">
        {(data ?? []).length === 0 && (
          <p className="text-sm text-muted-foreground">No assignments found.</p>
        )}
        {(data ?? []).map((a) => (
          <Card key={a.id}>
            <CardContent className="flex flex-col gap-3 p-4 md:flex-row md:items-center md:justify-between">
              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  <span className={`text-xs font-semibold ${PRIORITY_COLOR[a.priority]}`}>
                    {a.priority}
                  </span>
                  <h3 className="font-semibold">{a.title}</h3>
                </div>
                {a.description && (
                  <p className="mt-0.5 text-sm text-muted-foreground">
                    {a.description}
                  </p>
                )}
                <div className="mt-1 text-xs text-muted-foreground/70">
                  {a.assigneeName ? `Assigned: ${a.assigneeName}` : "Unassigned"}
                  {a.customerName ? ` · Customer: ${a.customerName}` : ""}
                </div>
              </div>
              <div className="flex shrink-0 items-center gap-2">
                <Badge variant="outline" className={STATUS_COLOR[a.status] ?? ""}>
                  {a.status}
                </Badge>
                <Select
                  value={a.status}
                  onValueChange={(v) =>
                    update.mutate({ id: a.id, status: v as (typeof STATUSES)[number] })
                  }
                >
                  <SelectTrigger className="h-8 w-36 text-xs">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {STATUSES.map((s) => (
                      <SelectItem key={s} value={s} className="text-xs">
                        {s}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>New Assignment</DialogTitle>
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
              <Label>Description</Label>
              <Textarea
                value={form.description}
                onChange={(e) =>
                  setForm({ ...form, description: e.target.value })
                }
                className="mt-1"
              />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <Label>Assignee</Label>
                <Select
                  value={form.assignee}
                  onValueChange={(v) => setForm({ ...form, assignee: v })}
                >
                  <SelectTrigger className="mt-1">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="unassigned">Unassigned</SelectItem>
                    {TEAM.map((t) => (
                      <SelectItem key={t.username} value={t.username}>
                        {t.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label>Priority</Label>
                <Select
                  value={form.priority}
                  onValueChange={(v) =>
                    setForm({
                      ...form,
                      priority: v as (typeof PRIORITIES)[number],
                    })
                  }
                >
                  <SelectTrigger className="mt-1">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {PRIORITIES.map((p) => (
                      <SelectItem key={p} value={p}>
                        {p}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
            <Button
              disabled={!form.title.trim() || create.isPending}
              onClick={() => {
                const t = TEAM.find((x) => x.username === form.assignee);
                create.mutate({
                  title: form.title.trim(),
                  description: form.description.trim() || undefined,
                  assigneeUsername:
                    form.assignee === "unassigned" ? undefined : form.assignee,
                  assigneeName: t?.name,
                  priority: form.priority,
                });
              }}
              className="w-full bg-orange-500 hover:bg-orange-600"
            >
              {create.isPending ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                "Create"
              )}
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}

export default function PortalAssignments() {
  return (
    <PortalLayout>
      <AssignmentsInner />
    </PortalLayout>
  );
}
