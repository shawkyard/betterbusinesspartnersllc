/**
 * Portal Onboarding — the current user's personal onboarding checklist.
 */
import { trpc } from "@/lib/trpc";
import PortalLayout from "@/components/PortalLayout";
import { Card, CardContent } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Progress } from "@/components/ui/progress";
import { CheckCircle2, Loader2 } from "lucide-react";

function OnboardingInner() {
  const { data, isLoading } = trpc.portal.myOnboarding.useQuery();
  const utils = trpc.useUtils();

  const setDone = trpc.portal.setOnboardingDone.useMutation({
    onMutate: async ({ id, done }) => {
      await utils.portal.myOnboarding.cancel();
      const prev = utils.portal.myOnboarding.getData();
      utils.portal.myOnboarding.setData(undefined, (old) =>
        (old ?? []).map((o) => (o.id === id ? { ...o, done } : o)),
      );
      return { prev };
    },
    onError: (_e, _v, ctx) => {
      if (ctx?.prev) utils.portal.myOnboarding.setData(undefined, ctx.prev);
    },
    onSettled: () => {
      utils.portal.myOnboarding.invalidate();
      utils.portal.summary.invalidate();
    },
  });

  if (isLoading) {
    return (
      <div className="flex h-64 items-center justify-center">
        <Loader2 className="h-6 w-6 animate-spin text-orange-400" />
      </div>
    );
  }

  const items = data ?? [];
  const done = items.filter((i) => i.done).length;
  const pct = items.length ? Math.round((done / items.length) * 100) : 0;

  return (
    <div className="mx-auto max-w-2xl space-y-6">
      <div>
        <h1 className="text-2xl font-extrabold tracking-tight">Onboarding</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Your personal getting-started checklist.
        </p>
      </div>

      <Card>
        <CardContent className="p-5">
          <div className="mb-2 flex items-center justify-between text-sm">
            <span className="font-medium">
              {done} of {items.length} complete
            </span>
            <span className="text-muted-foreground">{pct}%</span>
          </div>
          <Progress value={pct} />
          {pct === 100 && items.length > 0 && (
            <div className="mt-3 flex items-center gap-2 text-sm text-emerald-400">
              <CheckCircle2 className="h-4 w-4" /> All done — welcome aboard!
            </div>
          )}
        </CardContent>
      </Card>

      <div className="space-y-2">
        {items.length === 0 && (
          <p className="text-sm text-muted-foreground">
            No onboarding items assigned.
          </p>
        )}
        {items.map((o) => (
          <Card key={o.id}>
            <CardContent className="flex items-center gap-3 p-4">
              <Checkbox
                checked={o.done}
                onCheckedChange={(v) =>
                  setDone.mutate({ id: o.id, done: Boolean(v) })
                }
              />
              <span
                className={`text-sm ${o.done ? "text-muted-foreground line-through" : ""}`}
              >
                {o.label}
              </span>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}

export default function PortalOnboarding() {
  return (
    <PortalLayout>
      <OnboardingInner />
    </PortalLayout>
  );
}
