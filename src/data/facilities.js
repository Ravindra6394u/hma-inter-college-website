/**
 * Campus facilities of H.M.A. Inter College.
 * Only the main building/courtyard currently has an officially supplied photograph.
 * Facilities without photographs use clean icon-driven informational cards — never stock images.
 */
export const FACILITIES = [
  {
    id: 'classrooms',
    title: 'Classrooms',
    icon: 'BookOpenCheck',
    image: null,
    statusNote: 'Detailed interior photographs pending official upload.',
    description:
      'Dedicated classrooms across the multi-storey campus building support instruction for students from Classes 6th to 12th in a structured academic environment.',
    details: 'Confirm seating capacity and smart-classroom availability with the college office.',
  },
  {
    id: 'library',
    title: 'Library',
    icon: 'Library',
    image: null,
    statusNote: 'Library photograph pending official upload.',
    description:
      'Reading and reference resources to support textbook study, exam preparation, and curiosity across Science, Arts, and general knowledge.',
    details: 'Confirm current book catalogue and borrowing hours directly with the college.',
  },
  {
    id: 'science-labs',
    title: 'Science Laboratories',
    icon: 'FlaskConical',
    image: null,
    statusNote: 'Laboratory photographs pending official upload.',
    description:
      'Supporting H.M.A. Inter College’s identity as a College of Science, practical laboratory learning is central to senior secondary science education.',
    details: 'Subject-wise lab details (Physics, Chemistry, Biology) to be confirmed by the college.',
  },
  {
    id: 'computer-lab',
    title: 'Computer Laboratory',
    icon: 'Monitor',
    image: null,
    statusNote: 'Computer lab photograph pending official upload.',
    description:
      'Information about computer education and digital literacy facilities for students across eligible classes.',
    details: 'Confirm availability, system count, and computer subject offerings with the office.',
  },
  {
    id: 'playground',
    title: 'Playground & Sports Space',
    icon: 'Trophy',
    image: null,
    statusNote: 'Playground photograph pending official upload.',
    description:
      'Physical fitness, outdoor games, and co-curricular activities promote teamwork, discipline, and balanced student development.',
    details: 'Confirm available sports equipment and annual sports events with the college.',
  },
  {
    id: 'drinking-water',
    title: 'Drinking Water Facility',
    icon: 'Droplets',
    image: null,
    statusNote: 'Facility photograph pending official upload.',
    description:
      'Access to drinking water on campus is an essential amenity for student health and comfort throughout the school day.',
    details: 'Confirm filtration/cooler setup details directly with the college administration.',
  },
  {
    id: 'campus-courtyard',
    title: 'Campus Building & Courtyard',
    icon: 'Building2',
    image: '/images/campus/campus-main.jpg',
    imageAlt:
      'Main three-storey building and central paved courtyard of H.M.A. Inter College, Harraiya, Basti',
    statusNote: 'Actual college campus photograph.',
    description:
      'A three-storey arched campus building arranged around a paved central courtyard lined with planters, supporting daily assembly, movement between floors, and school gatherings.',
    details: 'Located in Harraiya, Basti, Uttar Pradesh.',
  },
];
