/**
 * Academic structure for H.M.A. Inter College (Classes 6th to 12th).
 * IMPORTANT: Do NOT populate confirmed subject lists until approved by the college administration.
 */
export const ACADEMIC_STAGES = [
  {
    id: 'middle',
    title: 'Classes 6–8',
    subtitle: 'Upper Primary / Junior High School Stage',
    summary:
      'Focused on strengthening foundational literacy, numeracy, scientific curiosity, language proficiency, and disciplined study habits in a co-educational classroom environment.',
    boardContext: 'Aligned with the Uttar Pradesh curriculum guidelines.',
    subjectsConfirmed: false,
    subjectsNotice:
      'Official subject list and language options for Classes 6–8 will be published here once confirmed by the college administration.',
  },
  {
    id: 'highschool',
    title: 'Classes 9–10',
    subtitle: 'High School (Secondary) Stage',
    summary:
      'Prepares students systematically for the UP Board High School (Class 10) examinations through conceptual clarity, regular classroom assessments, and guided revision.',
    boardContext: 'UP Board High School Examination Framework (Class 10).',
    subjectsConfirmed: false,
    subjectsNotice:
      'Official subject combinations and practical/elective options for Classes 9–10 will be updated here once confirmed by the college office.',
  },
  {
    id: 'intermediate',
    title: 'Classes 11–12',
    subtitle: 'Intermediate (Senior Secondary) Stage',
    summary:
      'Offers structured academic pathways across Science and Arts streams to prepare students for the UP Board Intermediate (Class 12) examinations and higher education.',
    boardContext: 'UP Board Intermediate Examination Framework (Class 12).',
    subjectsConfirmed: false,
    subjectsNotice:
      'Stream-wise confirmed subject combinations are awaiting official confirmation from the college administration.',
  },
];

export const INTERMEDIATE_STREAMS = [
  {
    id: 'science',
    name: 'Science Stream',
    hindi: 'विज्ञान वर्ग',
    description:
      'Designed for students interested in scientific reasoning, analytical problem solving, and foundational preparation for higher studies in science, engineering, healthcare, and related fields.',
    subjectsConfirmed: false,
    confirmedSubjects: [
      // Populate ONLY after official confirmation from H.M.A. Inter College
    ],
    placeholderNote:
      'Confirmed Science stream subject combinations (including optional and practical subjects) will be listed after verification by the college administration.',
  },
  {
    id: 'arts',
    name: 'Arts Stream',
    hindi: 'कला वर्ग',
    description:
      'Supports students pursuing humanities, social sciences, languages, and civil or educational pathways with emphasis on critical reading, writing, and social understanding.',
    subjectsConfirmed: false,
    confirmedSubjects: [
      // Populate ONLY after official confirmation from H.M.A. Inter College
    ],
    placeholderNote:
      'Confirmed Arts stream subject combinations (including languages and elective subjects) will be listed after verification by the college administration.',
  },
];

export const ACADEMIC_INFO_BLOCKS = [
  {
    id: 'examinations',
    title: 'Examination Information',
    description:
      'Students follow the examination pattern prescribed by the Uttar Pradesh Madhyamik Shiksha Parishad (UP Board) for High School (Class 10) and Intermediate (Class 12), alongside internal school assessments for all classes.',
    note: 'Specific internal assessment schedules, pre-board dates, and practical exam timetables will be announced through the college Notice Board.',
  },
  {
    id: 'syllabus',
    title: 'Syllabus Information',
    description:
      'Academic instruction aligns with the official UP Board syllabus framework. Students and parents are encouraged to obtain the latest session syllabus directly from the college office or verified UPMSP publications.',
    note: 'Direct syllabus PDFs will be linked here once supplied by the academic department.',
  },
  {
    id: 'calendar',
    title: 'Academic Calendar',
    description:
      'An official session-wise academic calendar covering term dates, holidays, examinations, and college activities will be published here once provided by the college administration.',
    note: 'Academic calendar PDF: Pending official release.',
  },
];

export const ADMISSIONS_INFO = {
  classesAvailable: [
    'Class 6th to 8th (Upper Primary / Junior Section)',
    'Class 9th and 10th (High School Section)',
    'Class 11th and 12th — Science Stream (Intermediate)',
    'Class 11th and 12th — Arts Stream (Intermediate)',
  ],
  eligibility: [
    {
      level: 'Classes 6th – 8th',
      detail: 'Passing certificate / progress report from the previous class of a recognized school.',
    },
    {
      level: 'Class 9th',
      detail: 'Successful completion of Class 8th from a recognized institution, subject to UP Board rules.',
    },
    {
      level: 'Class 11th (Science / Arts)',
      detail:
        'Passing the Class 10th (High School) examination from UP Board or an equivalent recognized board. Confirm stream-specific eligibility with the college office.',
    },
    {
      level: 'Transfer / Direct Admissions',
      detail:
        'Please consult the college office directly regarding vacancy, transfer certificate rules, and UP Board registration deadlines.',
    },
  ],
  procedure: [
    {
      step: 1,
      title: 'Visit or Contact the College Office',
      description:
        'Enquire about current admission availability, class/stream seats, and official fee details by visiting the campus in Harraiya or calling +91 9453415550.',
    },
    {
      step: 2,
      title: 'Collect the Admission Form',
      description:
        'Obtain the official offline admission form directly from the college office during working hours.',
    },
    {
      step: 3,
      title: 'Submit Form with Required Documents',
      description:
        'Complete the form carefully and submit it along with photocopies and originals (for verification) of required academic and identity records.',
    },
    {
      step: 4,
      title: 'Verification & Confirmation',
      description:
        'The college office verifies eligibility and documentation before confirming admission as per institution and UP Board guidelines.',
    },
  ],
  requiredDocuments: [
    'Transfer Certificate (TC) from the previous school (with countersignature where applicable)',
    'Previous class mark sheet / passing certificate',
    'High School (Class 10th) mark sheet & certificate (for Class 11th / 12th applicants)',
    'Recent passport-size photographs of the student',
    'Student identity / address proof (as required by the college office)',
    'Category / income certificate, if applicable under government norms',
    'Any additional document requested during official verification',
  ],
};
