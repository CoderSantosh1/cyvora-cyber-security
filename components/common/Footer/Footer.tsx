import Link from "next/link";
import Logo from "@/components/common/Logo/Logo";
import type { FooterData } from "@/type/section";

const ic = { fill: "none", stroke: "currentColor", strokeWidth: 1.8, strokeLinecap: "round", strokeLinejoin: "round" } as const;
const socialIcons: Record<string, React.ReactNode> = {
  Facebook: <svg viewBox="0 0 24 24" {...ic} className="size-[18px]"><path d="M14 8h3V4h-3a4 4 0 0 0-4 4v3H7v4h3v6h4v-6h3l1-4h-4V8Z" /></svg>,
  LinkedIn: <svg viewBox="0 0 24 24" {...ic} className="size-[18px]"><rect x="3" y="9" width="4" height="12" /><circle cx="5" cy="4.5" r="2" /><path d="M10 9h4v2c1-1.5 2.5-2.3 4.3-2.3 3 0 3.7 2 3.7 4.8V21h-4v-6.5c0-1.4-.4-2.3-1.7-2.3S14 13.2 14 14.6V21h-4V9Z" /></svg>,
  Instagram: <svg viewBox="0 0 24 24" {...ic} className="size-[18px]"><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.5" r=".8" /></svg>,
  X: <svg viewBox="0 0 24 24" {...ic} className="size-[18px]"><path d="M5 5l14 14M19 5 5 19" /></svg>,
};

const Heading = ({ children }: { children: React.ReactNode }) => (
  <>
    <h4 className="font-display text-xl font-semibold text-white">{children}</h4>
    <span className="block h-0.5 w-10 bg-cyan" />
  </>
);

export default function Footer({ data }: { data: FooterData }) {
  return (
    <footer className="p-3 pt-0 sm:p-5 sm:pt-0">
      <div className="relative isolate overflow-hidden rounded-[28px] border border-white/[0.06] bg-panel px-6 pb-10 pt-16 sm:px-10 lg:px-[60px] lg:pt-20">
        <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
          <div className="absolute inset-0" style={{ backgroundImage: "radial-gradient(rgba(255,255,255,.1) 1px, transparent 1.4px)", backgroundSize: "28px 28px" }} />
          <div className="absolute -top-[300px] left-[15%] h-[500px] w-[70%] rounded-full bg-[radial-gradient(closest-side,rgba(0,224,229,.3),transparent)]" />
          <div className="absolute -bottom-[100px] -right-[60px] h-[400px] w-[500px] rounded-full bg-[radial-gradient(closest-side,rgba(255,59,59,.14),transparent)]" />
        </div>

        <div className="reveal grid gap-12 sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1.3fr]">
          <div className="flex flex-col items-start gap-6">
            <Logo text={data.logoText} />
            <p className="max-w-[340px] text-base leading-[26px] text-muted">{data.description}</p>
            <div className="flex gap-3">
              {data.contact.social.map((s) => (
                <a key={s.label} href={s.url} aria-label={s.label} className="grid size-11 place-items-center rounded-full border border-white/10 bg-white/[0.06] text-white transition-all duration-300 hover:-translate-y-1 hover:border-cyan hover:bg-cyan hover:text-ink">{socialIcons[s.label]}</a>
              ))}
            </div>
          </div>

          <div className="flex flex-col gap-4">
            <Heading>Company</Heading>
            {data.company.map((c) => (<Link key={c.url} href={c.url} className="text-base text-muted transition-colors hover:text-cyan">{c.label}</Link>))}
          </div>

          <div className="flex flex-col gap-4">
            <Heading>Services</Heading>
            {data.services.map((c) => (<Link key={c.url} href={c.url} className="text-base text-muted transition-colors hover:text-cyan">{c.label}</Link>))}
          </div>

          <div className="flex flex-col gap-4">
            <Heading>Contact</Heading>
            <p className="flex items-start gap-3 text-base text-muted">
              <svg viewBox="0 0 24 24" {...ic} stroke="#00e1e6" className="mt-0.5 size-[18px] shrink-0"><path d="M12 22s7-6.5 7-12a7 7 0 1 0-14 0c0 5.5 7 12 7 12Z" /><circle cx="12" cy="10" r="2.5" /></svg>
              {data.contact.address}
            </p>
            <a href={data.contact.phoneLink} className="flex items-center gap-3 text-base text-muted transition-colors hover:text-cyan">
              <svg viewBox="0 0 24 24" {...ic} stroke="#00e1e6" className="size-[18px] shrink-0"><path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2Z" /></svg>
              {data.contact.phone}
            </a>
            <a href={`mailto:${data.contact.email}`} className="flex items-center gap-3 text-base text-muted transition-colors hover:text-cyan">
              <svg viewBox="0 0 24 24" {...ic} stroke="#00e1e6" className="size-[18px] shrink-0"><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3 7 9 6 9-6" /></svg>
              {data.contact.email}
            </a>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-white/[0.08] pt-7 text-[15px] text-muted sm:flex-row sm:items-center">
          <p>{data.copyright} <a href={data.labelUrl} target="_blank" rel="noopener noreferrer" className="text-cyan hover:text-red-400">{data.label}</a></p>

          <ul className="flex flex-wrap gap-x-7 gap-y-2">
            {data.legalLinks.map((l) => (<li key={l.url}><Link href={l.url} className="hover:text-cyan">{l.label}</Link></li>))}
          </ul>
        </div>
      </div>
    </footer>
  );
}
