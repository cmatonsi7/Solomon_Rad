/** @type {import('tailwindcss').Config} */
const v = (name) => `var(--${name})`;

// Every colour resolves to a CSS custom property declared on :root in src/styles/index.css.
// The palette is replaced (not extended) so Tailwind's default colours cannot be used by accident.
const colors = {
  transparent: 'transparent',
  current: 'currentColor',
  inherit: 'inherit',
  // Fixed surfaces and signal
  ink: v('ink'),
  'ink-raised': v('ink-raised'),
  'ink-deep': v('ink-deep'),
  'ink-veil': v('ink-veil'),
  paper: v('paper'),
  'paper-tint': v('paper-tint'),
  signal: v('signal'),
  'signal-bright': v('signal-bright'),
  'signal-dim': v('signal-dim'),
  'signal-wash': v('signal-wash'),
  // Surface-aware: each .surface-* / .tone-* class re-scopes these
  fg: v('fg'),
  'fg-strong': v('fg-strong'),
  'fg-mute': v('fg-mute'),
  label: v('label'),
  link: v('link'),
  accent: v('accent'),
  'accent-hover': v('accent-hover'),
  hairline: v('hairline'),
  'hairline-active': v('hairline-active'),
  // Form and notice states
  alert: v('alert'),
  caution: v('caution'),
};

export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    colors,
    borderColor: { ...colors, DEFAULT: v('hairline') },
    // Square geometry only. Circles are reserved for status dots.
    borderRadius: { none: '0px', full: '9999px' },
    // No shadows, and no ring utilities (rings are box-shadows).
    boxShadow: { none: 'none' },
    ringWidth: {},
    // The only gradient allowed in a background; the marquee fade is a mask in index.css.
    backgroundImage: { 'hero-scrim': v('hero-scrim') },
    fontFamily: {
      sans: ['"IBM Plex Sans"', 'system-ui', '-apple-system', 'Segoe UI', 'sans-serif'],
      mono: ['"IBM Plex Mono"', 'ui-monospace', 'SFMono-Regular', 'Menlo', 'monospace'],
    },
    extend: {
      maxWidth: { site: '1328px' },
      transitionTimingFunction: { 'out-expo': v('ease-out-expo') },
    },
  },
  plugins: [],
};
