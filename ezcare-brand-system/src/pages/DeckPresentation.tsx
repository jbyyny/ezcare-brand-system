import { useState, useEffect, useCallback, useRef } from "react";
import type html2canvasType from "html2canvas";
import type { jsPDF as jsPDFType } from "jspdf";
import {
  ChevronLeft,
  ChevronRight,
  Download,
  Users,
  ClipboardList,
  Monitor,
  Truck,
  Home,
  Package,
  Dumbbell,
  Apple,
  Sparkles,
  Moon,
  Activity,
  Leaf,
  Flower2,
  Brain,
  BarChart2,
  TrendingUp,
  Trophy,
  Puzzle,
  Cog,
  HeartHandshake,
  UserCheck,
} from "lucide-react";

// ─── SHARED SLIDE SHELL ───

function SlideShell({
  children,
  pageNum,
}: {
  children: React.ReactNode;
  pageNum: number;
}) {
  return (
    <div className="relative w-full h-full min-h-[720px] flex flex-col font-sans antialiased overflow-hidden">
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-br from-[#081220] via-[#0F1A2E] to-[#0d2847]" />
        <div className="absolute top-1/3 right-1/4 w-[600px] h-[600px] bg-[#00C9A7]/[0.03] rounded-full blur-[140px]" />
        <div className="absolute bottom-1/4 left-1/3 w-[400px] h-[400px] bg-[#FA6388]/[0.02] rounded-full blur-[120px]" />
        <div
          className="absolute inset-0 opacity-[0.015]"
          style={{
            backgroundImage:
              "radial-gradient(circle, #fff 1px, transparent 1px)",
            backgroundSize: "40px 40px",
          }}
        />
      </div>
      <div className="relative flex-1 flex flex-col">{children}</div>
      <div className="relative px-8 sm:px-12 pb-5 flex items-center justify-between">
        <div className="flex items-baseline gap-1">
          <span className="text-sm font-bold text-white">ez</span>
          <span className="text-sm font-bold text-brand-teal">care</span>
        </div>
        <div className="flex items-center gap-2 text-xs text-slate-500">
          <span className="font-semibold tracking-widest uppercase">Page</span>
          <span className="w-px h-3 bg-slate-600" />
          <span className="font-bold text-slate-400">{pageNum}</span>
        </div>
      </div>
    </div>
  );
}

// ─── SLIDE 1: ZERO ACQUISITION COST ───

function SlideZeroAcquisition() {
  const metrics = [
    { value: "$0", label: "Inventory", detail: "Fulfilled by existing partners", icon: Package },
    { value: "$0", label: "Acquisition", detail: "Patients are already yours", icon: Users },
    { value: "$0", label: "New Systems", detail: "Lives inside your EHR portal", icon: Monitor },
  ];

  return (
    <SlideShell pageNum={6}>
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.pexels.com/photos/4266942/pexels-photo-4266942.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2"
          alt=""
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-[#081220]/[0.97] via-[#0F1A2E]/[0.95] to-[#0d2847]/[0.97]" />
      </div>
      <div className="relative z-10 flex-1 flex items-center">
        <div className="w-full max-w-6xl mx-auto px-6 sm:px-8 lg:px-12">
          <p className="text-[11px] font-bold tracking-[0.25em] uppercase text-brand-coral mb-4">
            Zero Customer Acquisition Cost
          </p>
          <h2 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-display font-extrabold text-white tracking-tight leading-[1.1] max-w-3xl">
            You already have the customer.
            <br />
            <span className="text-brand-teal">ezcare</span> activates them.
          </h2>
          <p className="mt-5 text-lg text-slate-300 leading-relaxed max-w-2xl">
            Unlike any other revenue initiative, ezcare requires no customer
            acquisition, no inventory costs, and no outreach program. Your
            patient base is captive. ezcare gives them a place to purchase what
            their clinician already recommended, inside the portal they already
            trust.
          </p>
          <div className="mt-10 grid grid-cols-1 sm:grid-cols-3 gap-5">
            {metrics.map((m, idx) => {
              const Icon = m.icon;
              return (
                <div key={idx} className="relative rounded-2xl border border-white/[0.06] bg-[#1A2740]/50 backdrop-blur-sm p-6 text-center">
                  <div className="absolute top-0 left-1/2 -translate-x-1/2 w-12 h-[2px] bg-gradient-to-r from-transparent via-brand-teal/50 to-transparent" />
                  <div className="w-10 h-10 mx-auto rounded-xl bg-brand-teal/10 flex items-center justify-center text-brand-teal mb-4">
                    <Icon size={18} strokeWidth={1.8} />
                  </div>
                  <p className="text-4xl sm:text-5xl font-display font-extrabold text-brand-teal leading-none">{m.value}</p>
                  <p className="mt-2 text-sm font-bold text-white uppercase tracking-wide">{m.label}</p>
                  <p className="mt-1 text-xs text-slate-400">{m.detail}</p>
                </div>
              );
            })}
          </div>
          <div className="mt-7 flex flex-wrap items-center gap-6 sm:gap-10">
            {["Built-in trust", "Existing portal access", "No new headcount"].map((item, idx) => (
              <div key={idx} className="flex items-center gap-2.5">
                <div className="w-2 h-2 rounded-full bg-brand-teal/60" />
                <span className="text-sm font-medium text-slate-400">{item}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </SlideShell>
  );
}

// ─── SLIDE 2: HOW IT WORKS ───

function SlideHowItWorks() {
  const steps = [
    { icon: Users, title: "Patient Care Team", desc: "Works on patient transition", position: "below" as const },
    { icon: ClipboardList, title: "EMR", desc: "Care team selects products that support the care plan", position: "above" as const },
    { icon: Monitor, title: "Patient Portal", desc: "Patient receives link to purchase recommended products", position: "below" as const },
    { icon: Truck, title: "Fulfillment", desc: "3rd party handles all logistics", position: "above" as const },
    { icon: Home, title: "Patient", desc: "Patient conveniently receives needed products at home", position: "below" as const },
  ];

  return (
    <SlideShell pageNum={7}>
      <div className="flex-1 flex items-center">
        <div className="w-full max-w-6xl mx-auto px-6 sm:px-8 lg:px-12">
          <p className="text-[11px] font-bold tracking-[0.25em] uppercase text-brand-coral mb-4">How It Works</p>
          <h2 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-display font-extrabold text-white tracking-tight leading-[1.1]">
            New supply chain with <span className="text-brand-teal">ezcare</span>
          </h2>
          <div className="mt-14 relative">
            <div className="absolute top-1/2 left-[10%] right-[10%] h-[2px] bg-gradient-to-r from-brand-teal/20 via-brand-teal/40 to-brand-teal/20 -translate-y-1/2 hidden md:block" />
            <div className="grid grid-cols-1 md:grid-cols-5 gap-8 md:gap-4">
              {steps.map((step, idx) => {
                const Icon = step.icon;
                return (
                  <div key={idx} className={`flex flex-col items-center text-center ${step.position === "above" ? "md:-translate-y-8" : "md:translate-y-8"}`}>
                    {step.position === "above" && (
                      <div className="mb-3 hidden md:block">
                        <p className="text-sm font-bold text-white">{step.title}</p>
                        <p className="text-xs text-slate-400 mt-1 max-w-[140px]">{step.desc}</p>
                      </div>
                    )}
                    <div className="relative z-10 w-16 h-16 rounded-full border-2 border-brand-teal/40 bg-[#1A2740]/80 backdrop-blur-sm flex items-center justify-center text-brand-teal">
                      <Icon size={24} strokeWidth={1.5} />
                    </div>
                    <div className="w-2 h-2 rounded-full bg-brand-teal my-2 hidden md:block" />
                    {step.position === "below" && (
                      <div className="mt-3 hidden md:block">
                        <p className="text-sm font-bold text-white">{step.title}</p>
                        <p className="text-xs text-slate-400 mt-1 max-w-[140px]">{step.desc}</p>
                      </div>
                    )}
                    <div className="mt-3 md:hidden">
                      <p className="text-sm font-bold text-white">{step.title}</p>
                      <p className="text-xs text-slate-400 mt-1">{step.desc}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
          <div className="mt-14 rounded-xl border border-brand-teal/20 bg-brand-teal/5 backdrop-blur-sm px-8 py-5 text-center">
            <p className="text-base sm:text-lg font-bold text-white">
              All within existing workflows. No new systems for clinicians or staff.
            </p>
          </div>
        </div>
      </div>
    </SlideShell>
  );
}

// ─── SLIDE 3: WELLNESS CATEGORIES ───

function SlideWellnessCategories() {
  const categories = [
    { value: "$76.1B", title: "Fitness & Movement", desc: "Recovery/rehab products driven by able-bodied equipment purchases", icon: Dumbbell },
    { value: "$78.6B", title: "Nutrition & Supplements", desc: "Vitamins, protein, specialty nutrition, dietary supplements", icon: Apple },
    { value: "$107.3B", title: "Personal Care & Beauty", desc: "Beauty, aesthetics, routine maintenance products", icon: Sparkles },
    { value: "$3.0B", title: "Sleep Wellness", desc: "CPAP supplies, recovery, and chronic condition management", icon: Moon },
    { value: "$420.0B", title: "WellTech", desc: "Glucose monitors, blood-pressure cuffs, pulse oximeters, scales", icon: Activity },
    { value: "$5.2B", title: "Environmental & Home", desc: "Air/water purifiers & filtration, bedding, humidifiers, lighting", icon: Leaf },
    { value: "$65.8B", title: "Holistic & Alternative", desc: "Herbal, botanical, alternative medicine products", icon: Flower2 },
    { value: "$33.4B", title: "Mental Wellness", desc: "Mindfulness, stress support, relaxation tools", icon: Brain },
  ];

  return (
    <SlideShell pageNum={8}>
      <div className="flex-1 flex items-center">
        <div className="w-full max-w-6xl mx-auto px-6 sm:px-8 lg:px-12">
          <p className="text-[11px] font-bold tracking-[0.25em] uppercase text-brand-coral mb-4">What Your Patients Are Buying</p>
          <h2 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-display font-extrabold text-white tracking-tight leading-[1.1]">
            Eight wellness categories. One captive audience.
          </h2>
          <p className="mt-3 text-base text-slate-400 max-w-3xl">
            Today this spend flows to Amazon and third-party retailers. ezcare redirects it inside the portal your patients already use.
          </p>
          <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {categories.map((cat, idx) => {
              const Icon = cat.icon;
              return (
                <div key={idx} className="rounded-xl border border-white/[0.06] bg-[#1A2740]/50 backdrop-blur-sm p-4">
                  <div className="flex items-center gap-2 mb-2">
                    <div className="w-7 h-7 rounded-lg bg-brand-teal/10 flex items-center justify-center text-brand-teal">
                      <Icon size={14} strokeWidth={1.8} />
                    </div>
                    <span className="text-lg font-display font-extrabold text-brand-teal">{cat.value}</span>
                  </div>
                  <p className="text-xs font-bold text-white leading-snug">{cat.title}</p>
                  <p className="mt-1 text-[11px] text-slate-400 leading-relaxed">{cat.desc}</p>
                </div>
              );
            })}
          </div>
          <div className="mt-8 rounded-xl border border-brand-teal/20 bg-brand-teal/5 backdrop-blur-sm px-8 py-4 text-center">
            <p className="text-sm sm:text-base font-bold text-white">
              ezcare connects your clinical recommendations to every one of these categories, inside your portal, with zero inventory burden.
            </p>
          </div>
        </div>
      </div>
    </SlideShell>
  );
}

// ─── SLIDE 4: REVENUE BY SYSTEM SIZE ───

function SlideRevenueBySize() {
  const cohorts = [
    { patients: "100K", label: "Community / Regional", revenue: 1.8, earnings: 0.5, barH: 18 },
    { patients: "500K", label: "Mid-size System", revenue: 9.2, earnings: 2.4, barH: 55 },
    { patients: "1M", label: "Large IDN", revenue: 18.4, earnings: 4.8, barH: 100 },
  ];
  const proForma = [
    { label: "Unique health system patients per year", value: "1,000,000" },
    { label: "Addressable patients (51% with portal access)", value: "510,000" },
    { label: "Per-capita online wellness spend", value: "$601" },
    { label: "Share of online wellness spend captured", value: "6%" },
  ];

  return (
    <SlideShell pageNum={10}>
      <div className="flex-1 flex items-center">
        <div className="w-full max-w-6xl mx-auto px-6 sm:px-8 lg:px-12">
          <p className="text-[11px] font-bold tracking-[0.25em] uppercase text-brand-coral mb-4">The Financial Case</p>
          <h2 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-display font-extrabold text-white tracking-tight leading-[1.1]">
            Revenue grows with portal adoption.
          </h2>
          <p className="mt-3 text-base text-slate-400 max-w-3xl">
            As your patient portal expands and engagement deepens, ezcare revenue scales linearly. Three patient cohorts. Conservative assumptions. Material upside.
          </p>
          <div className="mt-8 grid grid-cols-1 lg:grid-cols-5 gap-5">
            <div className="lg:col-span-3 rounded-2xl border border-white/[0.06] bg-[#1A2740]/50 backdrop-blur-sm p-5">
              <p className="text-sm font-bold text-white text-center mb-1">Annual Revenue By Patient System Size</p>
              <div className="flex items-center justify-center gap-6 mb-5">
                <div className="flex items-center gap-2"><div className="w-3 h-3 rounded-sm bg-brand-teal" /><span className="text-xs text-slate-400">Revenue</span></div>
                <div className="flex items-center gap-2"><div className="w-3 h-3 rounded-sm bg-brand-coral" /><span className="text-xs text-slate-400">Earnings @ 26% Margin</span></div>
              </div>
              <div className="flex items-end justify-around h-44 px-4">
                {cohorts.map((c, idx) => (
                  <div key={idx} className="flex flex-col items-center gap-2">
                    <div className="flex items-end gap-2">
                      <div className="flex flex-col items-center">
                        <span className="text-xs font-bold text-brand-teal mb-1">${c.revenue}M</span>
                        <div className="w-10 sm:w-14 rounded-t-md bg-gradient-to-t from-brand-teal/80 to-brand-teal" style={{ height: `${c.barH * 1.5}px` }} />
                      </div>
                      <div className="flex flex-col items-center">
                        <span className="text-xs font-bold text-brand-coral mb-1">${c.earnings}M</span>
                        <div className="w-10 sm:w-14 rounded-t-md bg-gradient-to-t from-brand-coral/80 to-brand-coral" style={{ height: `${c.barH * 0.44}px` }} />
                      </div>
                    </div>
                    <div className="text-center mt-2 border-t border-white/[0.06] pt-2">
                      <p className="text-xs font-bold text-white">{c.patients} Patients</p>
                      <p className="text-[10px] text-slate-500">{c.label}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="lg:col-span-2 rounded-2xl border border-white/[0.06] bg-[#1A2740]/50 backdrop-blur-sm p-5">
              <p className="text-sm font-bold text-white text-center mb-3">Sample Pro Forma Model</p>
              <div className="rounded-lg bg-brand-navy/60 border border-white/[0.04] px-4 py-2 mb-3">
                <p className="text-xs font-bold text-center text-white uppercase tracking-wide">Key Input Levers</p>
              </div>
              <div className="space-y-2.5">
                {proForma.map((row, idx) => (
                  <div key={idx} className="flex items-center justify-between text-xs border-b border-white/[0.04] pb-2">
                    <span className="text-slate-400 pr-2">{row.label}</span>
                    <span className="font-bold text-white whitespace-nowrap">{row.value}</span>
                  </div>
                ))}
              </div>
              <div className="mt-3 space-y-2">
                <div className="flex items-center justify-between rounded-lg bg-brand-teal/10 border border-brand-teal/20 px-4 py-2">
                  <span className="text-xs font-bold text-brand-teal">Revenue</span>
                  <span className="text-sm font-extrabold text-brand-teal">$18.4M</span>
                </div>
                <div className="flex items-center justify-between rounded-lg bg-brand-coral/10 border border-brand-coral/20 px-4 py-2">
                  <span className="text-xs font-bold text-brand-coral">Annual Earnings (26% margin)</span>
                  <span className="text-sm font-extrabold text-brand-coral">$4.8M</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </SlideShell>
  );
}

// ─── SLIDE 5: CUMULATIVE EARNINGS GROWTH ───

function SlideGrowthDrivers() {
  const years = [
    { year: "2026", base: 4.8, portal: 0, wellness: 0, walletShare: 0, total: "$4.8M" },
    { year: "2027", base: 4.8, portal: 1.5, wellness: 1.2, walletShare: 1.6, total: "$9.1M" },
    { year: "2028", base: 4.8, portal: 3.0, wellness: 2.4, walletShare: 3.2, total: "$13.4M" },
    { year: "2029", base: 4.8, portal: 4.5, wellness: 3.6, walletShare: 4.7, total: "$17.6M" },
    { year: "2030", base: 4.8, portal: 6.0, wellness: 4.8, walletShare: 6.3, total: "$21.9M" },
  ];
  const drivers = [
    { label: "+1% portal adoption", value: "+$380K", color: "bg-slate-400", desc: "51% of patients who utilize the patient portal, expected to grow +2% per year to 64% by 2030." },
    { label: "+1% wellness penetration", value: "+$797K", color: "bg-brand-coral", desc: "6% of the estimated $601 per capita spend in e-commerce, expected to increase by +1% per year, adding $26 per-capita." },
    { label: "+1% wallet share", value: "+$3.1M", color: "bg-brand-teal", desc: "Every additional 1% of consumer spend generates an additional $3.1M in annual sales." },
  ];
  const maxTotal = 21.9;

  return (
    <SlideShell pageNum={11}>
      <div className="flex-1 flex items-center">
        <div className="w-full max-w-6xl mx-auto px-6 sm:px-8 lg:px-12">
          <p className="text-[11px] font-bold tracking-[0.25em] uppercase text-brand-coral mb-4">The Financial Case</p>
          <h2 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-display font-extrabold text-white tracking-tight leading-[1.1]">
            Revenue grows with portal adoption.
          </h2>
          <p className="mt-3 text-base text-slate-400 max-w-3xl">
            Based on a 1,000,000-patient health system. Cumulative revenue from each 1% annual improvement in three key growth drivers.
          </p>
          <div className="mt-8 grid grid-cols-1 lg:grid-cols-5 gap-5">
            <div className="lg:col-span-3 rounded-2xl border border-white/[0.06] bg-[#1A2740]/50 backdrop-blur-sm p-5">
              <p className="text-sm font-bold text-white text-center mb-1">Cumulative Earnings Growth Drivers</p>
              <div className="flex items-center justify-center gap-4 mb-5 flex-wrap">
                {[
                  { color: "bg-slate-600", label: "Base Earnings" },
                  { color: "bg-slate-400", label: "Portal Adoption" },
                  { color: "bg-brand-coral", label: "Wellness Penetration" },
                  { color: "bg-brand-teal", label: "Wallet Share" },
                ].map((l, i) => (
                  <div key={i} className="flex items-center gap-1.5">
                    <div className={`w-2.5 h-2.5 rounded-sm ${l.color}`} />
                    <span className="text-[10px] text-slate-400">{l.label}</span>
                  </div>
                ))}
              </div>
              <div className="flex items-end justify-around h-40 px-2">
                {years.map((yr, idx) => {
                  const total = yr.base + yr.portal + yr.wellness + yr.walletShare;
                  const heightPx = (total / maxTotal) * 140;
                  return (
                    <div key={idx} className="flex flex-col items-center gap-1">
                      <span className="text-xs font-bold text-white mb-1">{yr.total}</span>
                      <div className="w-10 sm:w-12 rounded-t-md overflow-hidden flex flex-col-reverse" style={{ height: `${heightPx}px` }}>
                        <div className="bg-slate-600" style={{ height: `${(yr.base / total) * 100}%` }} />
                        <div className="bg-slate-400" style={{ height: `${(yr.portal / total) * 100}%` }} />
                        <div className="bg-brand-coral" style={{ height: `${(yr.wellness / total) * 100}%` }} />
                        <div className="bg-brand-teal" style={{ height: `${(yr.walletShare / total) * 100}%` }} />
                      </div>
                      <span className="text-xs text-slate-500 mt-2">{yr.year}</span>
                    </div>
                  );
                })}
              </div>
            </div>
            <div className="lg:col-span-2 rounded-2xl border border-white/[0.06] bg-[#1A2740]/50 backdrop-blur-sm p-5">
              <p className="text-sm font-bold text-white text-center mb-1">What Moves the Curve</p>
              <p className="text-xs text-slate-400 text-center mb-4">Every 1-point gain in portal engagement compounds across the entire patient base.</p>
              <div className="space-y-4">
                {drivers.map((d, idx) => (
                  <div key={idx} className="border-b border-white/[0.04] pb-3 last:border-0">
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-xs font-bold text-white">{d.label}</span>
                      <span className="text-sm font-extrabold text-white">{d.value}</span>
                    </div>
                    <div className={`w-full h-1 rounded-full ${d.color} opacity-60 mb-1.5`} />
                    <p className="text-[11px] text-slate-400 leading-relaxed">{d.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </SlideShell>
  );
}

// ─── SLIDE 6: PARTNERSHIP OPPORTUNITY ───

function SlidePartnership() {
  const benefits = [
    {
      icon: BarChart2,
      title: "Co-design the roadmap",
      desc: "Shape the ezcare product with direct input from your clinical, IT, and finance leaders.",
    },
    {
      icon: TrendingUp,
      title: "Real-time analytics",
      desc: "Live dashboards measuring revenue, purchase patterns, and patient follow-through from day one.",
    },
    {
      icon: Trophy,
      title: "Early proof of ROI",
      desc: "Get ahead of commercialization with demonstrable results and a preferential partnership structure.",
    },
  ];

  return (
    <SlideShell pageNum={13}>
      <div className="flex-1 flex items-center">
        <div className="w-full max-w-6xl mx-auto px-6 sm:px-8 lg:px-12">
          <p className="text-[11px] font-bold tracking-[0.25em] uppercase text-brand-coral mb-4">Partnership Opportunity</p>
          <h2 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-display font-extrabold text-white tracking-tight leading-[1.1] max-w-3xl">
            We are seeking three health systems to pilot <span className="text-brand-teal">ezcare</span> at no cost.
          </h2>
          <p className="mt-4 text-base text-slate-400">
            Co-design the roadmap. Prove the ROI. Lead the category.
          </p>

          <div className="mt-10 grid grid-cols-1 sm:grid-cols-3 gap-5">
            {benefits.map((b, idx) => {
              const Icon = b.icon;
              return (
                <div key={idx} className="rounded-2xl border border-white/[0.06] bg-[#1A2740]/50 backdrop-blur-sm p-7 text-center">
                  <div className="w-14 h-14 mx-auto rounded-2xl bg-brand-teal/10 border border-brand-teal/20 flex items-center justify-center text-brand-teal mb-5">
                    <Icon size={28} strokeWidth={1.5} />
                  </div>
                  <p className="text-base font-bold text-brand-teal mb-2">{b.title}</p>
                  <p className="text-sm text-slate-400 leading-relaxed">{b.desc}</p>
                </div>
              );
            })}
          </div>

          <div className="mt-10 rounded-xl border border-brand-teal/20 bg-brand-teal/5 backdrop-blur-sm px-8 py-5 text-center">
            <p className="text-base sm:text-lg font-bold text-white">
              Request your no-cost pro forma today. We'll build it using your patient volumes and data.
            </p>
          </div>
        </div>
      </div>
    </SlideShell>
  );
}

// ─── SLIDE 7: WHY T2 GROUP ───

function SlideWhyT2() {
  const divisions = [
    { name: "Tech", subtitle: "Implementation", desc: "40+ health-system deployments. Infrastructure, EHR integration, clinical systems.", icon: Cog },
    { name: "Ignite", subtitle: "Development", desc: "Productized IP. ezcare is our first commercial platform. CovidRx scaled it before.", icon: Puzzle },
    { name: "Flex", subtitle: "Support", desc: "On-demand healthcare operations. Scalable execution wherever the work lives.", icon: HeartHandshake },
    { name: "Talent", subtitle: "Talent", desc: "Specialized talent for clinical, operational, and technology roles in healthcare.", icon: UserCheck },
  ];

  const clients = ["Geisinger", "Children's Hospital LA", "Mount Sinai", "Carle Health", "Sharp"];

  return (
    <SlideShell pageNum={14}>
      <div className="flex-1 flex items-center">
        <div className="w-full max-w-6xl mx-auto px-6 sm:px-8 lg:px-12">
          <p className="text-[11px] font-bold tracking-[0.25em] uppercase text-brand-coral mb-4">Why T2 Group</p>
          <h2 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-display font-extrabold text-white tracking-tight leading-[1.1]">
            Four divisions. One platform. <span className="text-brand-teal">ezcare.</span>
          </h2>
          <p className="mt-3 text-base text-slate-400 max-w-3xl">
            T2 Group is the company behind ezcare. Our four divisions contribute the intellectual property, operations, and talent that fuel ezcare for health systems.
          </p>

          <div className="mt-9 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {divisions.map((d, idx) => {
              const Icon = d.icon;
              return (
                <div key={idx} className="rounded-xl border border-white/[0.06] bg-[#1A2740]/50 backdrop-blur-sm p-5">
                  <div className="w-10 h-10 rounded-xl bg-brand-teal/10 flex items-center justify-center text-brand-teal mb-3">
                    <Icon size={20} strokeWidth={1.5} />
                  </div>
                  <p className="text-xs font-bold text-brand-coral uppercase tracking-wider mb-1">{d.subtitle}</p>
                  <div className="flex items-baseline gap-1 mb-2">
                    <span className="text-xs font-bold text-white">T2</span>
                    <span className="text-xs font-bold text-brand-teal">{d.name}</span>
                  </div>
                  <p className="text-xs text-slate-400 leading-relaxed">{d.desc}</p>
                </div>
              );
            })}
          </div>

          <div className="mt-9 rounded-xl border border-white/[0.06] bg-[#1A2740]/30 backdrop-blur-sm px-8 py-5">
            <p className="text-[10px] font-bold text-slate-500 uppercase tracking-wider text-center mb-4">Trusted By Leading Health Systems</p>
            <div className="flex items-center justify-around flex-wrap gap-4">
              {clients.map((name, idx) => (
                <span key={idx} className="text-base sm:text-lg font-bold text-white/70">{name}</span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </SlideShell>
  );
}

// ─── SLIDE 8: FOUNDERS ───

function SlideFounders() {
  const founders = [
    {
      name: "Kevin Torf",
      role: "CEO",
      bio: "Veteran healthcare IT leader and serial entrepreneur with over 40 years driving large-scale transformation for major health systems. Founded and successfully exited multiple technology companies.",
      img: "https://images.pexels.com/photos/5490276/pexels-photo-5490276.jpeg?auto=compress&cs=tinysrgb&w=300&h=300&dpr=2",
    },
    {
      name: "Anne Baskakova",
      role: "Chief Product & Strategy Officer",
      bio: "Digital health leader with 15+ years scaling patient and provider engagement solutions with companies like Teladoc Health, NYU Langone Health, Memorial Sloan Kettering Cancer Center, and Mass General Brigham.",
      img: "https://images.pexels.com/photos/3756679/pexels-photo-3756679.jpeg?auto=compress&cs=tinysrgb&w=300&h=300&dpr=2",
    },
    {
      name: "Jen Byyny",
      role: "Chief Experience Design Officer",
      bio: "Product design executive with 20+ years leading consumer experiences that drive behavior change across health, fitness, and digital learning.",
      img: "https://images.pexels.com/photos/3785104/pexels-photo-3785104.jpeg?auto=compress&cs=tinysrgb&w=300&h=300&dpr=2",
    },
    {
      name: "Bennett Malbon",
      role: "Chief Technology Officer",
      bio: "Seasoned healthcare tech executive who co-founded and scaled a national care-transition network connecting 600+ hospitals with 8,000+ sub-acute providers.",
      img: "https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=300&h=300&dpr=2",
    },
  ];

  return (
    <SlideShell pageNum={15}>
      <div className="flex-1 flex items-center">
        <div className="w-full max-w-6xl mx-auto px-6 sm:px-8 lg:px-12">
          <p className="text-[11px] font-bold tracking-[0.25em] uppercase text-brand-coral mb-4">
            <span className="text-brand-teal">ezcare's</span> Founders
          </p>
          <h2 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-display font-extrabold text-white tracking-tight leading-[1.1]">
            Pioneering care-transitions commerce.
          </h2>
          <p className="mt-3 text-base text-slate-400">
            The connected layer between EHR-driven care plans and patient action.
          </p>

          <div className="mt-9 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {founders.map((f, idx) => (
              <div key={idx} className="rounded-xl border border-white/[0.06] bg-[#1A2740]/50 backdrop-blur-sm overflow-hidden">
                {/* Header with photo */}
                <div className="bg-gradient-to-br from-[#1E3A5F] to-[#162D4A] p-4 flex items-center gap-3">
                  <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-brand-teal/30 flex-shrink-0">
                    <img src={f.img} alt={f.name} className="w-full h-full object-cover" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-sm font-bold text-white truncate">{f.name}</p>
                    <p className="text-[11px] text-brand-teal">{f.role}</p>
                  </div>
                </div>
                {/* Bio */}
                <div className="p-4">
                  <p className="text-[11px] text-slate-400 leading-relaxed">{f.bio}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </SlideShell>
  );
}

// ─── SLIDE DECK WRAPPER ───

const slides = [
  { component: SlideZeroAcquisition, title: "Zero Acquisition Cost" },
  { component: SlideHowItWorks, title: "How It Works" },
  { component: SlideWellnessCategories, title: "Wellness Categories" },
  { component: SlideRevenueBySize, title: "Revenue by System Size" },
  { component: SlideGrowthDrivers, title: "Growth Drivers" },
  { component: SlidePartnership, title: "Partnership" },
  { component: SlideWhyT2, title: "Why T2 Group" },
  { component: SlideFounders, title: "Founders" },
];

export default function DeckPresentation() {
  const [current, setCurrent] = useState(0);
  const [exporting, setExporting] = useState(false);
  const exportContainerRef = useRef<HTMLDivElement>(null);

  const goNext = useCallback(() => {
    setCurrent((prev) => Math.min(prev + 1, slides.length - 1));
  }, []);

  const goPrev = useCallback(() => {
    setCurrent((prev) => Math.max(prev - 1, 0));
  }, []);

  useEffect(() => {
    function handleKey(e: KeyboardEvent) {
      if (exporting) return;
      if (e.key === "ArrowRight" || e.key === " ") {
        e.preventDefault();
        goNext();
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        goPrev();
      }
    }
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [goNext, goPrev, exporting]);

  const handleExportPDF = useCallback(async () => {
    setExporting(true);
    try {
      const [{ default: html2canvas }, { jsPDF }] = await Promise.all([
        import("html2canvas"),
        import("jspdf"),
      ]) as [{ default: typeof html2canvasType }, { jsPDF: typeof jsPDFType }];

      const container = exportContainerRef.current;
      if (!container) return;

      const slideWidth = 1280;
      const slideHeight = 720;
      const pdf = new jsPDF({
        orientation: "landscape",
        unit: "px",
        format: [slideWidth, slideHeight],
      });

      const slideElements = container.querySelectorAll<HTMLElement>("[data-slide]");

      for (let i = 0; i < slideElements.length; i++) {
        const el = slideElements[i];
        const canvas = await html2canvas(el, {
          width: slideWidth,
          height: slideHeight,
          scale: 2,
          useCORS: true,
          backgroundColor: "#0F1A2E",
          logging: false,
        });

        const imgData = canvas.toDataURL("image/jpeg", 0.92);
        if (i > 0) pdf.addPage();
        pdf.addImage(imgData, "JPEG", 0, 0, slideWidth, slideHeight);
      }

      pdf.save("ezcare-deck.pdf");
    } finally {
      setExporting(false);
    }
  }, []);

  const CurrentSlide = slides[current].component;

  return (
    <div className="relative w-full h-screen overflow-hidden bg-brand-navy">
      <div className="w-full h-full overflow-y-auto">
        <CurrentSlide />
      </div>

      {/* Offscreen render for PDF */}
      <div
        ref={exportContainerRef}
        className="fixed top-0 left-[-9999px]"
        style={{ width: 1280 }}
        aria-hidden="true"
      >
        {slides.map((slide, idx) => {
          const SlideComp = slide.component;
          return (
            <div key={idx} data-slide={idx} style={{ width: 1280, height: 720, overflow: "hidden" }}>
              <SlideComp />
            </div>
          );
        })}
      </div>

      {/* Export overlay */}
      {exporting && (
        <div className="fixed inset-0 z-[100] bg-brand-navy/80 backdrop-blur-sm flex items-center justify-center">
          <div className="flex flex-col items-center gap-4">
            <div className="w-10 h-10 border-2 border-brand-teal border-t-transparent rounded-full animate-spin" />
            <p className="text-sm font-medium text-white">Generating PDF...</p>
          </div>
        </div>
      )}

      {/* Navigation */}
      <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 flex items-center gap-3 bg-[#1A2740]/90 backdrop-blur-md border border-white/[0.08] rounded-full px-4 py-2 shadow-2xl">
        <button
          onClick={goPrev}
          disabled={current === 0}
          className="w-8 h-8 rounded-full flex items-center justify-center text-slate-400 hover:text-white hover:bg-white/10 disabled:opacity-30 disabled:cursor-not-allowed transition-all"
        >
          <ChevronLeft size={18} />
        </button>

        <div className="flex items-center gap-1.5">
          {slides.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrent(idx)}
              className={`w-2 h-2 rounded-full transition-all duration-300 ${
                idx === current ? "bg-brand-teal w-5" : "bg-slate-500 hover:bg-slate-400"
              }`}
            />
          ))}
        </div>

        <button
          onClick={goNext}
          disabled={current === slides.length - 1}
          className="w-8 h-8 rounded-full flex items-center justify-center text-slate-400 hover:text-white hover:bg-white/10 disabled:opacity-30 disabled:cursor-not-allowed transition-all"
        >
          <ChevronRight size={18} />
        </button>

        <button
          onClick={handleExportPDF}
          disabled={exporting}
          className="w-8 h-8 rounded-full flex items-center justify-center text-brand-teal hover:bg-brand-teal/10 disabled:opacity-50 disabled:cursor-not-allowed transition-all ml-1 border-l border-white/[0.08] pl-3"
          title="Download as PDF"
        >
          <Download size={16} />
        </button>

        <span className="text-[10px] font-semibold text-slate-400 uppercase tracking-wider pl-2 border-l border-white/[0.08]">
          {slides[current].title}
        </span>
      </div>
    </div>
  );
}
