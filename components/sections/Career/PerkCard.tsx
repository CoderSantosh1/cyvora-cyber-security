import { delay } from "@/lib/utils";

export function PerkCard({ text, i }: { text: string; i: number }) {
  return <div style={delay(i * 100)} className="reveal rounded-2xl border border-white/10 bg-panel p-6 text-lg font-medium transition-colors hover:border-cyan/40">{text}</div>;
}
