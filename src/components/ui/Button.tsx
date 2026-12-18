import { Link } from 'react-router-dom';
import type { ReactNode } from 'react';
import { cn } from './cn';

export type ButtonVariant = 'primary' | 'ghost' | 'inverse' | 'text';
export type ButtonSize = 'sm' | 'md';

interface Props {
  variant?: ButtonVariant; size?: ButtonSize; className?: string; children: ReactNode;
  /** Router path. A value starting with "#" becomes a plain in-page anchor. */
  to?: string;
  /** External URL, mailto: or tel: link. */
  href?: string;
  /** Attached square arrow tile. On by default for every variant except `text`. */
  arrow?: boolean;
  onClick?: () => void; type?: 'button' | 'submit'; disabled?: boolean; 'aria-label'?: string;
}

/** One button for the whole site: Link, anchor or <button>. Rectangle body plus a flush square ↗ tile. */
export function Button({ variant = 'primary', size = 'md', className, children, to, href, type = 'button', arrow, onClick, disabled, ...rest }: Props) {
  const showTile = arrow ?? variant !== 'text';
  const cls = cn('btn', `btn-${variant}`, size === 'sm' && 'btn-sm', className);
  const inner = variant === 'text' ? children : (
    <>
      <span className="btn-body">{children}</span>
      {showTile && <span className="btn-tile" aria-hidden="true">↗</span>}
    </>
  );
  const label = rest['aria-label'];
  if (to && !to.startsWith('#')) return <Link to={to} className={cls} onClick={onClick} aria-label={label}>{inner}</Link>;
  const target = href ?? to;
  if (target) return <a href={target} className={cls} onClick={onClick} aria-label={label}>{inner}</a>;
  return <button type={type} className={cls} onClick={onClick} disabled={disabled} aria-label={label}>{inner}</button>;
}
