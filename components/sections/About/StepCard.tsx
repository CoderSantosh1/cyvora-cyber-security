import { StepIcon } from "@/components/ui/Icons";
import { delay } from "@/components/ui/delay";
import type { Step } from "@/type/section";

export function StepCard({ step, i }: { step: Step; i: number }) {
  return (
    <div style={delay(i * 130)} className="reveal group relative flex flex-col gap-5 overflow-hidden rounded-[22px] border border-white/[0.07] bg-panel/95 p-6 transition-all duration-500 hover:-translate-y-2 hover:border-cyan/40">
      <div className="flex items-start justify-between">
        <span className="grid size-[50px] place-items-center rounded-xl border border-cyan/40 bg-cyan/10 transition-transform duration-500 group-hover:rotate-6"><StepIcon i={i} /></span>
        <span className="font-display text-[44px] leading-none font-bold text-white/[0.09] transition-colors duration-500 group-hover:text-cyan/30">{step.number}</span>
      </div>
      <h3 className="mt-2 font-display text-xl font-medium">{step.title}</h3>
      <p className="text-[15px] leading-7 text-muted">{step.text}</p>
      <div className="mt-auto h-[3px] w-full rounded-full bg-white/10"><div className="h-full rounded-full bg-cyan transition-all duration-1000" style={{ width: `${(i + 1) * 25}%` }} /></div>
    </div>
  );
}
