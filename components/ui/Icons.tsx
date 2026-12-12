type IconName = "shield" | "lock" | "user" | "pulse" | "cloud" | "bug";

const paths: Record<IconName, React.ReactNode> = {
  shield: (<><path d="M24 4 7 10v12c0 10 7 18 17 22 10-4 17-12 17-22V10L24 4Z" /><path d="m16 24 6 6 11-12" /></>),
  lock: (<><rect x="9" y="21" width="30" height="22" rx="4" /><path d="M15 21v-6a9 9 0 0 1 18 0v6" /><circle cx="24" cy="32" r="3" /></>),
  user: (<><circle cx="20" cy="15" r="8" /><path d="M5 42c1-9 7-14 15-14 4 0 7 1 10 3" /><path d="m28 37 5 5 10-11" /></>),
  pulse: (<><path d="M3 25h10l5-14 8 28 6-18 3 4h10" /></>),
  cloud: (<><path d="M13 37a9 9 0 0 1-1-18 12 12 0 0 1 23 3 8 8 0 0 1 0 15H13Z" /><path d="M24 33V22m0 0-5 5m5-5 5 5" /></>),
  bug: (<><circle cx="21" cy="21" r="13" /><path d="m31 31 12 12" /><path d="M21 15v12m-6-6h12" /></>),
};

export function Icon({ name, className = "size-12" }: { name: string; className?: string }) {
  return (
    <svg viewBox="0 0 48 48" fill="none" stroke="#00e1e6" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden>
      {paths[name as IconName]}
    </svg>
  );
}

export function Arrow({ className = "size-[18px]" }: { className?: string }) {
  return (
    <svg viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden>
      <path d="M3 9h12m-5-5 5 5-5 5" />
    </svg>
  );
}

export function Chevron({ className = "size-3.5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden>
      <path d="m3 5 4 4 4-4" />
    </svg>
  );
}

export function Check({ className = "size-3" }: { className?: string }) {
  return (
    <svg viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden>
      <path d="m2.5 6.5 2.5 2.5 4.5-5.5" />
    </svg>
  );
}

export function StepIcon({ i }: { i: number }) {
  const p = [
    <><circle cx="11" cy="11" r="7" /><path d="m20 20-4-4" /></>,
    <><path d="M6 3h8l4 4v14H6Z" /><path d="M14 3v4h4M9 12h6M9 16h6" /></>,
    <><path d="M14.5 6.5a4 4 0 0 0-5 5L3 18l3 3 6.5-6.5a4 4 0 0 0 5-5l-3 3-2.5-.5-.5-2.5 3-3Z" /></>,
    <><path d="M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6l-8-3Z" /></>,
  ][i];
  return (<svg viewBox="0 0 24 24" fill="none" stroke="#00e1e6" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="size-6" aria-hidden>{p}</svg>);
}
