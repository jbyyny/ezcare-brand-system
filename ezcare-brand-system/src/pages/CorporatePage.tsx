import { useState, useRef } from "react";
import {
  Heart,
  ArrowRight,
  Menu,
  ChevronDown,
  X,
  Users,
  Monitor,
  Cpu,
  Lightbulb,
  Shield,
  Phone,
  Mail,
  MapPin,
  Package,
  Download,
  Truck,
  Code2,
  ShoppingBag,
  Megaphone,
  Compass,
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

export default function CorporatePage() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const heroRef = useRef<HTMLElement>(null);
  const servicesRef = useRef<HTMLElement>(null);
  const statsRef = useRef<HTMLElement>(null);

  const navItems = [
    { label: "ezcare Rx", subtitle: "Health Products" },
    { label: "ezcare Tech", subtitle: "Health IT Services" },
    { label: "ezcare AI", subtitle: "Digital Innovation" },
    { label: "ezcare Talent", subtitle: "Health Recruiting" },
  ];

  const serviceLines = [
    {
      title: "ezcare Rx",
      description: "An intelligent health product recommendations platform that connects patients with the right treatments, supplements, and wellness products based on clinical data.",
      icon: Package,
      accentColor: "#00C9A7",
    },
    {
      title: "ezcare Tech",
      description: "End-to-end health IT consulting and managed services. From EHR optimization to cloud migration, we help health systems modernize their technology stack.",
      icon: Monitor,
      accentColor: "#00C9A7",
    },
    {
      title: "ezcare AI",
      description: "AI-powered clinical workflows that reduce administrative burden, surface actionable insights, and empower providers to focus on patient care.",
      icon: Cpu,
      accentColor: "#FA6388",
    },
    {
      title: "ezcare Talent",
      description: "Healthcare talent acquisition and workforce solutions designed to place the right people in the right roles across clinical, technical, and administrative functions.",
      icon: Users,
      accentColor: "#FA6388",
    },
  ];

  const stats = [
    { value: "200+", label: "Health Systems" },
    { value: "15K+", label: "Providers" },
    { value: "5M+", label: "Patients" },
    { value: "99.9%", label: "Uptime" },
  ];

  const values = [
    {
      title: "Innovation First",
      description: "We push boundaries relentlessly, investing in R&D and emerging technologies to keep our partners ahead of the curve.",
      icon: Lightbulb,
    },
    {
      title: "Patient-Centered",
      description: "Every solution we build is measured by one metric above all: does it improve patient outcomes?",
      icon: Heart,
    },
    {
      title: "Trusted Partners",
      description: "We earn trust through transparency, reliability, and results. Our clients partner with us for the long term.",
      icon: Shield,
    },
  ];

  const footerLinks = {
    "Service Lines": ["ezcare Rx", "ezcare Tech", "ezcare AI", "ezcare Talent"],
    Company: ["About Us", "Leadership", "Careers", "Newsroom"],
    Resources: ["Case Studies", "Blog", "Whitepapers", "Events"],
  };

  return (
    <div className="min-h-screen bg-brand-cloud font-sans antialiased">
      {/* ===== NAVBAR ===== */}
      <nav className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-brand-silver/40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 lg:h-20">
            <div className="flex items-center gap-2">
              <MolecularMark size={32} color="#00C9A7" />
              <span className="text-xl font-display font-bold text-brand-navy tracking-tight">
                ezcare
              </span>
              <span className="text-xl font-display font-light text-brand-slate tracking-tight">
                Group
              </span>
            </div>

            <div className="hidden lg:flex items-center gap-1">
              {navItems.map((item) => (
                <button
                  key={item.label}
                  className="group relative px-4 py-2 rounded-lg text-sm font-medium text-brand-navy hover:bg-brand-cloud transition-colors duration-200 flex items-center gap-1"
                >
                  <div className="text-left">
                    <div className="text-sm font-semibold">{item.label}</div>
                    <div className="text-[10px] text-brand-slate font-normal leading-tight">{item.subtitle}</div>
                  </div>
                  <ChevronDown className="w-3.5 h-3.5 text-brand-slate group-hover:text-brand-teal transition-colors" />
                </button>
              ))}
            </div>

            <div className="hidden lg:flex items-center gap-4">
              <a
                href="#contact"
                className="inline-flex items-center px-5 py-2.5 bg-brand-navy text-white text-sm font-semibold rounded-lg hover:bg-brand-surface transition-all duration-200 shadow-sm hover:shadow-md"
              >
                Schedule a Consultation
              </a>
            </div>

            <button
              className="lg:hidden p-2 rounded-lg hover:bg-brand-cloud transition-colors"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5 text-brand-navy" /> : <Menu className="w-5 h-5 text-brand-navy" />}
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <div className="lg:hidden border-t border-brand-silver/50 bg-white">
            <div className="px-4 py-4 space-y-2">
              {navItems.map((item) => (
                <button key={item.label} className="w-full text-left px-4 py-3 rounded-lg hover:bg-brand-cloud transition-colors">
                  <div className="text-sm font-semibold text-brand-navy">{item.label}</div>
                  <div className="text-xs text-brand-slate">{item.subtitle}</div>
                </button>
              ))}
              <div className="pt-3 border-t border-brand-silver/50">
                <a href="#contact" className="block w-full text-center px-5 py-2.5 bg-brand-navy text-white text-sm font-semibold rounded-lg">
                  Schedule a Consultation
                </a>
              </div>
            </div>
          </div>
        )}
      </nav>

      {/* ===== HERO - Deep Blue Dimensional Background ===== */}
      <section ref={heroRef} className="relative overflow-hidden bg-brand-navy">
        {/* Dimensional depth layers */}
        <div className="absolute inset-0">
          <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-[#0a1220] via-brand-navy to-[#0d2847]" />
          <div className="absolute top-20 left-1/4 w-[600px] h-[600px] bg-brand-teal/5 rounded-full blur-[120px]" />
          <div className="absolute bottom-10 right-1/4 w-[400px] h-[400px] bg-[#1a3a5c]/40 rounded-full blur-[100px]" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-brand-surface/20 rounded-full blur-[150px]" />
          {/* Subtle grid pattern for depth */}
          <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: 'radial-gradient(circle, #fff 1px, transparent 1px)', backgroundSize: '40px 40px' }} />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-28 lg:py-36">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <div className="max-w-xl">
              {/* Logo lockup at same x-height */}
              <div className="flex items-center gap-2 mb-10">
                <MolecularMark size={40} color="#00C9A7" />
                <span className="text-[40px] font-display font-extrabold tracking-[-0.03em] text-white leading-none">
                  ezcare
                </span>
                <span className="text-[40px] font-display font-light tracking-[-0.03em] text-brand-slate leading-none">
                  Group
                </span>
              </div>

              <h1 className="text-5xl sm:text-6xl lg:text-7xl font-display font-extrabold text-white tracking-tight leading-[1.05]">
                The Future,
                <br />
                <span className="text-brand-teal">Unleashed.</span>
              </h1>
              <div className="mt-8 space-y-4">
                <p className="text-lg text-slate-300 leading-relaxed font-sans">
                  Healthcare enterprises face some of the most complex IT challenges in any industry.{" "}
                  <span className="font-bold text-white">We build solutions for them.</span>
                </p>
                <p className="text-base text-slate-400 leading-relaxed font-sans">
                  From legacy infrastructure to modern AI-driven workflows, we help health systems solve problems that others can't.
                </p>
              </div>
              <div className="mt-10 flex flex-wrap gap-4">
                <a
                  href="#contact"
                  className="inline-flex items-center gap-2.5 px-7 py-3.5 bg-brand-coral text-white text-sm font-semibold rounded-full hover:bg-brand-coral-dark transition-all duration-200 shadow-lg shadow-pink-500/20 hover:shadow-xl group"
                >
                  Let's connect
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-200" />
                </a>
                <a
                  href="#services"
                  className="inline-flex items-center px-7 py-3.5 border-2 border-slate-600 text-slate-300 text-sm font-semibold rounded-full hover:border-brand-teal hover:text-brand-teal transition-all duration-200"
                >
                  Our Services
                </a>
              </div>
            </div>
            <div className="relative hidden lg:block">
              <div className="rounded-2xl overflow-hidden shadow-2xl shadow-black/30 border border-white/5">
                <img
                  src="https://images.pexels.com/photos/7579831/pexels-photo-7579831.jpeg?auto=compress&cs=tinysrgb&w=800"
                  alt="Healthcare professionals working with technology"
                  className="w-full h-[480px] object-cover"
                />
              </div>
              <div className="absolute -top-4 -right-4 w-24 h-24 bg-brand-teal/10 rounded-2xl -z-10 blur-sm" />
              <div className="absolute -bottom-4 -left-4 w-32 h-32 bg-brand-coral/10 rounded-2xl -z-10 blur-sm" />
            </div>
          </div>
        </div>

        {/* Export button for hero */}
        <button
          onClick={() => exportSectionAsSvg(heroRef.current, "ezcare-hero.svg")}
          className="absolute bottom-4 right-4 inline-flex items-center gap-1.5 px-3 py-1.5 text-[10px] font-medium text-slate-500 bg-white/10 backdrop-blur border border-white/10 rounded-lg hover:bg-white/20 transition-all"
        >
          <Download className="w-3 h-3" />
          Export SVG
        </button>
      </section>

      {/* ===== SERVICE LINES ===== */}
      <section id="services" ref={servicesRef} className="bg-brand-cloud relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-24 lg:py-28">
          <div className="text-center mb-14">
            <p className="text-xs font-bold tracking-[0.2em] uppercase text-brand-teal mb-3 font-sans">Explore The Details</p>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-extrabold text-brand-navy tracking-tight">
              Our Service Lines
            </h2>
            <p className="mt-4 text-lg text-brand-slate max-w-2xl mx-auto font-sans">
              Four specialized divisions, one unified mission: transforming healthcare through technology.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 gap-6">
            {serviceLines.map((service) => {
              const Icon = service.icon;
              return (
                <div
                  key={service.title}
                  className="group relative bg-brand-navy rounded-2xl overflow-hidden border border-brand-surface hover:border-brand-teal/30 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-teal-500/5"
                >
                  {/* Top accent bar */}
                  <div className="h-1 w-full" style={{ backgroundColor: service.accentColor }} />
                  <div className="p-8">
                    <div
                      className="w-12 h-12 rounded-xl flex items-center justify-center mb-5"
                      style={{ backgroundColor: `${service.accentColor}15` }}
                    >
                      <Icon className="w-6 h-6" style={{ color: service.accentColor }} />
                    </div>
                    <p className="text-[10px] font-bold uppercase tracking-[0.2em] mb-2" style={{ color: service.accentColor }}>
                      {service.title.replace("ezcare ", "").toUpperCase()}
                    </p>
                    <h3 className="text-xl font-display font-bold text-white mb-3">
                      {service.title}
                    </h3>
                    <p className="text-sm text-slate-400 leading-relaxed mb-6 font-sans">
                      {service.description}
                    </p>
                    <a
                      href="#"
                      className="inline-flex items-center gap-1.5 text-sm font-semibold transition-all duration-200 group-hover:gap-2.5"
                      style={{ color: service.accentColor }}
                    >
                      Explore
                      <ArrowRight className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <button
          onClick={() => exportSectionAsSvg(servicesRef.current, "ezcare-services.svg")}
          className="absolute bottom-4 right-4 inline-flex items-center gap-1.5 px-3 py-1.5 text-[10px] font-medium text-brand-slate bg-white border border-brand-silver/50 rounded-lg hover:bg-brand-cloud hover:text-brand-teal transition-all"
        >
          <Download className="w-3 h-3" />
          Export SVG
        </button>
      </section>

      {/* ===== IMPACT STATS - Deep Blue Dimensional ===== */}
      <section ref={statsRef} className="relative overflow-hidden bg-brand-navy">
        <div className="absolute inset-0">
          <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-[#081525] via-brand-navy to-brand-surface" />
          <div className="absolute top-1/3 right-1/4 w-[500px] h-[500px] bg-brand-teal/3 rounded-full blur-[100px]" />
          <div className="absolute bottom-0 left-1/3 w-[400px] h-[400px] bg-brand-coral/3 rounded-full blur-[100px]" />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-24 lg:py-28">
          <div className="text-center mb-14">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-extrabold text-white tracking-tight">
              Impact at Scale
            </h2>
            <p className="mt-4 text-lg text-slate-400 max-w-xl mx-auto font-sans">
              Our solutions power healthcare organizations across the country.
            </p>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
            {stats.map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="text-4xl sm:text-5xl lg:text-6xl font-display font-extrabold text-brand-teal tracking-tight">
                  {stat.value}
                </div>
                <div className="mt-2 text-sm sm:text-base font-medium text-slate-400 uppercase tracking-wider font-sans">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>

        <button
          onClick={() => exportSectionAsSvg(statsRef.current, "ezcare-stats.svg")}
          className="absolute bottom-4 right-4 inline-flex items-center gap-1.5 px-3 py-1.5 text-[10px] font-medium text-slate-500 bg-white/10 backdrop-blur border border-white/10 rounded-lg hover:bg-white/20 transition-all"
        >
          <Download className="w-3 h-3" />
          Export SVG
        </button>
      </section>

      {/* ===== PARTNER CATEGORIES ===== */}
      <section className="relative overflow-hidden bg-brand-navy">
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-gradient-to-br from-[#081220] via-[#0F1A2E] to-[#0d2847]" />
          <div className="absolute top-1/4 left-1/3 w-[500px] h-[500px] bg-brand-teal/[0.03] rounded-full blur-[120px]" />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-24 lg:py-28">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-extrabold text-white tracking-tight mb-12">
            Five categories of partners that make ezcare work end to end.
          </h2>
          <div className="grid grid-cols-2 lg:grid-cols-5 gap-4">
            {[
              { icon: Truck, title: "Third-Party Fulfillment Partners", desc: "ezcare routes all patient orders to established, vetted fulfillment partners who handle inventory, shipping, and customer service. Health systems capture revenue without carrying product." },
              { icon: Code2, title: "EHR & Patient Portal Integrations", desc: "ezcare is designed to integrate with leading EHR platforms and patient portals. Our engineering team works directly with your IT environment to configure connections that leverage your existing infrastructure." },
              { icon: ShoppingBag, title: "Wellness Product Ecosystem", desc: "ezcare generates brand-agnostic product recommendations, drawing from a curated ecosystem of clinically appropriate wellness products, enabling health systems to offer value without vendor lock-in." },
              { icon: Megaphone, title: "Health System Co-Marketing", desc: "T2 Ignite works with health system partners to co-brand the patient experience, reinforcing the care team relationship at every touchpoint and deepening patient trust and loyalty." },
              { icon: Compass, title: "Strategic Advisory Partners", desc: "T2 Ignite collaborates with revenue cycle consultants, digital health advisors, and innovation leaders to identify new opportunities and optimize ezcare performance for each health system." },
            ].map((partner, idx) => {
              const Icon = partner.icon;
              return (
                <div
                  key={idx}
                  className="rounded-2xl border border-brand-teal/20 bg-[#1A2740]/40 backdrop-blur-sm p-6 min-h-[280px] flex flex-col"
                >
                  <div className="w-11 h-11 rounded-xl bg-brand-teal/10 flex items-center justify-center text-brand-teal mb-4">
                    <Icon size={22} strokeWidth={1.6} />
                  </div>
                  <h3 className="text-sm font-bold text-white mb-2">{partner.title}</h3>
                  <p className="text-xs text-slate-400 leading-relaxed">{partner.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ===== VALUES ===== */}
      <section className="bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-24 lg:py-28">
          <div className="text-center mb-14">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-extrabold text-brand-navy tracking-tight">
              What Drives Us
            </h2>
            <p className="mt-4 text-lg text-brand-slate max-w-2xl mx-auto font-sans">
              Our values guide every decision, every hire, and every product we ship.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {values.map((value) => {
              const Icon = value.icon;
              return (
                <div
                  key={value.title}
                  className="group text-center p-8 rounded-2xl border border-brand-silver/30 hover:border-brand-teal/30 hover:shadow-lg transition-all duration-300"
                >
                  <div className="w-16 h-16 mx-auto rounded-2xl bg-brand-cloud flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                    <Icon className="w-7 h-7 text-brand-teal" />
                  </div>
                  <h3 className="text-xl font-display font-bold text-brand-navy mb-3">{value.title}</h3>
                  <p className="text-sm text-brand-slate leading-relaxed font-sans">{value.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ===== CTA ===== */}
      <section className="relative overflow-hidden bg-brand-teal">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 left-1/4 w-64 h-64 bg-white rounded-full blur-3xl" />
          <div className="absolute bottom-0 right-1/4 w-80 h-80 bg-white rounded-full blur-3xl" />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-24 lg:py-28">
          <div className="text-center max-w-3xl mx-auto">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-extrabold text-white tracking-tight">
              Ready to transform your health system?
            </h2>
            <p className="mt-5 text-lg text-white/80 font-sans">
              Let's discuss how ezcare Group can help you tackle your biggest technology challenges and unlock new possibilities for patient care.
            </p>
            <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
              <a href="#contact" className="inline-flex items-center px-7 py-3.5 bg-white text-brand-navy text-sm font-semibold rounded-full hover:bg-white/90 transition-all duration-200 shadow-lg">
                Schedule a Consultation
              </a>
              <a href="#" className="inline-flex items-center px-7 py-3.5 border-2 border-white text-white text-sm font-semibold rounded-full hover:bg-white/10 transition-all duration-200">
                View Case Studies
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ===== FOOTER ===== */}
      <footer className="bg-brand-navy">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20">
          <div className="grid lg:grid-cols-5 gap-10 lg:gap-12">
            <div className="lg:col-span-2">
              <div className="flex items-center gap-2 mb-5">
                <MolecularMark size={28} color="#00C9A7" />
                <span className="text-xl font-display font-bold text-white tracking-tight">ezcare</span>
                <span className="text-xl font-display font-light text-slate-400 tracking-tight">Group</span>
              </div>
              <p className="text-sm text-slate-400 leading-relaxed max-w-sm mb-6 font-sans">
                Transforming healthcare through technology. We build, deploy, and manage the platforms that health systems rely on to deliver exceptional patient care.
              </p>
              <div className="space-y-3">
                <div className="flex items-center gap-2.5 text-sm text-slate-400">
                  <Mail className="w-4 h-4 text-brand-teal" />
                  <span>contact@ezcaregroup.com</span>
                </div>
                <div className="flex items-center gap-2.5 text-sm text-slate-400">
                  <Phone className="w-4 h-4 text-brand-teal" />
                  <span>(888) 555-0199</span>
                </div>
                <div className="flex items-center gap-2.5 text-sm text-slate-400">
                  <MapPin className="w-4 h-4 text-brand-teal" />
                  <span>Austin, TX</span>
                </div>
              </div>
            </div>

            {Object.entries(footerLinks).map(([heading, links]) => (
              <div key={heading}>
                <h4 className="text-sm font-semibold text-white uppercase tracking-wider mb-4 font-sans">{heading}</h4>
                <ul className="space-y-2.5">
                  {links.map((link) => (
                    <li key={link}>
                      <a href="#" className="text-sm text-slate-400 hover:text-white transition-colors duration-200">{link}</a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="mt-14 pt-8 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-xs text-slate-500">&copy; {new Date().getFullYear()} ezcare Group. All rights reserved.</p>
            <div className="flex items-center gap-6">
              <a href="#" className="text-xs text-slate-500 hover:text-slate-300 transition-colors">Privacy Policy</a>
              <a href="#" className="text-xs text-slate-500 hover:text-slate-300 transition-colors">Terms of Service</a>
              <a href="#" className="text-xs text-slate-500 hover:text-slate-300 transition-colors">Accessibility</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
