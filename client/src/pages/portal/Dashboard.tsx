/**
 * Portal Dashboard — welcome, announcements, quick stats, quick links.
 */
import { trpc } from "@/lib/trpc";
import { useLocation } from "wouter";
import PortalLayout from "@/components/PortalLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  ClipboardList,
  FolderKanban,
  Globe,
  GraduationCap,
  Loader2,
  Megaphone,
  Pin,
} from "lucide-react";

const STAGES = [
  "New Lead",
  "Contacted",
  "Intake/Scoping",
  "Build In Progress",
  "Review",
  "Live/Active",
  "Lost/Not Interested",
] as const;

function DashboardInner() {
  const [, navigate] = useLocation();
  const { data, isLoading } = trpc.portal.summary.useQuery();

  if (isLoading) {
    return (
      <div className="flex h-64 items-center justify-center">
        <Loader2 className="h-6 w-6 animate-spin text-orange-400" />
      </div>
    );
  }

  const stats = [
    {
      label: "Customers in Pipeline",
      value: data?.customerCount ?? 0,
      icon: FolderKanban,
      to: "/team/pipeline",
    },
    {
      label: "Open Assignments",
      value: data?.openAssignmentCount ?? 0,
      icon: ClipboardList,
      to: "/team/assignments",
    },
    {
      label: "Sites & Apps",
      value: data?.siteCount ?? 0,
      icon: Globe,
      to: "/team/sites",
    },
    {
      label: "Onboarding",
      value: `${data?.onboardingDone ?? 0}/${data?.onboardingTotal ?? 0}`,
      icon: GraduationCap,
      to: "/team/onboarding",
    },
  ];

  return (
    <div className="mx-auto max-w-6xl space-y-8">
      <div>
        <h1 className="text-2xl font-extrabold tracking-tight">
          Better Business Partners — People Portal
        </h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Your internal workspace: customers, assignments, resources and the BBP
          portfolio — all in one place.
        </p>
      </div>

      {/* Quick stats */}
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {stats.map((s) => (
          <button
            key={s.label}
            onClick={() => navigate(s.to)}
            className="text-left"
          >
            <Card className="transition-colors hover:border-orange-400/40">
              <CardContent className="flex items-center gap-4 p-5">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-orange-500/15 text-orange-400">
                  <s.icon className="h-5 w-5" />
                </div>
                <div>
                  <div className="text-2xl font-bold leading-none">
                    {s.value}
                  </div>
                  <div className="mt-1 text-xs text-muted-foreground">
                    {s.label}
                  </div>
                </div>
              </CardContent>
            </Card>
          </button>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Announcements */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-base">
              <Megaphone className="h-4 w-4 text-orange-400" /> Announcements
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {(data?.announcements ?? []).length === 0 && (
              <p className="text-sm text-muted-foreground">
                No announcements yet.
              </p>
            )}
            {(data?.announcements ?? []).map((a) => (
              <div
                key={a.id}
                className="rounded-xl border border-border bg-card/50 p-4"
              >
                <div className="flex items-center gap-2">
                  {a.pinned && <Pin className="h-3.5 w-3.5 text-orange-400" />}
                  <h3 className="font-semibold">{a.title}</h3>
                </div>
                <p className="mt-1 whitespace-pre-line text-sm text-muted-foreground">
                  {a.body}
                </p>
                <div className="mt-2 text-xs text-muted-foreground/70">
                  {a.author ? `${a.author} · ` : ""}
                  {a.createdAt
                    ? new Date(a.createdAt).toLocaleDateString()
                    : ""}
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* My assignments + pipeline snapshot */}
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="text-base">My Open Assignments</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              {(data?.myAssignments ?? []).length === 0 && (
                <p className="text-sm text-muted-foreground">
                  Nothing assigned to you right now.
                </p>
              )}
              {(data?.myAssignments ?? []).map((a) => (
                <button
                  key={a.id}
                  onClick={() => navigate("/team/assignments")}
                  className="flex w-full items-center justify-between rounded-lg border border-border px-3 py-2 text-left text-sm hover:border-orange-400/40"
                >
                  <span className="truncate">{a.title}</span>
                  <Badge variant="outline" className="ml-2 shrink-0">
                    {a.status}
                  </Badge>
                </button>
              ))}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-base">Pipeline Snapshot</CardTitle>
            </CardHeader>
            <CardContent className="space-y-1.5">
              {STAGES.map((stage) => (
                <div
                  key={stage}
                  className="flex items-center justify-between text-sm"
                >
                  <span className="text-muted-foreground">{stage}</span>
                  <span className="font-semibold">
                    {data?.stageCounts?.[stage] ?? 0}
                  </span>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}

export default function PortalDashboard() {
  return (
    <PortalLayout>
      <DashboardInner />
    </PortalLayout>
  );
}
