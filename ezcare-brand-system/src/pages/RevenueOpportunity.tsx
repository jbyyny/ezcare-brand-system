import { useRef } from "react";
import {
  Download,
  Heart,
  Scissors,
  Package,
  Shield,
  Pill,
  Stethoscope,
} from "lucide-react";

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

const revenueStreams = [
  {
    num: "01",
    title: "Patient Services",
    desc: "Direct patient care revenue and service line contributions",
    icon: Heart,
    highlight: false,
  },
  {
    num: "02",
    title: "Surgical & Procedural",
    desc: "Operating room, interventional procedures, and ambulatory surgery",
    icon: Scissors,
    highlight: false,
  },
  {
    num: "03",
    title: "Product Revenue",
    desc: "Wellness products recommended by providers, fulfilled by partners",
    icon: Package,
    highlight: true,
  },
  {
    num: "04",
    title: "Pharmacy",
    desc: "Outpatient and specialty pharmacy dispensing and clinical services",
    icon: Pill,
    highlight: false,
  },
  {
    num: "05",
    title: "Insurance Reimbursements",
    desc: "Payer contracts, managed care, and value-based payment models",
    icon: Shield,
    highlight: false,
  },
  {
    num: "06",
    title: "Ancillary Services",
    desc: "Lab, imaging, rehabilitation, and other support services",
    icon: Stethoscope,
    highlight: false,
  },
];

export default function RevenueOpportunity() {
  const sectionRef = useRef<HTMLElement>(null);

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden min-h-screen flex items-center font-sans antialiased"
    >
      {/* Deep blue dimensional background */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-[#081220] via-[#0F1A2E] to-[#0d2847]" />
        <div className="absolute top-1/4 left-1/3 w-[700px] h-[700px] bg-[#00C9A7]/4 rounded-full blur-[160px]" />
        <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-[#FA6388]/3 rounded-full blur-[140px]" />
        <div
          className="absolute inset-0 opacity-[0.025]"
          style={{
            backgroundImage:
              "radial-gradient(circle, #fff 1px, transparent 1px)",
            backgroundSize: "48px 48px",
          }}
        />
      </div>

      <div className="relative w-full max-w-6xl mx-auto px-6 sm:px-8 lg:px-12 py-20 sm:py-28">
        {/* Section label */}
        <p className="text-[11px] font-bold tracking-[0.25em] uppercase text-[#00C9A7] mb-4">
          The Problem
        </p>

        {/* Headline */}
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-extrabold text-white tracking-tight leading-[1.1] max-w-3xl">
          New Revenue Opportunity
          <br />
          For Health Systems
        </h2>

        {/* Value prop with stat */}
        <div className="mt-8 max-w-2xl">
          <p className="text-lg sm:text-xl text-slate-300 leading-relaxed">
            Capture up to{" "}
            <span className="font-extrabold text-[#FA6388]">$31.5M</span> in
            unrealized annual revenue from care and wellness products by
            connecting personalized recommendations directly to existing
            fulfillment partners through the EHR portal.
          </p>
        </div>

        {/* Revenue streams grid */}
        <div className="mt-14 grid grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
          {revenueStreams.map((stream) => {
            const Icon = stream.icon;
            return (
              <div
                key={stream.num}
                className={`relative rounded-2xl p-6 sm:p-7 transition-all duration-300 ${
                  stream.highlight
                    ? "bg-gradient-to-br from-[#FA6388]/15 to-[#FA6388]/5 border-2 border-[#FA6388]/40 shadow-lg shadow-[#FA6388]/10"
                    : "bg-[#1A2740]/60 border border-white/[0.06] hover:border-[#00C9A7]/20"
                }`}
              >
                {stream.highlight && (
                  <div className="absolute -top-3 right-5 px-3 py-1 rounded-full bg-[#FA6388] text-white text-[10px] font-bold uppercase tracking-wider shadow-md">
                    New with EZCare
                  </div>
                )}

                <div className="flex items-start gap-4">
                  <div
                    className={`w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0 ${
                      stream.highlight
                        ? "bg-[#FA6388]/20 text-[#FA6388]"
                        : "bg-[#00C9A7]/10 text-[#00C9A7]"
                    }`}
                  >
                    <Icon size={20} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-baseline gap-2">
                      <span
                        className={`text-xs font-bold ${
                          stream.highlight
                            ? "text-[#FA6388]"
                            : "text-[#00C9A7]/60"
                        }`}
                      >
                        {stream.num}
                      </span>
                      <h3
                        className={`text-base sm:text-lg font-display font-bold ${
                          stream.highlight ? "text-white" : "text-slate-200"
                        }`}
                      >
                        {stream.title}
                      </h3>
                    </div>
                    <p className="mt-1.5 text-sm text-slate-400 leading-relaxed">
                      {stream.desc}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Legend */}
        <div className="mt-8 flex items-center gap-6">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-[#00C9A7]/40 border border-[#00C9A7]/60" />
            <span className="text-xs text-slate-500 font-medium">
              Existing revenue streams
            </span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-[#FA6388] shadow-sm shadow-[#FA6388]/40" />
            <span className="text-xs text-slate-500 font-medium">
              Unlocked by EZCare
            </span>
          </div>
        </div>
      </div>

      {/* Export button */}
      <button
        onClick={() =>
          exportSectionAsSvg(sectionRef.current, "ezcare-revenue-opportunity.svg")
        }
        className="absolute bottom-6 right-6 inline-flex items-center gap-1.5 px-4 py-2 text-xs font-medium text-slate-400 bg-white/10 backdrop-blur border border-white/10 rounded-lg hover:bg-white/20 hover:text-white transition-all"
      >
        <Download className="w-3.5 h-3.5" />
        Export SVG
      </button>
    </section>
  );
}
