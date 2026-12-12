import { Button } from "@/components/ui/Button";
import type { ButtonItem } from "@/type/section";

export function HeroActions({ actions }: { actions: ButtonItem[] }) {
  return (
    <div className="flex animate-fade-up flex-col gap-4 [animation-delay:360ms] sm:flex-row">
      {actions.map((a) => { const outline = a.variant === "outline"; return <Button key={a.url} href={a.url} variant={outline ? "outline" : undefined} arrow={!outline}>{a.label}</Button>; })}
    </div>
  );
}
