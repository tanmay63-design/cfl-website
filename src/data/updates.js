/**
 * Shared article data — single source of truth for both the homepage
 * preview cards and the /updates list page.
 *
 * CMS note: when a headless CMS is introduced, replace this array with a
 * fetch/query. Each object maps 1-to-1 to a CMS content entry.
 *
 * Fields:
 *   id       — URL slug; used to build the article route
 *   date     — display date string
 *   heading  — article title
 *   summary  — one-sentence teaser shown in list/card views
 *   link     — full internal route to the article page
 */
const UPDATES = [
  {
    id: 'wctr-2026',
    date: '09 July 2026',
    heading: 'City Future Lab Presents Seven Research Papers at WCTR 2026',
    summary:
      'CFL researchers are presenting seven papers at the 17th World Conference on Transport Research Society (WCTR 2026) in Toulouse, France.',
    link: '/updates/wctr-2026',
  },
  {
    id: 'placeholder-2',
    date: 'Coming Soon',
    heading: 'Upcoming Article Title',
    summary: 'A short summary of the next lab update will appear here.',
    link: '#',
  },
  {
    id: 'placeholder-3',
    date: 'Coming Soon',
    heading: 'Upcoming Article Title',
    summary: 'A short summary of the next lab update will appear here.',
    link: '#',
  },
]

export default UPDATES
