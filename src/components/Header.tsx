import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { ChevronDown } from 'lucide-react';
import { navigation } from '@/data/site';
import { Logo } from './Logo';
import { Button } from './ui/Button';
import { cn } from './ui/cn';

type NavItem = (typeof navigation)[number];
type Group = Extract<NavItem, { children: readonly unknown[] }>;
const linkCls = (active: boolean) => cn('px-3 py-2 text-[15px] font-medium transition-colors duration-200 hover:text-fg-strong', active ? 'text-signal-bright' : 'text-fg');

function Dropdown({ item }: { item: Group }) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const btn = useRef<HTMLButtonElement>(null);
  const loc = useLocation();
  const id = `menu-${item.label.replace(/\W+/g, '-').toLowerCase()}`;
  useEffect(() => setOpen(false), [loc.pathname]);
  useEffect(() => {
    if (!open) return;
    const onDoc = (e: MouseEvent) => { if (!ref.current?.contains(e.target as Node)) setOpen(false); };
    document.addEventListener('mousedown', onDoc);
    return () => document.removeEventListener('mousedown', onDoc);
  }, [open]);
  const active = loc.pathname.startsWith(item.href) || item.children.some((c) => loc.pathname.startsWith(c.href));
  return (
    <div ref={ref} className="relative" onMouseEnter={() => setOpen(true)} onMouseLeave={() => setOpen(false)}
      onBlur={(e) => { if (!ref.current?.contains(e.relatedTarget as Node)) setOpen(false); }}
      onKeyDown={(e) => { if (e.key === 'Escape' && open) { setOpen(false); btn.current?.focus(); } }}>
      <button ref={btn} type="button" aria-expanded={open} aria-controls={id} onClick={() => setOpen((o) => !o)} className={cn(linkCls(active), 'flex items-center gap-1.5')}>
        {item.label}<ChevronDown size={14} strokeWidth={1.5} aria-hidden="true" className={cn('transition-transform duration-200', open && 'rotate-180')} />
      </button>
      <div id={id} hidden={!open} className="absolute left-0 top-full z-50 w-80 pt-3">
        <ul className="surface-ink-raised border border-hairline py-2">
          <li><Link to={item.href} className="text-micro block px-5 py-3 text-label hover:text-fg-strong">{item.label} overview</Link></li>
          {item.children.map((c) => (
            <li key={c.href}><NavLink to={c.href} className={({ isActive }) => cn('block border-l border-transparent px-5 py-2.5 text-sm transition-colors duration-200 hover:border-signal-bright hover:text-fg-strong', isActive ? 'text-signal-bright' : 'text-fg')}>{c.label}</NavLink></li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export function Header() {
  const [mobile, setMobile] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [group, setGroup] = useState<string | null>(null);
  const loc = useLocation();
  const panel = useRef<HTMLDivElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 80);
    on();
    window.addEventListener('scroll', on, { passive: true });
    return () => window.removeEventListener('scroll', on);
  }, []);
  useEffect(() => { setMobile(false); setGroup(null); }, [loc.pathname]);
  // Close the mobile panel if the viewport grows past the breakpoint.
  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1024px)');
    const on = () => { if (mq.matches) setMobile(false); };
    mq.addEventListener('change', on);
    return () => mq.removeEventListener('change', on);
  }, []);
  // Mobile panel: lock scroll, trap focus, close on Escape.
  useEffect(() => {
    if (!mobile) return;
    document.body.style.overflow = 'hidden';
    panel.current?.querySelector<HTMLElement>('a[href], button')?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') { setMobile(false); toggle.current?.focus(); return; }
      if (e.key !== 'Tab' || !panel.current || !toggle.current) return;
      const f = [toggle.current, ...panel.current.querySelectorAll<HTMLElement>('a[href], button:not([disabled])')].filter((el) => el.offsetParent !== null);
      // Cycle through the close button and the panel's controls only; nothing behind the panel is reachable.
      e.preventDefault();
      const i = f.indexOf(document.activeElement as HTMLElement);
      const next = e.shiftKey ? (i <= 0 ? f.length - 1 : i - 1) : (i + 1) % f.length;
      f[next]?.focus();
    };
    document.addEventListener('keydown', onKey);
    return () => { document.removeEventListener('keydown', onKey); document.body.style.overflow = ''; };
  }, [mobile]);

  return (
    <header className={cn('site-header tone-dark', scrolled && 'is-scrolled', mobile && 'is-open')}>
      <div id="mobile-menu" ref={panel} className={cn('nav-panel lg:hidden', mobile && 'is-open')}>
        <nav aria-label="Mobile" className="container-site pb-12">
          <ul className="rows">
            {navigation.map((n) => (
              <li key={n.label} className="nav-panel-item">
                {'children' in n ? (
                  <>
                    <button type="button" aria-expanded={group === n.label} aria-controls={`m-${n.label}`} onClick={() => setGroup(group === n.label ? null : n.label)}
                      className="flex w-full items-center justify-between py-5 text-left text-[28px] font-medium leading-tight tracking-[-0.02em] text-fg-strong">
                      {n.label}<span aria-hidden="true" className="acc-icon text-[28px] font-normal leading-none text-accent">+</span>
                    </button>
                    <ul id={`m-${n.label}`} hidden={group !== n.label} className="pb-5">
                      <li><Link to={n.href} className="text-micro block py-2.5 text-label">{n.label} overview</Link></li>
                      {n.children.map((c) => <li key={c.href}><Link to={c.href} className="block py-2.5 text-fg">{c.label}</Link></li>)}
                    </ul>
                  </>
                ) : <Link to={n.href} className="block py-5 text-[28px] font-medium leading-tight tracking-[-0.02em] text-fg-strong">{n.label}</Link>}
              </li>
            ))}
          </ul>
          <div className="nav-panel-item mt-10 flex flex-col items-start gap-3">
            <Button to="/contact">Speak to an Expert</Button>
            <Button to="/contact" variant="ghost">Request support</Button>
          </div>
        </nav>
      </div>

      <div className="container-site relative z-10 flex h-full items-center justify-between gap-6">
        <Link to="/" aria-label="Solomon Radclyffe Intelligent Solutions home" className="shrink-0"><Logo className="brand-logo" sizes="92px" /></Link>
        <nav aria-label="Primary" className="hidden items-center lg:flex">
          {navigation.map((n) => 'children' in n
            ? <Dropdown key={n.label} item={n} />
            : <NavLink key={n.href} to={n.href} className={({ isActive }) => linkCls(isActive)}>{n.label}</NavLink>)}
        </nav>
        <div className="flex items-center gap-3">
          <Button to="/contact" variant="ghost" size="sm" className="hidden xl:inline-flex">Request support</Button>
          <Button to="/contact" size="sm" className="hidden sm:inline-flex">Speak to an Expert</Button>
          <button ref={toggle} type="button" aria-expanded={mobile} aria-controls="mobile-menu" aria-label={mobile ? 'Close menu' : 'Open menu'} onClick={() => setMobile((m) => !m)}
            className="flex h-11 w-11 flex-col items-center justify-center gap-[6px] border border-hairline lg:hidden">
            <span aria-hidden="true" className={cn('block h-px w-5 bg-fg-strong transition-transform duration-200', mobile && 'translate-y-[3.5px] rotate-45')} />
            <span aria-hidden="true" className={cn('block h-px w-5 bg-fg-strong transition-transform duration-200', mobile && '-translate-y-[3.5px] -rotate-45')} />
          </button>
        </div>
      </div>
    </header>
  );
}
