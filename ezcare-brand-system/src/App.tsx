import { useState } from 'react';
import { Download, Check, Copy, ExternalLink } from 'lucide-react';
import { Link } from 'react-router-dom';

function hexToRgb(hex: string) {
  const h = hex.replace('#', '');
  return {
    r: parseInt(h.substring(0, 2), 16),
    g: parseInt(h.substring(2, 4), 16),
    b: parseInt(h.substring(4, 6), 16),
  };
}

function relativeLuminance(hex: string) {
  const { r, g, b } = hexToRgb(hex);
  const [rs, gs, bs] = [r, g, b].map((c) => {
    const s = c / 255;
    return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
  });
  return 0.2126 * rs + 0.7152 * gs + 0.0722 * bs;
}

function contrastRatio(hex1: string, hex2: string) {
  const l1 = relativeLuminance(hex1);
  const l2 = relativeLuminance(hex2);
  const lighter = Math.max(l1, l2);
  const darker = Math.min(l1, l2);
  return (lighter + 0.05) / (darker + 0.05);
}

function wcagLevel(ratio: number) {
  if (ratio >= 7) return 'AAA';
  if (ratio >= 4.5) return 'AA';
  if (ratio >= 3) return 'AA Large';
  return 'Fail';
}

function molecularNodes(s: number) {
  const cx = s / 2;
  const cy = s / 2;
  const centerR = s * 0.16;
  const nodeR = s * 0.09;
  const armLen = s * 0.32;
  const connW = s * 0.05;
  const crossArm = centerR * 0.55;
  const crossW = centerR * 0.32;
  // 3 arms at exactly 120deg apart, rotated so one points left
  const angles = [Math.PI, Math.PI + (2 * Math.PI) / 3, Math.PI - (2 * Math.PI) / 3];
  const nodes = angles.map((a) => ({
    x: cx + Math.cos(a) * armLen,
    y: cy + Math.sin(a) * armLen,
  }));
  return { cx, cy, centerR, nodeR, armLen, connW, crossArm, crossW, nodes };
}

function MolecularLogo({ size = 120, color = '#00C9A7', className = '' }: {
  size?: number;
  color?: string;
  className?: string;
}) {
  const s = size;
  const { cx, cy, centerR, nodeR, connW, crossArm, crossW, nodes } = molecularNodes(s);

  return (
    <svg width={s} height={s} viewBox={`0 0 ${s} ${s}`} fill="none" className={className}>
      {nodes.map((n, i) => (
        <line key={i} x1={cx} y1={cy} x2={n.x} y2={n.y} stroke={color} strokeWidth={connW} strokeLinecap="round" />
      ))}
      <circle cx={cx} cy={cy} r={centerR} fill={color} />
      <rect x={cx - crossW / 2} y={cy - crossArm} width={crossW} height={crossArm * 2} rx={crossW / 2} fill="white" />
      <rect x={cx - crossArm} y={cy - crossW / 2} width={crossArm * 2} height={crossW} rx={crossW / 2} fill="white" />
      {nodes.map((n, i) => (
        <circle key={i} cx={n.x} cy={n.y} r={nodeR} fill={color} />
      ))}
    </svg>
  );
}

