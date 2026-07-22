import { Router, Request, Response } from 'express';
import PDFDocument from 'pdfkit';

const router = Router();

// ─── Color palette ────────────────────────────────────────────────────────────
const ORANGE = '#F97316';
const DARK_BG = '#080810';
const CARD_BG = '#0d0d1a';
const WHITE = '#FFFFFF';
const MUTED = '#8888aa';
const GREEN = '#22C55E';

// ─── Helper: draw a rounded rect ─────────────────────────────────────────────
function roundedRect(doc: PDFKit.PDFDocument, x: number, y: number, w: number, h: number, r: number) {
  doc.roundedRect(x, y, w, h, r);
}

// ─── Helper: section label ────────────────────────────────────────────────────
function sectionLabel(doc: PDFKit.PDFDocument, num: number, label: string, y: number) {
  // Number badge
  doc.roundedRect(40, y, 20, 20, 4).fillColor(ORANGE).fillOpacity(0.15).fill();
  doc.roundedRect(40, y, 20, 20, 4).strokeColor(ORANGE).strokeOpacity(0.4).lineWidth(1).stroke();
  doc.fillColor(ORANGE).fillOpacity(1).fontSize(9).font('Helvetica-Bold').text(String(num), 40, y + 6, { width: 20, align: 'center' });
  // Label
  doc.fillColor(MUTED).fontSize(8).font('Helvetica-Bold').text(label.toUpperCase(), 68, y + 6);
  return y + 28;
}

// ─── Helper: tag badge ────────────────────────────────────────────────────────
function tagBadge(doc: PDFKit.PDFDocument, text: string, x: number, y: number, color: string = ORANGE) {
  const w = doc.widthOfString(text) + 14;
  doc.roundedRect(x, y, w, 14, 3).fillColor(color).fillOpacity(0.12).fill();
  doc.roundedRect(x, y, w, 14, 3).strokeColor(color).strokeOpacity(0.3).lineWidth(0.5).stroke();
  doc.fillColor(color).fillOpacity(1).fontSize(7).font('Helvetica-Bold').text(text, x + 7, y + 4);
  return w;
}

