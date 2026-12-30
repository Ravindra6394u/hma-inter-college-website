/**
 * Verified leadership and faculty directory for H.M.A. Inter College.
 * IMPORTANT: Do NOT invent teacher names, qualifications, or photographs.
 * Add verified faculty entries only after official approval from the college.
 */
export const PRINCIPAL_PROFILE = {
  id: 'principal-kn-verma',
  name: 'KN VERMA',
  designation: 'Principal',
  designationHindi: 'प्रधानाचार्य',
  department: 'Administration & Academic Leadership',
  subjects: null, // Populate only if officially provided
  qualifications: null, // Populate only if officially provided
  photo: null, // Place approved photo in /public/images/faculty/ and reference path here
  bio: 'Leading H.M.A. Inter College, Harraiya, Basti with a focus on academic discipline, student growth, and values-based education across Classes 6th to 12th.',
};

/**
 * Add officially verified teaching faculty profiles below following this shape:
 * {
 *   id: 'teacher-unique-id',
 *   name: 'Official Name',
 *   designation: 'Assistant Teacher / Lecturer',
 *   subjects: ['Physics', 'Mathematics'],
 *   qualifications: 'Officially verified degree',
 *   department: 'Science' | 'Arts' | 'Junior Section' | 'Administration',
 *   photo: '/images/faculty/filename.jpg', // or null if not supplied
 * }
 */
export const FACULTY_MEMBERS = [];

export const FACULTY_DEPARTMENTS = [
  {
    name: 'Science Department',
    hindi: 'विज्ञान विभाग',
    description: 'Faculty profiles for Intermediate Science and secondary science instruction will be published once officially provided.',
  },
  {
    name: 'Arts & Humanities Department',
    hindi: 'कला एवं मानविकी विभाग',
    description: 'Faculty profiles for Arts stream and humanities subjects will be added following verification by the college office.',
  },
  {
    name: 'Middle & High School Faculty',
    hindi: 'जूनियर एवं हाईस्कूल शिक्षक वर्ग',
    description: 'Verified teacher profiles for Classes 6–10 will be updated here once approved photographs and designations are supplied.',
  },
];
