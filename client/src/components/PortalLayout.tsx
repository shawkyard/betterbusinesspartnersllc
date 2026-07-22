/**
 * PortalLayout — dedicated shell for the BBP Internal People Portal (/team/*).
 *
 * This is intentionally separate from the shared DashboardLayout (which uses
 * Manus OAuth). The people portal is gated by the custom team
 * username/password session: if there is no signed-in user we bounce to
 * /team-login (NOT the Manus OAuth login flow).
 *
 * Sign out posts to /api/team/logout (clears the session cookie) then sends the
 * user back to /team-login.
 */
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarInset,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
  SidebarTrigger,
  useSidebar,
} from "@/components/ui/sidebar";
import { useAuth } from "@/_core/hooks/useAuth";
import { useIsMobile } from "@/hooks/useMobile";
import {
  BarChart3,
  ClipboardList,
  Contact,
  DollarSign,
  FolderKanban,
  Globe,
  GraduationCap,
  History,
  LayoutDashboard,
  Library,
  Loader2,
  LogOut,
  Megaphone,
  PanelLeft,
  Sparkles,
  Upload,
  Users,
} from "lucide-react";
import { useEffect } from "react";
import { useLocation } from "wouter";
import { Button } from "./ui/button";

export const PORTAL_MENU = [
  { icon: LayoutDashboard, label: "Dashboard", path: "/team" },
  { icon: DollarSign, label: "Master Pricing", path: "/team/pricing" },
  { icon: Sparkles, label: "Create Sales Kit", path: "/team/kit" },
  { icon: History, label: "Sales Kit History", path: "/team/kits" },
  { icon: Contact, label: "CRM", path: "/team/crm" },
  { icon: Library, label: "Collateral Library", path: "/team/collateral" },
  { icon: FolderKanban, label: "Pipeline", path: "/team/pipeline" },
  { icon: Globe, label: "Sites & Apps", path: "/team/sites" },
  { icon: Megaphone, label: "Campaigns", path: "/team/campaigns" },
  { icon: BarChart3, label: "Sales Reps", path: "/team/reps" },
  { icon: ClipboardList, label: "Assignments", path: "/team/assignments" },
  { icon: Library, label: "Resources", path: "/team/resources" },
  { icon: Upload, label: "Submit Work", path: "/team/submit" },
  { icon: Users, label: "Directory", path: "/team/directory" },
  { icon: GraduationCap, label: "Onboarding", path: "/team/onboarding" },
] as const;

export default function PortalLayout({ children }: { children: React.ReactNode }) {
  const { loading, user } = useAuth();
  const [, navigate] = useLocation();

  // Not signed in → send to the team login page (not Manus OAuth).
  useEffect(() => {
    if (!loading && !user) {
      navigate("/team-login");
    }
  }, [loading, user, navigate]);

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#080810] text-white">
        <Loader2 className="h-6 w-6 animate-spin text-orange-400" />
      </div>
    );
  }

  if (!user) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center gap-4 bg-[#080810] px-6 text-white">
        <h1 className="text-xl font-semibold">Sign in to continue</h1>
        <p className="max-w-sm text-center text-sm text-white/50">
          The BBP People Portal requires a team login.
        </p>
        <Button
          onClick={() => navigate("/team-login")}
          className="bg-orange-500 hover:bg-orange-600"
        >
          Go to Team Login
        </Button>
      </div>
    );
  }

  return (
    <SidebarProvider>
      <PortalLayoutContent user={user}>{children}</PortalLayoutContent>
    </SidebarProvider>
  );
}

function PortalLayoutContent({
  children,
  user,
}: {
  children: React.ReactNode;
  user: { name?: string | null; email?: string | null };
}) {
  const [location, navigate] = useLocation();
  const { state, toggleSidebar } = useSidebar();
  const isCollapsed = state === "collapsed";
  const isMobile = useIsMobile();
  const activeItem = PORTAL_MENU.find((i) => i.path === location);

  async function handleSignOut() {
    try {
      await fetch("/api/team/logout", { method: "POST", credentials: "include" });
    } catch {
      /* ignore network errors — we still bounce to login */
    }
    window.location.href = "/team-login";
  }

  const initial = (user?.name?.charAt(0) || "B").toUpperCase();

  return (
    <>
      <Sidebar collapsible="icon" className="border-r border-white/10">
        <SidebarHeader className="h-16 justify-center">
          <div className="flex w-full items-center gap-3 px-2">
            <button
              onClick={toggleSidebar}
              className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg transition-colors hover:bg-accent focus:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              aria-label="Toggle navigation"
            >
              <PanelLeft className="h-4 w-4 text-muted-foreground" />
            </button>
            {!isCollapsed && (
              <div className="flex min-w-0 flex-col leading-tight">
                <span className="truncate text-sm font-extrabold tracking-tight">
                  BBP Internal Portal
                </span>
                <span className="truncate text-[11px] text-muted-foreground">
                  Better Business Partners LLC
                </span>
              </div>
            )}
          </div>
        </SidebarHeader>

        <SidebarContent className="gap-0">
          <SidebarMenu className="px-2 py-1">
            {PORTAL_MENU.map((item) => {
              const isActive = location === item.path;
              return (
                <SidebarMenuItem key={item.path}>
                  <SidebarMenuButton
                    isActive={isActive}
                    onClick={() => navigate(item.path)}
                    tooltip={item.label}
                    className="h-10 font-normal transition-all"
                  >
                    <item.icon
                      className={`h-4 w-4 ${isActive ? "text-orange-400" : ""}`}
                    />
                    <span>{item.label}</span>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              );
            })}
          </SidebarMenu>
        </SidebarContent>

        <SidebarFooter className="p-3">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <button className="flex w-full items-center gap-3 rounded-lg px-1 py-1 text-left transition-colors hover:bg-accent/50 focus:outline-none focus-visible:ring-2 focus-visible:ring-ring group-data-[collapsible=icon]:justify-center">
                <Avatar className="h-9 w-9 shrink-0 border">
                  <AvatarFallback className="bg-orange-500/20 text-xs font-medium text-orange-300">
                    {initial}
                  </AvatarFallback>
                </Avatar>
                <div className="min-w-0 flex-1 group-data-[collapsible=icon]:hidden">
                  <p className="truncate text-sm font-medium leading-none">
                    {user?.name || "Team member"}
                  </p>
                  <p className="mt-1.5 truncate text-xs text-muted-foreground">
                    Full access
                  </p>
                </div>
              </button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-48">
              <DropdownMenuItem
                onClick={handleSignOut}
                className="cursor-pointer text-destructive focus:text-destructive"
              >
                <LogOut className="mr-2 h-4 w-4" />
                <span>Sign out</span>
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </SidebarFooter>
      </Sidebar>

      <SidebarInset>
        {isMobile && (
          <div className="sticky top-0 z-40 flex h-14 items-center justify-between border-b bg-background/95 px-2 backdrop-blur supports-[backdrop-filter]:backdrop-blur">
            <div className="flex items-center gap-2">
              <SidebarTrigger className="h-9 w-9 rounded-lg bg-background" />
              <span className="tracking-tight text-foreground">
                {activeItem?.label ?? "Portal"}
              </span>
            </div>
          </div>
        )}
        <main className="flex-1 p-4 md:p-6">{children}</main>
      </SidebarInset>
    </>
  );
}
