/**
 * Stage 3: Advanced Site Editor
 * Full control: edit sections, colors, fonts, layout, reorder content
 */
import { useState, useEffect, useRef } from 'react';
import { useParams, useLocation } from 'wouter';
import { trpc } from '@/lib/trpc';
import {
  Save, Eye, ArrowLeft, Loader2, CheckCircle,
  Type, Palette, Layout, RotateCcw, ExternalLink,
} from 'lucide-react';

// ─── Types ────────────────────────────────────────────────────────────────────

type EditorTab = 'preview' | 'html' | 'colors' | 'fonts';

const FONT_OPTIONS = [
  { label: 'Plus Jakarta Sans', value: "'Plus Jakarta Sans', sans-serif" },
  { label: 'Inter', value: "'Inter', sans-serif" },
  { label: 'Poppins', value: "'Poppins', sans-serif" },
  { label: 'Montserrat', value: "'Montserrat', sans-serif" },
  { label: 'Roboto', value: "'Roboto', sans-serif" },
  { label: 'Playfair Display', value: "'Playfair Display', serif" },
  { label: 'Lora', value: "'Lora', serif" },
];

const COLOR_PRESETS = [
  { label: 'BBP Dark', bg: '#080810', accent: '#F97316', secondary: '#3B82F6' },
  { label: 'Midnight Blue', bg: '#0a0f1e', accent: '#60A5FA', secondary: '#818CF8' },
  { label: 'Forest', bg: '#0a1a0f', accent: '#22C55E', secondary: '#16A34A' },
  { label: 'Crimson', bg: '#1a0a0a', accent: '#EF4444', secondary: '#F97316' },
  { label: 'Gold', bg: '#0f0e0a', accent: '#D4AF37', secondary: '#F59E0B' },
  { label: 'Pure White', bg: '#ffffff', accent: '#1E40AF', secondary: '#3B82F6' },
];

// ─── Main Component ───────────────────────────────────────────────────────────

