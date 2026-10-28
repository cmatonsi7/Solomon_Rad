import { Link } from 'react-router-dom';
import type { ReactNode } from 'react';
import { cn } from './cn';

export type ButtonVariant = 'primary' | 'secondary' | 'outline' | 'light' | 'ghost';
export type ButtonSize = 'sm' | 'md' | 'lg';
const variants: Record<ButtonVariant, string> = { primary: 'btn-primary', secondary: 'btn-secondary', outline: 'btn-outline', light: 'btn-light', ghost: 'btn-ghost' };
const sizes: Record<ButtonSize, string> = { sm: 'btn-sm', md: '', lg: 'btn-lg' };

interface Props {
  variant?: ButtonVariant; size?: ButtonSize; className?: string; children: ReactNode;
  /** Router path. A value starting with "#" becomes a plain in-page anchor. */
  to?: string;
  /** External URL, mailto: or tel: link. */
  href?: string;
  onClick?: () => void; type?: 'button' | 'submit'; disabled?: boolean; 'aria-label'?: string;
}
/** One button for the whole site: Link, anchor or <button>, with variants and sizes. */
export function Button({ variant = 'primary', size = 'md', className, children, to, href, type = 'button', ...rest }: Props) {
  const cls = cn('btn', variants[variant], sizes[size], className);
  if (to && !to.startsWith('#')) return <Link to={to} className={cls} onClick={rest.onClick} aria-label={rest['aria-label']}>{children}</Link>;
  const target = href ?? to;
  if (target) return <a href={target} className={cls} onClick={rest.onClick} aria-label={rest['aria-label']}>{children}</a>;
  return <button type={type} className={cls} {...rest}>{children}</button>;
}
