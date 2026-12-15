"use client";
import Link from "next/link";
import { useState } from "react";
import { usePathname } from "next/navigation";
import Logo from "@/components/common/Logo/Logo";
import { Button } from "@/components/ui/Button";
import { Chevron } from "@/components/ui/Icons";
import type { HeaderData, NavItem } from "@/type/section";

export default function Header({ data }: { data: HeaderData }) {
  const [open, setOpen] = useState(false);
  const [sub, setSub] = useState<string | null>(null);
  const path = usePathname();
  const norm = (p: string) => (p.endsWith("/") ? p : p + "/");
  const here = norm(path);
  const match = (url: string) => (url === "/" ? here === "/" : here.startsWith(norm(url)));
  const isActive = (it: NavItem) => (!!it.url && match(it.url)) || (it.dropdownItems ?? []).some((c) => match(c.url));
  const navClass = (active: boolean) => `relative flex items-center gap-1.5 whitespace-nowrap py-2 text-[15px] font-medium transition-colors hover:text-cyan after:absolute after:-bottom-0.5 after:left-0 after:h-0.5 after:rounded-full after:bg-cyan after:transition-all after:duration-300 xl:text-base ${active ? "text-cyan after:w-full" : "text-white after:w-0"}`;

  return (
    <header className="absolute inset-x-0 top-0 z-40">
      <div className="mx-auto mt-6 flex h-14 max-w-[1320px] items-center justify-between px-5 sm:px-8 lg:mt-8 lg:px-8">
        <div className="relative z-50"><Logo text={data.logoText} url={data.logoUrl} /></div>
        <nav className="hidden items-center gap-4 lg:flex xl:gap-9" aria-label="Main">
          {data.navigation.map((it) => (
            <div key={it.label} className="group relative">
              {it.url ? (
                <Link href={it.url} aria-current={isActive(it) ? "page" : undefined} className={navClass(isActive(it))}>
                  {it.label}
                  {it.dropdown && <Chevron className="size-3.5 transition-transform group-hover:rotate-180" />}
                </Link>
              ) : (
                <button type="button" aria-haspopup="true" className={navClass(isActive(it))}>
                  {it.label}
                  <Chevron className="size-3.5 transition-transform group-hover:rotate-180" />
                </button>
              )}
              {it.dropdown && (
                <div className="invisible absolute left-1/2 top-full z-50 w-64 -translate-x-1/2 translate-y-2 rounded-2xl border border-white/10 bg-panel-2/95 p-2 opacity-0 shadow-2xl backdrop-blur transition-all duration-200 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100">
                  {it.dropdownItems?.map((c) => (
                    <Link key={c.url} href={c.url} aria-current={match(c.url) ? "page" : undefined} className={`block rounded-xl px-4 py-2.5 text-sm transition-colors hover:bg-white/5 hover:text-cyan ${match(c.url) ? "bg-cyan/10 text-cyan" : "text-white/80"}`}>{c.label}</Link>
                  ))}
                </div>
              )}
            </div>
          ))}
        </nav>
        <div className="hidden xl:block"><Button href={data.ctaUrl} arrow={false}>{data.ctaText}</Button></div>
        <button aria-label="Toggle menu" aria-expanded={open} onClick={() => setOpen(!open)} className="relative z-50 flex size-11 flex-col items-center justify-center gap-1.5 rounded-full border border-white/25 bg-black/30 backdrop-blur lg:hidden">
          <span className={`h-0.5 w-5 bg-white transition-all ${open ? "translate-y-2 rotate-45" : ""}`} />
          <span className={`h-0.5 w-5 bg-white transition-all ${open ? "opacity-0" : ""}`} />
          <span className={`h-0.5 w-5 bg-white transition-all ${open ? "-translate-y-2 -rotate-45" : ""}`} />
        </button>
      </div>

      <div className={`fixed inset-0 z-40 overflow-y-auto bg-ink/97 px-6 pb-10 pt-28 backdrop-blur-xl transition-all duration-500 lg:hidden ${open ? "visible opacity-100" : "invisible opacity-0"}`}>
        <ul className="flex flex-col">
          {data.navigation.map((it, i) => (
            <li key={it.label} className="border-b border-white/10" style={{ transitionDelay: open ? `${i * 50}ms` : "0ms" }}>
              <div className="flex items-center justify-between">
                {it.url ? (
                  <Link href={it.url} onClick={() => setOpen(false)} className={`flex-1 py-4 font-display text-2xl font-medium ${isActive(it) ? "text-cyan" : ""}`}>{it.label}</Link>
                ) : (
                  <button type="button" onClick={() => setSub(sub === it.label ? null : it.label)} className={`flex-1 py-4 text-left font-display text-2xl font-medium ${isActive(it) ? "text-cyan" : ""}`}>{it.label}</button>
                )}
                {it.dropdown && (
                  <button aria-label={`Expand ${it.label}`} onClick={() => setSub(sub === it.label ? null : it.label)} className="p-3"><Chevron className={`size-5 transition-transform ${sub === it.label ? "rotate-180" : ""}`} /></button>
                )}
              </div>
              {it.dropdown && sub === it.label && (
                <div className="flex flex-col gap-1 pb-4 pl-3">
                  {it.dropdownItems?.map((c) => (<Link key={c.url} href={c.url} onClick={() => setOpen(false)} className={`py-2 text-base ${match(c.url) ? "text-cyan" : "text-white/70"}`}>{c.label}</Link>))}
                </div>
              )}
            </li>
          ))}
        </ul>
        <div className="mt-8"><Button href={data.ctaUrl} arrow={false} className="w-full">{data.ctaText}</Button></div>
      </div>
    </header>
  );
}
