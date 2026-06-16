import { useState, useRef } from "react";
import {
  ArrowRight,
  Check,
  Zap,
  Users,
  Building2,
  Stethoscope,
  Activity,
  TrendingUp,
  Award,
  Menu,
  X,
  Truck,
  BarChart3,
  Eye,
  Shield,
  Heart,
  Sparkles,
  Download,
} from "lucide-react";

function MolecularMark({ size = 28, color = "#00C9A7" }: { size?: number; color?: string }) {
  const s = size;
  const cx = s / 2;
  const cy = s / 2;
  const centerR = s * 0.16;
  const nodeR = s * 0.09;
  const armLen = s * 0.32;
  const connW = s * 0.05;
  const crossArm = centerR * 0.55;
  const crossW = centerR * 0.32;
  const angles = [Math.PI, Math.PI + (2 * Math.PI) / 3, Math.PI - (2 * Math.PI) / 3];
  const nodes = angles.map((a) => ({ x: cx + Math.cos(a) * armLen, y: cy + Math.sin(a) * armLen }));

  return (
    <svg width={s} height={s} viewBox={`0 0 ${s} ${s}`} fill="none">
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

function exportSectionAsSvg(el: HTMLElement | null, filename: string) {
  if (!el) return;
  const rect = el.getBoundingClientRect();
  const svgNS = "http://www.w3.org/2000/svg";
  const svg = document.createElementNS(svgNS, "svg");
  svg.setAttribute("xmlns", svgNS);
  svg.setAttribute("width", String(rect.width));
  svg.setAttribute("height", String(rect.height));
  svg.setAttribute("viewBox", `0 0 ${rect.width} ${rect.height}`);
  const fo = document.createElementNS(svgNS, "foreignObject");
  fo.setAttribute("width", "100%");
  fo.setAttribute("height", "100%");
  const clone = el.cloneNode(true) as HTMLElement;
  clone.style.margin = "0";
  fo.appendChild(clone);
  svg.appendChild(fo);
  const serializer = new XMLSerializer();
  const svgString = serializer.serializeToString(svg);
  const blob = new Blob([svgString], { type: "image/svg+xml" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

export default function MarketingPage() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const heroRef = useRef<HTMLElement>(null);
  const revenueRef = useRef<HTMLElement>(null);
  const featuresRef = useRef<HTMLElement>(null);

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setMobileMenuOpen(false);
  };

  return (
    <div className="min-h-screen bg-white font-sans antialiased">
      {/* ───── NAVBAR ───── */}
      <nav className="sticky top-0 z-50 bg-brand-navy/95 backdrop-blur-md border-b border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-1.5 cursor-pointer" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>
              <MolecularMark size={28} color="#00C9A7" />
              <span className="text-xl font-display font-bold tracking-tight">
                <span className="text-white">ez</span>
                <span className="text-brand-teal">care</span>
              </span>
            </div>

            <div className="hidden md:flex items-center gap-8">
              <button onClick={() => scrollTo("how-it-works")} className="text-sm font-medium text-slate-400 hover:text-brand-teal transition-colors">How It Works</button>
              <button onClick={() => scrollTo("revenue")} className="text-sm font-medium text-slate-400 hover:text-brand-teal transition-colors">Revenue</button>
              <button onClick={() => scrollTo("features")} className="text-sm font-medium text-slate-400 hover:text-brand-teal transition-colors">Features</button>
            </div>

            <div className="hidden md:flex items-center gap-3">
              <button className="px-6 py-2.5 text-sm font-bold text-white bg-brand-coral rounded-full hover:bg-brand-coral-dark transition-all shadow-md shadow-pink-500/20 hover:shadow-lg hover:shadow-pink-500/30">
                Request Pro Forma
              </button>
            </div>

            <button className="md:hidden p-2 text-slate-400" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
              {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <div className="md:hidden border-t border-white/5 bg-brand-navy">
            <div className="px-4 py-4 space-y-3">
              <button onClick={() => scrollTo("how-it-works")} className="block w-full text-left text-sm font-medium text-slate-400 hover:text-brand-teal py-2">How It Works</button>
              <button onClick={() => scrollTo("revenue")} className="block w-full text-left text-sm font-medium text-slate-400 hover:text-brand-teal py-2">Revenue</button>
              <button onClick={() => scrollTo("features")} className="block w-full text-left text-sm font-medium text-slate-400 hover:text-brand-teal py-2">Features</button>
              <button className="w-full px-5 py-2.5 text-sm font-bold text-white bg-brand-coral rounded-full hover:bg-brand-coral-dark transition-all">Request Pro Forma</button>
            </div>
          </div>
        )}
      </nav>

      {/* ───── HERO (Deep Blue Dimensional) ───── */}
      <section ref={heroRef} className="relative overflow-hidden bg-brand-navy">
        {/* Dimensional depth */}
        <div className="absolute inset-0">
          <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-b from-[#081525] via-brand-navy to-[#0d2240]" />
          <div className="absolute top-20 left-1/4 w-[600px] h-[600px] bg-brand-teal/4 rounded-full blur-[140px]" />
          <div className="absolute bottom-0 right-1/3 w-[500px] h-[500px] bg-brand-coral/3 rounded-full blur-[120px]" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[900px] bg-brand-surface/20 rounded-full blur-[150px]" />
          <div className="absolute inset-0 opacity-[0.02]" style={{ backgroundImage: 'radial-gradient(circle, #fff 1px, transparent 1px)', backgroundSize: '48px 48px' }} />
        </div>

        <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-28 lg:py-36 text-center">
          {/* Logo lockup - mark and text at same x-height */}
          <div className="flex items-center justify-center gap-2.5 mb-6">
            <span className="inline-flex items-center gap-1 px-4 py-1.5 rounded-full bg-brand-teal/10 border border-brand-teal/20">
              <span className="w-1.5 h-1.5 rounded-full bg-brand-teal animate-pulse" />
              <span className="text-xs font-bold text-brand-teal tracking-wide uppercase">T2 Ignite</span>
            </span>
            <span className="text-xs font-semibold text-slate-500 uppercase tracking-widest">Wellness Revenue Platform</span>
          </div>

          <div className="flex items-center justify-center gap-3 mb-4">
            <MolecularMark size={72} color="#00C9A7" />
            <span className="text-[72px] sm:text-[90px] font-display font-extrabold tracking-[-0.04em] text-white leading-none">
              ezcare
            </span>
          </div>
          <p className="text-xs font-medium text-slate-500 tracking-widest uppercase mb-10">Patent Pending</p>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-display font-extrabold leading-[1.1] tracking-tight text-white">
            Your patients are buying wellness products.
            <br />
            <span className="text-brand-coral">Just not from you.</span>
          </h1>

          <p className="mt-8 text-lg sm:text-xl text-slate-400 max-w-2xl mx-auto leading-relaxed font-sans">
            A wellness revenue platform for health systems, built inside the EHR and patient portal you already use.
          </p>

          <div className="mt-12 flex flex-wrap justify-center gap-4">
            <button className="group inline-flex items-center gap-2.5 px-10 py-4 text-base font-bold text-white bg-brand-coral rounded-full hover:bg-brand-coral-dark transition-all shadow-xl shadow-pink-500/20 hover:shadow-2xl hover:shadow-pink-500/30">
              Request a No-Cost Pro Forma
              <ArrowRight size={18} className="transition-transform group-hover:translate-x-0.5" />
            </button>
            <button className="inline-flex items-center gap-2 px-8 py-4 text-sm font-semibold text-brand-teal border-2 border-brand-teal/40 rounded-full hover:border-brand-teal hover:bg-brand-teal/5 transition-all">
              Become a Beta Partner
            </button>
          </div>

          {/* Stat cards */}
          <div className="mt-14 grid grid-cols-3 gap-4 max-w-3xl mx-auto">
            {[
              { value: "$18.4M", label: "Revenue (1M patients, 6% capture)" },
              { value: "$4.8M", label: "Annual earnings @ 26% margin" },
              { value: "$601", label: "Per-capita online wellness spend" },
            ].map((stat, i) => (
              <div key={i} className="bg-gradient-to-b from-brand-surface-700/80 to-brand-surface-800/60 backdrop-blur border border-brand-teal/10 rounded-2xl px-5 py-5 hover:border-brand-teal/25 transition-all duration-300">
                <p className="text-2xl sm:text-3xl font-display font-extrabold text-white tracking-tight">{stat.value}</p>
                <p className="mt-1.5 text-xs sm:text-sm text-slate-400 font-medium font-sans">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>

        <button
          onClick={() => exportSectionAsSvg(heroRef.current, "ezcare-marketing-hero.svg")}
          className="absolute bottom-4 right-4 inline-flex items-center gap-1.5 px-3 py-1.5 text-[10px] font-medium text-slate-500 bg-white/10 backdrop-blur border border-white/10 rounded-lg hover:bg-white/20 transition-all"
        >
          <Download className="w-3 h-3" />
          Export SVG
        </button>
      </section>

      {/* ───── HOW IT WORKS ───── */}
      <section id="how-it-works" className="bg-white py-20 sm:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="inline-block text-xs font-bold uppercase tracking-widest text-brand-teal mb-3">Simple Process</span>
            <h2 className="text-3xl sm:text-4xl font-display font-extrabold text-brand-navy tracking-tight">How It Works</h2>
            <p className="mt-4 text-brand-slate text-lg leading-relaxed font-sans">From clinical encounter to doorstep delivery in three simple steps.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-10 lg:gap-16 relative">
            <div className="hidden md:block absolute top-16 left-[20%] right-[20%] h-0.5 bg-gradient-to-r from-brand-teal via-brand-teal/40 to-brand-teal" />

            {[
              { step: 1, icon: Stethoscope, title: "Provider Recommends", desc: "During a patient visit, the provider selects evidence-based products tailored to the patient's specific health needs." },
              { step: 2, icon: Eye, title: "Patient Reviews", desc: "The patient receives a personalized portal with curated recommendations, complete with clinical rationale." },
              { step: 3, icon: Truck, title: "Delivered to Door", desc: "Products ship directly to the patient with real-time tracking. You earn commission automatically." },
            ].map((s, i) => (
              <div key={i} className="relative text-center">
                <div className="relative z-10 w-14 h-14 rounded-full bg-brand-teal text-white text-xl font-display font-bold flex items-center justify-center mx-auto shadow-lg shadow-teal-500/20">
                  {s.step}
                </div>
                <div className="mt-8 bg-gradient-to-b from-white to-brand-cloud rounded-2xl p-8 border border-slate-100 shadow-sm hover:shadow-lg hover:shadow-teal-500/5 hover:-translate-y-0.5 transition-all duration-300">
                  <div className="w-12 h-12 rounded-xl bg-brand-teal/10 text-brand-teal flex items-center justify-center mx-auto mb-5">
                    <s.icon size={22} />
                  </div>
                  <h3 className="text-lg font-display font-bold text-brand-navy mb-3">{s.title}</h3>
                  <p className="text-brand-slate leading-relaxed text-sm font-sans">{s.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ───── REVENUE (Deep Blue Dimensional) ───── */}
      <section id="revenue" ref={revenueRef} className="relative overflow-hidden bg-brand-navy py-20 sm:py-28">
        <div className="absolute inset-0">
          <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-[#081525] via-brand-navy to-[#0d2240]" />
          <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-brand-coral/4 rounded-full blur-[120px]" />
          <div className="absolute bottom-0 right-1/4 w-[600px] h-[600px] bg-brand-teal/3 rounded-full blur-[120px]" />
        </div>

        <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-brand-coral/10 border border-brand-coral/20 mb-6">
            <Sparkles size={14} className="text-brand-coral" />
            <span className="text-xs font-semibold text-brand-coral tracking-wide uppercase">Revenue Opportunity</span>
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-extrabold text-white tracking-tight leading-tight">
            A New Revenue Stream,{" "}
            <span className="text-brand-coral">Zero Overhead</span>
          </h2>
          <p className="mt-6 text-slate-400 text-lg max-w-2xl mx-auto leading-relaxed font-sans">
            Your patients are already purchasing wellness products online. EZCare lets you capture that revenue with clinically validated recommendations -- no additional staff, no inventory, no risk.
          </p>

          <div className="mt-14 grid sm:grid-cols-3 gap-6">
            {[
              { value: "$608-$1,500", label: "Revenue per patient annually", icon: TrendingUp },
              { value: "0 FTEs", label: "Additional staff needed", icon: Users },
              { value: "48hrs", label: "From signup to pro forma", icon: Zap },
            ].map((item, i) => (
              <div key={i} className="bg-gradient-to-b from-brand-surface-700/70 to-brand-surface-800/50 backdrop-blur border border-white/5 rounded-2xl p-8 hover:border-brand-coral/20 hover:shadow-lg hover:shadow-brand-coral/5 transition-all duration-300">
                <div className="w-12 h-12 rounded-xl bg-brand-coral/10 text-brand-coral flex items-center justify-center mx-auto mb-5">
                  <item.icon size={22} />
                </div>
                <p className="text-2xl sm:text-3xl font-display font-extrabold text-white tracking-tight">{item.value}</p>
                <p className="mt-2 text-sm text-slate-400 font-medium font-sans">{item.label}</p>
              </div>
            ))}
          </div>

          <div className="mt-12">
            <button className="group inline-flex items-center gap-2.5 px-10 py-4 text-base font-bold text-white bg-brand-coral rounded-full hover:bg-brand-coral-dark transition-all shadow-xl shadow-pink-500/20 hover:shadow-2xl hover:shadow-pink-500/30">
              Build My Revenue Model
              <ArrowRight size={18} className="transition-transform group-hover:translate-x-0.5" />
            </button>
            <p className="mt-4 text-sm text-slate-500 font-sans">No cost. No commitment. Delivered in 48 hours.</p>
          </div>
        </div>

        <button
          onClick={() => exportSectionAsSvg(revenueRef.current, "ezcare-revenue.svg")}
          className="absolute bottom-4 right-4 inline-flex items-center gap-1.5 px-3 py-1.5 text-[10px] font-medium text-slate-500 bg-white/10 backdrop-blur border border-white/10 rounded-lg hover:bg-white/20 transition-all"
        >
          <Download className="w-3 h-3" />
          Export SVG
        </button>
      </section>

      {/* ───── FEATURES ───── */}
      <section id="features" ref={featuresRef} className="bg-brand-cloud py-20 sm:py-28 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="inline-block text-xs font-bold uppercase tracking-widest text-brand-teal mb-3">Platform Capabilities</span>
            <h2 className="text-3xl sm:text-4xl font-display font-extrabold text-brand-navy tracking-tight">Built for Modern Healthcare</h2>
            <p className="mt-4 text-brand-slate text-lg leading-relaxed font-sans">Purpose-built to integrate seamlessly into clinical workflows, delivering value from day one.</p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { icon: Stethoscope, title: "EHR Integration", desc: "Seamlessly integrates with existing electronic health record systems. No disruption to workflows." },
              { icon: Shield, title: "Evidence-Based", desc: "Every recommendation backed by clinical data and peer-reviewed research." },
              { icon: TrendingUp, title: "Revenue Growth", desc: "New revenue streams with product commissions while improving patient outcomes." },
              { icon: Activity, title: "AI-Powered Matching", desc: "Proprietary algorithm matches patients with right products based on clinical profile." },
              { icon: Heart, title: "Better Outcomes", desc: "Patients using provider-recommended products show higher compliance and improved markers." },
              { icon: BarChart3, title: "Real-Time Analytics", desc: "Track recommendation performance, engagement, and revenue with a comprehensive dashboard." },
            ].map((f, i) => (
              <div key={i} className="group bg-gradient-to-b from-white to-brand-cloud/50 rounded-2xl p-8 border border-slate-100 shadow-sm hover:shadow-xl hover:shadow-teal-500/8 hover:-translate-y-1 hover:border-brand-teal/20 transition-all duration-300">
                <div className="w-14 h-14 rounded-2xl bg-brand-teal/10 text-brand-teal flex items-center justify-center mb-6 group-hover:bg-brand-teal group-hover:text-white transition-colors duration-300">
                  <f.icon size={26} />
                </div>
                <h3 className="text-xl font-display font-bold text-brand-navy mb-3">{f.title}</h3>
                <p className="text-brand-slate leading-relaxed font-sans">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>

        <button
          onClick={() => exportSectionAsSvg(featuresRef.current, "ezcare-features.svg")}
          className="absolute bottom-4 right-4 inline-flex items-center gap-1.5 px-3 py-1.5 text-[10px] font-medium text-brand-slate bg-white border border-brand-silver/50 rounded-lg hover:bg-brand-cloud hover:text-brand-teal transition-all"
        >
          <Download className="w-3 h-3" />
          Export SVG
        </button>
      </section>

      {/* ───── PATIENT PREVIEW ───── */}
      <section className="bg-white py-20 sm:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <div className="max-w-xl">
              <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-brand-teal/10 border border-brand-teal/20 mb-6">
                <Activity size={14} className="text-brand-teal" />
                <span className="text-xs font-semibold text-brand-teal tracking-wide uppercase">Patient Experience</span>
              </span>
              <h2 className="text-3xl sm:text-4xl font-display font-extrabold text-brand-navy tracking-tight leading-tight">
                A Personalized Portal Patients{" "}
                <span className="text-brand-teal">Actually Trust</span>
              </h2>
              <p className="mt-6 text-brand-slate text-lg leading-relaxed font-sans">
                Patients receive curated product recommendations directly from their healthcare provider -- not an algorithm, not an ad. This trust drives compliance and better outcomes.
              </p>
              <div className="mt-8 space-y-4">
                {[
                  "Provider-endorsed recommendations build confidence",
                  "FSA/HSA eligible products flagged automatically",
                  "Direct-to-door shipping with real-time tracking",
                  "Clinical rationale included with every recommendation",
                ].map((item, i) => (
                  <div key={i} className="flex items-start gap-3">
                    <div className="w-5 h-5 rounded-full bg-brand-teal/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <Check size={12} className="text-brand-teal" />
                    </div>
                    <span className="text-sm text-slate-700 leading-relaxed font-sans">{item}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="relative flex justify-center lg:justify-end">
              <div className="w-full max-w-md">
                <div className="bg-white rounded-2xl shadow-2xl shadow-slate-200/60 border border-slate-100 overflow-hidden">
                  <div className="px-6 pt-6 pb-4 border-b border-slate-100">
                    <div className="flex items-center gap-3 mb-3">
                      <div className="w-10 h-10 rounded-xl bg-brand-teal flex items-center justify-center">
                        <MolecularMark size={22} color="white" />
                      </div>
                      <div>
                        <h3 className="text-sm font-bold text-brand-navy font-display">Recommendation Portal</h3>
                        <p className="text-xs text-brand-slate">Personalized for you</p>
                      </div>
                    </div>
                    <div className="bg-brand-teal/5 border border-brand-teal/10 rounded-lg px-3 py-2">
                      <p className="text-xs text-teal-700 font-medium">
                        <Check size={12} className="inline mr-1 -mt-0.5 text-brand-teal" />
                        Your provider created <span className="font-bold">2 recommendations</span>
                      </p>
                    </div>
                  </div>

                  <div className="p-6 space-y-4">
                    {[
                      { name: "Blood Glucose Monitor", desc: "Continuous monitoring system", price: "$154.00" },
                      { name: "Body Smart Digital Scale", desc: "Weight & body composition", price: "$97.00" },
                    ].map((product, i) => (
                      <div key={i} className="bg-white rounded-xl border border-slate-100 p-4 hover:border-brand-teal/30 hover:shadow-md transition-all cursor-pointer">
                        <div className="flex gap-4">
                          <div className="w-14 h-14 rounded-xl bg-brand-teal/5 flex items-center justify-center flex-shrink-0">
                            <Heart size={22} className="text-brand-teal" />
                          </div>
                          <div className="flex-1 min-w-0">
                            <h4 className="text-sm font-bold text-brand-navy font-display">{product.name}</h4>
                            <p className="text-xs text-brand-slate mt-0.5">{product.desc}</p>
                            <div className="mt-2 flex items-center gap-2">
                              <span className="inline-flex items-center gap-1 px-2 py-0.5 bg-brand-teal/10 text-teal-700 text-[10px] font-bold rounded-full uppercase tracking-wide">
                                <Check size={10} /> Endorsed
                              </span>
                            </div>
                          </div>
                          <div className="text-right flex-shrink-0">
                            <p className="text-sm font-bold text-brand-navy">{product.price}</p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="absolute -top-4 -right-4 bg-white rounded-xl shadow-lg shadow-slate-200/50 border border-slate-100 px-3 py-2 flex items-center gap-2">
                  <div className="w-6 h-6 rounded-full bg-brand-coral/10 flex items-center justify-center">
                    <TrendingUp size={12} className="text-brand-coral" />
                  </div>
                  <span className="text-xs font-bold text-brand-navy">+32% Revenue</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ───── STATS ───── */}
      <section className="relative overflow-hidden bg-brand-teal py-20 sm:py-24">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 left-1/4 w-64 h-64 bg-white rounded-full blur-3xl" />
          <div className="absolute bottom-0 right-1/4 w-80 h-80 bg-white rounded-full blur-3xl" />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <h2 className="text-3xl sm:text-4xl font-display font-extrabold text-white tracking-tight">Trusted Across Healthcare</h2>
            <p className="mt-4 text-white/70 text-lg max-w-2xl mx-auto font-sans">Real results from real healthcare organizations.</p>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { value: "500+", label: "Health Systems", icon: Building2 },
              { value: "2M+", label: "Patients Served", icon: Users },
              { value: "98%", label: "Satisfaction", icon: Award },
              { value: "$50M+", label: "Revenue Generated", icon: BarChart3 },
            ].map((stat, i) => (
              <div key={i} className="text-center group">
                <div className="w-14 h-14 rounded-2xl bg-white/10 backdrop-blur border border-white/10 flex items-center justify-center mx-auto mb-4 group-hover:bg-white/20 group-hover:border-white/20 group-hover:scale-105 transition-all duration-300">
                  <stat.icon size={24} className="text-white" />
                </div>
                <p className="text-4xl sm:text-5xl font-display font-extrabold text-white tracking-tight">{stat.value}</p>
                <p className="mt-2 text-sm font-medium text-white/70 uppercase tracking-wider font-sans">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ───── CTA ───── */}
      <section className="relative overflow-hidden bg-brand-navy py-20 sm:py-28">
        <div className="absolute inset-0">
          <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-b from-brand-navy to-[#081525]" />
          <div className="absolute top-1/3 left-1/3 w-[400px] h-[400px] bg-brand-coral/4 rounded-full blur-[100px]" />
        </div>
        <div className="relative max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-brand-coral/10 border border-brand-coral/20 mb-6">
            <Zap size={14} className="text-brand-coral" />
            <span className="text-xs font-semibold text-brand-coral tracking-wide uppercase">Get Started Today</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-extrabold text-white tracking-tight leading-tight">
            Ready to Capture{" "}
            <span className="text-brand-coral">Lost Revenue</span>?
          </h2>
          <p className="mt-6 text-slate-400 text-lg max-w-xl mx-auto leading-relaxed font-sans">
            Join the growing network of healthcare systems using ezcare to improve outcomes and unlock new revenue streams.
          </p>
          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <button className="group inline-flex items-center gap-2 px-10 py-4 text-base font-bold text-white bg-brand-coral rounded-full hover:bg-brand-coral-dark transition-all shadow-xl shadow-pink-500/20 hover:shadow-2xl hover:shadow-pink-500/30">
              Request a No-Cost Pro Forma
              <ArrowRight size={18} className="transition-transform group-hover:translate-x-0.5" />
            </button>
            <button className="inline-flex items-center gap-2 px-8 py-3.5 text-sm font-semibold text-slate-300 border-2 border-slate-600 rounded-full hover:border-brand-teal hover:text-brand-teal transition-all">
              Schedule a Demo
            </button>
          </div>
        </div>
      </section>

      {/* ───── FOOTER ───── */}
      <footer className="bg-gradient-to-b from-brand-navy-700 to-brand-navy-900 border-t border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10">
            <div className="sm:col-span-2 lg:col-span-1">
              <div className="flex items-center gap-1.5 mb-4">
                <MolecularMark size={24} color="#00C9A7" />
                <span className="text-xl font-display font-bold">
                  <span className="text-white">ez</span>
                  <span className="text-brand-teal">care</span>
                </span>
              </div>
              <p className="text-slate-400 text-sm leading-relaxed max-w-xs font-sans">
                Empowering healthcare providers to deliver better patient outcomes through integrated product recommendations.
              </p>
            </div>

            <div>
              <h4 className="text-xs font-bold uppercase tracking-widest text-slate-500 mb-4">Platform</h4>
              <ul className="space-y-2.5">
                {["Features", "How It Works", "Revenue Model", "Security"].map((link) => (
                  <li key={link}><a href="#" className="text-sm text-slate-400 hover:text-white transition-colors">{link}</a></li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="text-xs font-bold uppercase tracking-widest text-slate-500 mb-4">Company</h4>
              <ul className="space-y-2.5">
                {["About", "Blog", "Careers", "Contact"].map((link) => (
                  <li key={link}><a href="#" className="text-sm text-slate-400 hover:text-white transition-colors">{link}</a></li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="text-xs font-bold uppercase tracking-widest text-slate-500 mb-4">Legal</h4>
              <ul className="space-y-2.5">
                {["Privacy Policy", "Terms of Service", "HIPAA Compliance", "BAA"].map((link) => (
                  <li key={link}><a href="#" className="text-sm text-slate-400 hover:text-white transition-colors">{link}</a></li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mt-12 pt-8 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-xs text-slate-500">&copy; {new Date().getFullYear()} ezcare. All rights reserved.</p>
            <div className="flex items-center gap-6">
              {["Privacy", "Terms", "HIPAA"].map((link) => (
                <a key={link} href="#" className="text-xs text-slate-500 hover:text-slate-300 transition-colors">{link}</a>
              ))}
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
