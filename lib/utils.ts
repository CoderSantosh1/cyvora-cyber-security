import type { CSSProperties } from "react";

/** Scroll-reveal stagger helper: sets the --d CSS variable used by .reveal. */
export const delay = (ms: number) => ({ "--d": `${ms}ms` }) as CSSProperties;
