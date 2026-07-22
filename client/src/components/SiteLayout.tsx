/**
 * SiteLayout — single source of truth for site chrome (Navbar + Footer).
 *
 * Wraps every route via App.tsx so navigation is consistent across the entire
 * site. A small allow-list of "no-chrome" route prefixes (admin, embeds,
 * partner cards, hub demo flow, checkout, partner self-serve, etc.) opt out
 * because they have their own bespoke chrome or are full-bleed experiences.
 */
import { useLocation } from "wouter";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

/** Route prefixes that should NOT receive the global Navbar/Footer. */
const NO_CHROME_PREFIXES: ReadonlyArray<string> = [
  "/admin",
  "/team", // BBP internal people portal (exact match — own full-bleed shell)
  "/team/", // BBP internal people portal subroutes
  "/team-login",
  "/login",
  "/go/",
  "/dl/",
  "/p/", // partner e-business cards
  "/s/", // prospect-facing collateral share pages — own full-bleed chrome
  "/refer/join", // partner self-serve has its own minimal chrome
  "/hub-demo",
  "/hub-admin",
  "/hub/", // public hub pages have their own layout
  "/sites/", // user-published sites render in their own shell
  "/demo/", // customer demo sites are full-bleed
  "/sample-page/", // standalone sample previews
  "/agent-page/",
  "/checkout/", // Stripe redirect landings - keep clean
  "/audience-revenue-system-preview", // Version C staging — own chrome (exact match)
  "/audience-revenue-system-preview/", // Version C staging subroutes (examples/, etc.)
  "/audience-revenue-partners-preview", // Version C partner staging — own chrome (exact match)
  "/audience-revenue-partners-preview/", // Version C partner staging subroutes
  "/tiktok-audience-revenue-engine", // 24-hour TikTok blowout funnel — own full-bleed chrome
  "/audience-revenue-engine-welcome", // post-checkout welcome page — own full-bleed chrome
];

function isNoChromeRoute(pathname: string): boolean {
  return NO_CHROME_PREFIXES.some((prefix) =>
    prefix.endsWith("/") ? pathname.startsWith(prefix) : pathname === prefix
  );
}

interface SiteLayoutProps {
  children: React.ReactNode;
}

export default function SiteLayout({ children }: SiteLayoutProps) {
  const [location] = useLocation();
  const noChrome = isNoChromeRoute(location);

  if (noChrome) {
    return <>{children}</>;
  }

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1">{children}</main>
      <Footer />
    </div>
  );
}
