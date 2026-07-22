/**
 * Industries Hub — betterbusinesspartnersllc.com/industries
 * Directory of all 37 industry-specific landing pages
 */
import { Link } from "wouter";
import { ArrowRight, CheckCircle } from "lucide-react";

const INDUSTRIES = [
  { name: "Roofing Contractors", slug: "/industries/roofing", icon: "🏠", color: "#DC2626", desc: "Storm damage leads, ROI calculators, and local SEO for roofers." },
  { name: "Electrical Contractors", slug: "/industries/electrical", icon: "⚡", color: "#F59E0B", desc: "Emergency call capture and service booking for electricians." },
  { name: "Plumbing Companies", slug: "/industries/plumbing", icon: "🔧", color: "#2563EB", desc: "24/7 emergency lead capture and online booking for plumbers." },
  { name: "HVAC Companies", slug: "/industries/hvac", icon: "❄️", color: "#0891B2", desc: "Maintenance agreements, installs, and seasonal campaigns for HVAC." },
  { name: "Solar Installation", slug: "/industries/solar", icon: "☀️", color: "#F97316", desc: "Savings calculators and qualified lead generation for solar companies." },
  { name: "Auto Dealerships", slug: "/industries/auto-dealers", icon: "🚗", color: "#1D4ED8", desc: "Test drive booking, trade-in tools, and financing leads for dealers." },
  { name: "Insurance Agencies", slug: "/industries/insurance-agency", icon: "🛡️", color: "#7C3AED", desc: "Quote request forms and local SEO for independent insurance agents." },
  { name: "Real Estate Agents", slug: "/industries/real-estate-agents", icon: "🏡", color: "#059669", desc: "Home valuation tools and seller/buyer lead generation for agents." },
  { name: "Flooring Companies", slug: "/industries/flooring", icon: "🪵", color: "#92400E", desc: "Estimate requests and project galleries for flooring contractors." },
  { name: "Landscaping & Lawn Care", slug: "/industries/landscaping", icon: "🌿", color: "#16A34A", desc: "Maintenance contracts and hardscape leads for landscapers." },
  { name: "Dental Practices", slug: "/industries/dental-practice", icon: "🦷", color: "#0284C7", desc: "Online booking, no-show reduction, and new patient acquisition." },
  { name: "Chiropractic Clinics", slug: "/industries/chiropractic", icon: "🩺", color: "#7C3AED", desc: "New patient booking and care plan acceptance for chiropractors." },
  { name: "Restaurants & Food Service", slug: "/industries/restaurant", icon: "🍽️", color: "#DC2626", desc: "Commission-free ordering, reservations, and review generation." },
  { name: "Gyms & Fitness Studios", slug: "/industries/fitness-gym", icon: "💪", color: "#EA580C", desc: "Membership signup, class booking, and trial conversion for gyms." },
  { name: "Law Firms", slug: "/industries/law-firm", icon: "⚖️", color: "#1E3A5F", desc: "Consultation booking and case value calculators for attorneys." },
  { name: "Accounting & Tax Services", slug: "/industries/accounting", icon: "💼", color: "#065F46", desc: "Year-round lead generation and bookkeeping ROI calculators for CPAs." },
  { name: "Pest Control", slug: "/industries/pest-control", icon: "🐛", color: "#78350F", desc: "Emergency capture and service agreement conversion for exterminators." },
  { name: "Window & Door Companies", slug: "/industries/windows-doors", icon: "🪟", color: "#0369A1", desc: "Energy savings calculators and estimate requests for window companies." },
  { name: "Painting Contractors", slug: "/industries/painting", icon: "🎨", color: "#9333EA", desc: "Project galleries and quote requests for residential and commercial painters." },
  { name: "General Contractors & Remodelers", slug: "/industries/general-contractors", icon: "🔨", color: "#B45309", desc: "Project cost calculators and lead pipelines for remodelers and builders." },
  // Health & Medical
  { name: "Med Spa & Aesthetics", slug: "/industries/med-spa", icon: "💆", color: "#EC4899", desc: "HIPAA-compliant consultation capture and booking automation for med spas.", badge: "HIPAA" },
  { name: "Physical Therapy & Rehab", slug: "/industries/physical-therapy", icon: "🦴", color: "#0891B2", desc: "Reduce no-shows and fill your schedule with HIPAA-compliant PT websites.", badge: "HIPAA" },
  { name: "Mental Health & Counseling", slug: "/industries/mental-health", icon: "🧠", color: "#7C3AED", desc: "Compassionate, HIPAA-compliant websites that help more people find care.", badge: "HIPAA" },
  { name: "Home Health & Senior Care", slug: "/industries/home-health", icon: "🏠", color: "#059669", desc: "HIPAA-compliant family inquiry capture for home health and senior care agencies.", badge: "HIPAA" },
  { name: "Optometry & Vision Care", slug: "/industries/optometry", icon: "👁️", color: "#0284C7", desc: "Online exam scheduling, eyewear showcase, and annual recall automation.", badge: "HIPAA" },
  // Real Estate / Finance / Mortgage
  { name: "Mortgage Brokers", slug: "/industries/mortgage-brokers", icon: "🏦", color: "#1D4ED8", desc: "Mortgage calculators, purchase and refi lead capture, and Realtor partnerships." },
  { name: "Property Management", slug: "/industries/property-management", icon: "🏢", color: "#0369A1", desc: "Owner acquisition ROI calculators and tenant inquiry automation." },
  { name: "Credit Repair", slug: "/industries/credit-repair", icon: "💳", color: "#16A34A", desc: "FTC-compliant credit repair websites with ROI calculators and enrollment funnels." },
  { name: "Commercial Real Estate", slug: "/industries/commercial-real-estate", icon: "🏙️", color: "#374151", desc: "Professional listing pages, cap rate calculators, and investor lead capture." },
  { name: "Financial Advisors", slug: "/industries/financial-advisors", icon: "📈", color: "#1E3A5F", desc: "Wealth projection calculators and trust-building sites for RIAs and planners." },
  // Professional / Retail
  { name: "Staffing & Recruiting", slug: "/industries/staffing-recruiting", icon: "🤝", color: "#0F766E", desc: "Dual-audience sites that attract both employers and job seekers." },
  { name: "Veterinary Clinics", slug: "/industries/veterinary", icon: "🐾", color: "#16A34A", desc: "Online booking, wellness reminders, and new client acquisition for vets." },
  { name: "Photography & Videography", slug: "/industries/photography", icon: "📸", color: "#9333EA", desc: "Portfolio showcase, instant booking, and commercial ROI calculators." },
  { name: "Cleaning & Janitorial", slug: "/industries/cleaning-services", icon: "🧹", color: "#0891B2", desc: "Instant quote calculators and recurring contract conversion for cleaners." },
  { name: "Moving Companies", slug: "/industries/moving-companies", icon: "🚚", color: "#F59E0B", desc: "Instant move quotes and 60-second lead response for moving companies." },
  { name: "Auto Repair & Body Shops", slug: "/industries/auto-repair", icon: "🔧", color: "#B45309", desc: "Online service scheduling and maintenance recall automation for shops." },
  { name: "Marketing & Ad Agencies", slug: "/industries/marketing-agency", icon: "📊", color: "#7C3AED", desc: "Results-first design with ROI calculators and retainer client acquisition." },
  { name: "Window Cleaning", slug: "/industries/window-cleaning", icon: "🪟", color: "#0EA5E9", desc: "Before/after galleries, instant quotes, and spring promo pages for window cleaners.", badge: "Spring Special" },
];

