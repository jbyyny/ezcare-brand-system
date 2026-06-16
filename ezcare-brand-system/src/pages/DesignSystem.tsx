import { useState } from 'react';
import { tokens } from '../design-system/tokens';
import {
  Copy,
  Check,
  ArrowRight,
  Zap,
  Shield,
  Heart,
  TrendingUp,
  Activity,
  Download,
  AlertCircle,
  Info,
  CheckCircle2,
  XCircle,
} from 'lucide-react';

function CopyButton({ text }: { text: string }) {
  const [copied, setCopied] = useState(false);
  return (
    <button
      onClick={() => { navigator.clipboard.writeText(text); setCopied(true); setTimeout(() => setCopied(false), 1500); }}
      className="inline-flex items-center gap-1 px-2 py-1 text-[10px] font-mono text-brand-slate bg-brand-cloud border border-brand-silver/40 rounded hover:bg-white hover:border-brand-teal/40 transition-all"
    >
      {copied ? <Check size={10} className="text-brand-teal" /> : <Copy size={10} />}
      {copied ? 'Copied' : text}
    </button>
  );
}

function ColorRamp({ name, shades }: { name: string; shades: Record<string, string> }) {
  const entries = Object.entries(shades).filter(([k]) => k !== 'DEFAULT');
  return (
    <div>
      <div className="flex items-center gap-2 mb-2">
        <span className="text-sm font-bold text-brand-navy capitalize">{name}</span>
        <span className="text-[10px] font-mono text-brand-slate">{shades.DEFAULT || shades['500']}</span>
      </div>
      <div className="flex rounded-lg overflow-hidden h-10 shadow-sm">
        {entries.map(([step, hex]) => (
          <div
            key={step}
            className="flex-1 group relative cursor-pointer transition-all hover:flex-[2]"
            style={{ backgroundColor: hex }}
            title={`${name}-${step}: ${hex}`}
            onClick={() => navigator.clipboard.writeText(hex)}
          >
            <span className="absolute inset-0 flex items-center justify-center text-[9px] font-bold opacity-0 group-hover:opacity-100 transition-opacity"
              style={{ color: parseInt(step) >= 500 ? '#fff' : '#0F1A2E' }}
            >
              {step}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

function Section({ id, label, children }: { id: string; label: string; children: React.ReactNode }) {
  return (
    <section id={id} className="scroll-mt-20">
      <div className="flex items-center gap-3 mb-6">
        <span className="text-[10px] font-bold tracking-[0.2em] uppercase text-brand-teal">{label}</span>
        <div className="flex-1 h-px bg-brand-silver/40" />
      </div>
      {children}
    </section>
  );
}

export default function DesignSystemPage() {
  const navItems = [
    { id: 'colors', label: 'Colors' },
    { id: 'typography', label: 'Typography' },
    { id: 'spacing', label: 'Spacing' },
    { id: 'buttons', label: 'Buttons' },
    { id: 'cards', label: 'Cards' },
    { id: 'badges', label: 'Badges' },
    { id: 'inputs', label: 'Inputs' },
    { id: 'feedback', label: 'Feedback' },
    { id: 'patterns', label: 'Patterns' },
    { id: 'export', label: 'Export' },
  ];

  const [activeSection, setActiveSection] = useState('colors');

  const scrollTo = (id: string) => {
    setActiveSection(id);
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Sticky nav */}
      <nav className="sticky top-0 z-50 bg-brand-navy border-b border-white/5">
        <div className="max-w-7xl mx-auto px-6 py-3 flex items-center gap-6">
          <span className="text-sm font-bold text-white tracking-tight">
            ez<span className="text-brand-teal">care</span>
            <span className="text-brand-slate font-normal ml-2">Design System</span>
          </span>
          <div className="flex items-center gap-1 overflow-x-auto">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => scrollTo(item.id)}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-all ${
                  activeSection === item.id
                    ? 'text-brand-teal bg-brand-teal/10'
                    : 'text-brand-slate hover:text-white hover:bg-white/5'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>
      </nav>

      <div className="max-w-5xl mx-auto px-6 py-12 space-y-20">
        {/* Intro */}
        <div className="text-center max-w-2xl mx-auto">
          <h1 className="text-4xl font-display font-extrabold text-brand-navy tracking-tight mb-4">
            Design System & Tokens
          </h1>
          <p className="text-brand-slate text-lg leading-relaxed">
            Everything a frontend developer needs to build consistent ezcare interfaces.
            Colors, typography, spacing, components, and exportable tokens for React 19 + Tailwind.
          </p>
        </div>

        {/* COLORS */}
        <Section id="colors" label="Color Tokens">
          <div className="space-y-5">
            <ColorRamp name="navy" shades={tokens.color.navy} />
            <ColorRamp name="teal" shades={tokens.color.teal} />
            <ColorRamp name="coral" shades={tokens.color.coral} />
            <ColorRamp name="surface" shades={tokens.color.surface} />
            <ColorRamp name="slate" shades={tokens.color.slate} />
            <ColorRamp name="silver" shades={tokens.color.silver} />
            <ColorRamp name="cloud" shades={tokens.color.cloud} />
          </div>

          <div className="mt-8 grid grid-cols-2 sm:grid-cols-4 gap-3">
            {Object.entries(tokens.color.semantic).map(([name, hex]) => (
              <div key={name} className="flex items-center gap-2 px-3 py-2 rounded-lg border border-brand-silver/30">
                <div className="w-4 h-4 rounded-full" style={{ backgroundColor: hex }} />
                <span className="text-xs font-medium text-brand-navy capitalize">{name}</span>
                <span className="text-[10px] font-mono text-brand-slate ml-auto">{hex}</span>
              </div>
            ))}
          </div>

          <div className="mt-6 bg-brand-navy-50 border border-brand-navy-100 rounded-xl p-5">
            <p className="text-xs font-bold text-brand-navy mb-2">Usage in Tailwind:</p>
            <div className="flex flex-wrap gap-2">
              <CopyButton text="bg-brand-navy" />
              <CopyButton text="text-brand-teal" />
              <CopyButton text="border-brand-coral/20" />
              <CopyButton text="bg-brand-surface-700" />
              <CopyButton text="text-brand-slate-400" />
            </div>
          </div>
        </Section>

        {/* TYPOGRAPHY */}
        <Section id="typography" label="Typography">
          <div className="space-y-8">
            <div>
              <p className="text-xs font-bold text-brand-slate uppercase tracking-wider mb-4">Font Families</p>
              <div className="grid sm:grid-cols-2 gap-4">
                <div className="bg-brand-cloud rounded-xl p-6 border border-brand-silver/30">
                  <p className="font-display text-2xl font-extrabold text-brand-navy tracking-tight">Poppins</p>
                  <p className="text-xs text-brand-slate mt-1">Display font -- headings, hero text, stats</p>
                  <CopyButton text="font-display" />
                </div>
                <div className="bg-brand-cloud rounded-xl p-6 border border-brand-silver/30">
                  <p className="font-sans text-2xl font-semibold text-brand-navy">Inter</p>
                  <p className="text-xs text-brand-slate mt-1">Body font -- paragraphs, labels, UI text</p>
                  <CopyButton text="font-sans" />
                </div>
              </div>
            </div>

            <div>
              <p className="text-xs font-bold text-brand-slate uppercase tracking-wider mb-4">Type Scale</p>
              <div className="space-y-3">
                {[
                  { label: '6xl', class: 'text-6xl font-display font-extrabold', text: 'Hero Display' },
                  { label: '5xl', class: 'text-5xl font-display font-extrabold', text: 'Section Heading' },
                  { label: '4xl', class: 'text-4xl font-display font-extrabold', text: 'Page Title' },
                  { label: '3xl', class: 'text-3xl font-display font-bold', text: 'Card Heading' },
                  { label: '2xl', class: 'text-2xl font-display font-bold', text: 'Subtitle' },
                  { label: 'xl', class: 'text-xl font-semibold', text: 'Feature Title' },
                  { label: 'lg', class: 'text-lg', text: 'Lead paragraph text for introductions' },
                  { label: 'base', class: 'text-base', text: 'Default body text for content blocks' },
                  { label: 'sm', class: 'text-sm', text: 'Secondary text, descriptions, and metadata' },
                  { label: 'xs', class: 'text-xs', text: 'Captions, badges, and micro labels' },
                ].map((item) => (
                  <div key={item.label} className="flex items-baseline gap-4 py-2 border-b border-brand-silver/20 last:border-0">
                    <span className="text-[10px] font-mono text-brand-slate w-10 flex-shrink-0">{item.label}</span>
                    <span className={`${item.class} text-brand-navy tracking-tight leading-tight`}>{item.text}</span>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <p className="text-xs font-bold text-brand-slate uppercase tracking-wider mb-4">Weight Palette</p>
              <div className="flex flex-wrap gap-3">
                {['font-normal', 'font-medium', 'font-semibold', 'font-bold', 'font-extrabold'].map((w) => (
                  <div key={w} className="px-4 py-2 bg-brand-cloud border border-brand-silver/30 rounded-lg">
                    <span className={`text-sm text-brand-navy ${w}`}>{w.replace('font-', '')}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Section>

        {/* SPACING */}
        <Section id="spacing" label="Spacing System (8px base)">
          <div className="space-y-4">
            <p className="text-sm text-brand-slate">All spacing is based on an 8px grid. Use multiples for consistent rhythm.</p>
            <div className="flex flex-wrap items-end gap-3">
              {[1, 2, 3, 4, 5, 6, 8, 10, 12, 16, 20, 24].map((n) => (
                <div key={n} className="flex flex-col items-center gap-1">
                  <div
                    className="bg-brand-teal/20 border border-brand-teal/40 rounded"
                    style={{ width: `${n * 4}px`, height: `${n * 4}px` }}
                  />
                  <span className="text-[9px] font-mono text-brand-slate">{n}</span>
                </div>
              ))}
            </div>
            <div className="mt-4 flex flex-wrap gap-2">
              <CopyButton text="p-4 (16px)" />
              <CopyButton text="gap-6 (24px)" />
              <CopyButton text="py-8 (32px)" />
              <CopyButton text="mt-12 (48px)" />
              <CopyButton text="py-20 (80px)" />
            </div>
          </div>
        </Section>

        {/* BUTTONS */}
        <Section id="buttons" label="Buttons">
          <div className="space-y-8">
            <div>
              <p className="text-xs font-bold text-brand-slate uppercase tracking-wider mb-4">Primary (Coral CTA)</p>
              <div className="flex flex-wrap gap-4 items-center">
                <button className="group inline-flex items-center gap-2 px-8 py-3.5 text-sm font-bold text-white bg-brand-coral rounded-full hover:bg-brand-coral-600 transition-all shadow-lg shadow-pink-500/20 hover:shadow-xl hover:shadow-pink-500/30">
                  Request Pro Forma
                  <ArrowRight size={16} className="transition-transform group-hover:translate-x-0.5" />
                </button>
                <button className="inline-flex items-center gap-2 px-6 py-3 text-sm font-bold text-white bg-brand-coral rounded-full opacity-50 cursor-not-allowed">
                  Disabled
                </button>
              </div>
              <div className="mt-3 flex flex-wrap gap-2">
                <CopyButton text="bg-brand-coral rounded-full" />
                <CopyButton text="hover:bg-brand-coral-600" />
                <CopyButton text="shadow-lg shadow-pink-500/20" />
              </div>
            </div>

            <div>
              <p className="text-xs font-bold text-brand-slate uppercase tracking-wider mb-4">Secondary (Ghost/Outline)</p>
              <div className="flex flex-wrap gap-4 items-center">
                <button className="inline-flex items-center gap-2 px-7 py-3 text-sm font-semibold text-brand-teal border-2 border-brand-teal/40 rounded-full hover:border-brand-teal hover:bg-brand-teal/5 transition-all">
                  Become a Partner
                </button>
                <div className="bg-brand-navy rounded-xl px-6 py-4">
                  <button className="inline-flex items-center gap-2 px-7 py-3 text-sm font-semibold text-slate-300 border-2 border-slate-600 rounded-full hover:border-brand-teal hover:text-brand-teal transition-all">
                    Schedule a Demo
                  </button>
                </div>
              </div>
            </div>

            <div>
              <p className="text-xs font-bold text-brand-slate uppercase tracking-wider mb-4">Sizes</p>
              <div className="flex flex-wrap gap-3 items-center">
                <button className="px-4 py-2 text-xs font-bold text-white bg-brand-coral rounded-full">Small</button>
                <button className="px-6 py-2.5 text-sm font-bold text-white bg-brand-coral rounded-full">Medium</button>
                <button className="px-8 py-3.5 text-base font-bold text-white bg-brand-coral rounded-full">Large</button>
                <button className="px-10 py-4 text-lg font-bold text-white bg-brand-coral rounded-full">XL</button>
              </div>
            </div>
          </div>
        </Section>

        {/* CARDS */}
        <Section id="cards" label="Cards">
          <div className="grid sm:grid-cols-2 gap-6">
            {/* Light card */}
            <div>
              <p className="text-xs font-bold text-brand-slate uppercase tracking-wider mb-3">Light Background</p>
              <div className="bg-gradient-to-b from-white to-brand-cloud/50 rounded-2xl p-8 border border-slate-100 shadow-sm hover:shadow-xl hover:shadow-teal-500/8 hover:-translate-y-1 hover:border-brand-teal/20 transition-all duration-300 cursor-pointer">
                <div className="w-14 h-14 rounded-2xl bg-brand-teal/10 text-brand-teal flex items-center justify-center mb-5">
                  <Shield size={26} />
                </div>
                <h3 className="text-xl font-display font-bold text-brand-navy mb-3">Feature Card</h3>
                <p className="text-brand-slate leading-relaxed text-sm">Gradient from white to cloud, teal border on hover, subtle shadow glow.</p>
              </div>
            </div>

            {/* Dark card */}
            <div>
              <p className="text-xs font-bold text-brand-slate uppercase tracking-wider mb-3">Dark Background</p>
              <div className="bg-gradient-to-b from-brand-surface-700/70 to-brand-surface-800/50 rounded-2xl p-8 border border-white/5 hover:border-brand-teal/20 hover:shadow-lg hover:shadow-brand-teal/5 transition-all duration-300 cursor-pointer">
                <div className="w-14 h-14 rounded-2xl bg-brand-teal/10 text-brand-teal flex items-center justify-center mb-5">
                  <TrendingUp size={26} />
                </div>
                <h3 className="text-xl font-display font-bold text-white mb-3">Stat Card</h3>
                <p className="text-brand-slate leading-relaxed text-sm">Surface gradient with teal accent, used on navy backgrounds.</p>
              </div>
            </div>

            {/* Patient portal card */}
            <div className="sm:col-span-2">
              <p className="text-xs font-bold text-brand-slate uppercase tracking-wider mb-3">Patient Portal Card</p>
              <div className="bg-white rounded-xl border border-slate-100 p-5 hover:border-brand-teal/30 hover:shadow-md transition-all cursor-pointer max-w-md">
                <div className="flex gap-4">
                  <div className="w-14 h-14 rounded-xl bg-brand-teal/5 flex items-center justify-center flex-shrink-0">
                    <Heart size={22} className="text-brand-teal" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h4 className="text-sm font-bold text-brand-navy font-display">Blood Glucose Monitor</h4>
                    <p className="text-xs text-brand-slate mt-0.5">Continuous monitoring system</p>
                    <div className="mt-2 flex items-center gap-2">
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 bg-brand-teal/10 text-teal-700 text-[10px] font-bold rounded-full uppercase tracking-wide">
                        <Check size={10} /> Endorsed
                      </span>
                      <span className="inline-flex items-center px-2 py-0.5 bg-brand-navy/5 text-brand-navy text-[10px] font-bold rounded-full uppercase tracking-wide">
                        FSA/HSA
                      </span>
                    </div>
                  </div>
                  <div className="text-right flex-shrink-0">
                    <p className="text-sm font-bold text-brand-navy">$154.00</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Section>

        {/* BADGES */}
        <Section id="badges" label="Badges & Tags">
          <div className="space-y-6">
            <div className="flex flex-wrap gap-3">
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-brand-teal/10 border border-brand-teal/20">
                <span className="w-1.5 h-1.5 rounded-full bg-brand-teal animate-pulse" />
                <span className="text-xs font-bold text-brand-teal tracking-wide uppercase">Active</span>
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-brand-coral/10 border border-brand-coral/20">
                <Zap size={12} className="text-brand-coral" />
                <span className="text-xs font-semibold text-brand-coral tracking-wide uppercase">New Feature</span>
              </span>
              <span className="inline-flex items-center gap-1 px-2.5 py-1 bg-brand-teal/10 text-teal-700 text-[10px] font-bold rounded-full uppercase tracking-wide">
                <Check size={10} /> Endorsed by Care Team
              </span>
              <span className="inline-flex items-center px-2.5 py-1 bg-brand-navy/5 text-brand-navy text-[10px] font-bold rounded-full uppercase tracking-wide">
                FSA/HSA Eligible
              </span>
              <span className="inline-flex items-center gap-1 px-2.5 py-1 bg-emerald-50 text-emerald-700 text-[10px] font-bold rounded-full uppercase tracking-wide">
                <CheckCircle2 size={10} /> Verified
              </span>
            </div>
            <div className="flex flex-wrap gap-2">
              <CopyButton text="bg-brand-teal/10 border-brand-teal/20 rounded-full" />
              <CopyButton text="bg-brand-coral/10 border-brand-coral/20 rounded-full" />
            </div>
          </div>
        </Section>

        {/* INPUTS */}
        <Section id="inputs" label="Form Inputs">
          <div className="grid sm:grid-cols-2 gap-6 max-w-2xl">
            <div>
              <label className="block text-xs font-semibold text-brand-navy mb-1.5">Email Address</label>
              <input
                type="email"
                placeholder="provider@hospital.org"
                className="w-full px-4 py-2.5 text-sm text-brand-navy bg-white border border-brand-silver/60 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-teal/30 focus:border-brand-teal transition-all placeholder:text-brand-slate/50"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-brand-navy mb-1.5">Organization</label>
              <input
                type="text"
                placeholder="University Hospital"
                className="w-full px-4 py-2.5 text-sm text-brand-navy bg-white border border-brand-silver/60 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-teal/30 focus:border-brand-teal transition-all placeholder:text-brand-slate/50"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-brand-navy mb-1.5">Patient Count</label>
              <select className="w-full px-4 py-2.5 text-sm text-brand-navy bg-white border border-brand-silver/60 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-teal/30 focus:border-brand-teal transition-all">
                <option>Select range...</option>
                <option>Under 100,000</option>
                <option>100,000 - 500,000</option>
                <option>500,000 - 1,000,000</option>
                <option>Over 1,000,000</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold text-brand-navy mb-1.5">Search</label>
              <div className="relative">
                <input
                  type="text"
                  placeholder="Search for health products..."
                  className="w-full px-4 py-2.5 pl-10 text-sm text-brand-navy bg-brand-cloud border border-brand-silver/40 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-teal/30 focus:border-brand-teal focus:bg-white transition-all placeholder:text-brand-slate/50"
                />
                <Activity size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-brand-slate" />
              </div>
            </div>
          </div>
        </Section>

        {/* FEEDBACK */}
        <Section id="feedback" label="Feedback & Alerts">
          <div className="space-y-3 max-w-lg">
            <div className="flex items-start gap-3 px-4 py-3 rounded-xl bg-emerald-50 border border-emerald-100">
              <CheckCircle2 size={18} className="text-emerald-600 flex-shrink-0 mt-0.5" />
              <div>
                <p className="text-sm font-semibold text-emerald-800">Order confirmed</p>
                <p className="text-xs text-emerald-600 mt-0.5">Your recommendations have been sent to the patient portal.</p>
              </div>
            </div>
            <div className="flex items-start gap-3 px-4 py-3 rounded-xl bg-amber-50 border border-amber-100">
              <AlertCircle size={18} className="text-amber-600 flex-shrink-0 mt-0.5" />
              <div>
                <p className="text-sm font-semibold text-amber-800">Review required</p>
                <p className="text-xs text-amber-600 mt-0.5">2 products need clinical validation before publishing.</p>
              </div>
            </div>
            <div className="flex items-start gap-3 px-4 py-3 rounded-xl bg-red-50 border border-red-100">
              <XCircle size={18} className="text-red-600 flex-shrink-0 mt-0.5" />
              <div>
                <p className="text-sm font-semibold text-red-800">Payment failed</p>
                <p className="text-xs text-red-600 mt-0.5">Unable to process. Please update payment method.</p>
              </div>
            </div>
            <div className="flex items-start gap-3 px-4 py-3 rounded-xl bg-brand-teal/5 border border-brand-teal/10">
              <Info size={18} className="text-brand-teal flex-shrink-0 mt-0.5" />
              <div>
                <p className="text-sm font-semibold text-brand-navy">Pro tip</p>
                <p className="text-xs text-brand-slate mt-0.5">Add FSA/HSA eligibility tags to increase conversion by 32%.</p>
              </div>
            </div>
          </div>
        </Section>

        {/* PATTERNS */}
        <Section id="patterns" label="UI Patterns">
          <div className="space-y-8">
            {/* Dark section pattern */}
            <div>
              <p className="text-xs font-bold text-brand-slate uppercase tracking-wider mb-3">Dark Section (Dimensional Depth)</p>
              <div className="relative overflow-hidden bg-brand-navy rounded-2xl p-10">
                <div className="absolute inset-0">
                  <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-[#081525] via-brand-navy to-[#0d2240]" />
                  <div className="absolute top-10 left-1/4 w-48 h-48 bg-brand-teal/4 rounded-full blur-[80px]" />
                  <div className="absolute bottom-0 right-1/4 w-40 h-40 bg-brand-coral/3 rounded-full blur-[60px]" />
                </div>
                <div className="relative text-center">
                  <h3 className="text-2xl font-display font-extrabold text-white tracking-tight">Dimensional Navy Section</h3>
                  <p className="text-brand-slate mt-2 text-sm">Multi-layer gradients + ambient blob overlays for depth</p>
                </div>
              </div>
              <div className="mt-3 flex flex-wrap gap-2">
                <CopyButton text="from-[#081525] via-brand-navy to-[#0d2240]" />
                <CopyButton text="bg-brand-teal/4 blur-[80px]" />
                <CopyButton text="bg-brand-coral/3 blur-[60px]" />
              </div>
            </div>

            {/* Stat group */}
            <div>
              <p className="text-xs font-bold text-brand-slate uppercase tracking-wider mb-3">Stat Group</p>
              <div className="bg-brand-navy rounded-2xl p-8">
                <div className="grid grid-cols-3 gap-4">
                  {[
                    { value: '$18.4M', label: 'Annual Revenue' },
                    { value: '26%', label: 'Net Margin' },
                    { value: '48hrs', label: 'To Pro Forma' },
                  ].map((stat, i) => (
                    <div key={i} className="bg-gradient-to-b from-brand-surface-700/80 to-brand-surface-800/60 backdrop-blur border border-brand-teal/10 rounded-2xl px-5 py-5 text-center hover:border-brand-teal/25 transition-all duration-300">
                      <p className="text-2xl font-display font-extrabold text-white tracking-tight">{stat.value}</p>
                      <p className="mt-1 text-xs text-brand-slate font-medium">{stat.label}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Icon containers */}
            <div>
              <p className="text-xs font-bold text-brand-slate uppercase tracking-wider mb-3">Icon Containers</p>
              <div className="flex flex-wrap gap-4 items-center">
                <div className="w-14 h-14 rounded-2xl bg-brand-teal/10 text-brand-teal flex items-center justify-center">
                  <Shield size={26} />
                </div>
                <div className="w-14 h-14 rounded-2xl bg-brand-coral/10 text-brand-coral flex items-center justify-center">
                  <Heart size={26} />
                </div>
                <div className="w-14 h-14 rounded-2xl bg-brand-teal text-white flex items-center justify-center">
                  <Activity size={26} />
                </div>
                <div className="w-12 h-12 rounded-xl bg-white/10 backdrop-blur border border-white/10 text-white flex items-center justify-center bg-brand-navy">
                  <TrendingUp size={22} />
                </div>
                <div className="w-10 h-10 rounded-full bg-brand-teal text-white flex items-center justify-center shadow-lg shadow-teal-500/20">
                  <span className="text-sm font-display font-bold">1</span>
                </div>
              </div>
            </div>
          </div>
        </Section>

        {/* EXPORT */}
        <Section id="export" label="Export & Integration">
          <div className="space-y-6">
            <div className="bg-brand-navy rounded-2xl p-8">
              <h3 className="text-lg font-display font-bold text-white mb-4">For React 19 + Tailwind v4</h3>
              <div className="space-y-4">
                <div>
                  <p className="text-xs font-bold text-brand-teal mb-2">1. Install the preset</p>
                  <div className="bg-brand-surface rounded-lg p-4 font-mono text-xs text-brand-slate leading-relaxed">
                    <p className="text-white">// tailwind.config.js (or use @theme in v4)</p>
                    <p>import ezcarePreset from './design-system/preset';</p>
                    <p className="mt-2 text-white">export default {'{'}</p>
                    <p>&nbsp;&nbsp;presets: [ezcarePreset],</p>
                    <p>&nbsp;&nbsp;content: ['./src/**/*.tsx'],</p>
                    <p className="text-white">{'}'}</p>
                  </div>
                </div>
                <div>
                  <p className="text-xs font-bold text-brand-teal mb-2">2. Import tokens directly (optional)</p>
                  <div className="bg-brand-surface rounded-lg p-4 font-mono text-xs text-brand-slate leading-relaxed">
                    <p>import {'{'} tokens {'}'} from './design-system/tokens';</p>
                    <p className="mt-2 text-white">// Use in JS when needed:</p>
                    <p>const primaryColor = tokens.color.teal.DEFAULT;</p>
                    <p>const headingFont = tokens.typography.fontFamily.display;</p>
                  </div>
                </div>
                <div>
                  <p className="text-xs font-bold text-brand-teal mb-2">3. Add Google Fonts</p>
                  <div className="bg-brand-surface rounded-lg p-4 font-mono text-xs text-brand-slate leading-relaxed break-all">
                    <p>&lt;link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=Poppins:wght@600;700;800&display=swap" rel="stylesheet" /&gt;</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-brand-cloud border border-brand-silver/40 rounded-xl p-6">
              <h4 className="text-sm font-bold text-brand-navy mb-3">What's included:</h4>
              <div className="grid sm:grid-cols-2 gap-2">
                {[
                  'src/design-system/tokens.ts -- All raw values',
                  'src/design-system/preset.ts -- Drop-in Tailwind config',
                  '7 color ramps (50-900 each shade)',
                  '4 semantic colors (success, warning, error, info)',
                  '2 font families with weight guidance',
                  '8px spacing grid',
                  'Border radius scale',
                  'Shadow system + branded glow variants',
                  'Animation duration & easing tokens',
                  'TypeScript types for all tokens',
                ].map((item, i) => (
                  <div key={i} className="flex items-start gap-2">
                    <Check size={14} className="text-brand-teal mt-0.5 flex-shrink-0" />
                    <span className="text-xs text-brand-slate">{item}</span>
                  </div>
                ))}
              </div>
            </div>

            <button
              onClick={() => {
                const content = JSON.stringify(tokens, null, 2);
                const blob = new Blob([content], { type: 'application/json' });
                const url = URL.createObjectURL(blob);
                const a = document.createElement('a');
                a.href = url;
                a.download = 'ezcare-design-tokens.json';
                document.body.appendChild(a);
                a.click();
                document.body.removeChild(a);
                URL.revokeObjectURL(url);
              }}
              className="inline-flex items-center gap-2 px-6 py-3 text-sm font-bold text-white bg-brand-coral rounded-full hover:bg-brand-coral-600 transition-all shadow-lg shadow-pink-500/20"
            >
              <Download size={16} />
              Download Full Token Set (JSON)
            </button>
          </div>
        </Section>
      </div>
    </div>
  );
}
