import type { CaseStudy } from '@/components/CaseStudyCard';
import { copy } from '@/utils/content';
import { IMG } from './images';

export interface Solution {
  slug: string; name: string; icon: string; blurb: string; image: string; sectors: string[]; related: string[];
}
const home = copy('index');
const blurbs = home.sections[1].items.slice(0, 8);
const meta: Omit<Solution, 'name' | 'blurb'>[] = [
  { slug: 'video-surveillance', icon: 'Cctv', image: IMG.domeCamera, sectors: ['aviation', 'finance', 'hospitality', 'energy', 'education', 'infrastructure'], related: ['command-control-centers', 'intrusion-perimeter-detection', 'access-control'] },
  { slug: 'access-control', icon: 'Fingerprint', image: IMG.speedGates, sectors: ['finance', 'hospitality', 'towers', 'education'], related: ['video-surveillance', 'screening-scanning', 'command-control-centers'] },
  { slug: 'intrusion-perimeter-detection', icon: 'ShieldAlert', image: IMG.fenceCamera, sectors: ['aviation', 'energy', 'infrastructure'], related: ['video-surveillance', 'anpr-car-park-hostile-vehicle-mitigation', 'command-control-centers'] },
  { slug: 'anpr-car-park-hostile-vehicle-mitigation', icon: 'Car', image: IMG.vehicleBarriers, sectors: ['aviation', 'towers', 'infrastructure'], related: ['access-control', 'intrusion-perimeter-detection', 'video-surveillance'] },
  { slug: 'screening-scanning', icon: 'ScanLine', image: IMG.xrayScreening, sectors: ['aviation'], related: ['access-control', 'anpr-car-park-hostile-vehicle-mitigation', 'command-control-centers'] },
  { slug: 'command-control-centers', icon: 'MonitorCheck', image: IMG.commandCentre, sectors: ['aviation', 'energy'], related: ['video-surveillance', 'audio-visual-communications', 'network-infrastructure-data-center-security'] },
  { slug: 'network-infrastructure-data-center-security', icon: 'Server', image: IMG.serverRacks, sectors: ['finance', 'infrastructure'], related: ['command-control-centers', 'video-surveillance', 'access-control'] },
  { slug: 'audio-visual-communications', icon: 'Presentation', image: IMG.videoConference, sectors: ['education', 'energy'], related: ['command-control-centers', 'network-infrastructure-data-center-security', 'access-control'] },
];
export const solutions: Solution[] = meta.map((m, i) => ({ ...m, name: blurbs[i].h, blurb: blurbs[i].p }));
export const solutionBySlug = (s: string) => solutions.find((x) => x.slug === s);

export interface Industry { id: string; name: string; icon: string; text: string }
const ind = copy('industries').sections[0].items;
const indMeta = [['aviation', 'Plane'], ['finance', 'Landmark'], ['hospitality', 'Hotel'], ['towers', 'Building2'], ['energy', 'Fuel'], ['education', 'GraduationCap'], ['infrastructure', 'Construction']];
export const industries: Industry[] = indMeta.map(([id, icon], i) => ({ id, icon, name: ind[i].h, text: ind[i].p }));

export const navigation = [
  { label: 'Solutions', href: '/solutions', children: solutions.map((s) => ({ label: s.name, href: `/solutions/${s.slug}` })) },
  { label: 'Industries', href: '/industries' },
  { label: 'Services', href: '/services' },
  { label: 'Technology', href: '/technology-partners' },
  { label: 'Company', href: '/who-we-are', children: [
    { label: 'Company Story', href: '/who-we-are/company-story' },
    { label: 'Vision', href: '/who-we-are/vision' },
    { label: 'Leadership & Board', href: '/who-we-are/leadership-board' },
    { label: 'Why Solomon Radclyffe', href: '/who-we-are/why-solomon-radclyffe' },
    { label: 'Clients & Projects', href: '/clients-projects' },
    { label: 'Where We Operate', href: '/where-we-operate' },
    { label: 'Careers', href: '/careers' },
  ] },
] as const;

