/**
 * Step 9: Public Hub Page Viewer — /hub/[slug]/[audience]
 * Renders the AI-generated HTML landing page for a specific audience
 */
import { useRoute } from "wouter";
import { trpc } from "@/lib/trpc";
import { Loader2, Globe } from "lucide-react";

export default function HubPublicPage() {
  const [, params] = useRoute("/hub/:slug/:audience");
  const slug = params?.slug || "";
  const audience = params?.audience || "";

  const { data, isLoading } = trpc.hub.getPublicPage.useQuery(
    { orderSlug: slug, audienceSlug: audience },
    { enabled: !!slug && !!audience }
  );

  if (isLoading) return (
    <div style={{ background: "#080810", minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <Loader2 size={32} style={{ color: "#F97316", animation: "spin 1s linear infinite" }} />
      <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
    </div>
  );

  if (!data?.page?.pageHtml) return (
    <div style={{ background: "#080810", minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
      <div style={{ textAlign: "center" }}>
        <Globe size={40} style={{ color: "rgba(255,255,255,0.2)", marginBottom: "16px" }} />
        <div style={{ color: "white", fontWeight: 700, fontSize: "20px" }}>Page Not Available</div>
        <div style={{ color: "rgba(255,255,255,0.4)", fontSize: "14px", marginTop: "8px" }}>This page is not yet published.</div>
      </div>
    </div>
  );

  // Render the full HTML page directly
  return (
    <div
      dangerouslySetInnerHTML={{ __html: data.page.pageHtml! }}
      style={{ minHeight: "100vh" }}
    />
  );
}
