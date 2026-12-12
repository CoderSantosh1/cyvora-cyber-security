import { Check } from "./Icons";

/** Check-mark list row. `card` renders it inside a bordered panel. */
export function CheckItem({ children, card = false }: { children: React.ReactNode; card?: boolean }) {
  return card ? (
    <li className="flex items-center gap-4 rounded-2xl border border-white/10 bg-panel p-5"><span className="grid size-7 shrink-0 place-items-center rounded-full bg-cyan/20 text-cyan"><Check className="size-3.5" /></span>{children}</li>
  ) : (
    <li className="flex items-center gap-3"><span className="grid size-5 shrink-0 place-items-center rounded-full bg-cyan/20 text-cyan"><Check /></span>{children}</li>
  );
}
