import { Link } from 'react-router-dom';
import type { ReactNode } from 'react';
import { cn } from './cn';
/** Mono uppercase link with a → that slides 6px on hover. */
export function ArrowLink({ to, href, children, className }: { to?: string; href?: string; children: ReactNode; className?: string }) {
  const inner = <>{children}<span aria-hidden="true" className="arrow-slide">→</span></>;
  const cls = cn('link-arrow', className);
  return to ? <Link to={to} className={cls}>{inner}</Link> : <a href={href} className={cls}>{inner}</a>;
}
/** Arrow used inside a larger clickable card (the card carries `group`). */
export function CardArrow({ children }: { children: ReactNode }) {
  return <span className="link-arrow">{children}<span aria-hidden="true" className="arrow-slide">→</span></span>;
}