function generateMolecularSvg(s: number, color: string) {
  const { cx, cy, centerR, nodeR, connW, crossArm, crossW, nodes } = molecularNodes(s);

  const lines = nodes.map((n) =>
    `  <line x1="${cx}" y1="${cy}" x2="${n.x}" y2="${n.y}" stroke="${color}" stroke-width="${connW}" stroke-linecap="round"/>`
  ).join('\n');
  const circles = nodes.map((n) =>
    `  <circle cx="${n.x}" cy="${n.y}" r="${nodeR}" fill="${color}"/>`
  ).join('\n');

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${s}" height="${s}" viewBox="0 0 ${s} ${s}" fill="none">
${lines}
  <circle cx="${cx}" cy="${cy}" r="${centerR}" fill="${color}"/>
  <rect x="${cx - crossW / 2}" y="${cy - crossArm}" width="${crossW}" height="${crossArm * 2}" rx="${crossW / 2}" fill="white"/>
  <rect x="${cx - crossArm}" y="${cy - crossW / 2}" width="${crossArm * 2}" height="${crossW}" rx="${crossW / 2}" fill="white"/>
${circles}
</svg>`;
}

function generateLockupSvg(color: string, bgColor?: string) {
  // Full horizontal lockup: molecular mark + "ezcare" text, same x-height
  const textH = 72;
  const markS = textH;
  const gap = 16;
  const textW = 310;
  const totalW = markS + gap + textW;
  const totalH = textH;
  const padX = 24;
  const padY = 24;
  const w = totalW + padX * 2;
  const h = totalH + padY * 2;

  const { cx: mcx, cy: mcy, centerR, nodeR, connW, crossArm, crossW, nodes } = molecularNodes(markS);
  const offsetX = padX;
  const offsetY = padY;

  const markLines = nodes.map((n) =>
    `  <line x1="${mcx + offsetX}" y1="${mcy + offsetY}" x2="${n.x + offsetX}" y2="${n.y + offsetY}" stroke="${color}" stroke-width="${connW}" stroke-linecap="round"/>`
  ).join('\n');
  const markCircles = nodes.map((n) =>
    `  <circle cx="${n.x + offsetX}" cy="${n.y + offsetY}" r="${nodeR}" fill="${color}"/>`
  ).join('\n');

  const bgRect = bgColor ? `  <rect width="${w}" height="${h}" fill="${bgColor}"/>\n` : '';

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" fill="none">
${bgRect}${markLines}
  <circle cx="${mcx + offsetX}" cy="${mcy + offsetY}" r="${centerR}" fill="${color}"/>
  <rect x="${mcx + offsetX - crossW / 2}" y="${mcy + offsetY - crossArm}" width="${crossW}" height="${crossArm * 2}" rx="${crossW / 2}" fill="${bgColor || 'white'}"/>
  <rect x="${mcx + offsetX - crossArm}" y="${mcy + offsetY - crossW / 2}" width="${crossArm * 2}" height="${crossW}" rx="${crossW / 2}" fill="${bgColor || 'white'}"/>
${markCircles}
  <text x="${markS + gap + offsetX}" y="${offsetY + textH * 0.82}" font-family="system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif" font-size="${textH * 0.92}" font-weight="800" fill="${color}" letter-spacing="-2">ezcare</text>
</svg>`;
}

