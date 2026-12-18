const SEASON_PHASES = [
  "Base I",
  "Base II",
  "Build I",
  "Build II",
  "Build III",
  "Peak",
  "Taper",
  "RACE",
];

/** Horizontal macrocycle phase strip from Base I through Taper and RACE day. */
export function PhaseStrip({
  label = "Periodized Macrocycle Progression",
  className = "mt-10",
}: {
  label?: string;
  className?: string;
}) {
  return (
    <div className={`border border-border bg-black p-6 sm:p-10 ${className}`}>
      <div className="mb-6 flex items-center gap-4">
        <span className="text-[10px] font-mono uppercase tracking-[0.3em] text-brand">
          {label}
        </span>
      </div>
      <div className="grid grid-cols-4 sm:grid-cols-8 gap-2">
        {SEASON_PHASES.map((phase, i) => (
          <div
            key={phase}
            className={`border p-3 sm:p-4 text-center ${
              i === 7
                ? "border-brand bg-brand/10"
                : i === 6
                  ? "border-white/20"
                  : "border-border"
            }`}
          >
            <div
              className={`text-[9px] sm:text-[10px] font-mono uppercase tracking-[0.15em] ${
                i === 7
                  ? "text-brand"
                  : i === 6
                    ? "text-slate-300"
                    : "text-slate-500"
              }`}
            >
              {phase}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