export default function IndustriesHub() {
  return (
    <div style={{ background: "#f8f7f4", minHeight: "100vh" }}>
      {/* Hero */}
      <section style={{ background: "white", padding: "5rem 1.5rem 4rem", borderBottom: "1px solid #E5E7EB" }}>
        <div style={{ maxWidth: 900, margin: "0 auto", textAlign: "center" }}>
          <div style={{ display: "inline-flex", alignItems: "center", gap: "8px", background: "#FFF7ED", border: "1px solid #FED7AA", borderRadius: "100px", padding: "6px 16px", marginBottom: "1.5rem" }}>
            <span style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: "13px", color: "#F97316" }}>38 Industries. One Agency. Unlimited ROI.</span>
          </div>
          <h1 style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 900, fontSize: "clamp(2.25rem, 5vw, 3.75rem)", lineHeight: 1.08, letterSpacing: "-0.03em", color: "#111827", margin: "0 0 1.25rem" }}>
            WE BUILD WEBSITES FOR<br />
            <span style={{ color: "#F97316", fontStyle: "italic" }}>YOUR INDUSTRY.</span>
          </h1>
          <p style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: "1.125rem", color: "#6B7280", lineHeight: 1.7, maxWidth: 600, margin: "0 auto 2rem" }}>
            Every industry page includes a custom ROI calculator, lead capture forms, package pricing, and local SEO — all built to generate real revenue for your business.
          </p>
          <div style={{ display: "flex", gap: "1rem", justifyContent: "center", flexWrap: "wrap" }}>
            {["Custom ROI Calculator", "Lead Capture Forms", "Local SEO", "25% Off — Limited Time"].map(f => (
              <div key={f} style={{ display: "flex", alignItems: "center", gap: "6px", fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 600, fontSize: "13px", color: "#374151" }}>
                <CheckCircle size={14} color="#F97316" /> {f}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Industry Grid */}
      <section style={{ padding: "4rem 1.5rem" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "1.25rem" }} className="grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
            {INDUSTRIES.map((ind) => (
              <Link key={ind.slug} href={ind.slug} style={{ textDecoration: "none" }}>
                <div style={{ background: "white", borderRadius: "1.25rem", padding: "1.5rem", border: "1.5px solid #E5E7EB", cursor: "pointer", transition: "all 0.2s ease", height: "100%" }}
                  onMouseEnter={e => { const el = e.currentTarget as HTMLElement; el.style.borderColor = ind.color; el.style.boxShadow = `0 8px 24px ${ind.color}18`; el.style.transform = "translateY(-3px)"; }}
                  onMouseLeave={e => { const el = e.currentTarget as HTMLElement; el.style.borderColor = "#E5E7EB"; el.style.boxShadow = "none"; el.style.transform = "none"; }}>
                  <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "10px" }}>
                    <span style={{ fontSize: "28px" }}>{ind.icon}</span>
                    {(ind as any).badge && (
                      <span style={{ fontSize: "10px", fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, background: "#ECFDF5", color: "#059669", border: "1px solid #6EE7B7", borderRadius: "100px", padding: "2px 8px" }}>{(ind as any).badge}</span>
                    )}
                  </div>
                  <h3 style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 800, fontSize: "15px", color: "#111827", margin: "0 0 6px", lineHeight: 1.3 }}>{ind.name}</h3>
                  <p style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: "12.5px", color: "#6B7280", lineHeight: 1.55, margin: "0 0 14px" }}>{ind.desc}</p>
                  <div style={{ display: "flex", alignItems: "center", gap: "4px", fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: "12px", color: ind.color }}>
                    View Page <ArrowRight size={12} />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Chamber CTA */}
      <section style={{ background: "#111827", padding: "4rem 1.5rem", textAlign: "center" }}>
        <div style={{ maxWidth: 700, margin: "0 auto" }}>
          <h2 style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 900, fontSize: "clamp(1.75rem, 3.5vw, 2.5rem)", color: "white", letterSpacing: "-0.025em", margin: "0 0 1rem" }}>
            DON'T SEE YOUR INDUSTRY? <span style={{ color: "#F97316", fontStyle: "italic" }}>WE'LL BUILD IT.</span>
          </h2>
          <p style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: "1.0625rem", color: "rgba(255,255,255,0.7)", marginBottom: "2rem" }}>
            We build for any small or medium-sized business. Chamber members get 25% off all packages.
          </p>
          <div style={{ display: "flex", gap: "12px", justifyContent: "center", flexWrap: "wrap" }}>
            <Link href="/build">
              <button style={{ background: "#F97316", color: "white", border: "none", borderRadius: "2rem", padding: "15px 30px", fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 800, fontSize: "15px", cursor: "pointer", display: "inline-flex", alignItems: "center", gap: "8px" }}>
                Get a Custom Quote <ArrowRight size={15} />
              </button>
            </Link>
            <Link href="/chamber">
              <button style={{ background: "rgba(255,255,255,0.08)", color: "white", border: "1.5px solid rgba(255,255,255,0.25)", borderRadius: "2rem", padding: "15px 24px", fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: "14px", cursor: "pointer" }}>
                Chamber Member? 25% Off
              </button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
