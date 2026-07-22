/**
 * /demo/:slug — renders any registered customer config through the
 * CustomerSite template engine. Lets prospects see EXACTLY what
 * they'd get for their own business.
 */
import { useParams } from "wouter";
import { Loader2 } from "lucide-react";
import CustomerSite from "@/components/customerSite/CustomerSite";
import { mauriceBurgersConfig } from "@/configs/mauriceBurgers.config";
import { acmeMortgageConfig } from "@/configs/acmeMortgage.config";
import type { CustomerSiteConfig } from "@shared/customerSiteConfig";
import { trpc } from "@/lib/trpc";

const REGISTRY: Record<string, CustomerSiteConfig> = {
  "maurice-burgers": mauriceBurgersConfig,
  "acme-mortgage": acmeMortgageConfig,
};

export default function DemoCustomerSite() {
  const params = useParams();
  const slug = (params as { slug?: string }).slug || "";

  // Live preview path: /demo/_preview/:token — fetched from server in-memory store
  if (slug === "_preview") {
    return <PreviewByToken />;
  }

  const config = REGISTRY[slug];

  if (!config) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50 p-8 text-center">
        <h1 className="text-3xl font-bold text-gray-900 mb-3">Demo not found</h1>
        <p className="text-gray-600 mb-6">
          Available demos:&nbsp;
          {Object.keys(REGISTRY).map((s, i, a) => (
            <span key={s}>
              <a className="underline text-blue-600" href={`/demo/${s}`}>{s}</a>
              {i < a.length - 1 ? ", " : ""}
            </span>
          ))}
        </p>
        <a href="/" className="text-sm text-gray-500 underline">← Home</a>
      </div>
    );
  }

  return <CustomerSite config={config} />;
}


function PreviewByToken() {
  // Read the token segment manually since wouter's :slug captured "_preview"
  // The next segment is at window.location.pathname tail.
  const path = typeof window !== "undefined" ? window.location.pathname : "";
  const m = path.match(/^\/demo\/_preview\/([^/]+)/);
  const token = m?.[1] || "";

  const { data, isLoading, isError } = trpc.siteBuilder.getPreview.useQuery(
    { token },
    { enabled: !!token, retry: 1 }
  );

  if (!token) {
    return (
      <div className="min-h-screen flex items-center justify-center text-gray-600">
        Missing preview token.
      </div>
    );
  }

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 className="animate-spin text-orange-600" size={32} />
      </div>
    );
  }

  if (isError || !data) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50 p-8 text-center">
        <div>
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Preview not found</h2>
          <p className="text-gray-600 mb-4">
            Previews are kept in memory and clear when the server restarts.
            Generate a new one in the Site Builder.
          </p>
          <a href="/admin/site-builder" className="text-orange-600 underline">
            ← Site Builder
          </a>
        </div>
      </div>
    );
  }

  return <CustomerSite config={data as CustomerSiteConfig} />;
}