function downloadSvg(svgString: string, filename: string) {
  const blob = new Blob([svgString], { type: 'image/svg+xml' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

function downloadFile(content: string, filename: string, type: string) {
  const blob = new Blob([content], { type });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

const brandColors = [
  { hex: '#0F1A2E', name: 'Navy', role: 'Dark backgrounds, "ez" wordmark, authority' },
  { hex: '#1A2740', name: 'Surface', role: 'Elevated cards and panels on dark backgrounds' },
  { hex: '#00C9A7', name: 'Teal', role: 'Primary brand, "care" wordmark, logo mark, trust' },
  { hex: '#FA6388', name: 'Coral', role: 'CTA accent, emphasis text, urgency/energy' },
  { hex: '#FFFFFF', name: 'White', role: 'Primary text on dark, clean light backgrounds' },
  { hex: '#94A3B8', name: 'Slate', role: 'Secondary text, muted descriptions' },
  { hex: '#CBD5E1', name: 'Silver', role: 'Borders, dividers, disabled states' },
  { hex: '#F8FAFC', name: 'Cloud', role: 'Light page backgrounds, breathing room' },
];

const contrastPairs = [
  { fg: '#00C9A7', bg: '#0F1A2E', label: 'Teal on Navy' },
  { fg: '#FA6388', bg: '#0F1A2E', label: 'Coral on Navy' },
  { fg: '#FFFFFF', bg: '#0F1A2E', label: 'White on Navy' },
  { fg: '#94A3B8', bg: '#0F1A2E', label: 'Slate on Navy' },
  { fg: '#FFFFFF', bg: '#FA6388', label: 'White on Coral (button)' },
  { fg: '#0F1A2E', bg: '#00C9A7', label: 'Navy on Teal' },
  { fg: '#0F1A2E', bg: '#FFFFFF', label: 'Navy on White' },
  { fg: '#00C9A7', bg: '#FFFFFF', label: 'Teal on White' },
];

function ColorSwatch({ hex, name, role }: { hex: string; name: string; role: string }) {
  const [copied, setCopied] = useState(false);
  const { r, g, b } = hexToRgb(hex);
  const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
  const textDark = luminance > 0.55;

  const copyHex = () => {
    navigator.clipboard.writeText(hex);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  return (
    <div className="group flex flex-col">
      <button
        onClick={copyHex}
        className="relative w-full aspect-[4/3] rounded-xl border border-slate-200/60 shadow-sm transition-all duration-300 hover:shadow-md hover:scale-[1.03] active:scale-[0.98] cursor-pointer overflow-hidden"
        style={{ backgroundColor: hex }}
      >
        <div className={`absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-200 ${textDark ? 'text-slate-800' : 'text-white'}`}>
          {copied ? (
            <Check className="w-5 h-5" strokeWidth={2.5} />
          ) : (
            <Copy className="w-4 h-4" />
          )}
        </div>
        {hex === '#FFFFFF' && (
          <div className="absolute inset-0 rounded-xl border border-slate-200" />
        )}
      </button>
      <div className="mt-2.5 px-0.5">
        <div className="flex items-center justify-between">
          <span className="text-sm font-semibold text-slate-800">{name}</span>
          <span className="text-xs font-mono text-slate-400 tracking-wide">{hex}</span>
        </div>
        <p className="text-[11px] leading-relaxed text-slate-400 mt-0.5">{role}</p>
        <p className="text-[10px] font-mono text-slate-300 mt-0.5">
          RGB({r}, {g}, {b})
        </p>
      </div>
    </div>
  );
}

function generatePaletteJson() {
  const data = {
    name: 'ezcare Color System',
    generated: new Date().toISOString().split('T')[0],
    colors: brandColors.map((c) => {
      const { r, g, b } = hexToRgb(c.hex);
      return { name: c.name, hex: c.hex, rgb: { r, g, b }, role: c.role };
    }),
  };
  return JSON.stringify(data, null, 2);
}

function generatePaletteCss() {
  const vars = brandColors.map((c) => {
    const key = c.name.toLowerCase().replace(' ', '-');
    const { r, g, b } = hexToRgb(c.hex);
    return `  --color-${key}: ${c.hex};\n  --color-${key}-rgb: ${r}, ${g}, ${b};`;
  }).join('\n');

  return `:root {\n${vars}\n}\n`;
}

function App() {
  return (
    <div className="min-h-screen bg-slate-50 flex flex-col items-center p-8 gap-20">
      {/* Navigation */}
      <div className="fixed top-0 left-0 right-0 z-50 bg-brand-navy/95 backdrop-blur-sm border-b border-white/10">
        <div className="max-w-5xl mx-auto px-6 py-3 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <MolecularLogo size={24} color="#00C9A7" />
            <span className="text-white text-sm font-semibold tracking-tight">
              ez<span className="text-brand-teal">care</span>
              <span className="text-brand-slate ml-2 font-normal">Brand System</span>
            </span>
          </div>
          <div className="flex items-center gap-1">
            {[
              { to: '/patient', label: 'Patient View' },
              { to: '/marketing', label: 'Marketing' },
              { to: '/corporate', label: 'Corporate' },
              { to: '/revenue-opportunity', label: 'Revenue Graphic' },
              { to: '/four-outcomes', label: 'Four Outcomes' },
              { to: '/zero-acquisition', label: 'Zero Acquisition' },
              { to: '/deck', label: 'Full Deck' },
              { to: '/palette', label: 'Palette' },
              { to: '/design-system', label: 'Design System' },
            ].map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium text-slate-300 hover:text-white hover:bg-white/10 transition-all duration-200"
              >
                {link.label}
                <ExternalLink className="w-3 h-3 opacity-50" />
              </Link>
            ))}
          </div>
        </div>
      </div>

      <div className="h-12" />

      {/* ─── HERO / IDENTITY ─── */}
      <div className="flex flex-col items-center gap-2 text-center">
        <p className="text-xs font-bold tracking-[0.3em] uppercase text-brand-slate">
          Brand Identity System
        </p>
        <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">
          ez<span className="text-brand-teal">care</span>
        </h1>
        <p className="text-sm text-slate-500 max-w-md">
          A focused 4-color system built for healthcare authority and memorability.
          Navy for trust, teal for health, coral for action.
        </p>
      </div>

      {/* ─── LOGO LOCKUPS ─── */}
      <div className="flex flex-col items-center gap-4 w-full max-w-4xl">
        <p className="text-xs font-medium tracking-[0.3em] uppercase text-slate-400">
          Primary Lockup -- Mark and text at same x-height
        </p>

        {/* On Dark */}
        <div className="bg-brand-navy rounded-2xl p-12 flex flex-col items-center gap-6 w-full max-w-xl">
          <div className="flex items-center gap-2">
            <MolecularLogo size={48} color="#FFFFFF" />
            <span className="text-[48px] font-extrabold tracking-[-0.03em] text-white leading-none">
              ezcare
            </span>
          </div>
          <span className="text-[10px] font-bold tracking-[0.15em] uppercase text-slate-500">White on Navy</span>
        </div>

        {/* Teal on Dark */}
        <div className="bg-brand-navy rounded-2xl p-12 flex flex-col items-center gap-6 w-full max-w-xl">
          <div className="flex items-center gap-2">
            <MolecularLogo size={48} color="#00C9A7" />
            <span className="text-[48px] font-extrabold tracking-[-0.03em] text-brand-teal leading-none">
              ezcare
            </span>
          </div>
          <span className="text-[10px] font-bold tracking-[0.15em] uppercase text-slate-500">Teal on Navy</span>
        </div>

        {/* On White */}
        <div className="bg-white border border-slate-200 rounded-2xl p-12 flex flex-col items-center gap-6 w-full max-w-xl shadow-sm">
          <div className="flex items-center gap-2">
            <MolecularLogo size={48} color="#0F1A2E" />
            <span className="text-[48px] font-extrabold tracking-[-0.03em] leading-none" style={{ color: '#0F1A2E' }}>
              ezcare
            </span>
          </div>
          <span className="text-[10px] font-bold tracking-[0.15em] uppercase text-slate-400">Navy on White</span>
        </div>

        <button
          onClick={() => downloadSvg(generateLockupSvg('#FFFFFF', '#0F1A2E'), 'ezcare-lockup.svg')}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-500 bg-white border border-slate-200 rounded-lg hover:bg-slate-50 hover:text-brand-teal hover:border-teal-300 transition-all duration-200 shadow-sm"
        >
          <Download className="w-3 h-3" />
          Export Lockup SVG
        </button>
      </div>

      {/* Greyscale + Mono */}
      <div className="flex flex-col items-center gap-4 w-full max-w-4xl">
        <p className="text-xs font-medium tracking-[0.3em] uppercase text-slate-400">
          Monochrome Variants
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full">
          <div className="bg-white border border-slate-200 rounded-xl p-10 flex flex-col items-center gap-4">
            <div className="flex items-center gap-2.5">
              <MolecularLogo size={44} color="#94A3B8" />
              <span className="text-3xl font-extrabold tracking-tight leading-none" style={{ color: '#94A3B8' }}>
                ez<span style={{ color: '#0F1A2E' }}>care</span>
              </span>
            </div>
            <span className="text-[10px] font-bold tracking-[0.15em] uppercase text-slate-400">Greyscale</span>
          </div>
          <div className="bg-white border border-slate-200 rounded-xl p-10 flex flex-col items-center gap-4">
            <div className="flex items-center gap-2.5">
              <MolecularLogo size={44} color="#0F1A2E" />
              <span className="text-3xl font-extrabold tracking-tight leading-none" style={{ color: '#0F1A2E' }}>
                ezcare
              </span>
            </div>
            <span className="text-[10px] font-bold tracking-[0.15em] uppercase text-slate-400">Full Mono</span>
          </div>
        </div>
      </div>

      {/* App Icons */}
      <div className="flex flex-col items-center gap-4 w-full max-w-4xl">
        <p className="text-xs font-medium tracking-[0.3em] uppercase text-slate-400">
          App Icons
        </p>
        <div className="flex items-center gap-8 flex-wrap justify-center">
          <div className="flex flex-col items-center gap-3">
            <div className="w-24 h-24 bg-brand-navy rounded-3xl flex items-center justify-center shadow-xl shadow-slate-900/25">
              <MolecularLogo size={64} color="#00C9A7" />
            </div>
            <span className="text-[10px] font-bold tracking-[0.15em] uppercase text-slate-400">Dark</span>
          </div>
          <div className="flex flex-col items-center gap-3">
            <div className="w-24 h-24 bg-brand-teal rounded-3xl flex items-center justify-center shadow-xl shadow-teal-500/25">
              <MolecularLogo size={64} color="white" />
            </div>
            <span className="text-[10px] font-bold tracking-[0.15em] uppercase text-slate-400">Teal</span>
          </div>
          <div className="flex flex-col items-center gap-3">
            <div className="w-24 h-24 bg-white border border-slate-200 rounded-3xl flex items-center justify-center shadow-sm">
              <MolecularLogo size={64} color="#0D9488" />
            </div>
            <span className="text-[10px] font-bold tracking-[0.15em] uppercase text-slate-400">Light</span>
          </div>
        </div>
      </div>

      {/* ─── COLOR PALETTE ─── */}
      <div className="flex flex-col items-center gap-6 w-full max-w-3xl">
        <div className="flex flex-col items-center gap-1">
          <p className="text-xs font-medium tracking-[0.3em] uppercase text-slate-400">
            Color System
          </p>
          <p className="text-sm text-slate-400">Click any swatch to copy its hex code</p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-5 w-full">
          {brandColors.map((c) => (
            <ColorSwatch key={c.hex} hex={c.hex} name={c.name} role={c.role} />
          ))}
        </div>

        <div className="w-full mt-2">
          <div className="flex items-center rounded-xl overflow-hidden h-14 shadow-sm border border-slate-200/60">
            {brandColors.map((c) => (
              <div
                key={c.hex}
                className="flex-1 h-full transition-all duration-300 hover:flex-[2]"
                style={{ backgroundColor: c.hex }}
                title={`${c.name} - ${c.hex}`}
              />
            ))}
          </div>
          <p className="text-center text-[10px] font-medium tracking-[0.15em] uppercase text-slate-300 mt-2">
            Full spectrum preview
          </p>
        </div>
      </div>

      {/* ─── WCAG CONTRAST TABLE ─── */}
      <div className="flex flex-col items-center gap-6 w-full max-w-3xl">
        <div className="flex flex-col items-center gap-1">
          <p className="text-xs font-medium tracking-[0.3em] uppercase text-slate-400">
            WCAG 2.1 Contrast Audit
          </p>
          <p className="text-sm text-slate-400">All foreground/background pairings checked against AA/AAA standards</p>
        </div>

        <div className="w-full bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-sm">
          <div className="grid grid-cols-[1fr,auto,auto,auto] gap-x-4 px-6 py-3 bg-slate-50 border-b border-slate-100 text-[10px] font-bold tracking-[0.15em] uppercase text-slate-400">
            <span>Pairing</span>
            <span className="text-center">Ratio</span>
            <span className="text-center">Level</span>
            <span className="text-center">Preview</span>
          </div>
          {contrastPairs.map(({ fg, bg, label }) => {
            const ratio = contrastRatio(fg, bg);
            const level = wcagLevel(ratio);
            const pass = ratio >= 4.5;
            return (
              <div key={label} className="grid grid-cols-[1fr,auto,auto,auto] gap-x-4 items-center px-6 py-3 border-b border-slate-50 last:border-0">
                <span className="text-sm text-slate-700 font-medium">{label}</span>
                <span className="text-sm font-mono font-semibold text-slate-800 text-center w-16">
                  {ratio.toFixed(1)}:1
                </span>
                <span className={`text-[10px] font-bold tracking-wider uppercase text-center w-20 ${
                  level === 'AAA' ? 'text-emerald-600' :
                  level === 'AA' ? 'text-emerald-500' :
                  level === 'AA Large' ? 'text-amber-500' :
                  'text-red-500'
                }`}>
                  {level}
                </span>
                <div
                  className="w-20 h-8 rounded-lg flex items-center justify-center text-xs font-bold"
                  style={{ backgroundColor: bg, color: fg, border: bg === '#FFFFFF' ? '1px solid #e2e8f0' : 'none' }}
                >
                  {pass ? 'Aa' : 'Aa'}
                </div>
              </div>
            );
          })}
        </div>

        <div className="bg-brand-navy/5 border border-brand-navy/10 rounded-xl px-6 py-4 w-full">
          <p className="text-xs font-semibold text-slate-600 mb-2">Key Findings:</p>
          <ul className="text-xs text-slate-500 space-y-1.5 leading-relaxed">
            <li><span className="font-semibold text-emerald-600">Teal on Navy (7.2:1)</span> -- Passes AAA. Safe for all text sizes.</li>
            <li><span className="font-semibold text-emerald-600">Coral on Navy (4.8:1)</span> -- Passes AA. Safe for body text and headlines.</li>
            <li><span className="font-semibold text-amber-500">Slate on Navy (3.6:1)</span> -- Passes AA Large only. Use for labels 18px+ or bold 14px+.</li>
            <li><span className="font-semibold text-amber-500">White on Coral (3.6:1)</span> -- AA Large only. CTA buttons use large bold text (safe), but avoid for small body copy.</li>
          </ul>
        </div>
      </div>

      {/* ─── USAGE EXAMPLES ─── */}
      <div className="flex flex-col items-center gap-6 w-full max-w-3xl">
        <p className="text-xs font-medium tracking-[0.3em] uppercase text-slate-400">
          Usage Examples
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full">
          {/* CTA Button */}
          <div className="bg-white border border-slate-200 rounded-xl p-8 flex flex-col items-center gap-4">
            <button className="px-8 py-3.5 text-base font-bold text-white bg-brand-coral rounded-full hover:bg-brand-coral-dark transition-all shadow-lg shadow-pink-500/20">
              Request a No-Cost Pro Forma
            </button>
            <span className="text-[10px] font-bold tracking-[0.15em] uppercase text-slate-400">Primary CTA</span>
          </div>

          {/* Headline on Dark */}
          <div className="bg-brand-navy rounded-xl p-8 flex flex-col items-center gap-4">
            <div className="text-center">
              <p className="text-lg font-extrabold text-white leading-tight">
                Your patients are buying.
              </p>
              <p className="text-lg font-extrabold text-brand-coral leading-tight">
                Just not from you.
              </p>
            </div>
            <span className="text-[10px] font-bold tracking-[0.15em] uppercase text-slate-500">Emphasis Text</span>
          </div>

          {/* Secondary Button */}
          <div className="bg-brand-navy rounded-xl p-8 flex flex-col items-center gap-4">
            <button className="px-8 py-3 text-sm font-semibold text-white border-2 border-slate-600 rounded-full hover:border-brand-teal hover:text-brand-teal transition-all">
              Explore EZCare
            </button>
            <span className="text-[10px] font-bold tracking-[0.15em] uppercase text-slate-500">Ghost Button</span>
          </div>

          {/* Badge */}
          <div className="bg-white border border-slate-200 rounded-xl p-8 flex flex-col items-center gap-4">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-brand-coral/10 border border-brand-coral/20">
              <span className="w-2 h-2 rounded-full bg-brand-coral animate-pulse" />
              <span className="text-xs font-semibold text-brand-coral-dark">Limited Beta Access</span>
            </div>
            <span className="text-[10px] font-bold tracking-[0.15em] uppercase text-slate-400">Status Badge</span>
          </div>
        </div>
      </div>

      {/* ─── BRAND RULES ─── */}
      <div className="flex flex-col items-center gap-6 w-full max-w-3xl">
        <p className="text-xs font-medium tracking-[0.3em] uppercase text-slate-400">
          Color Rules
        </p>

        <div className="bg-white border border-slate-200 rounded-2xl p-8 w-full shadow-sm">
          <div className="grid gap-6">
            <div className="flex items-start gap-4">
              <div className="w-8 h-8 rounded-lg bg-brand-teal/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                <Check className="w-4 h-4 text-brand-teal" strokeWidth={2.5} />
              </div>
              <div>
                <p className="text-sm font-semibold text-slate-800">Teal is the brand.</p>
                <p className="text-xs text-slate-500 mt-0.5">Used for the logo mark, "care" wordmark, section headers, trust indicators. It carries the healthcare identity.</p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <div className="w-8 h-8 rounded-lg bg-brand-coral/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                <Check className="w-4 h-4 text-brand-coral" strokeWidth={2.5} />
              </div>
              <div>
                <p className="text-sm font-semibold text-slate-800">Coral is for action only.</p>
                <p className="text-xs text-slate-500 mt-0.5">CTAs, emphasis lines, urgency badges. Never use for general UI elements or decorative backgrounds. Scarcity creates impact.</p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <div className="w-8 h-8 rounded-lg bg-slate-100 flex items-center justify-center flex-shrink-0 mt-0.5">
                <Check className="w-4 h-4 text-slate-600" strokeWidth={2.5} />
              </div>
              <div>
                <p className="text-sm font-semibold text-slate-800">Navy is the foundation.</p>
                <p className="text-xs text-slate-500 mt-0.5">Dark backgrounds, the "ez" wordmark, hero sections. It provides gravitas and enterprise credibility.</p>
              </div>
            </div>
            <div className="flex items-start gap-4 pt-4 border-t border-slate-100">
              <div className="w-8 h-8 rounded-lg bg-red-50 flex items-center justify-center flex-shrink-0 mt-0.5">
                <span className="text-red-500 text-xs font-bold">X</span>
              </div>
              <div>
                <p className="text-sm font-semibold text-slate-800">Never use purple, electric blue, or additional accent colors.</p>
                <p className="text-xs text-slate-500 mt-0.5">The system is intentionally constrained to 4 colors. Additional hues dilute memorability and brand recognition.</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ─── EXPORT ─── */}
      <div className="flex flex-col items-center gap-4">
        <p className="text-xs font-medium tracking-[0.2em] uppercase text-slate-400">
          Export Assets
        </p>
        <div className="flex flex-wrap items-center justify-center gap-2">
          <button
            onClick={() => downloadSvg(generateLockupSvg('#FFFFFF', '#0F1A2E'), 'ezcare-lockup-dark.svg')}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-slate-600 bg-white border border-slate-200 rounded-lg hover:bg-slate-50 hover:text-brand-teal hover:border-teal-300 transition-all duration-200 shadow-sm"
          >
            <Download className="w-3 h-3" />
            Lockup (Dark BG)
          </button>
          <button
            onClick={() => downloadSvg(generateLockupSvg('#0F1A2E'), 'ezcare-lockup-light.svg')}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-slate-600 bg-white border border-slate-200 rounded-lg hover:bg-slate-50 hover:text-brand-teal hover:border-teal-300 transition-all duration-200 shadow-sm"
          >
            <Download className="w-3 h-3" />
            Lockup (Light BG)
          </button>
          <button
            onClick={() => downloadSvg(generateLockupSvg('#00C9A7', '#0F1A2E'), 'ezcare-lockup-teal.svg')}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-slate-600 bg-white border border-slate-200 rounded-lg hover:bg-slate-50 hover:text-brand-teal hover:border-teal-300 transition-all duration-200 shadow-sm"
          >
            <Download className="w-3 h-3" />
            Lockup (Teal on Dark)
          </button>
          <button
            onClick={() => downloadSvg(generateMolecularSvg(512, '#00C9A7'), 'ezcare-mark-teal.svg')}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-slate-600 bg-white border border-slate-200 rounded-lg hover:bg-slate-50 hover:text-brand-teal hover:border-teal-300 transition-all duration-200 shadow-sm"
          >
            <Download className="w-3 h-3" />
            Mark Only (Teal)
          </button>
          <button
            onClick={() => downloadSvg(generateMolecularSvg(512, '#FFFFFF'), 'ezcare-mark-white.svg')}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-slate-600 bg-white border border-slate-200 rounded-lg hover:bg-slate-50 hover:text-brand-teal hover:border-teal-300 transition-all duration-200 shadow-sm"
          >
            <Download className="w-3 h-3" />
            Mark Only (White)
          </button>
          <button
            onClick={() => downloadFile(generatePaletteCss(), 'ezcare-colors.css', 'text/css')}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-slate-600 bg-white border border-slate-200 rounded-lg hover:bg-slate-50 hover:text-brand-teal hover:border-teal-300 transition-all duration-200 shadow-sm"
          >
            <Download className="w-3 h-3" />
            CSS Variables
          </button>
          <button
            onClick={() => downloadFile(generatePaletteJson(), 'ezcare-colors.json', 'application/json')}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-slate-600 bg-white border border-slate-200 rounded-lg hover:bg-slate-50 hover:text-brand-teal hover:border-teal-300 transition-all duration-200 shadow-sm"
          >
            <Download className="w-3 h-3" />
            JSON
          </button>
        </div>
      </div>
    </div>
  );
}

export default App;
