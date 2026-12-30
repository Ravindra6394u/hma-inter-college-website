/**
 * Central institutional profile for H.M.A. Inter College, Harraiya, Basti.
 * Keep every field verified against officially supplied college information.
 * Do not add unconfirmed email addresses, social links, or affiliation codes.
 */
export const COLLEGE = {
  name: 'H.M.A. INTER COLLEGE',
  displayName: 'H.M.A. Inter College',
  nameHindi: 'एच.एम.ए. इण्टर कालेज',
  subtitle: 'College of Science',
  subtitleHindi: 'कॉलेज ऑफ साइंस',
  locationShort: 'Harraiya, Basti',
  locationHindi: 'हर्रैया, बस्ती, उत्तर प्रदेश, भारत',
  address: 'Harraiya, Basti, Uttar Pradesh, India',
  district: 'Basti',
  state: 'Uttar Pradesh',
  country: 'India',
  board: 'Uttar Pradesh Madhyamik Shiksha Parishad (UP Board)',
  boardShort: 'UP Board',
  boardHindi: 'उत्तर प्रदेश माध्यमिक शिक्षा परिषद (यूपी बोर्ड)',
  boardRecognitionNote:
    'The college promotional poster references UP Board recognition. Official affiliation code and current recognition status are to be confirmed by the college administration.',
  classes: '6th to 12th',
  classesRange: 'Classes 6–12',
  institutionType: 'Co-educational',
  establishedYear: 2010,
  streams: ['Science', 'Arts'],
  principal: {
    name: 'KN VERMA',
    designation: 'Principal',
    designationHindi: 'प्रधानाचार्य',
    photo: null, // Add official portrait inside /public/images/faculty/ once approved
    qualifications: null, // Update only after official confirmation
    message: [
      'Welcome to H.M.A. Inter College, Harraiya, Basti. Since our establishment in 2010, our institution has remained committed to fostering a disciplined, supportive, and intellectually engaging environment for students of Classes 6th to 12th.',
      'Guided by our core belief — योग्य शिक्षक, उत्तम शिक्षा, स्वर्णिम भविष्य — we encourage students to build strong academic foundations, cultivate moral values, and prepare thoughtfully for their future studies and responsibilities as citizens.',
      'We value the partnership of parents, guardians, and the Harraiya community. Visitors, parents, and prospective students are always welcome to contact the college office for verified academic and admission details.',
    ],
  },
  contact: {
    phoneDisplay: '+91 9453415550',
    phoneHref: 'tel:+919453415550',
    email: null, // Officially not provided yet — never invent an email address
    emailPlaceholder: '[EMAIL NOT PROVIDED]',
    officeHours: 'Confirm office visiting hours directly with the college office.',
    // General town-level map centered on Harraiya, Basti, Uttar Pradesh until exact campus coordinates are provided
    mapEmbedUrl:
      'https://maps.google.com/maps?q=Harraiya,Basti,Uttar+Pradesh,India&t=&z=13&ie=UTF8&iwloc=&output=embed',
    mapExternalUrl:
      'https://www.google.com/maps/search/?api=1&query=Harraiya,+Basti,+Uttar+Pradesh,+India',
    mapNote:
      'Map shows the general Harraiya, Basti location. Exact campus pin coordinates can be updated once provided by the college administration.',
  },
  socialLinks: [
    // Add officially confirmed links only: { label: 'Facebook', url: 'https://...' }
  ],
  logo: '/logo.png',
  heroImage: '/images/campus/campus-main.jpg',
  heroImageAlt:
    'Main three-storey arched campus building and courtyard of H.M.A. Inter College, Harraiya, Basti under a clear blue sky',
  emblemMotto: 'तमसो मा ज्योतिर्गमय',
  emblemMottoMeaning: 'Lead us from darkness to light',
  slogans: [
    { hindi: 'योग्य शिक्षक!', english: 'Qualified & Dedicated Teachers' },
    { hindi: 'उत्तम शिक्षा!', english: 'Quality Education' },
    { hindi: 'स्वर्णिम भविष्य!', english: 'Bright Future' },
  ],
  highlights: [
    { label: 'Established', value: '2010', detail: 'Serving Harraiya, Basti' },
    { label: 'Classes', value: '6th – 12th', detail: 'Co-educational Institution' },
    { label: 'Streams', value: 'Science & Arts', detail: 'Intermediate (Classes 11–12)' },
    { label: 'Curriculum', value: 'UP Board', detail: 'U.P. Madhyamik Shiksha Parishad' },
  ],
  admissionNote:
    'While the college promotional poster mentions "Admission Open", current admission availability, academic session dates, and seat status should be confirmed directly with the college office.',
};
