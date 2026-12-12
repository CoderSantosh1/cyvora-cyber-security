"use client";
import { useEffect, useRef, useState } from "react";

/** Animates "1,900+", "22M+", "12 min", "24/7" style values when scrolled into view. */
export default function Counter({ value }: { value: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const m = value.match(/^([\d,]+)(.*)$/);
  const target = m ? parseInt(m[1].replace(/,/g, ""), 10) : 0;
  const suffix = m ? m[2] : "";
  const animatable = !!m && !value.includes("/");
  const [n, setN] = useState(animatable ? 0 : target);

  useEffect(() => {
    if (!animatable) return;
    const el = ref.current!;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      const start = performance.now();
      const tick = (t: number) => {
        const p = Math.min((t - start) / 1600, 1);
        setN(Math.round(target * (1 - Math.pow(1 - p, 3))));
        if (p < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    });
    io.observe(el);
    return () => io.disconnect();
  }, [animatable, target]);

  if (!animatable) return <span ref={ref}>{value}</span>;
  return <span ref={ref}>{n.toLocaleString("en-IN")}{suffix}</span>;
}
