import type { CSSProperties } from "react";

/** Stagger delay (ms) for `.reveal` animations. */
export const delay = (ms: number) => ({ "--d": `${ms}ms` }) as CSSProperties;
