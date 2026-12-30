/**
 * Photo gallery categories and verified images for H.M.A. Inter College.
 * IMPORTANT: Never insert unrelated stock photographs or fake event images.
 * Only officially supplied photographs placed inside /public/images/ should be listed in GALLERY_ITEMS.
 */
export const GALLERY_CATEGORIES = [
  'All',
  'College Campus',
  'Cultural Events',
  'Sports Activities',
  'Independence Day',
  'Republic Day',
  'Educational Activities',
  'Annual Functions',
];

export const GALLERY_ITEMS = [
  {
    id: 'campus-main-building',
    title: 'Main College Building & Courtyard',
    category: 'College Campus',
    src: '/images/campus/campus-main.jpg',
    alt: 'Three-storey arched campus building of H.M.A. Inter College, Harraiya, Basti with paved central courtyard and planted border',
    caption:
      'Front view of the H.M.A. Inter College main building featuring three floors of arched corridors and a central courtyard.',
    folderHint: '/public/images/campus/',
  },
];

export const CATEGORY_PLACEHOLDER_NOTES = {
  'College Campus': 'Additional verified campus views can be placed in public/images/campus/.',
  'Cultural Events': 'Official cultural event photographs will be added once supplied by the college.',
  'Sports Activities': 'Official sports activity photographs will be added once supplied by the college.',
  'Independence Day': '15 August celebration photographs will be added once supplied by the college.',
  'Republic Day': '26 January celebration photographs will be added once supplied by the college.',
  'Educational Activities': 'Classroom, lab, and educational trip photographs will be added once supplied.',
  'Annual Functions': 'Annual function photographs will be added once supplied by the college.',
};
