import {
  TrendingUp,
  Eye,
  BarChart3,
  Rocket,
} from "lucide-react";

const outcomes = [
  {
    icon: TrendingUp,
    title: "New Revenue from Existing Patients",
    description:
      "Monetize every clinical encounter with personalized product recommendations that convert post-visit.",
    metric: "+$31.5M",
    metricLabel: "annual opportunity",
  },
  {
    icon: Eye,
    title: "Visibility into What Patients Do at Home",
    description:
      "Track wellness purchases and adherence patterns between appointments -- data you've never had before.",
    metric: "360\u00B0",
    metricLabel: "patient view",
  },
  {
    icon: BarChart3,
    title: "Data Analytics from Real Purchase Behavior",
    description:
      "Move beyond surveys. See what patients actually buy, use, and repurchase in real time.",
    metric: "Real-time",
    metricLabel: "purchase signals",
  },
  {
    icon: Rocket,
    title: "Organic Higher Portal Adoption",
    description:
      "Give patients a reason to return to the portal daily -- not just when they're sick.",
    metric: "3.2x",
    metricLabel: "engagement lift",
  },
];

export default function FourOutcomes() {
  return (
    <section className="relative overflow-hidden min-h-screen flex items-center font-sans antialiased">
      {/* Background */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-br from-[#081220] via-[#0F1A2E] to-[#0d2847]" />
        <div className="absolute top-1/3 right-1/4 w-[600px] h-[600px] bg-[#00C9A7]/[0.03] rounded-full blur-[140px]" />
        <div className="absolute bottom-1/4 left-1/3 w-[400px] h-[400px] bg-[#FA6388]/[0.02] rounded-full blur-[120px]" />
        <div
          className="absolute inset-0 opacity-[0.02]"
          style={{
            backgroundImage:
              "radial-gradient(circle, #fff 1px, transparent 1px)",
            backgroundSize: "40px 40px",
          }}
        />
      </div>

      <div className="relative w-full max-w-6xl mx-auto px-6 sm:px-8 lg:px-12 py-20 sm:py-28">
        {/* Section label */}
        <p className="text-[11px] font-bold tracking-[0.25em] uppercase text-brand-teal mb-4">
          Why EZCare
        </p>

        {/* Headline */}
        <h2 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-display font-extrabold text-white tracking-tight leading-[1.1] max-w-2xl">
          Four outcomes no other
          <br />
          platform delivers.
        </h2>

        {/* 2x2 Grid */}
        <div className="mt-14 grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6">
          {outcomes.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div
                key={idx}
                className="group relative rounded-2xl border border-white/[0.06] bg-[#1A2740]/50 backdrop-blur-sm p-7 sm:p-8 transition-all duration-300 hover:border-brand-teal/20 hover:bg-[#1A2740]/70"
              >
                {/* Decorative corner accent */}
                <div className="absolute top-0 right-0 w-20 h-20 overflow-hidden rounded-tr-2xl">
                  <div className="absolute top-0 right-0 w-[1px] h-12 bg-gradient-to-b from-brand-teal/30 to-transparent" />
                  <div className="absolute top-0 right-0 w-12 h-[1px] bg-gradient-to-l from-brand-teal/30 to-transparent" />
                </div>

                {/* Icon + number */}
                <div className="flex items-center gap-4 mb-5">
                  <div className="w-12 h-12 rounded-xl bg-brand-teal/10 flex items-center justify-center text-brand-teal group-hover:bg-brand-teal/15 transition-colors">
                    <Icon size={22} strokeWidth={1.8} />
                  </div>
                  <span className="text-[11px] font-bold tracking-widest text-brand-slate/50 uppercase">
                    0{idx + 1}
                  </span>
                </div>

                {/* Title */}
                <h3 className="text-lg sm:text-xl font-display font-bold text-white leading-snug mb-2.5">
                  {item.title}
                </h3>

                {/* Description */}
                <p className="text-sm text-slate-400 leading-relaxed mb-6">
                  {item.description}
                </p>

                {/* Metric */}
                <div className="flex items-baseline gap-2 pt-4 border-t border-white/[0.06]">
                  <span className="text-2xl font-extrabold text-brand-teal">
                    {item.metric}
                  </span>
                  <span className="text-xs font-medium text-slate-500 uppercase tracking-wide">
                    {item.metricLabel}
                  </span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Footer page indicator */}
        <div className="mt-12 flex items-center justify-between">
          <div className="flex items-baseline gap-1">
            <span className="text-sm font-bold text-white">ez</span>
            <span className="text-sm font-bold text-brand-teal">care</span>
          </div>
          <div className="flex items-center gap-2 text-xs text-slate-500">
            <span className="font-semibold tracking-widest uppercase">Page</span>
            <span className="w-px h-3 bg-slate-600" />
            <span className="font-bold text-slate-400">5</span>
          </div>
        </div>
      </div>
    </section>
  );
}