// ─── PDF Generation Route ─────────────────────────────────────────────────────
router.get('/api/alma-ai-architecture-pdf', (_req: Request, res: Response) => {
  const doc = new PDFDocument({
    size: 'A4',
    margin: 0,
    info: {
      Title: 'Alma AI — System Architecture Overview',
      Author: 'Better Business Partners LLC',
      Subject: 'Alma AI Technical Architecture',
      Keywords: 'Alma AI, AI architecture, middleware, intelligence layer',
    },
  });

  res.setHeader('Content-Type', 'application/pdf');
  res.setHeader('Content-Disposition', 'attachment; filename="Alma-AI-Architecture-Overview.pdf"');
  doc.pipe(res);

  const PW = 595.28; // A4 width in points
  const PH = 841.89; // A4 height in points
  const M = 40;      // margin
  const CW = PW - M * 2; // content width

  // ── PAGE 1: COVER ──────────────────────────────────────────────────────────
  // Background
  doc.rect(0, 0, PW, PH).fillColor(DARK_BG).fill();

  // Top accent bar
  doc.rect(0, 0, PW, 4).fillColor(ORANGE).fill();

  // Glow circle (decorative)
  doc.circle(PW / 2, 280, 200).fillColor(ORANGE).fillOpacity(0.04).fill();
  doc.fillOpacity(1);

  // Logo "A" mark
  doc.roundedRect(PW / 2 - 36, 120, 72, 72, 16)
    .fillColor(ORANGE).fillOpacity(0.12).fill();
  doc.roundedRect(PW / 2 - 36, 120, 72, 72, 16)
    .strokeColor(ORANGE).strokeOpacity(0.5).lineWidth(1.5).stroke();
  doc.fillColor(ORANGE).fillOpacity(1).fontSize(40).font('Helvetica-Bold')
    .text('A', PW / 2 - 36, 134, { width: 72, align: 'center' });

  // Title
  doc.fillColor(WHITE).fontSize(32).font('Helvetica-Bold')
    .text('Alma AI', M, 220, { width: CW, align: 'center' });
  doc.fillColor(ORANGE).fontSize(18).font('Helvetica-Bold')
    .text('System Architecture Overview', M, 260, { width: CW, align: 'center' });

  // Divider
  doc.moveTo(PW / 2 - 60, 295).lineTo(PW / 2 + 60, 295)
    .strokeColor(ORANGE).strokeOpacity(0.3).lineWidth(1).stroke();

  // Tagline
  doc.fillColor(MUTED).fillOpacity(1).fontSize(11).font('Helvetica')
    .text('The Intelligence Layer Behind Smarter AI Systems', M, 310, { width: CW, align: 'center' });

  // Description box
  doc.roundedRect(M + 40, 345, CW - 80, 80, 10)
    .fillColor('#0d0d1a').fill();
  doc.roundedRect(M + 40, 345, CW - 80, 80, 10)
    .strokeColor(ORANGE).strokeOpacity(0.2).lineWidth(1).stroke();
  doc.fillColor(WHITE).fillOpacity(0.8).fontSize(10).font('Helvetica')
    .text(
      'Alma AI normalizes, compares, maps, and orchestrates information from multiple AI models and data systems — so outputs become more consistent, usable, and licensable.',
      M + 56, 362, { width: CW - 112, align: 'center' }
    );

  // Key stats
  const stats = [
    { val: '10+', label: 'AI Sources' },
    { val: '13', label: 'Core Modules' },
    { val: '11', label: 'Products Powered' },
    { val: '6', label: 'License Types' },
  ];
  const statW = (CW - 30) / 4;
  stats.forEach((s, i) => {
    const sx = M + i * (statW + 10);
    doc.roundedRect(sx, 450, statW, 60, 8).fillColor(CARD_BG).fill();
    doc.roundedRect(sx, 450, statW, 60, 8).strokeColor(ORANGE).strokeOpacity(0.15).lineWidth(1).stroke();
    doc.fillColor(ORANGE).fillOpacity(1).fontSize(22).font('Helvetica-Bold')
      .text(s.val, sx, 462, { width: statW, align: 'center' });
    doc.fillColor(MUTED).fontSize(8).font('Helvetica')
      .text(s.label, sx, 484, { width: statW, align: 'center' });
  });

  // Bottom bar
  doc.rect(0, PH - 50, PW, 50).fillColor('#0d0500').fill();
  doc.rect(0, PH - 50, PW, 1).fillColor(ORANGE).fillOpacity(0.3).fill();
  doc.fillColor(WHITE).fillOpacity(0.6).fontSize(9).font('Helvetica')
    .text('Better Business Partners LLC  •  betterbusinesspartnersllc.com  •  Confidential', M, PH - 30, { width: CW, align: 'center' });

  // ── PAGE 2: UPSTREAM + CORE INTELLIGENCE ──────────────────────────────────
  doc.addPage();
  doc.rect(0, 0, PW, PH).fillColor(DARK_BG).fill();
  doc.rect(0, 0, PW, 4).fillColor(ORANGE).fill();

  let y = 24;

  // Page header
  doc.fillColor(WHITE).fontSize(16).font('Helvetica-Bold').text('Alma AI — Architecture Detail', M, y);
  doc.fillColor(MUTED).fontSize(9).font('Helvetica').text('Page 2 of 3', PW - M - 60, y + 4);
  y += 30;

  // ── SECTION 1: UPSTREAM SOURCES ──
  y = sectionLabel(doc, 1, 'Upstream Intelligence & Data Sources', y);

  const sources = ['OpenAI / ChatGPT', 'Claude (Anthropic)', 'Gemini (Google)', 'Grok (xAI)', 'DeepSeek AI', 'Mistral AI', 'Llama (Meta)', 'Perplexity AI', 'AWS / Amazon', 'Enterprise APIs'];
  const srcW = (CW - 18) / 5;
  sources.forEach((src, i) => {
    const col = i % 5;
    const row = Math.floor(i / 5);
    const sx = M + col * (srcW + 4);
    const sy = y + row * 36;
    doc.roundedRect(sx, sy, srcW, 28, 5).fillColor(CARD_BG).fill();
    doc.roundedRect(sx, sy, srcW, 28, 5).strokeColor(WHITE).strokeOpacity(0.08).lineWidth(0.5).stroke();
    doc.fillColor(WHITE).fillOpacity(0.85).fontSize(8).font('Helvetica-Bold')
      .text(src, sx + 4, sy + 10, { width: srcW - 8, align: 'center' });
  });
  y += 82;

  // Arrow indicator
  doc.fillColor(ORANGE).fillOpacity(0.4).fontSize(14).text('▼ feeds into ▼', M, y, { width: CW, align: 'center' });
  y += 22;

  // ── SECTION 2: CORE INTELLIGENCE LAYER ──
  y = sectionLabel(doc, 2, 'Alma AI Core Intelligence Layer', y);

  // Core box
  doc.roundedRect(M, y, CW, 220, 10)
    .fillColor('#0a0a1a').fill();
  doc.roundedRect(M, y, CW, 220, 10)
    .strokeColor(ORANGE).strokeOpacity(0.35).lineWidth(1.5).stroke();

  const modules = [
    { name: 'Input Routing', desc: 'Smart model routing & load balancing', highlight: false },
    { name: 'Normalization Engine', desc: 'Standardize formats, units & semantics', highlight: true },
    { name: 'Validation', desc: 'Rule checks & data quality gates', highlight: false },
    { name: 'Prompt Enrichment', desc: 'Context expansion & intent detection', highlight: false },
    { name: 'Canonical Mapping', desc: 'Map to universal canonical data model', highlight: true },
    { name: 'Scoring', desc: 'Quality, relevance & confidence scoring', highlight: false },
    { name: 'Schema Mapping', desc: 'Map inputs to canonical schema', highlight: false },
    { name: 'Consensus Engine', desc: 'Cross-model agreement & merge logic', highlight: false },
    { name: 'Memory / Knowledge', desc: 'Vector store & long-term memory', highlight: false },
    { name: 'Recommendation Logic', desc: 'Ranking, suggestions & decisions', highlight: false },
    { name: 'Agent Orchestration', desc: 'Task planning & autonomous workflows', highlight: false },
    { name: 'API Gateway', desc: 'Secure access, rate limiting & auth', highlight: false },
    { name: 'UI Delivery Layer', desc: 'Dashboards, components & SDKs', highlight: false },
  ];

  const modW = (CW - 24) / 3;
  modules.forEach((mod, i) => {
    const col = i % 3;
    const row = Math.floor(i / 3);
    const mx = M + 8 + col * (modW + 4);
    const my = y + 10 + row * 50;
    const bg = mod.highlight ? '#1a0800' : CARD_BG;
    const border = mod.highlight ? ORANGE : 'rgba(255,255,255,0.1)';
    doc.roundedRect(mx, my, modW, 42, 6).fillColor(bg).fill();
    doc.roundedRect(mx, my, modW, 42, 6).strokeColor(border).strokeOpacity(mod.highlight ? 0.5 : 0.15).lineWidth(mod.highlight ? 1.5 : 0.5).stroke();
    if (mod.highlight) {
      doc.circle(mx + modW - 8, my + 8, 4).fillColor(ORANGE).fill();
    }
    doc.fillColor(mod.highlight ? ORANGE : WHITE).fillOpacity(1).fontSize(8).font('Helvetica-Bold')
      .text(mod.name, mx + 6, my + 8, { width: modW - 12 });
    doc.fillColor(MUTED).fontSize(7).font('Helvetica')
      .text(mod.desc, mx + 6, my + 22, { width: modW - 12 });
  });

  y += 230;

  // Bottom bar
  doc.rect(0, PH - 50, PW, 50).fillColor('#0d0500').fill();
  doc.rect(0, PH - 50, PW, 1).fillColor(ORANGE).fillOpacity(0.3).fill();
  doc.fillColor(WHITE).fillOpacity(0.6).fontSize(9).font('Helvetica')
    .text('Better Business Partners LLC  •  betterbusinesspartnersllc.com  •  Confidential', M, PH - 30, { width: CW, align: 'center' });

  // ── PAGE 3: DOWNSTREAM + LICENSING + EXPANSION ────────────────────────────
  doc.addPage();
  doc.rect(0, 0, PW, PH).fillColor(DARK_BG).fill();
  doc.rect(0, 0, PW, 4).fillColor(ORANGE).fill();

  y = 24;
  doc.fillColor(WHITE).fontSize(16).font('Helvetica-Bold').text('Alma AI — Products, Licensing & Expansion', M, y);
  doc.fillColor(MUTED).fontSize(9).font('Helvetica').text('Page 3 of 3', PW - M - 60, y + 4);
  y += 30;

  // Arrow
  doc.fillColor(ORANGE).fillOpacity(0.4).fontSize(14).text('▼ powers ▼', M, y, { width: CW, align: 'center' });
  y += 22;

  // ── SECTION 3: DOWNSTREAM PRODUCTS ──
  y = sectionLabel(doc, 3, 'Downstream Products & Applications', y);

  const products = [
    { name: 'Loyalty Intelligence', sub: 'Customer loyalty insights', highlight: false },
    { name: 'Website Builder', sub: 'Build & publish web experiences', highlight: false },
    { name: 'Avery AI', sub: 'AI search & answers — powered by Alma AI', highlight: true },
    { name: 'ROI Calculators', sub: 'Industry & custom ROI models', highlight: false },
    { name: 'Competitor Intelligence', sub: 'Track, compare & win insights', highlight: false },
    { name: 'Revenue Pages', sub: 'High-converting content pages', highlight: false },
    { name: 'Customer Portals', sub: 'Self-service & account hubs', highlight: false },
    { name: 'Custom Web Apps', sub: 'Tailored apps & solutions', highlight: false },
    { name: 'API Licensing', sub: 'Programmatic access', highlight: false },
    { name: 'White-Label Solution', sub: 'Your brand. Our power.', highlight: false },
    { name: 'Partner Integrations', sub: 'Connect & expand', highlight: false },
  ];

  const prodW = (CW - 20) / 4;
  products.forEach((p, i) => {
    const col = i % 4;
    const row = Math.floor(i / 4);
    const px = M + col * (prodW + 6);
    const py = y + row * 48;
    doc.roundedRect(px, py, prodW, 40, 6)
      .fillColor(p.highlight ? '#1a0800' : CARD_BG).fill();
    doc.roundedRect(px, py, prodW, 40, 6)
      .strokeColor(p.highlight ? ORANGE : WHITE).strokeOpacity(p.highlight ? 0.5 : 0.08).lineWidth(p.highlight ? 1.5 : 0.5).stroke();
    doc.fillColor(p.highlight ? ORANGE : WHITE).fillOpacity(1).fontSize(8).font('Helvetica-Bold')
      .text(p.name, px + 6, py + 8, { width: prodW - 12 });
    doc.fillColor(MUTED).fontSize(7).font('Helvetica')
      .text(p.sub, px + 6, py + 22, { width: prodW - 12 });
  });
  y += 148;

  // ── SECTION 4: LICENSING OPTIONS ──
  y = sectionLabel(doc, 4, 'Licensing Options', y);

  const licenses = [
    { name: 'License Alma AI Core', tag: 'Enterprise License' },
    { name: 'License API Access', tag: 'Usage-Based' },
    { name: 'Use Our UI', tag: 'Managed SaaS' },
    { name: 'Bring Your Own UI', tag: 'Developer Friendly' },
    { name: 'White-Label Solution', tag: 'Brand Ready' },
    { name: 'Custom Industry Apps', tag: 'Co-Development' },
  ];

  const licW = (CW - 10) / 3;
  licenses.forEach((lic, i) => {
    const col = i % 3;
    const row = Math.floor(i / 3);
    const lx = M + col * (licW + 5);
    const ly = y + row * 44;
    doc.roundedRect(lx, ly, licW, 36, 6).fillColor(CARD_BG).fill();
    doc.roundedRect(lx, ly, licW, 36, 6).strokeColor(WHITE).strokeOpacity(0.08).lineWidth(0.5).stroke();
    doc.fillColor(WHITE).fillOpacity(0.9).fontSize(8).font('Helvetica-Bold')
      .text(lic.name, lx + 6, ly + 6, { width: licW - 12 });
    tagBadge(doc, lic.tag, lx + 6, ly + 22, ORANGE);
  });
  y += 96;

  // ── SECTION 5: EXPANSION ROADMAP ──
  y = sectionLabel(doc, 5, 'How Alma AI Expands', y);

  const cols3W = (CW - 16) / 3;
  const expansionCols = [
    { title: 'More Models & Data Sources', color: WHITE, items: ['New LLMs (Future)', 'Industry Models', 'Private Models', 'Web & Social Signals', 'IoT & Sensor Data'], note: 'New sources plug in without changing your experience.' },
    { title: 'Future Modules (Roadmap)', color: ORANGE, items: ['Multimodal Processor', 'Reasoning Engine', 'Planning Engine', 'Auto-Eval Lab', 'Synthetic Data Generator'], note: 'Modular by design. Add capabilities without disruption.' },
    { title: 'Horizontal Scale', color: GREEN, items: ['Auto-Scaling Compute', 'Global Regions', 'High-Availability Architecture', 'Observability & Monitoring'], note: 'Built to scale with demand and data.' },
  ];

  expansionCols.forEach((col, i) => {
    const cx = M + i * (cols3W + 8);
    doc.roundedRect(cx, y, cols3W, 110, 8).fillColor(CARD_BG).fill();
    doc.roundedRect(cx, y, cols3W, 110, 8).strokeColor(WHITE).strokeOpacity(0.06).lineWidth(0.5).stroke();
    doc.fillColor(col.color).fillOpacity(0.9).fontSize(8).font('Helvetica-Bold')
      .text(col.title, cx + 8, y + 8, { width: cols3W - 16 });
    col.items.forEach((item, j) => {
      doc.fillColor(col.color).fillOpacity(0.7).fontSize(7).font('Helvetica')
        .text(`• ${item}`, cx + 8, y + 24 + j * 12, { width: cols3W - 16 });
    });
    doc.fillColor(MUTED).fillOpacity(0.6).fontSize(6.5).font('Helvetica')
      .text(col.note, cx + 8, y + 94, { width: cols3W - 16 });
  });
  y += 120;

  // ── CLOSING STATEMENT ──
  doc.roundedRect(M, y, CW, 50, 10).fillColor('#0d0500').fill();
  doc.roundedRect(M, y, CW, 50, 10).strokeColor(ORANGE).strokeOpacity(0.35).lineWidth(1.5).stroke();
  doc.fillColor(WHITE).fontSize(12).font('Helvetica-Bold')
    .text('Alma AI is the core intelligence.', M, y + 10, { width: CW, align: 'center' });
  doc.fillColor(ORANGE).fontSize(11).font('Helvetica-Bold')
    .text('Avery AI is one powerful application.', M, y + 28, { width: CW, align: 'center' });

  // Bottom bar
  doc.rect(0, PH - 50, PW, 50).fillColor('#0d0500').fill();
  doc.rect(0, PH - 50, PW, 1).fillColor(ORANGE).fillOpacity(0.3).fill();
  doc.fillColor(WHITE).fillOpacity(0.6).fontSize(9).font('Helvetica')
    .text('Better Business Partners LLC  •  betterbusinesspartnersllc.com  •  Confidential', M, PH - 30, { width: CW, align: 'center' });

  doc.end();
});

export default router;
