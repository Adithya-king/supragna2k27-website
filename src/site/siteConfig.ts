/** Official public origin; deployment subdirectories affect asset URLs, not canonical identity. */
export const SITE_URL = 'https://supragna.in';
export const SITE_DESCRIPTION = 'SUPRAGNA 2K27, 19 & 20 February 2027, Siddhartha Academy of Higher Education, Vijayawada. Six central events and competitions across five schools.';
export const ROUTE_TITLES = {
  '': 'SUPRAGNA 2K27 | 19 & 20 February 2027',
  events: 'Events & Competitions', aboutus: 'About', register: 'Register', contact: 'Contact',
  sponsors: 'Sponsors', mediaPartners: 'Media Partners', brochure: 'Brochure', schools: 'Schools & Competitions',
  'school-of-engineering': 'School of Engineering', 'school-of-science': 'School of Science',
  'school-of-management': 'School of Management', 'school-of-arts-and-commerce': 'School of Arts & Commerce',
  'school-of-law': 'School of Law',
};
/** Root and page URLs always end with '/'; search and fragments never enter canonical URLs. */
export function canonicalUrl(path: string) {
  const clean = path.split(/[?#]/)[0].replace(/^\/+|\/+$/g, '');
  return `${SITE_URL}/${clean ? `${clean}/` : ''}`;
}
