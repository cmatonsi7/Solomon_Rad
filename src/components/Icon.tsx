import { Cctv, Fingerprint, ShieldAlert, Car, ScanLine, MonitorCheck, Server, Presentation, Plane, Landmark, Hotel, Building2, Fuel, GraduationCap, Construction, Shield, Target, TrendingUp, Users, Lightbulb, Globe, HeartPulse, Award, Wrench, Briefcase, Rocket, ClipboardCheck, PhoneCall, MessagesSquare, Search, MapPin, BookOpen, Compass, BadgeCheck, Handshake, Layers } from 'lucide-react';
import type { LucideIcon, LucideProps } from 'lucide-react';
// Named imports keep the bundle small (tree-shaken). Add icons here when data/site.ts uses a new name.
const icons: Record<string, LucideIcon> = { Cctv, Fingerprint, ShieldAlert, Car, ScanLine, MonitorCheck, Server, Presentation, Plane, Landmark, Hotel, Building2, Fuel, GraduationCap, Construction, Target, TrendingUp, Users, Lightbulb, Globe, HeartPulse, Award, Wrench, Briefcase, Rocket, ClipboardCheck, PhoneCall, MessagesSquare, Search, MapPin, BookOpen, Compass, BadgeCheck, Handshake, Layers };
export function Icon({ name, ...p }: { name: string } & LucideProps) {
  const C = icons[name] ?? Shield;
  return <C aria-hidden="true" strokeWidth={1.5} {...p} />;
}
