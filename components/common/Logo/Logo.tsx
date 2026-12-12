import Link from "next/link";

export default function Logo({ text = "CYVORA", url = "/" }: { text?: string; url?: string }) {
  return (
    <Link href={url} className="group flex items-center gap-3" aria-label="Cyvora home">
      <svg viewBox="0 0 40 40" className="size-10 transition-transform duration-500 group-hover:rotate-[8deg] group-hover:scale-110" fill="none" aria-hidden>
        <path d="M20 2 5 8v11c0 9 6 16 15 19 9-3 15-10 15-19V8L20 2Z" fill="#00e1e6" />
        <path d="m13 20 5 5 9-10" stroke="#0a0d12" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      <span className="font-display text-[22px] font-extrabold tracking-[0.04em] text-white sm:text-[26px]">{text}</span>
    </Link>
  );
}
