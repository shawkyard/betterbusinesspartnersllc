/**
 * Public Portfolio (/portfolio)
 *
 * Showcases only collateral assets Scott has flagged publicVisible. Internal
 * notes / pricing / recommendations are never sent to the client (the
 * publicPortfolio procedure strips them server-side). Short-layer only: name,
 * one-sentence summary, capability tags, and a link to the live asset.
 */
import { useMemo, useState } from "react";
import { trpc } from "@/lib/trpc";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Loader2, ExternalLink, Search, Globe, Star } from "lucide-react";

const ALL = "__all__";

export default function Portfolio() {
  const [search, setSearch] = useState("");
  const [industry, setIndustry] = useState(ALL);

  const filters = useMemo(
    () => ({ search: search.trim() || undefined, industry: industry === ALL ? undefined : industry }),
    [search, industry],
  );

  const list = trpc.salescrm.publicPortfolio.useQuery(filters);
  const rows = list.data ?? [];

  const industries = useMemo(
    () => Array.from(new Set(rows.map(r => r.industry).filter(Boolean) as string[])).sort(),
    [rows],
  );

  return (
    <div className="min-h-screen bg-[#080810] text-white">
      <Navbar />
      <main className="container pt-28 pb-20">
        <div className="mx-auto max-w-3xl text-center">
          <Badge className="mb-4 bg-orange-500/15 text-orange-300">Our Work</Badge>
          <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl">
            Websites, web apps & AI builds we've shipped
          </h1>
          <p className="mt-4 text-lg text-white/60">
            A living portfolio of revenue-focused sites and tools. Explore the live builds, then imagine what we'd create for you.
          </p>
        </div>

        {/* Filters */}
        <div className="mx-auto mt-10 flex max-w-2xl flex-col gap-3 sm:flex-row">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-white/40" />
            <Input
              placeholder="Search the portfolio…"
              value={search}
              onChange={e => setSearch(e.target.value)}
              className="border-white/10 bg-white/5 pl-9"
            />
          </div>
          <Select value={industry} onValueChange={setIndustry}>
            <SelectTrigger className="w-full border-white/10 bg-white/5 sm:w-56"><SelectValue placeholder="Industry" /></SelectTrigger>
            <SelectContent>
              <SelectItem value={ALL}>All industries</SelectItem>
              {industries.map(i => <SelectItem key={i} value={i}>{i}</SelectItem>)}
            </SelectContent>
          </Select>
        </div>

        {/* Grid */}
        <div className="mt-10">
          {list.isLoading ? (
            <div className="flex justify-center py-20"><Loader2 className="h-6 w-6 animate-spin text-orange-400" /></div>
          ) : rows.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-white/10 py-20 text-center text-white/50">
              Portfolio coming soon — check back shortly.
            </div>
          ) : (
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {rows.map(r => {
                const card = (
                  <div className="group h-full overflow-hidden rounded-2xl border border-white/10 bg-white/[0.02] transition-all hover:-translate-y-1 hover:border-orange-500/40">
                    <div className="relative aspect-video overflow-hidden bg-white/5">
                      {r.screenshotUrl ? (
                        <img src={r.screenshotUrl} alt={r.name} className="h-full w-full object-cover transition-transform group-hover:scale-105" />
                      ) : (
                        <div className="flex h-full w-full items-center justify-center text-white/30"><Globe className="h-8 w-8" /></div>
                      )}
                      {r.featured && (
                        <div className="absolute left-3 top-3 flex items-center gap-1 rounded-md bg-orange-500/90 px-2 py-0.5 text-[10px] font-bold uppercase">
                          <Star className="h-3 w-3" /> Featured
                        </div>
                      )}
                    </div>
                    <div className="space-y-2 p-5">
                      <div className="flex items-center justify-between gap-2">
                        <h3 className="truncate font-bold">{r.name}</h3>
                        {r.primaryUrl && <ExternalLink className="h-4 w-4 shrink-0 text-white/40 group-hover:text-orange-400" />}
                      </div>
                      <p className="line-clamp-2 text-sm text-white/55">{r.shortSummary || "—"}</p>
                      <div className="flex flex-wrap gap-1 pt-1">
                        {r.industry && <Badge variant="secondary" className="text-[10px]">{r.industry}</Badge>}
                        {(r.capabilityTags ?? []).slice(0, 3).map(t => (
                          <Badge key={t} variant="outline" className="border-white/15 text-[10px]">{t}</Badge>
                        ))}
                      </div>
                    </div>
                  </div>
                );
                return r.primaryUrl ? (
                  <a key={r.id} href={r.primaryUrl} target="_blank" rel="noreferrer" className="block">{card}</a>
                ) : (
                  <div key={r.id}>{card}</div>
                );
              })}
            </div>
          )}
        </div>
      </main>
      <Footer />
    </div>
  );
}
