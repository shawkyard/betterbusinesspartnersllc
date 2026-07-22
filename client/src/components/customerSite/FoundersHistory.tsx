import type { Brand, FounderEntry } from "@shared/customerSiteConfig";

interface Props {
  brand: Brand;
  story: {
    eyebrow: string;
    headlineDark: string;
    headlineHighlight: string;
    leadParagraph: string;
    timeline: FounderEntry[];
    closingParagraph: string;
  };
}

export default function FoundersHistory({ brand, story }: Props) {
  return (
    <section className="py-20 md:py-28 bg-gray-50 border-t border-gray-200">
      <div className="container max-w-4xl">
        <div className="text-center mb-14">
          <div
            className="inline-block rounded-full px-4 py-1.5 mb-5 text-xs font-semibold tracking-wide"
            style={{ background: `${brand.primary}15`, color: brand.primary }}
          >
            {story.eyebrow}
          </div>
          <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight mb-5">
            <span className="text-gray-900">{story.headlineDark}</span>{" "}
            <span style={{ color: brand.primary }}>{story.headlineHighlight}</span>
          </h2>
          <p className="text-lg text-gray-700 leading-relaxed max-w-2xl mx-auto">
            {story.leadParagraph}
          </p>
        </div>

        <div className="space-y-5 mb-12">
          {story.timeline.map((entry, i) => (
            <div
              key={i}
              className="flex gap-5 items-start bg-white rounded-2xl border border-gray-200 p-6"
            >
              <div
                className="flex-shrink-0 rounded-lg px-3 py-1.5 text-xs font-bold"
                style={{ background: brand.primary, color: "#fff" }}
              >
                {entry.year}
              </div>
              <div>
                <div className="font-bold text-gray-900 mb-1">{entry.title}</div>
                <div className="text-sm text-gray-600 leading-relaxed">{entry.body}</div>
              </div>
            </div>
          ))}
        </div>

        <p className="text-center text-base text-gray-700 leading-relaxed max-w-2xl mx-auto">
          {story.closingParagraph}
        </p>
      </div>
    </section>
  );
}