export const footerExplore = [
  { label: 'Services', href: '/services' }, { label: 'Industries', href: '/industries' },
  { label: 'Technology Partners', href: '/technology-partners' }, { label: 'Clients & Projects', href: '/clients-projects' },
  { label: 'Where We Operate', href: '/where-we-operate' }, { label: 'Contact', href: '/contact' },
];

/** Verified-by-site facts only. Figures flagged verified:false are NOT rendered until confirmed. */
export const stats = [
  { value: '2007', label: 'Founded in the UAE as RGS Global Security', verified: true },
  { value: '2', label: 'Our offices: UAE and Zimbabwe', verified: true },
  { value: '50+', label: 'Years of combined experience on our board', verified: true },
];
export interface StatBlockData { label: string; value: string; caption: string }
/** Homepage stat blocks. The "1" and "3" figures are read from the reliability copy and await client sign-off. */
export const companyStats: StatBlockData[] = [
  { label: 'Founded', value: '2007', caption: 'Founded in the UAE' },
  { label: 'Offices', value: '2', caption: 'Offices, UAE and Zimbabwe' },
];
export const reliabilityStats: StatBlockData[] = [
  { label: 'Defects liability', value: '1', caption: 'Year defects liability period' },
  { label: 'Board', value: '50+', caption: 'Years of combined board experience' },
  { label: 'Maintenance', value: '3', caption: 'Maintenance contract tiers' },
];
/** Co-founders, shown on /who-we-are/leadership-board. Biographies from the corporate profile (Rev 1.3). */
export const founders = [
  {
    name: 'Solomon Matonsi', title: 'Co-founder', image: IMG.founderSolomon,
    alt: 'Portrait of Solomon Matonsi, co-founder of Solomon Radclyffe, in a navy suit, tie and dark-rimmed glasses.',
    role: 'Business & Project Management Executive · Strategic Operations · Programme Delivery & Business Transformation',
    credentials: [
      { value: '18+', label: 'Years professional experience' },
      { value: 'MBA', label: 'Operations & project management' },
      { value: 'CMI', label: 'Certified project management professional' },
    ],
    bio: [
      'Solomon Matonsi is an accomplished business and project management professional with over 18 years of professional experience and extensive exposure to the United Arab Emirates business environment. Since establishing residence in the UAE in 2008, he has developed a strong understanding of the region\'s commercial landscape, operational demands, business practices and diverse stakeholder environments.',
      'His professional expertise spans strategic planning, programme and project delivery, operational excellence, business development, organisational transformation and corporate governance. He brings a multidisciplinary approach to business leadership, combining strategic vision with hands-on operational understanding to translate organisational objectives into structured, measurable and sustainable outcomes.',
      'Solomon holds a Master of Business Administration (MBA), specialising in Operations and Project Management, complemented by a Project Management Professional Certification from the Chartered Management Institute (CMI). His academic and professional credentials underpin his expertise in developing operational strategies, establishing effective project governance structures, managing complex programmes and driving organisational performance.',
      'Throughout his professional journey, Solomon has developed extensive capabilities in strategic and operational planning, project portfolio oversight, stakeholder engagement, resource optimisation, risk management and business execution. He is particularly experienced in aligning people, processes, technology and organisational resources to achieve business objectives while maintaining a strong focus on efficiency, accountability and service delivery.',
      'At Solomon Radclyffe, his professional experience and management philosophy contribute to the company\'s commitment to operational excellence, intelligent integration, scalable technology solutions and sustainable client partnerships.',
    ],
    quoteLabel: 'Leadership philosophy',
    quote: 'Grounded in strategic thinking, disciplined execution, continuous improvement and the delivery of measurable business value.',
    expertise: [] as { h: string; p: string }[],
  },
  {
    name: 'Conal Bunnett', title: 'Co-founder', image: IMG.founderConal,
    alt: 'Portrait of Conal Bunnett, co-founder of Solomon Radclyffe, in a navy blazer and open-collared white shirt.',
    role: 'Strategic Management Consultant · PMO Executive · Entrepreneur',
    credentials: [
      { value: '25+', label: 'Years professional experience' },
      { value: 'RGS', label: 'Entrepreneur, security systems integration' },
      { value: 'PMO', label: 'Executive, strategy & governance' },
    ],
    bio: [
      'Conal is an accomplished business leader, entrepreneur and strategic management consultant with over 25 years of experience spanning Project Management Office (PMO) leadership, portfolio management, programme governance, business development and organisational transformation.',
      'Conal founded Radclyffe Global Security (RGS) in the United Arab Emirates, establishing a security systems integration business specialising in the delivery of integrated security and technology solutions, including cybersecurity. His entrepreneurial journey gives him first-hand experience in business establishment, strategic planning, commercial management, stakeholder engagement and navigating complex technology markets.',
      'A seasoned PMO professional, Conal brings extensive consultancy expertise in helping organisations establish, strengthen and transform their project management capabilities, aligning strategic business objectives with effective execution.',
      'At Solomon Radclyffe, Conal contributes strategic leadership, business advisory and consultancy expertise, supporting organisational growth, strengthening project delivery frameworks and helping clients navigate complex business and technology challenges.',
    ],
    quoteLabel: '',
    quote: '',
    expertise: [
      { h: 'PMO strategy', p: 'Establishing and transforming project management capability' },
      { h: 'Portfolio governance', p: 'Oversight that keeps investment aligned with strategy' },
      { h: 'Programme assurance', p: 'Confidence that complex programmes deliver as planned' },
      { h: 'Operational improvement', p: 'Turning strategic objectives into effective execution' },
    ],
  },
];
export const foundersTogether = 'Operational discipline and strategic vision: the leadership behind every project we deliver, from first site survey to long-term support.';

