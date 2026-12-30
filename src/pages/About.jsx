import React from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Award,
  BookOpen,
  Calendar,
  Compass,
  ShieldCheck,
  Target,
  User,
  Users,
} from 'lucide-react';
import PageHeader from '../components/PageHeader.jsx';
import SectionHeading from '../components/SectionHeading.jsx';
import InfoCallout from '../components/InfoCallout.jsx';
import { COLLEGE } from '../data/college.js';
import { usePageMeta } from '../hooks/usePageMeta.js';

const OBJECTIVES = [
  {
    icon: BookOpen,
    title: 'Strong Academic Foundations',
    text: 'Deliver clear, syllabus-aligned instruction across Classes 6th to 12th in a focused classroom setting.',
  },
  {
    icon: Users,
    title: 'Inclusive Co-educational Culture',
    text: 'Provide equal encouragement and a respectful learning environment for all students in Harraiya and nearby areas.',
  },
  {
    icon: ShieldCheck,
    title: 'Discipline & Moral Values',
    text: 'Nurture character, regular attendance, civic responsibility, and mutual respect alongside academic study.',
  },
  {
    icon: Compass,
    title: 'Preparation for Higher Studies',
    text: 'Guide Intermediate Science and Arts learners to build clarity for board examinations and future educational pathways.',
  },
];

