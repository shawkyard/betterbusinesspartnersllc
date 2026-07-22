/**
 * Portal Pipeline — Kanban board showing where every customer is in the
 * build process. 7 stages, drag-free move via a per-card dropdown.
 */
import { useMemo } from "react";
import { trpc } from "@/lib/trpc";
import PortalLayout from "@/components/PortalLayout";
import { Card, CardContent } from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Loader2, Mail, Phone, Building2 } from "lucide-react";
import { toast } from "sonner";

const STAGES = [
  "New Lead",
  "Contacted",
  "Intake/Scoping",
  "Build In Progress",
  "Review",
  "Live/Active",
  "Lost/Not Interested",
] as const;
type Stage = (typeof STAGES)[number];

const STAGE_ACCENT: Record<Stage, string> = {
  "New Lead": "border-t-sky-400/70",
  Contacted: "border-t-indigo-400/70",
  "Intake/Scoping": "border-t-violet-400/70",
  "Build In Progress": "border-t-amber-400/70",
  Review: "border-t-orange-400/70",
  "Live/Active": "border-t-emerald-400/70",
  "Lost/Not Interested": "border-t-rose-400/70",
};

function PipelineInner() {
  const { data, isLoading } = trpc.portal.pipeline.useQuery();
  const utils = trpc.useUtils();
  const setStage = trpc.portal.setStage.useMutation({
    onMutate: async ({ id, stage }) => {
      await utils.portal.pipeline.cancel();
      const prev = utils.portal.pipeline.getData();
      utils.portal.pipeline.setData(undefined, (old) =>
        (old ?? []).map((c) => (c.id === id ? { ...c, pipelineStage: stage } : c)),
      );
      return { prev };
    },
    onError: (_e, _v, ctx) => {
      if (ctx?.prev) utils.portal.pipeline.setData(undefined, ctx.prev);
      toast.error("Could not move card");
    },
    onSuccess: () => toast.success("Pipeline updated"),
    onSettled: () => utils.portal.pipeline.invalidate(),
  });

  const grouped = useMemo(() => {
    const map: Record<string, NonNullable<typeof data>> = {};
    for (const s of STAGES) map[s] = [];
    for (const c of data ?? []) {
      const stage = (c.pipelineStage as Stage) ?? "New Lead";
      (map[stage] ??= []).push(c);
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

  return (
    <div className="space-y-5">
      <div>
        <h1 className="text-2xl font-extrabold tracking-tight">
          Customer Pipeline
        </h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Where every new customer is in the process. Move a card with the
          stage selector.
        </p>
      </div>

      <div className="flex gap-4 overflow-x-auto pb-4">
        {STAGES.map((stage) => {
          const cards = grouped[stage] ?? [];
          return (
            <div key={stage} className="w-72 shrink-0">
              <div className="mb-2 flex items-center justify-between px-1">
                <h2 className="text-sm font-semibold">{stage}</h2>
                <span className="rounded-full bg-white/10 px-2 py-0.5 text-xs text-muted-foreground">
                  {cards.length}
                </span>
              </div>
              <div className="space-y-3">
                {cards.length === 0 && (
                  <div className="rounded-xl border border-dashed border-border/60 p-4 text-center text-xs text-muted-foreground">
                    Empty
                  </div>
                )}
                {cards.map((c) => (
                  <Card
                    key={c.id}
                    className={`border-t-2 ${STAGE_ACCENT[stage]}`}
                  >
                    <CardContent className="space-y-2 p-4">
                      <div className="font-semibold leading-tight">
                        {c.name}
                      </div>
                      {c.business && (
                        <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                          <Building2 className="h-3 w-3" /> {c.business}
                        </div>
                      )}
                      {c.email && (
                        <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                          <Mail className="h-3 w-3" /> {c.email}
                        </div>
                      )}
                      {c.phone && (
                        <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                          <Phone className="h-3 w-3" /> {c.phone}
                        </div>
                      )}
                      {c.industry && (
                        <span className="inline-block rounded-md bg-white/5 px-2 py-0.5 text-[11px] text-muted-foreground">
                          {c.industry}
                        </span>
                      )}
                      <Select
                        value={stage}
                        onValueChange={(v) =>
                          setStage.mutate({ id: c.id, stage: v as Stage })
                        }
                      >
                        <SelectTrigger className="mt-1 h-8 text-xs">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          {STAGES.map((s) => (
                            <SelectItem key={s} value={s} className="text-xs">
                              {s}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default function PortalPipeline() {
  return (
    <PortalLayout>
      <PipelineInner />
    </PortalLayout>
  );
}
