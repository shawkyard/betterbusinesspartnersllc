import { Link } from "wouter";
import { useAuth } from "@/_core/hooks/useAuth";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Globe, Users, BarChart3, ArrowRight, Link2, LogOut } from "lucide-react";
import { Button } from "@/components/ui/button";

const ADMIN_PAGES = [
  {
    label: "Referral Partners",
    href: "/admin/partners",
    icon: Users,
    description: "Manage the 10,000-partner referral program: add partners, bulk-import CSV, resolve attribution conflicts, track Stripe Connect onboarding status.",
  },
  {
    label: "Site Builder",
    href: "/admin/site-builder",
    icon: Globe,
    description: "Configure and publish client sites built from the audience-page template system.",
  },
  {
    label: "TikTok Campaign Links",
    href: "/admin/campaigns",
    icon: Link2,
    description: "Create clean branded short links for every TikTok video: /go/{slug} → landing page, /dl/{slug} → video download. Tracks clicks and downloads per video.",
  },
  {
    label: "Commissions Dashboard",
    href: "/commissions/dashboard",
    icon: BarChart3,
    description: "Track sales-team commissions, pending payouts, and historical performance.",
  },
];

export default function AdminIndex() {
  const { user, loading, logout } = useAuth();

  if (loading) {
    return (
      <div className="min-h-screen bg-[#080810] flex items-center justify-center text-white/60">
        Loading…
      </div>
    );
  }

  if (!user || user.role !== "admin") {
    return (
      <div className="min-h-screen bg-[#080810] flex items-center justify-center px-6">
        <Card className="max-w-md w-full bg-white/5 border-white/10 text-white">
          <CardHeader>
            <CardTitle>Admin access required</CardTitle>
            <CardDescription className="text-white/60">
              Sign in with your team account to access this area.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Link href="/team-login">
              <Button className="w-full bg-orange-500 hover:bg-orange-600">Go to Team Login</Button>
            </Link>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#080810] text-white">
      <div className="mx-auto max-w-5xl px-6 py-16">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
          <div>
            <h1 className="text-4xl font-extrabold">Admin</h1>
            <p className="mt-2 text-white/60">
              Signed in as <span className="text-white">{user.name || "team member"}</span> · operational tools for running the platform.
            </p>
          </div>
          <Button
            variant="outline"
            onClick={logout}
            className="border-white/15 bg-white/5 text-white hover:bg-white/10"
          >
            <LogOut className="mr-2 h-4 w-4" /> Sign Out
          </Button>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          {ADMIN_PAGES.map(page => {
            const Icon = page.icon;
            return (
              <Link key={page.href} href={page.href} className="block">
                <Card className="h-full bg-white/5 border-white/10 hover:bg-white/10 hover:border-orange-500/40 transition-colors text-white">
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <Icon className="h-7 w-7 text-orange-400" />
                      <ArrowRight className="h-5 w-5 text-white/40" />
                    </div>
                    <CardTitle className="mt-3">{page.label}</CardTitle>
                    <CardDescription className="text-white/55">
                      {page.description}
                    </CardDescription>
                  </CardHeader>
                </Card>
              </Link>
            );
          })}
        </div>
      </div>
    </div>
  );
}
