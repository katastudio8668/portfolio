import type { CSSProperties, PointerEvent } from "react";
import { BarChart3, Boxes, FileCheck2, Hospital, ShieldCheck } from "lucide-react";
import type { FlagshipCaseStudy } from "@/data/portfolio";

type SpotlightStyle = CSSProperties & {
  "--spot-x": string;
  "--spot-y": string;
};

const updateSpotlight = (event: PointerEvent<HTMLDivElement>) => {
  const rect = event.currentTarget.getBoundingClientRect();
  event.currentTarget.style.setProperty("--spot-x", `${event.clientX - rect.left}px`);
  event.currentTarget.style.setProperty("--spot-y", `${event.clientY - rect.top}px`);
};

const resetSpotlight = (event: PointerEvent<HTMLDivElement>) => {
  event.currentTarget.style.setProperty("--spot-x", "50%");
  event.currentTarget.style.setProperty("--spot-y", "50%");
};

const NovelOSVisual = () => (
  <div className="relative z-10 flex h-full flex-col p-5 md:p-7">
    <div className="flex items-center justify-between border-b border-white/10 pb-4 font-mono-code text-[10px] uppercase text-white/55">
      <span>NovelOS / Product blueprint</span>
      <span className="inline-flex items-center gap-2 text-accent">
        <span className="case-live-dot h-1.5 w-1.5 bg-accent" /> In development
      </span>
    </div>

    <div className="grid flex-1 gap-4 pt-5 sm:grid-cols-[0.82fr_1.18fr]">
      <div className="border border-white/10 bg-black/20 p-4 md:p-5">
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="font-mono-code text-[9px] uppercase text-white/40">Structured context</p>
            <p className="mt-2 text-xl font-semibold text-white">One creative system</p>
          </div>
          <Boxes size={21} className="text-primary" />
        </div>
        <div className="mt-6 space-y-3">
          {["Story bible", "Characters & worlds", "Draft workspace", "Review queue"].map((item, index) => (
            <div key={item} className="flex items-center justify-between border-t border-white/10 pt-3 text-xs text-white/65">
              <span>{item}</span>
              <span className={index < 2 ? "text-primary" : "text-white/40"}>{index < 2 ? "Context" : "Workflow"}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="flex flex-col border border-white/10 bg-black/20 p-4 md:p-5">
        <div className="flex items-center justify-between">
          <p className="font-mono-code text-[9px] uppercase text-white/40">AI-native workflow</p>
          <FileCheck2 size={20} className="text-accent" />
        </div>
        <div className="mt-7 grid grid-cols-4 gap-2">
          {["Context", "Generate", "Review", "Version"].map((step, index) => (
            <div key={step} className="text-center">
              <span className={`mx-auto block h-2.5 w-2.5 ${index < 2 ? "bg-primary" : "border border-white/35 bg-black"}`} />
              <span className="mt-2 block text-[9px] text-white/45">{step}</span>
            </div>
          ))}
        </div>
        <div className="mt-7 border-t border-white/10 pt-4">
          <div className="flex items-center justify-between text-xs">
            <span className="text-white/55">Human approval gate</span>
            <span className="inline-flex items-center gap-1.5 text-primary"><ShieldCheck size={14} /> Required</span>
          </div>
          <p className="mt-5 border-l border-primary pl-4 text-xs leading-relaxed text-white/50">
            AI proposes. The product preserves context, reviewability, versions, and author intent.
          </p>
        </div>
      </div>
    </div>
  </div>
);

const AuditVisual = () => (
  <div className="relative z-10 flex h-full flex-col p-5 md:p-7">
    <div className="flex items-center justify-between border-b border-white/10 pb-4 font-mono-code text-[10px] uppercase text-white/55">
      <span>Engagement / AU-1042</span>
      <span className="inline-flex items-center gap-2 text-primary">
        <span className="h-1.5 w-1.5 bg-primary" /> In review
      </span>
    </div>
    <div className="grid flex-1 gap-4 pt-5 sm:grid-cols-[1.15fr_0.85fr]">
      <div className="border border-white/10 bg-black/20 p-5">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="font-mono-code text-[9px] uppercase text-white/40">Audit progress</p>
            <p className="mt-2 text-4xl font-semibold text-white">74%</p>
          </div>
          <FileCheck2 size={24} className="text-primary" />
        </div>
        <div className="mt-6 h-1.5 bg-white/10">
          <div className="case-progress h-full w-[74%] bg-primary" />
        </div>
        <div className="mt-8 space-y-3">
          {["Planning & risk", "Evidence requests", "Manager review"].map((item, index) => (
            <div key={item} className="flex items-center justify-between border-t border-white/10 pt-3 text-xs text-white/65">
              <span>{item}</span>
              <span className={index < 2 ? "text-primary" : "text-accent"}>{index < 2 ? "Complete" : "Active"}</span>
            </div>
          ))}
        </div>
      </div>
      <div className="grid gap-4">
        <div className="border border-white/10 bg-black/20 p-4">
          <p className="font-mono-code text-[9px] uppercase text-white/40">Open items</p>
          <p className="mt-3 text-3xl font-semibold text-white">18</p>
          <p className="mt-1 text-xs text-white/45">Across 4 workstreams</p>
        </div>
        <div className="border border-white/10 bg-black/20 p-4">
          <p className="font-mono-code text-[9px] uppercase text-white/40">Review layers</p>
          <div className="mt-4 flex -space-x-2">
            {["P", "S", "M", "Q"].map((letter) => (
              <span key={letter} className="flex h-8 w-8 items-center justify-center border border-white/20 bg-[#161b16] text-[10px] text-white/70">
                {letter}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  </div>
);

const HealthcareVisual = () => (
  <div className="relative z-10 flex h-full flex-col p-5 md:p-7">
    <div className="flex items-center justify-between border-b border-white/10 pb-4 font-mono-code text-[10px] uppercase text-white/55">
      <span>Command center / Live operations</span>
      <span className="inline-flex items-center gap-2 text-primary">
        <span className="case-live-dot h-1.5 w-1.5 bg-primary" /> Live
      </span>
    </div>
    <div className="grid grid-cols-3 gap-3 pt-5">
      {[
        ["Inpatient", "286"],
        ["Outpatient", "412"],
        ["Alerts", "07"],
      ].map(([label, value], index) => (
        <div key={label} className="border border-white/10 bg-black/20 p-3 md:p-4">
          <p className="font-mono-code text-[8px] uppercase text-white/40">{label}</p>
          <p className={`mt-2 text-2xl font-semibold md:text-3xl ${index === 2 ? "text-accent" : "text-white"}`}>{value}</p>
        </div>
      ))}
    </div>
    <div className="mt-4 grid flex-1 gap-4 sm:grid-cols-[1.3fr_0.7fr]">
      <div className="flex min-h-[190px] flex-col border border-white/10 bg-black/20 p-4">
        <div className="flex items-center justify-between">
          <p className="font-mono-code text-[9px] uppercase text-white/40">Admissions / 12h</p>
          <BarChart3 size={18} className="text-primary" />
        </div>
        <div className="mt-auto flex h-28 items-end gap-2">
          {[38, 52, 44, 68, 58, 76, 61, 88, 72, 94, 80, 86].map((height, index) => (
            <span
              key={`${height}-${index}`}
              className="case-chart-bar flex-1 bg-primary/70"
              style={{ height: `${height}%`, animationDelay: `${index * 70}ms` }}
            />
          ))}
        </div>
      </div>
      <div className="border border-white/10 bg-black/20 p-4">
        <Hospital size={22} className="text-accent" />
        <p className="mt-5 font-mono-code text-[9px] uppercase text-white/40">Data sources</p>
        <div className="mt-4 space-y-3 text-xs text-white/65">
          {["HIS", "LIS", "RIS", "Permissions"].map((source) => (
            <div key={source} className="flex items-center justify-between border-t border-white/10 pt-2">
              <span>{source}</span>
              <span className="h-1.5 w-1.5 bg-primary" />
            </div>
          ))}
        </div>
      </div>
    </div>
  </div>
);

const RentalVisual = () => (
  <div className="relative z-10 flex h-full flex-col p-5 md:p-7">
    <div className="flex items-center justify-between border-b border-white/10 pb-4 font-mono-code text-[10px] uppercase text-white/55">
      <span>Rental operations / System map</span>
      <span className="inline-flex items-center gap-2 text-accent"><ShieldCheck size={13} /> RBAC</span>
    </div>
    <div className="grid flex-1 gap-4 pt-5 sm:grid-cols-[0.85fr_1.15fr]">
      <div className="border border-white/10 bg-black/20 p-4">
        <div className="flex items-center justify-between">
          <p className="font-mono-code text-[9px] uppercase text-white/40">Inventory lifecycle</p>
          <Boxes size={19} className="text-primary" />
        </div>
        <div className="mt-5 space-y-3">
          {[
            ["Ready", "128", "primary"],
            ["Reserved", "24", "white"],
            ["On rent", "43", "accent"],
            ["Laundry", "16", "white"],
          ].map(([label, value, color]) => (
            <div key={label} className="flex items-center justify-between border-t border-white/10 pt-3 text-xs text-white/65">
              <span className="inline-flex items-center gap-2">
                <span className={`h-1.5 w-1.5 ${color === "primary" ? "bg-primary" : color === "accent" ? "bg-accent" : "bg-white/40"}`} />
                {label}
              </span>
              <span className="font-mono-code text-white">{value}</span>
            </div>
          ))}
        </div>
      </div>
      <div className="flex flex-col border border-white/10 bg-black/20 p-4">
        <p className="font-mono-code text-[9px] uppercase text-white/40">Order flow / KTR-2408</p>
        <div className="mt-6 grid grid-cols-4 gap-2">
          {["Booked", "Pickup", "Return", "Close"].map((step, index) => (
            <div key={step} className="text-center">
              <span className={`mx-auto block h-2 w-2 ${index < 2 ? "bg-primary" : "border border-white/35 bg-black"}`} />
              <span className="mt-2 block text-[9px] text-white/45">{step}</span>
            </div>
          ))}
        </div>
        <div className="mt-7 border-t border-white/10 pt-4">
          <div className="flex items-baseline justify-between">
            <span className="text-xs text-white/55">Branch / District 1</span>
            <span className="font-mono-code text-[10px] text-primary">Manager</span>
          </div>
          <div className="mt-5 grid grid-cols-2 gap-3 text-xs">
            <div className="border border-white/10 p-3 text-white/55">Deposit <span className="mt-2 block text-base text-white">Posted</span></div>
            <div className="border border-white/10 p-3 text-white/55">Balance <span className="mt-2 block text-base text-accent">Pending</span></div>
          </div>
        </div>
      </div>
    </div>
  </div>
);

const visualByType = {
  novelos: NovelOSVisual,
  audit: AuditVisual,
  healthcare: HealthcareVisual,
  rental: RentalVisual,
};

const CaseStudyVisual = ({ visual, label }: { visual: FlagshipCaseStudy["visual"]; label: string }) => {
  const Visual = visualByType[visual];
  const style: SpotlightStyle = { "--spot-x": "50%", "--spot-y": "50%" };

  return (
    <div
      className={`case-visual case-visual-${visual} relative min-h-[390px] overflow-hidden border border-border bg-[#0d120f] md:min-h-[440px]`}
      style={style}
      onPointerMove={updateSpotlight}
      onPointerLeave={resetSpotlight}
      role="img"
      aria-label={label}
    >
      <div className="case-visual-grid absolute inset-0" aria-hidden="true" />
      <div className="case-visual-spotlight absolute inset-0" aria-hidden="true" />
      <Visual />
    </div>
  );
};

export default CaseStudyVisual;
