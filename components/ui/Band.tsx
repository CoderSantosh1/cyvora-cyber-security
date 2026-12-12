import Image from "next/image";

export type BandVariant = "world" | "server" | "hex" | "diag" | "rings" | "shield" | "grid" | "scan" | "dots";

const hex = `url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='56' height='97' viewBox='0 0 56 97'><path d='M28 2 54 17v30L28 62 2 47V17Z M28 62v35 M2 47 0 48 M54 47l2 1' fill='none' stroke='white' stroke-opacity='.05'/></svg>")`;
const shield = `url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 120 150'><path d='M60 4 8 24v40c0 36 22 66 52 82 30-16 52-46 52-82V24L60 4Z' fill='none' stroke='white' stroke-opacity='.035' stroke-width='.6'/><path d='M60 22 24 36v30c0 26 15 46 36 58 21-12 36-32 36-58V36L60 22Z' fill='none' stroke='white' stroke-opacity='.025' stroke-width='.6'/></svg>")`;

const patterns: Record<BandVariant, React.CSSProperties> = {
  dots: { backgroundImage: "radial-gradient(rgba(255,255,255,.13) 1px, transparent 1.4px)", backgroundSize: "28px 28px" },
  grid: { backgroundImage: "linear-gradient(rgba(255,255,255,.045) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.045) 1px, transparent 1px)", backgroundSize: "72px 72px" },
  hex: { backgroundImage: hex, backgroundSize: "56px 97px" },
  diag: { backgroundImage: "repeating-linear-gradient(135deg, rgba(255,255,255,.04) 0 1px, transparent 1px 38px)" },
  rings: { backgroundImage: "repeating-radial-gradient(circle at 50% 115%, transparent 0 150px, rgba(0,225,230,.09) 151px 152px)" },
  scan: { backgroundImage: "repeating-linear-gradient(0deg, rgba(0,225,230,.06) 0 1px, transparent 1px 6px)" },
  shield: { backgroundImage: shield, backgroundSize: "min(760px, 90vw) auto", backgroundRepeat: "no-repeat", backgroundPosition: "center" },
  world: {},
  server: {},
};

/** Full-width section with the Figma background treatment: navy gradient, pattern, cyan + red glows, cyan edge lines. */
export default function Band({ variant = "dots", children, className = "", innerClassName = "" }: {
  variant?: BandVariant; children: React.ReactNode; className?: string; innerClassName?: string;
}) {
  const dotsToo = variant === "world" || variant === "server" || variant === "rings" || variant === "shield";
  return (
    <section className={`relative isolate overflow-hidden ${className}`}>
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-0" style={{ backgroundImage: "linear-gradient(180deg,#0d1017 0%,#131926 35%,#111724 70%,#0d1017 100%)" }} />
        {variant === "world" && (
          <div className="absolute inset-y-[5%] right-[-10%] left-[28%] opacity-[.22]"><Image src="/image/backgrounds/world-map.webp" alt="" fill sizes="1100px" className="object-cover" /></div>
        )}
        {variant === "server" && (
          <>
            <div className="absolute inset-x-0 top-0 h-[620px] opacity-[.28]"><Image src="/image/backgrounds/server-room.webp" alt="" fill sizes="100vw" className="object-cover" /></div>
            <div className="absolute inset-x-0 top-0 h-[620px]" style={{ backgroundImage: "linear-gradient(180deg,rgba(13,16,23,.9) 0%,rgba(18,24,37,.2) 35%,#121825 100%)" }} />
          </>
        )}
        <div className="absolute inset-0 opacity-100" style={patterns[dotsToo && variant !== "shield" && variant !== "rings" ? "dots" : variant]} />
        {(variant === "rings" || variant === "shield") && <div className="absolute inset-0" style={patterns.dots} />}
        {variant === "shield" && <div className="absolute inset-0" style={patterns.shield} />}
        <div className="absolute -left-[8%] top-[10%] h-[70%] w-[60%] rounded-full bg-[radial-gradient(closest-side,rgba(0,224,229,.2),transparent)]" />
        <div className="absolute -right-[6%] -top-[8%] h-[55%] w-[34%] rounded-full bg-[radial-gradient(closest-side,rgba(255,59,59,.13),transparent)]" />
        <div className="absolute inset-0" style={{ backgroundImage: "radial-gradient(ellipse at center, transparent 45%, rgba(8,10,15,.55) 100%)" }} />
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-cyan/35 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-cyan/35 to-transparent" />
      </div>
      <div className={innerClassName}>{children}</div>
    </section>
  );
}
