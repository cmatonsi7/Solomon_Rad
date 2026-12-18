/**
 * Content for the sections that were placeholders.
 * Where marked [profile], the text comes from the client's corporate profile (Rev 1.3), lightly trimmed.
 * Where marked [draft], it was written from facts on the site and still needs client approval.
 *
 * Still missing from every source: case studies,
 * the registered legal entity, and the emirate for governing law.
 */

/** [draft, items from the profile's services page] "What we specify and install" on each /solutions/:slug page. */
export const solutionScope: Record<string, string[]> = {
  'video-surveillance': [
    'IP and thermal cameras, radar and drone solutions, with field of view calculated against the coverage plan',
    'Video management on open, ONVIF-conformant platforms, so cameras can be replaced without replacing the system',
    'Recording servers and storage sized to your retention period, with redundancy for critical cameras',
    'Video analytics: forensic search and retrieval, object and activity detection, and event-based alerts',
    'Evidence export procedures and operator training at handover',
  ],
  'access-control': [
    'Card, mobile credential and biometric readers specified per opening',
    'Controllers and door hardware: locks, door position monitoring and request-to-exit',
    'Turnstiles, speed gates and vehicle barriers laid out around peak flows',
    'Visitor management, from pre-registration to badge issue',
    'Lift control and zoned access, with fire alarm release and links to HR records and video',
  ],
  'intrusion-perimeter-detection': [
    'Fence-mounted, buried and free-standing detection, zoned to the site',
    'Microwave, infrared beam, radar and thermal sensors for open ground and long perimeters',
    'Alarm panels and zone mapping that tell an operator exactly where a trigger happened',
    'Camera and lighting verification linked to every alarm point',
    'Response procedures planned alongside the technology',
  ],
  'anpr-car-park-hostile-vehicle-mitigation': [
    'ANPR cameras and recognition software tuned to approach speed, lane width and plate formats',
    'Smart parking: automated ingress and egress, pay park systems (ANPR) and parking guidance',
    'Gate barriers, bollards and crash barriers, certified against the vehicle threat you need to stop',
    'Lane logic, intercoms and interlocks so legitimate traffic keeps moving',
    'Integration with access control and video, so a plate read and a gate decision sit in one record',
  ],
  'screening-scanning': [
    'Walk-through and hand-held metal detection',
    'X-ray screening for baggage, parcels and mail',
    'Under-vehicle scanning systems (UVSS) at vehicle entrances',
    'Trace detection where the threat picture calls for it',
    'Lane design, divest stations, operator workflow and training',
  ],
  'command-control-centers': [
    'Control room layout, console ergonomics, sightlines, lighting and acoustics',
    'Video walls and operator workstations sized to the decisions made in the room',
    'Unified security management bringing video, access, intrusion and fire into one interface',
    'Alarm priorities, workflows and standard operating procedures',
    'Redundant power and network so the room stays up when it is needed most',
  ],
  'network-infrastructure-data-center-security': [
    'Structured copper and fibre cabling, pathways and containment, tested and documented',
    'Network switching, PoE budgets and segmentation for security traffic',
    'Cybersecurity for the security network: network protection, endpoint security and SIEM',
    'Data centre access control and video, from the room door to the rack',
    'Environmental monitoring and alarms for temperature, humidity, water and power',
  ],
  'audio-visual-communications': [
    'Conferencing and workspace solutions, designed and commissioned to start without a technician',
    'Control room displays and video walls',
    'Digital signage and public address, managed centrally',
    'Intercom and help points at entrances, barriers and refuges',
    'Integration with access control and surveillance on a shared, managed network',
  ],
};

/** [profile] /who-we-are/company-story */
export const companyHistory = {
  heading: 'From RGS Global Security to Solomon Radclyffe',
  paragraphs: [
    'Solomon Radclyffe was originally established in 2007 in the United Arab Emirates as RGS Global Security. In 2010, the company rebranded and expanded into the African market as RGS Africa, and has since grown with regional offices and hubs in the UAE and Zimbabwe.',
    'Through strategic global partnerships, Solomon Radclyffe now operates across several countries with hubs on two continents, delivering complex turnkey engineering projects throughout the Middle East, Africa and Eastern Europe.',
    'Privately held and governed by a global Board of Directors with over 50 combined years of high-level expertise in large-scale IP systems, intelligent integrated applications and multi-site deployments, Solomon Radclyffe operates with zero debt and complete self-financing. This financial independence translates into maximum purchasing power and value for our enterprise partners.',
  ],
  constantsHeading: 'What we stand by',
  constants: [
    { h: 'Our customer promise', p: 'To adhere to the highest quality standards, following internationally recognised best practices to deliver projects ensuring compliance and safety.' },
    { h: 'Financial independence', p: 'Zero debt and 100% self-financed, so every purchasing decision is made for the client.' },
    { h: 'Empowered people', p: 'Our people make decisions within defined internal processes, so we work efficiently and adapt as client circumstances change.' },
  ],
};

/** [profile] /who-we-are/vision */
export const visionStatement = {
  vision: 'To be a leading force in intelligent technology integration, redefining how organisations connect, protect and operate through innovative, reliable and future-ready solutions.',
  aspiration: 'We aspire to shape a smarter, safer and more connected world by transforming complex technological challenges into seamless possibilities that empower progress, inspire confidence and create lasting value.',
  mission: 'To offer complete peace of mind to public and private sector enterprises, ensuring daily operations proceed seamlessly with robust, integrated safety and intelligence infrastructures that take care of business risk.',
  values: ['Security', 'Efficiency', 'Innovation', 'Partnership'],
  commitment: 'We believe that effective security is achieved through intelligent integration, proactive risk management and continuous technological improvement. We are committed to helping organisations build secure, resilient and interconnected environments where people, physical assets, information and technology are protected through coordinated security solutions.',
};

/** [profile] /who-we-are/why-solomon-radclyffe: evidence behind the four reasons. */
export const whyFacts = [
  { label: 'Founded', value: '2007', caption: 'Established in the UAE, expanding into Africa in 2010' },
  { label: 'Board', value: '50+', caption: 'Years of combined board experience' },
  { label: 'Growth', value: '15%', caption: 'Consistent compound annual growth' },
  { label: 'Debt', value: '0%', caption: '100% self-financed, with no debt' },
];
