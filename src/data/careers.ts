/**
 * Careers content. Wording is limited to what the rest of the site already says about the business.
 * No salaries, benefits policy, headcount, testimonials or vacancies are claimed.
 * Add live vacancies to `roles`; until then the page shows a "no vacancies listed" notice and the talent-network form.
 */
export interface Role { id: string; title: string; department: string; location: string; type: string; summary: string }

/** Live vacancies. Example:
 *  { id: 'systems-engineer-uae', title: 'Systems Integration Engineer', department: 'Installation & integration', location: 'United Arab Emirates', type: 'Full-time', summary: 'One or two sentences.' }
 */
export const roles: Role[] = [];

export interface Area { name: string; blurb: string }
/** Mirrors the four service lines on /services, plus early careers. */
export const areas: Area[] = [
  { name: 'Consulting & risk advisory', blurb: 'Assess risk, plan security masterplans and shape technology roadmaps for client sites.' },
  { name: 'Design & engineering', blurb: 'Produce system designs, drawings, device schedules and specifications.' },
  { name: 'Installation & integration', blurb: 'Install, configure and commission systems on site and link them to what clients already run.' },
  { name: 'Maintenance & lifecycle support', blurb: 'Keep systems performing through preventive maintenance and contracted response.' },
  { name: 'Early careers', blurb: 'Starting out? Tell us what you studied and what you would like to learn.' },
];
export const locations = ['United Arab Emirates', 'Zimbabwe'] as const;

export const steps = [
  { h: 'Tell us about yourself', p: 'Choose an area, or send a general application with a link to your CV or profile.' },
  { h: 'We get in touch', p: 'If there is a fit, someone from the team will contact you to talk about your experience and what you are looking for.' },
  { h: 'Talk it through', p: 'We discuss the work, the team and the next steps together.' },
] as const;
