"use client";

export function BillingToggle({ yearly, onChange, className = "" }: { yearly: boolean; onChange: (yearly: boolean) => void; className?: string }) {
  return (
    <div className={`reveal mx-auto flex w-fit items-center gap-1 rounded-full border border-white/10 bg-ink/70 p-1 backdrop-blur ${className}`}>
      {([["Monthly", false], ["Yearly", true]] as const).map(([l, v]) => (
        <button key={l} onClick={() => onChange(v)} aria-pressed={yearly === v}
          className={`flex items-center gap-2.5 rounded-full px-6 py-3 text-[15px] font-semibold transition-all duration-300 ${yearly === v ? "bg-cyan text-ink" : "text-white/70 hover:text-white"}`}>
          {l}
          {v && <span className="rounded-full bg-[#ff3b4a]/20 px-2.5 py-0.5 text-xs font-semibold text-[#ff5d6a]">Save 20%</span>}
        </button>
      ))}
    </div>
  );
}