export default function SiteEditor() {
  const { siteId: siteIdParam } = useParams<{ siteId: string }>();
  const siteId = parseInt(siteIdParam ?? '0', 10);
  const [, setLocation] = useLocation();

  const [tab, setTab] = useState<EditorTab>('preview');
  const [html, setHtml] = useState('');
  const [originalHtml, setOriginalHtml] = useState('');
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [subdomain, setSubdomain] = useState('');
  const [businessName, setBusinessName] = useState('');
  const iframeRef = useRef<HTMLIFrameElement>(null);

  const siteHtmlQuery = trpc.builder.getSiteHtml.useQuery({ siteId }, { enabled: !!siteId });
  const saveSiteHtml = trpc.builder.saveSiteHtml.useMutation();

  useEffect(() => {
    if (siteHtmlQuery.data) {
      setHtml(siteHtmlQuery.data.siteHtml);
      setOriginalHtml(siteHtmlQuery.data.siteHtml);
      setSubdomain(siteHtmlQuery.data.subdomain);
      setBusinessName(siteHtmlQuery.data.businessName);
    }
  }, [siteHtmlQuery.data]);

  // Sync HTML changes to iframe
  useEffect(() => {
    if (tab === 'preview' && iframeRef.current && html) {
      const blob = new Blob([html], { type: 'text/html' });
      const url = URL.createObjectURL(blob);
      iframeRef.current.src = url;
      return () => URL.revokeObjectURL(url);
    }
  }, [tab, html]);

  const handleSave = async () => {
    setSaving(true);
    try {
      await saveSiteHtml.mutateAsync({ siteId, siteHtml: html });
      setOriginalHtml(html);
      setSaved(true);
      setTimeout(() => setSaved(false), 3000);
    } catch (err) {
      console.error(err);
    } finally {
      setSaving(false);
    }
  };

  const handleReset = () => {
    if (confirm('Reset all changes and restore the original HTML?')) {
      setHtml(originalHtml);
    }
  };

  const applyColorPreset = (preset: typeof COLOR_PRESETS[0]) => {
    let updated = html;
    // Replace common background color patterns
    updated = updated.replace(/background:\s*#[0-9a-fA-F]{6}/g, (match) => {
      if (match.includes('background: #0') || match.includes('background: #08') || match.includes('background: #0a')) {
        return `background: ${preset.bg}`;
      }
      return match;
    });
    // Replace body background
    updated = updated.replace(/body\s*\{[^}]*background[^}]*\}/g, (match) => {
      return match.replace(/background:\s*#[0-9a-fA-F]{6}/g, `background: ${preset.bg}`);
    });
    // Replace accent color (orange #F97316)
    updated = updated.replace(/#F97316/gi, preset.accent);
    updated = updated.replace(/#f97316/gi, preset.accent);
    // Replace secondary color (blue #3B82F6)
    updated = updated.replace(/#3B82F6/gi, preset.secondary);
    updated = updated.replace(/#3b82f6/gi, preset.secondary);
    setHtml(updated);
  };

  const applyFont = (fontValue: string) => {
    const fontName = fontValue.split(',')[0].replace(/'/g, '').trim();
    let updated = html;
    // Replace font-family declarations
    updated = updated.replace(/font-family:\s*['"]?[^;'"]+['"]?(?:,\s*[^;]+)?;/g, `font-family: ${fontValue};`);
    // Update or add Google Fonts link
    const fontSlug = fontName.replace(/ /g, '+');
    const fontLink = `<link href="https://fonts.googleapis.com/css2?family=${fontSlug}:wght@400;500;600;700;800&display=swap" rel="stylesheet">`;
    if (updated.includes('fonts.googleapis.com')) {
      updated = updated.replace(/<link[^>]*fonts\.googleapis\.com[^>]*>/g, fontLink);
    } else {
      updated = updated.replace('</head>', `${fontLink}\n</head>`);
    }
    setHtml(updated);
  };

  const isDirty = html !== originalHtml;

  if (siteHtmlQuery.isLoading) {
    return (
      <div style={{ background: '#080810', minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <Loader2 size={32} style={{ color: '#3B82F6', animation: 'spin 1s linear infinite' }} />
        <style>{`@keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }`}</style>
      </div>
    );
  }

  if (siteHtmlQuery.error || !html) {
    return (
      <div style={{ background: '#080810', minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column', gap: '16px' }}>
        <div style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '18px', color: 'rgba(255,255,255,0.5)' }}>Site not found or not ready yet.</div>
        <button onClick={() => setLocation('/my-sites')} style={{ padding: '12px 24px', borderRadius: '10px', background: '#3B82F6', border: 'none', cursor: 'pointer', color: 'white', fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700 }}>
          Back to My Sites
        </button>
      </div>
    );
  }

  return (
    <div style={{ background: '#080810', minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      {/* Top toolbar */}
      <div style={{
        height: '56px', background: '#0d0d1a', borderBottom: '1px solid rgba(255,255,255,0.08)',
        display: 'flex', alignItems: 'center', padding: '0 16px', gap: '12px', flexShrink: 0,
      }}>
        <button
          onClick={() => setLocation('/my-sites')}
          style={{ padding: '7px 12px', borderRadius: '8px', background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', cursor: 'pointer', color: 'rgba(255,255,255,0.6)', display: 'flex', alignItems: 'center', gap: '6px', fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '13px', fontWeight: 600 }}
        >
          <ArrowLeft size={14} /> My Sites
        </button>

        <div style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '14px', fontWeight: 700, color: 'white' }}>
          {businessName}
        </div>

        <div style={{ flex: 1 }} />

        {/* Tabs */}
        {([
          { id: 'preview', icon: Eye, label: 'Preview' },
          { id: 'html', icon: Layout, label: 'HTML' },
          { id: 'colors', icon: Palette, label: 'Colors' },
          { id: 'fonts', icon: Type, label: 'Fonts' },
        ] as const).map(t => (
          <button
            key={t.id}
            onClick={() => setTab(t.id)}
            style={{
              padding: '7px 14px', borderRadius: '8px',
              background: tab === t.id ? 'rgba(59,130,246,0.15)' : 'transparent',
              border: tab === t.id ? '1px solid rgba(59,130,246,0.3)' : '1px solid transparent',
              cursor: 'pointer', color: tab === t.id ? '#93C5FD' : 'rgba(255,255,255,0.4)',
              display: 'flex', alignItems: 'center', gap: '6px',
              fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '13px', fontWeight: 600,
              transition: 'all 0.15s ease',
            }}
          >
            <t.icon size={14} /> {t.label}
          </button>
        ))}

        <div style={{ flex: 1 }} />

        {/* Actions */}
        <a
          href={`https://${subdomain}.hawktech.agency`}
          target="_blank"
          rel="noopener noreferrer"
          style={{ padding: '7px 12px', borderRadius: '8px', background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', cursor: 'pointer', color: 'rgba(255,255,255,0.5)', display: 'flex', alignItems: 'center', gap: '6px', fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '13px', fontWeight: 600, textDecoration: 'none' }}
        >
          <ExternalLink size={14} /> View Live
        </a>

        {isDirty && (
          <button
            onClick={handleReset}
            style={{ padding: '7px 12px', borderRadius: '8px', background: 'rgba(239,68,68,0.08)', border: '1px solid rgba(239,68,68,0.2)', cursor: 'pointer', color: '#FCA5A5', display: 'flex', alignItems: 'center', gap: '6px', fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '13px', fontWeight: 600 }}
          >
            <RotateCcw size={14} /> Reset
          </button>
        )}

        <button
          onClick={handleSave}
          disabled={saving || !isDirty}
          style={{
            padding: '8px 18px', borderRadius: '8px',
            background: saved ? 'rgba(34,197,94,0.15)' : isDirty ? 'linear-gradient(135deg, #3B82F6, #2563EB)' : 'rgba(255,255,255,0.05)',
            border: saved ? '1px solid rgba(34,197,94,0.3)' : 'none',
            cursor: isDirty ? 'pointer' : 'not-allowed',
            color: saved ? '#86EFAC' : isDirty ? 'white' : 'rgba(255,255,255,0.25)',
            display: 'flex', alignItems: 'center', gap: '6px',
            fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '13px', fontWeight: 700,
            opacity: saving ? 0.7 : 1,
          }}
        >
          {saving ? <Loader2 size={14} style={{ animation: 'spin 1s linear infinite' }} /> : saved ? <CheckCircle size={14} /> : <Save size={14} />}
          {saving ? 'Saving…' : saved ? 'Saved!' : 'Save Changes'}
        </button>
      </div>

      {/* Main content */}
      <div style={{ flex: 1, display: 'flex', overflow: 'hidden' }}>
        {/* Preview tab */}
        {tab === 'preview' && (
          <iframe
            ref={iframeRef}
            style={{ flex: 1, border: 'none', background: 'white' }}
            title="Site Preview"
            sandbox="allow-same-origin allow-scripts allow-forms"
          />
        )}

        {/* HTML editor tab */}
        {tab === 'html' && (
          <div style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
            <div style={{ padding: '12px 16px', background: '#0d0d1a', borderBottom: '1px solid rgba(255,255,255,0.06)', fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '12px', color: 'rgba(255,255,255,0.3)' }}>
              Edit the HTML directly. Changes are reflected in Preview.
            </div>
            <textarea
              value={html}
              onChange={e => setHtml(e.target.value)}
              spellCheck={false}
              style={{
                flex: 1, padding: '20px', background: '#0a0a14', border: 'none', outline: 'none',
                color: '#E2E8F0', fontFamily: "'Fira Code', 'Courier New', monospace", fontSize: '13px',
                lineHeight: 1.7, resize: 'none', tabSize: 2,
              }}
            />
          </div>
        )}

        {/* Colors tab */}
        {tab === 'colors' && (
          <div style={{ flex: 1, padding: '32px', overflowY: 'auto' }}>
            <h2 style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 800, fontSize: '22px', color: 'white', marginBottom: '8px' }}>Color Presets</h2>
            <p style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '14px', color: 'rgba(255,255,255,0.4)', marginBottom: '32px' }}>
              Click a preset to apply it. Save when done.
            </p>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))', gap: '16px' }}>
              {COLOR_PRESETS.map(preset => (
                <button
                  key={preset.label}
                  onClick={() => applyColorPreset(preset)}
                  style={{
                    padding: '20px', borderRadius: '16px',
                    background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.08)',
                    cursor: 'pointer', textAlign: 'left', transition: 'all 0.2s ease',
                  }}
                  onMouseEnter={e => (e.currentTarget.style.border = '1px solid rgba(59,130,246,0.3)')}
                  onMouseLeave={e => (e.currentTarget.style.border = '1px solid rgba(255,255,255,0.08)')}
                >
                  {/* Color swatches */}
                  <div style={{ display: 'flex', gap: '8px', marginBottom: '14px' }}>
                    <div style={{ width: '36px', height: '36px', borderRadius: '8px', background: preset.bg, border: '1px solid rgba(255,255,255,0.1)' }} />
                    <div style={{ width: '36px', height: '36px', borderRadius: '8px', background: preset.accent }} />
                    <div style={{ width: '36px', height: '36px', borderRadius: '8px', background: preset.secondary }} />
                  </div>
                  <div style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: '14px', color: 'white', marginBottom: '4px' }}>{preset.label}</div>
                  <div style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '11px', color: 'rgba(255,255,255,0.35)' }}>
                    {preset.bg} · {preset.accent} · {preset.secondary}
                  </div>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Fonts tab */}
        {tab === 'fonts' && (
          <div style={{ flex: 1, padding: '32px', overflowY: 'auto' }}>
            <h2 style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 800, fontSize: '22px', color: 'white', marginBottom: '8px' }}>Typography</h2>
            <p style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '14px', color: 'rgba(255,255,255,0.4)', marginBottom: '32px' }}>
              Click a font to apply it site-wide. Save when done.
            </p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {FONT_OPTIONS.map(font => (
                <button
                  key={font.value}
                  onClick={() => applyFont(font.value)}
                  style={{
                    padding: '20px 24px', borderRadius: '14px',
                    background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.08)',
                    cursor: 'pointer', textAlign: 'left', transition: 'all 0.2s ease',
                  }}
                  onMouseEnter={e => (e.currentTarget.style.border = '1px solid rgba(59,130,246,0.3)')}
                  onMouseLeave={e => (e.currentTarget.style.border = '1px solid rgba(255,255,255,0.08)')}
                >
                  <div style={{ fontFamily: font.value, fontSize: '22px', fontWeight: 700, color: 'white', marginBottom: '4px' }}>
                    The quick brown fox
                  </div>
                  <div style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '12px', color: 'rgba(255,255,255,0.35)' }}>
                    {font.label}
                  </div>
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      <style>{`@keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }`}</style>
    </div>
  );
}