export default function About() {
  usePageMeta(
    'About Us',
    'Learn about H.M.A. Inter College, Harraiya, Basti — established in 2010, co-educational UP Board institution offering Classes 6th to 12th.'
  );

  return (
    <>
      <PageHeader
        title="About Us"
        titleHindi="हमारे बारे में — एच.एम.ए. इण्टर कालेज"
        breadcrumb="About Us"
        description="Institutional overview, founding background, educational vision, and leadership message of H.M.A. Inter College, Harraiya, Basti."
      />

      {/* College Introduction & History */}
      <section className="section-padding bg-white">
        <div className="container-page">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <SectionHeading
                eyebrow={`Established ${COLLEGE.establishedYear}`}
                title="Institutional Introduction & Background"
                titleHindi={`${COLLEGE.nameHindi} (${COLLEGE.subtitleHindi})`}
              />
              <div className="mt-5 space-y-4 text-sm leading-relaxed text-slate-600 sm:text-base">
                <p>
                  <strong className="font-semibold text-navy-900">{COLLEGE.name}</strong> (known
                  with its subtitle <em>{COLLEGE.subtitle}</em>) is a co-educational educational
                  institution located in <strong className="font-semibold text-navy-900">Harraiya, Basti, Uttar Pradesh, India</strong>.
                </p>
                <p>
                  Established in <strong className="font-semibold text-navy-900">{COLLEGE.establishedYear}</strong>,
                  the college serves students across <strong className="font-semibold text-navy-900">Classes 6th to 12th</strong>,
                  with Science and Arts streams at the Intermediate (Classes 11–12) level.
                </p>
                <p>
                  Guided by the emblem motto{' '}
                  <span className="font-hindi font-semibold text-maroon-700">
                    “{COLLEGE.emblemMotto}”
                  </span>{' '}
                  (<em>{COLLEGE.emblemMottoMeaning}</em>) and core educational ideals —{' '}
                  <span className="font-hindi font-medium text-navy-900">
                    योग्य शिक्षक! उत्तम शिक्षा! स्वर्णिम भविष्य!
                  </span>{' '}
                  — the institution focuses on building steady academic foundations and disciplined
                  habits.
                </p>
              </div>

              <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-4">
                <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 text-center">
                  <Calendar className="mx-auto h-5 w-5 text-gold-600" aria-hidden="true" />
                  <div className="mt-2 font-heading text-lg font-bold text-navy-900">2010</div>
                  <div className="text-[11px] text-slate-500">Established</div>
                </div>
                <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 text-center">
                  <Users className="mx-auto h-5 w-5 text-navy-800" aria-hidden="true" />
                  <div className="mt-2 font-heading text-sm font-bold text-navy-900">Co-ed</div>
                  <div className="text-[11px] text-slate-500">Institution Type</div>
                </div>
                <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 text-center">
                  <BookOpen className="mx-auto h-5 w-5 text-navy-800" aria-hidden="true" />
                  <div className="mt-2 font-heading text-sm font-bold text-navy-900">6th – 12th</div>
                  <div className="text-[11px] text-slate-500">Classes</div>
                </div>
                <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 text-center">
                  <Award className="mx-auto h-5 w-5 text-gold-600" aria-hidden="true" />
                  <div className="mt-2 font-heading text-sm font-bold text-navy-900">UP Board</div>
                  <div className="text-[11px] text-slate-500">Curriculum</div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-card">
                <img
                  src={COLLEGE.heroImage}
                  alt={COLLEGE.heroImageAlt}
                  loading="lazy"
                  className="aspect-[4/3] w-full object-cover"
                />
                <div className="border-t border-slate-100 p-4">
                  <p className="text-xs font-semibold uppercase tracking-wider text-gold-700">
                    Campus Photograph
                  </p>
                  <p className="mt-0.5 text-sm font-medium text-navy-900">
                    H.M.A. Inter College, {COLLEGE.address}
                  </p>
                </div>
              </div>
              <p className="mt-3 text-xs leading-relaxed text-slate-500">
                Note: Additional verified historical milestones will be added once officially
                supplied by the college administration. No unverified history is presented here.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="section-padding bg-slate-50">
        <div className="container-page">
          <SectionHeading
            eyebrow="Purpose & Direction"
            title="Vision & Mission"
            description="Inspired by our institutional motto and commitment to learners in Harraiya, Basti."
            align="center"
          />

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
            <div className="card-surface border-t-4 border-t-navy-900 p-7">
              <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-navy-50 text-navy-900">
                <Compass className="h-6 w-6" aria-hidden="true" />
              </div>
              <h3 className="mt-4 font-heading text-xl font-bold text-navy-900">Our Vision</h3>
              <p className="mt-1 font-hindi text-sm font-medium text-maroon-700">हमारा दृष्टिकोण</p>
              <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
                To be a trusted educational institution in Harraiya, Basti where students receive
                thoughtful guidance, develop a love for learning, and move forward from ignorance
                to knowledge — living the spirit of{' '}
                <span className="font-hindi font-semibold text-navy-900">
                  {COLLEGE.emblemMotto}
                </span>
                .
              </p>
            </div>

            <div className="card-surface border-t-4 border-t-gold-500 p-7">
              <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-gold-50 text-gold-700">
                <Target className="h-6 w-6" aria-hidden="true" />
              </div>
              <h3 className="mt-4 font-heading text-xl font-bold text-navy-900">Our Mission</h3>
              <p className="mt-1 font-hindi text-sm font-medium text-maroon-700">हमारा उद्देश्य</p>
              <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
                To provide accessible, structured, and value-based education for Classes 6th to
                12th under the UP Board curriculum, emphasizing dedicated teaching, quality
                learning, and disciplined preparation for a bright future.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Principal's Message */}
      <section className="section-padding bg-white">
        <div className="container-page">
          <div className="card-surface overflow-hidden">
            <div className="grid grid-cols-1 md:grid-cols-12">
              <div className="flex flex-col items-center justify-center bg-navy-900 p-8 text-center text-white md:col-span-4">
                <div className="flex h-28 w-28 items-center justify-center rounded-full border-4 border-gold-400 bg-navy-950 text-gold-300">
                  <User className="h-14 w-14" aria-hidden="true" />
                </div>
                <h3 className="mt-4 font-heading text-xl font-bold">{COLLEGE.principal.name}</h3>
                <p className="text-sm font-medium text-gold-300">
                  {COLLEGE.principal.designation} ({COLLEGE.principal.designationHindi})
                </p>
                <p className="mt-1 text-xs text-slate-300">{COLLEGE.displayName}</p>
              </div>
              <div className="p-7 md:col-span-8 md:p-10">
                <span className="badge-gold">Principal’s Message</span>
                <h2 className="mt-3 font-heading text-2xl font-bold text-navy-900">
                  Message from the Principal
                </h2>
                <div className="mt-4 space-y-3 text-sm leading-relaxed text-slate-600 sm:text-base">
                  {COLLEGE.principal.message.map((p, i) => (
                    <p key={i}>{p}</p>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Educational Objectives */}
      <section className="section-padding bg-slate-50">
        <div className="container-page">
          <SectionHeading
            eyebrow="Core Priorities"
            title="Educational Objectives"
            description="Key principles guiding daily teaching and student development."
          />

          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {OBJECTIVES.map((obj) => {
              const Icon = obj.icon;
              return (
                <div key={obj.title} className="card-surface-hover p-6">
                  <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-navy-900 text-gold-400">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h3 className="mt-4 font-heading text-base font-bold text-navy-900">
                    {obj.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">{obj.text}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* UP Board & Achievements */}
      <section className="section-padding bg-white">
        <div className="container-page space-y-6">
          <SectionHeading
            eyebrow="Board & Records"
            title="UP Board Information & Achievements"
          />

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            <div className="card-surface p-6">
              <h3 className="font-heading text-lg font-bold text-navy-900">
                {COLLEGE.board}
              </h3>
              <p className="mt-1 font-hindi text-sm text-maroon-700">{COLLEGE.boardHindi}</p>
              <p className="mt-3 text-sm leading-relaxed text-slate-600">
                The academic structure of H.M.A. Inter College covers middle, High School
                (Class 10), and Intermediate (Class 12) levels in alignment with UP Board
                educational standards.
              </p>
              <InfoCallout title="Official Confirmation Note" tone="gold" className="mt-4">
                {COLLEGE.boardRecognitionNote}
              </InfoCallout>
            </div>

            <div className="card-surface flex flex-col justify-between p-6">
              <div>
                <h3 className="font-heading text-lg font-bold text-navy-900">
                  College Achievements
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-slate-600">
                  The college promotional poster references academic achievements in UP Board
                  examinations since establishment in {COLLEGE.establishedYear}. Verified
                  year-wise board results, awards, and approved photographs will be published on
                  our Achievements page upon confirmation by the college administration.
                </p>
              </div>
              <div className="mt-5">
                <Link to="/achievements" className="btn-outline text-xs">
                  Go to Achievements Page
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