/** Office addresses (supplied by the client) and phone numbers (corporate profile Rev 1.3). */
export const offices = [
  { country: 'United Arab Emirates', address: ['A196 Pulse Beachfront', 'Dubai South', 'United Arab Emirates'], phones: ['+971 50 739 1603', '+971 55 910 6744'] },
  { country: 'Zimbabwe', address: ['5 Drew Road', 'Greystone Park', 'Harare, Zimbabwe'], phones: ['+263 77 464 5797', '+263 79 040 0808'] },
];
export const telHref = (n: string) => `tel:${n.replace(/\s/g, '')}`;
export const clientNames = ['Dubai Airports', 'Etihad Airways', 'Microsoft', 'Cisco', 'Goldman Sachs', 'Morgan Stanley', 'Halliburton', 'NYU', 'Atlantis', 'Cameron', 'Group Five'];
export const partnerCategories = copy('technology-partners').sections[0].items;

export const routes = [
  '/', '/solutions', ...solutions.map((s) => `/solutions/${s.slug}`), '/who-we-are', '/who-we-are/company-story',
  '/who-we-are/vision', '/who-we-are/leadership-board', '/who-we-are/why-solomon-radclyffe', '/services', '/industries',
  '/clients-projects', '/technology-partners', '/where-we-operate', '/careers', '/contact', '/privacy-policy', '/terms-of-use',
];

/**
 * Projects cleared for publication by the client (2026-12-18). Only these four may be named;
 * other clients in the corporate profile have asked not to have their projects publicised.
 */
export const caseStudies: CaseStudy[] = [
  {
    title: 'Instatol',
    sector: 'Security systems',
    scope: ['Access control', 'CCTV', 'Electric fencing', 'Gating'],
  },
  {
    title: 'Borrowdale Brooke',
    sector: 'Smart access',
    scope: ['Automated smart ingress and egress solutions'],
  },
  {
    title: 'Halliburton',
    sector: 'Security systems',
    location: 'Angola, Mozambique and Algeria',
    scope: ['Access control', 'CCTV integration'],
  },
  {
    title: 'Travelport offices',
    sector: 'Systems integration',
    location: 'Nairobi and Johannesburg',
    scope: ['Systems integration across both offices'],
  },
];
