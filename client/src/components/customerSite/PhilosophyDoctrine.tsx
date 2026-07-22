import { Target, Layers, Zap, Users, FileText, Phone } from "lucide-react";
import type { Brand, Principle } from "@shared/customerSiteConfig";

const ICONS = { Target, Layers, Zap, Users, FileText, Phone } as const;

interface Props {
  brand: Brand;
  philosophy: {
    eyebrow: string;
    headlineDark: string;
    headlineHighlight: string;
    subheadline: string;
    principles: Principle[];
  };
}

export default function PhilosophyDoctrine({ brand, philosophy }: Props) {
  return (
    <section className="py-20 md:py-28 bg-white border-t border-gray-200">
      <div className="container">
        <div className="max-w-3xl mx-auto text-center mb-14">
          <div
            className="inline-block rounded-full px-4 py-1.5 mb-5 text-xs font-semibold tracking-wide"
            style={{ background: `${brand.primary}15`, color: brand.primary }}
          >
            {philosophy.eyebrow}
          </div>
          <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight mb-5">
            <span className="text-gray-900">{philosophy.headlineDark}</span>{" "}
            <span style={{ color: brand.primary }}>{philosophy.headlineHighlight}</span>
          </h2>
          <p className="text-lg text-gray-600 leading-relaxed">{philosophy.subheadline}</p>
        </div>

        <div className="grid md:grid-cols-2 gap-5 max-w-5xl mx-auto">
          {philosophy.principles.map((p, i) => {
            const Icon = ICONS[p.icon] || Target;
            return (
              <div key={i} className="rounded-2xl p-6 bg-gray-900 text-white">
                <div
                  className="w-10 h-10 rounded-lg flex items-center justify-center mb-4"
                  style={{ background: `${brand.primary}30` }}
                >
                  <Icon size={20} style={{ color: brand.primary }} />
                </div>
                <h3 className="text-lg font-bold mb-2">{p.title}</h3>
                <p className="text-sm text-gray-300 leading-relaxed">{p.body}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
