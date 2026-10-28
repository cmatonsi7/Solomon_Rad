/** Tiny class-name joiner (no dependency). Falsy values are dropped. */
export const cn = (...parts: (string | false | null | undefined)[]) => parts.filter(Boolean).join(' ');
