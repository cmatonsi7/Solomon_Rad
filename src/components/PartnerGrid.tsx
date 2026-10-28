import { partnersLogos } from '@/data/logos';
import { LogoGrid } from './LogoWall';
export function PartnerGrid() { return <LogoGrid logos={partnersLogos} className="lg:grid-cols-6" />; }
