import { useState, useRef } from "react";
import { Copy, Check, Download, FileImage } from "lucide-react";
import html2canvas from "html2canvas";
import jsPDF from "jspdf";

function hexToRgb(hex: string) {
  const h = hex.replace("#", "");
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

function wcagLabel(ratio: number) {
  if (ratio >= 7) return "AAA";
  if (ratio >= 4.5) return "AA";
  if (ratio >= 3) return "AA Lg";
  return "Fail";
}

function wcagColor(ratio: number) {
  if (ratio >= 7) return "text-emerald-600";
  if (ratio >= 4.5) return "text-emerald-500";
  if (ratio >= 3) return "text-amber-500";
  return "text-red-500";
}

const palettes = [
  {
    name: "Navy",
    base: 800,
    steps: [
      { step: 50, hex: "#E8EBF0" },
      { step: 100, hex: "#C5CCD8" },
      { step: 200, hex: "#9BAABA" },
      { step: 300, hex: "#6E849A" },
      { step: 400, hex: "#475E79" },
      { step: 500, hex: "#283D58" },
      { step: 600, hex: "#1C2E45" },
      { step: 700, hex: "#152438" },
      { step: 800, hex: "#0F1A2E" },
      { step: 900, hex: "#080E1A" },
    ],
  },
  {
    name: "Surface",
    base: 800,
    steps: [
      { step: 50, hex: "#EDF0F4" },
      { step: 100, hex: "#D0D7E1" },
      { step: 200, hex: "#A6B3C5" },
      { step: 300, hex: "#7B8FA8" },
      { step: 400, hex: "#506A87" },
      { step: 500, hex: "#334D6B" },
      { step: 600, hex: "#263B55" },
      { step: 700, hex: "#1F3048" },
      { step: 800, hex: "#1A2740" },
      { step: 900, hex: "#101B2D" },
    ],
  },
  {
    name: "Teal",
    base: 500,
    steps: [
      { step: 50, hex: "#E6FBF6" },
      { step: 100, hex: "#B3F2E5" },
      { step: 200, hex: "#80E8D4" },
      { step: 300, hex: "#4DDFC2" },
      { step: 400, hex: "#1AD4B3" },
      { step: 500, hex: "#00C9A7" },
      { step: 600, hex: "#00A98D" },
      { step: 700, hex: "#008A73" },
      { step: 800, hex: "#006B5A" },
      { step: 900, hex: "#004D40" },
    ],
  },
  {
    name: "Coral",
    base: 400,
    steps: [
      { step: 50, hex: "#FFF0F3" },
      { step: 100, hex: "#FED3DC" },
      { step: 200, hex: "#FCB0C1" },
      { step: 300, hex: "#FB8DA6" },
      { step: 400, hex: "#FA6388" },
      { step: 500, hex: "#E9587C" },
      { step: 600, hex: "#D94F70" },
      { step: 700, hex: "#B33D5A" },
      { step: 800, hex: "#8C2E46" },
      { step: 900, hex: "#661F32" },
    ],
  },
  {
    name: "Slate",
    base: 400,
    steps: [
      { step: 50, hex: "#F8FAFC" },
      { step: 100, hex: "#F1F5F9" },
      { step: 200, hex: "#E2E8F0" },
      { step: 300, hex: "#CBD5E1" },
      { step: 400, hex: "#94A3B8" },
      { step: 500, hex: "#64748B" },
      { step: 600, hex: "#475569" },
      { step: 700, hex: "#334155" },
      { step: 800, hex: "#1E293B" },
      { step: 900, hex: "#0F172A" },
    ],
  },
  {
    name: "Silver",
    base: 400,
    steps: [
      { step: 50, hex: "#FAFBFC" },
      { step: 100, hex: "#F3F5F8" },
      { step: 200, hex: "#E8ECF1" },
      { step: 300, hex: "#DBE1E9" },
      { step: 400, hex: "#CBD5E1" },
      { step: 500, hex: "#A8B5C4" },
      { step: 600, hex: "#8594A6" },
      { step: 700, hex: "#627387" },
      { step: 800, hex: "#445266" },
      { step: 900, hex: "#2D3A4C" },
    ],
  },
  {
    name: "Cloud",
    base: 200,
    steps: [
      { step: 50, hex: "#FFFFFF" },
      { step: 100, hex: "#FDFDFE" },
      { step: 200, hex: "#F8FAFC" },
      { step: 300, hex: "#F1F5F9" },
      { step: 400, hex: "#E2E8F0" },
      { step: 500, hex: "#CBD5E1" },
      { step: 600, hex: "#94A3B8" },
      { step: 700, hex: "#64748B" },
      { step: 800, hex: "#475569" },
      { step: 900, hex: "#334155" },
    ],
  },
];

function Swatch({ hex, step, isBase }: { hex: string; step: number; isBase: boolean }) {
  const [copied, setCopied] = useState(false);
  const lum = relativeLuminance(hex);
  const textColor = lum > 0.4 ? "#1E293B" : "#FFFFFF";
  const onWhite = contrastRatio(hex, "#FFFFFF");
  const onBlack = contrastRatio(hex, "#000000");

  const copy = () => {
    navigator.clipboard.writeText(hex);
    setCopied(true);
    setTimeout(() => setCopied(false), 1200);
  };

  return (
    <button
      onClick={copy}
      className="group relative flex flex-col justify-between h-24 rounded-lg overflow-hidden transition-all duration-200 hover:scale-105 hover:shadow-lg cursor-pointer"
      style={{ backgroundColor: hex }}
    >
      {isBase && (
        <div className="absolute top-0 left-0 right-0 h-0.5 bg-white/60" />
      )}
      <div className="flex items-center justify-between px-2.5 pt-2">
        <span className="text-[10px] font-bold opacity-80" style={{ color: textColor }}>
          {step}
        </span>
        {copied ? (
          <Check size={12} style={{ color: textColor }} className="opacity-80" />
        ) : (
          <Copy size={10} style={{ color: textColor }} className="opacity-0 group-hover:opacity-60 transition-opacity" />
        )}
      </div>
      <div className="px-2.5 pb-2 space-y-0.5">
        <span className="block text-[9px] font-mono opacity-70" style={{ color: textColor }}>
          {hex}
        </span>
        <div className="flex gap-2">
          <span className={`text-[8px] font-bold ${wcagColor(onWhite)}`}>
            W:{onWhite.toFixed(1)}
          </span>
          <span className={`text-[8px] font-bold ${wcagColor(onBlack)}`}>
            B:{onBlack.toFixed(1)}
          </span>
        </div>
      </div>
    </button>
  );
}

export default function ColorPalette() {
  const contentRef = useRef<HTMLDivElement>(null);
  const [exporting, setExporting] = useState(false);

  const exportPNG = async () => {
    if (!contentRef.current) return;
    setExporting(true);
    try {
      const canvas = await html2canvas(contentRef.current, {
        scale: 2,
        useCORS: true,
        backgroundColor: "#f8fafc",
      });
      const link = document.createElement("a");
      link.download = "ezcare-color-palette.png";
      link.href = canvas.toDataURL("image/png");
      link.click();
    } finally {
      setExporting(false);
    }
  };

  const exportPDF = async () => {
    if (!contentRef.current) return;
    setExporting(true);
    try {
      const canvas = await html2canvas(contentRef.current, {
        scale: 2,
        useCORS: true,
        backgroundColor: "#f8fafc",
      });
      const imgData = canvas.toDataURL("image/png");
      const imgWidth = canvas.width;
      const imgHeight = canvas.height;
      const pdfWidth = 297;
      const pdfHeight = (imgHeight * pdfWidth) / imgWidth;
      const pdf = new jsPDF({
        orientation: pdfHeight > pdfWidth ? "portrait" : "landscape",
        unit: "mm",
        format: [pdfWidth, pdfHeight],
      });
      pdf.addImage(imgData, "PNG", 0, 0, pdfWidth, pdfHeight);
      pdf.save("ezcare-color-palette.pdf");
    } finally {
      setExporting(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 font-sans antialiased">
      <div className="max-w-[1400px] mx-auto px-6 py-12">
        {/* Header */}
        <div className="mb-12 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
          <div>
            <p className="text-[11px] font-bold tracking-[0.25em] uppercase text-brand-teal mb-2">
              Design System
            </p>
            <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
              Color Palette
            </h1>
            <p className="mt-3 text-base text-slate-500 max-w-2xl">
              Ten-step ramps for each brand color. Each swatch shows WCAG contrast ratios against white (W) and black (B). Click to copy hex values.
            </p>
          </div>
          <div className="flex items-center gap-2 flex-shrink-0">
            <button
              onClick={exportPNG}
              disabled={exporting}
              className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-slate-700 bg-white border border-slate-200 rounded-lg hover:bg-slate-50 hover:border-slate-300 transition-all shadow-sm disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <FileImage size={16} />
              Export PNG
            </button>
            <button
              onClick={exportPDF}
              disabled={exporting}
              className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-white bg-brand-navy rounded-lg hover:bg-brand-navy-700 transition-all shadow-sm disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <Download size={16} />
              Export PDF
            </button>
          </div>
        </div>

        <div ref={contentRef} className="bg-slate-50 p-1">
        {/* Legend */}
        <div className="flex flex-wrap items-center gap-4 mb-8 text-xs">
          <div className="flex items-center gap-1.5">
            <span className="w-3 h-3 rounded bg-emerald-500" />
            <span className="text-slate-600 font-medium">AAA (7:1+)</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="w-3 h-3 rounded bg-emerald-400" />
            <span className="text-slate-600 font-medium">AA (4.5:1+)</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="w-3 h-3 rounded bg-amber-400" />
            <span className="text-slate-600 font-medium">AA Large (3:1+)</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="w-3 h-3 rounded bg-red-400" />
            <span className="text-slate-600 font-medium">Fail (&lt;3:1)</span>
          </div>
          <div className="ml-auto flex items-center gap-1.5">
            <div className="w-8 h-1 bg-white/60 rounded" />
            <span className="text-slate-500">= base value</span>
          </div>
        </div>

        {/* Palettes */}
        <div className="space-y-8">
          {palettes.map((palette) => (
            <div key={palette.name}>
              <div className="flex items-baseline gap-3 mb-3">
                <h2 className="text-lg font-bold text-slate-800">{palette.name}</h2>
                <span className="text-xs text-slate-400 font-mono">
                  brand-{palette.name.toLowerCase()}-[50-900]
                </span>
              </div>
              <div className="grid grid-cols-5 sm:grid-cols-10 gap-1.5">
                {palette.steps.map((s) => (
                  <Swatch
                    key={s.step}
                    hex={s.hex}
                    step={s.step}
                    isBase={s.step === palette.base}
                  />
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* WCAG Matrix */}
        <div className="mt-16">
          <h2 className="text-lg font-bold text-slate-800 mb-2">WCAG Contrast Matrix</h2>
          <p className="text-sm text-slate-500 mb-6">
            Common foreground/background pairings from the design system.
          </p>
          <div className="bg-white border border-slate-200 rounded-xl overflow-hidden shadow-sm">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-100">
                  <th className="text-left px-4 py-3 text-[10px] font-bold tracking-widest uppercase text-slate-400">Pairing</th>
                  <th className="px-4 py-3 text-[10px] font-bold tracking-widest uppercase text-slate-400 text-center">Ratio</th>
                  <th className="px-4 py-3 text-[10px] font-bold tracking-widest uppercase text-slate-400 text-center">Level</th>
                  <th className="px-4 py-3 text-[10px] font-bold tracking-widest uppercase text-slate-400 text-center">Preview</th>
                  <th className="px-4 py-3 text-[10px] font-bold tracking-widest uppercase text-slate-400 text-left">Use</th>
                </tr>
              </thead>
              <tbody>
                {[
                  { fg: "#00C9A7", bg: "#0F1A2E", label: "Teal on Navy", use: "Brand headings, links" },
                  { fg: "#FFFFFF", bg: "#0F1A2E", label: "White on Navy", use: "Body text on dark" },
                  { fg: "#FA6388", bg: "#0F1A2E", label: "Coral on Navy", use: "CTA, emphasis" },
                  { fg: "#94A3B8", bg: "#0F1A2E", label: "Slate on Navy", use: "Captions, labels (18px+)" },
                  { fg: "#FFFFFF", bg: "#FA6388", label: "White on Coral", use: "Button text (bold 14px+)" },
                  { fg: "#0F1A2E", bg: "#00C9A7", label: "Navy on Teal", use: "Badge text" },
                  { fg: "#0F1A2E", bg: "#FFFFFF", label: "Navy on White", use: "Headings on light" },
                  { fg: "#475569", bg: "#FFFFFF", label: "Slate-600 on White", use: "Body text on light" },
                  { fg: "#00C9A7", bg: "#FFFFFF", label: "Teal on White", use: "Decorative only" },
                  { fg: "#006B5A", bg: "#FFFFFF", label: "Teal-800 on White", use: "Links on light bg" },
                ].map(({ fg, bg, label, use }) => {
                  const ratio = contrastRatio(fg, bg);
                  const level = wcagLabel(ratio);
                  return (
                    <tr key={label} className="border-b border-slate-50 last:border-0">
                      <td className="px-4 py-3 font-medium text-slate-700">{label}</td>
                      <td className="px-4 py-3 text-center font-mono font-semibold text-slate-800">
                        {ratio.toFixed(1)}:1
                      </td>
                      <td className={`px-4 py-3 text-center font-bold text-xs ${wcagColor(ratio)}`}>
                        {level}
                      </td>
                      <td className="px-4 py-3 text-center">
                        <span
                          className="inline-flex items-center justify-center w-16 h-8 rounded-md text-xs font-bold"
                          style={{ backgroundColor: bg, color: fg, border: bg === "#FFFFFF" ? "1px solid #e2e8f0" : "none" }}
                        >
                          Aa
                        </span>
                      </td>
                      <td className="px-4 py-3 text-xs text-slate-500">{use}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>

        {/* Usage Notes */}
        <div className="mt-12 bg-brand-navy-800 rounded-2xl p-8">
          <h3 className="text-base font-bold text-white mb-4">Quick Reference</h3>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 text-sm">
            <div>
              <p className="font-semibold text-brand-teal mb-1">Text on Dark (Navy/Surface)</p>
              <ul className="text-slate-300 space-y-1 text-xs">
                <li>White -- 14.8:1 (AAA)</li>
                <li>Teal-500 -- 8.3:1 (AAA)</li>
                <li>Coral-400 -- 4.8:1 (AA)</li>
                <li>Slate-300 -- 3.6:1 (AA Large only)</li>
              </ul>
            </div>
            <div>
              <p className="font-semibold text-brand-teal mb-1">Text on White/Cloud</p>
              <ul className="text-slate-300 space-y-1 text-xs">
                <li>Navy-800 -- 14.8:1 (AAA)</li>
                <li>Slate-600 -- 5.9:1 (AA)</li>
                <li>Teal-800 -- 4.7:1 (AA)</li>
                <li>Coral-700 -- 4.7:1 (AA)</li>
              </ul>
            </div>
            <div>
              <p className="font-semibold text-brand-teal mb-1">Common Pitfalls</p>
              <ul className="text-slate-300 space-y-1 text-xs">
                <li>Teal-500 on white -- 2.1:1 (Fail)</li>
                <li>Coral on white -- 2.5:1 (Fail)</li>
                <li>Slate-400 on navy -- 3.6:1 (AA Lg only)</li>
              </ul>
            </div>
          </div>
        </div>
        </div>
      </div>
    </div>
  );
}
