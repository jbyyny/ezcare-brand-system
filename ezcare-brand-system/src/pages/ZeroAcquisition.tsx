import { Package, Users, Monitor } from "lucide-react";

const metrics = [
  {
    value: "$0",
    label: "Inventory",
    detail: "Fulfilled by existing partners",
    icon: Package,
  },
  {
    value: "$0",
    label: "Acquisition",
    detail: "Patients are already yours",
    icon: Users,
  },
  {
    value: "$0",
    label: "New Systems",
    detail: "Lives inside your EHR portal",
    icon: Monitor,
  },
];

export default function ZeroAcquisition() {
  return (
    <section className="relative overflow-hidden min-h-screen flex items-center font-sans antialiased">
      {/* Background image with heavy overlay */}
      <div className="absolute inset-0">
        <img
          src="https://images.pexels.com/photos/4266942/pexels-photo-4266942.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2"
          alt=""
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-[#081220]/[0.97] via-[#0F1A2E]/[0.95] to-[#0d2847]/[0.97]" />
        <div className="absolute bottom-0 right-0 w-[45%] h-full bg-gradient-to-l from-[#0F1A2E]/80 to-transparent" />
      </div>

      {/* Subtle dot grid */}
      <div
        className="absolute inset-0 opacity-[0.02]"
        style={{
          backgroundImage:
            "radial-gradient(circle, #fff 1px, transparent 1px)",
          backgroundSize: "40px 40px",
        }}
      />

      <div className="relative w-full max-w-6xl mx-auto px-6 sm:px-8 lg:px-12 py-20 sm:py-28">
        {/* Section label */}
        <p className="text-[11px] font-bold tracking-[0.25em] uppercase text-brand-coral mb-4">
          Zero Customer Acquisition Cost
        </p>

        {/* Headline */}
        <h2 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-display font-extrabold text-white tracking-tight leading-[1.1] max-w-3xl">
          You already have the customer.
          <br />
          <span className="text-brand-teal">ezcare</span> activates them.
        </h2>

        {/* Body copy */}
        <p className="mt-6 text-lg sm:text-xl text-slate-300 leading-relaxed max-w-2xl">
          Unlike any other revenue initiative, ezcare requires no customer
          acquisition, no inventory costs, and no outreach program. Your patient
          base is captive. ezcare gives them a place to purchase what their
          clinician already recommended, inside the portal they already trust.
        </p>

        {/* $0 Metrics -- the hero visual */}
        <div className="mt-14 grid grid-cols-1 sm:grid-cols-3 gap-5">
          {metrics.map((m, idx) => {
            const Icon = m.icon;
            return (
              <div
                key={idx}
                className="relative rounded-2xl border border-white/[0.06] bg-[#1A2740]/50 backdrop-blur-sm p-7 sm:p-8 text-center transition-all duration-300 hover:border-brand-teal/20"
              >
                {/* Top accent line */}
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-12 h-[2px] bg-gradient-to-r from-transparent via-brand-teal/50 to-transparent" />

                <div className="w-11 h-11 mx-auto rounded-xl bg-brand-teal/10 flex items-center justify-center text-brand-teal mb-5">
                  <Icon size={20} strokeWidth={1.8} />
                </div>

                <p className="text-5xl sm:text-6xl font-display font-extrabold text-brand-teal leading-none">
                  {m.value}
                </p>
                <p className="mt-3 text-base font-bold text-white uppercase tracking-wide">
                  {m.label}
                </p>
                <p className="mt-1.5 text-sm text-slate-400">
                  {m.detail}
                </p>
              </div>
            );
          })}
        </div>

        {/* Reinforcement strip */}
        <div className="mt-10 flex flex-wrap items-center gap-6 sm:gap-10">
          {[
            "Built-in trust",
            "Existing portal access",
            "No new headcount",
          ].map((item, idx) => (
            <div key={idx} className="flex items-center gap-2.5">
              <div className="w-2 h-2 rounded-full bg-brand-teal/60" />
              <span className="text-sm font-medium text-slate-400">
                {item}
              </span>
            </div>
          ))}
        </div>

        {/* Footer */}
        <div className="mt-16 flex items-center justify-between">
          <div className="flex items-baseline gap-1">
            <span className="text-sm font-bold text-white">ez</span>
            <span className="text-sm font-bold text-brand-teal">care</span>
          </div>
          <div className="flex items-center gap-2 text-xs text-slate-500">
            <span className="font-semibold tracking-widest uppercase">
              Page
            </span>
            <span className="w-px h-3 bg-slate-600" />
            <span className="font-bold text-slate-400">6</span>
          </div>
        </div>
      </div>
    </section>
  );
}
