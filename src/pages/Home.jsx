import React from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Award,
  BookOpenCheck,
  Building2,
  CalendarDays,
  Droplets,
  FlaskConical,
  GraduationCap,
  Library,
  Monitor,
  Palette,
  Phone,
  ShieldCheck,
  Sparkles,
  Trophy,
  User,
} from 'lucide-react';
import Hero from '../components/Hero.jsx';
import SectionHeading from '../components/SectionHeading.jsx';
import NoticeCard from '../components/NoticeCard.jsx';
import InfoCallout from '../components/InfoCallout.jsx';
import { COLLEGE } from '../data/college.js';
import { ACADEMIC_STAGES, INTERMEDIATE_STREAMS } from '../data/academics.js';
import { NOTICES } from '../data/notices.js';
import { usePageMeta } from '../hooks/usePageMeta.js';

const FACILITY_PREVIEW = [
  { icon: BookOpenCheck, label: 'Classrooms', desc: 'Structured learning spaces for Classes 6th to 12th.' },
  { icon: Library, label: 'Library', desc: 'Reading and reference support for students.' },
  { icon: FlaskConical, label: 'Science Laboratories', desc: 'Practical science education support.' },
  { icon: Monitor, label: 'Computer Laboratory', desc: 'Digital literacy and technology information.' },
  { icon: Trophy, label: 'Playground', desc: 'Space for sports and physical development.' },
  { icon: Droplets, label: 'Drinking Water', desc: 'Essential campus water amenity for students.' },
];

const UPCOMING_EVENT_CATEGORIES = [
  { title: 'Independence Day', note: '15 August celebrations — verified photos pending.' },
  { title: 'Republic Day', note: '26 January celebrations — verified photos pending.' },
  { title: 'Cultural & Annual Functions', note: 'Co-curricular student programs — photos pending.' },
  { title: 'Sports Activities', note: 'Outdoor games and athletics — photos pending.' },
];

export default function Home() {
  usePageMeta(
    'Official Website',
    'Official website of H.M.A. Inter College (College of Science), Harraiya, Basti, Uttar Pradesh. Established 2010. Co-educational UP Board institution offering Classes 6th to 12th in Science and Arts.'
  );

  const previewNotices = NOTICES.slice(0, 3);

  return (
    <>
      <Hero />

      {/* Welcome & College Introduction */}
      <section className="section-padding bg-white">
        <div className="container-page">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-6">
              <SectionHeading
                eyebrow="Welcome to Our Campus"
                title={`Welcome to ${COLLEGE.displayName}`}
                titleHindi={`${COLLEGE.nameHindi} — ${COLLEGE.locationHindi}`}
                description={`Established in ${COLLEGE.establishedYear}, H.M.A. Inter College (${COLLEGE.subtitle}) is a co-educational institution located in Harraiya, Basti, Uttar Pradesh, serving students from Classes 6th to 12th.`}
              />
              <p className="mt-4 text-sm leading-relaxed text-slate-600 sm:text-base">
                Our academic vision centers on strong classroom instruction, disciplined values,
                and steady preparation for the Uttar Pradesh Madhyamik Shiksha Parishad (UP Board)
                examinations. Students pursuing Intermediate education (Classes 11–12) can explore{' '}
                <strong className="font-semibold text-navy-900">Science</strong> and{' '}
                <strong className="font-semibold text-navy-900">Arts</strong> streams.
              </p>

              <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div className="flex items-start gap-3 rounded-lg border border-slate-200 bg-slate-50 p-3.5">
                  <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-navy-800" aria-hidden="true" />
                  <div>
                    <div className="text-sm font-semibold text-navy-900">Co-educational Campus</div>
                    <div className="text-xs text-slate-600">Classes 6th to 12th • Harraiya, Basti</div>
                  </div>
                </div>
                <div className="flex items-start gap-3 rounded-lg border border-slate-200 bg-slate-50 p-3.5">
                  <Award className="mt-0.5 h-5 w-5 shrink-0 text-gold-600" aria-hidden="true" />
                  <div>
                    <div className="text-sm font-semibold text-navy-900">UP Board Context</div>
                    <div className="text-xs text-slate-600">Affiliation code to be confirmed</div>
                  </div>
                </div>
              </div>

              <div className="mt-7 flex flex-wrap gap-3">
                <Link to="/about" className="btn-primary">
                  Read About the College
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link to="/contact" className="btn-outline">
                  Contact College Office
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="relative">
                <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-card-hover">
                  <img
                    src={COLLEGE.heroImage}
                    alt={COLLEGE.heroImageAlt}
                    loading="lazy"
                    className="aspect-[4/3] w-full object-cover"
                  />
                  <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 bg-white px-5 py-3.5">
                    <div>
                      <div className="text-xs font-semibold uppercase tracking-wide text-gold-700">
                        Main Campus Building
                      </div>
                      <div className="text-sm font-semibold text-navy-900">
                        {COLLEGE.displayName}, {COLLEGE.locationShort}
                      </div>
                    </div>
                    <Link
                      to="/gallery"
                      className="inline-flex items-center gap-1 text-xs font-semibold text-navy-800 hover:text-navy-600"
                    >
                      View Gallery
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* College Motto Strip */}
      <section className="relative overflow-hidden bg-navy-900 py-12 text-white">
        <div className="bg-subtle-grid absolute inset-0" aria-hidden="true" />
        <div className="container-page relative z-10">
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
            <div className="flex items-center gap-4 lg:col-span-4">
              <div className="shrink-0 rounded-xl bg-white p-2 shadow-md">
                <img
                  src={COLLEGE.logo}
                  alt="H.M.A. Inter College emblem"
                  loading="lazy"
                  className="h-16 w-auto object-contain"
                />
              </div>
              <div>
                <div className="text-xs font-semibold uppercase tracking-wider text-gold-300">
                  Our Guiding Motto
                </div>
                <div className="mt-1 font-hindi text-xl font-bold text-white">
                  {COLLEGE.emblemMotto}
                </div>
                <div className="text-xs text-slate-300">{COLLEGE.emblemMottoMeaning}</div>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3 lg:col-span-8">
              {COLLEGE.slogans.map((item, idx) => (
                <div
                  key={item.hindi}
                  className="rounded-xl border border-white/15 bg-white/5 p-4 text-center backdrop-blur-sm"
                >
                  <div className="text-[11px] font-semibold uppercase tracking-wider text-gold-300">
                    Pillar 0{idx + 1}
                  </div>
                  <div className="mt-1 font-hindi text-lg font-bold text-white">
                    {item.hindi}
                  </div>
                  <div className="mt-1 text-xs text-slate-300">{item.english}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Academic Highlights: Classes 6-12 + Science & Arts Streams */}
      <section className="section-padding bg-slate-50">
        <div className="container-page">
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <SectionHeading
              eyebrow="Academic Programs"
              title="Classes 6th to 12th Under UP Board"
              description="Structured educational progression from upper primary foundations to High School and Intermediate pathways."
            />
            <Link to="/academics" className="btn-outline shrink-0 text-xs">
              View Complete Academics
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            {ACADEMIC_STAGES.map((stage, index) => (
              <div key={stage.id} className="card-surface-hover flex flex-col p-6">
                <div className="flex items-center justify-between">
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-navy-900 text-gold-400">
                    <GraduationCap className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
                    Stage 0{index + 1}
                  </span>
                </div>
                <h3 className="mt-4 font-heading text-xl font-bold text-navy-900">
                  {stage.title}
                </h3>
                <p className="text-xs font-medium text-gold-700">{stage.subtitle}</p>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-slate-600">
                  {stage.summary}
                </p>
                <div className="mt-4 border-t border-slate-100 pt-3 text-xs text-slate-500">
                  {stage.boardContext}
                </div>
              </div>
            ))}
          </div>

          {/* Intermediate Streams Highlight */}
          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
            {INTERMEDIATE_STREAMS.map((stream) => {
              const Icon = stream.id === 'science' ? FlaskConical : Palette;
              return (
                <div
                  key={stream.id}
                  className="card-surface-hover flex flex-col justify-between border-l-4 border-l-gold-500 p-6 sm:flex-row sm:items-start sm:gap-5"
                >
                  <div className="mb-4 inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gold-50 text-gold-700 sm:mb-0">
                    <Icon className="h-6 w-6" aria-hidden="true" />
                  </div>
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="font-heading text-lg font-bold text-navy-900">
                        {stream.name} (Classes 11–12)
                      </h3>
                      <span className="font-hindi text-xs font-semibold text-maroon-700">
                        {stream.hindi}
                      </span>
                    </div>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600">
                      {stream.description}
                    </p>
                    <p className="mt-2 text-xs text-slate-500">
                      Subject combinations will be published after confirmation by the college.
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Principal's Welcome Message */}
      <section className="section-padding bg-white">
        <div className="container-page">
          <div className="overflow-hidden rounded-2xl border border-slate-200 bg-navy-900 text-white shadow-card-hover">
            <div className="grid grid-cols-1 lg:grid-cols-12">
              <div className="flex flex-col items-center justify-center bg-navy-950 p-8 text-center lg:col-span-4 lg:p-10">
                <div className="flex h-28 w-28 items-center justify-center rounded-full border-4 border-gold-400 bg-navy-900 text-gold-300 shadow-lg">
                  <User className="h-14 w-14" aria-hidden="true" />
                </div>
                <h3 className="mt-5 font-heading text-2xl font-bold text-white">
                  {COLLEGE.principal.name}
                </h3>
                <p className="mt-1 text-sm font-semibold text-gold-300">
                  {COLLEGE.principal.designation}{' '}
                  <span className="font-hindi font-medium">
                    ({COLLEGE.principal.designationHindi})
                  </span>
                </p>
                <p className="mt-1 text-xs text-slate-400">
                  {COLLEGE.displayName}, {COLLEGE.locationShort}
                </p>
                <span className="mt-4 inline-flex items-center rounded-full border border-white/15 bg-white/5 px-3 py-1 text-[11px] text-slate-300">
                  Official portrait pending upload
                </span>
              </div>

              <div className="p-8 lg:col-span-8 lg:p-12">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-gold-400/40 bg-gold-500/15 px-3 py-1 text-xs font-semibold text-gold-300">
                  Principal’s Welcome Message
                </span>
                <h2 className="mt-4 font-heading text-2xl font-bold text-white sm:text-3xl">
                  A Commitment to Disciplined Learning & Values
                </h2>
                <div className="mt-4 space-y-3 text-sm leading-relaxed text-slate-200 sm:text-base">
                  {COLLEGE.principal.message.map((para, idx) => (
                    <p key={idx}>{para}</p>
                  ))}
                </div>
                <div className="mt-6 flex flex-wrap items-center gap-4 border-t border-white/15 pt-5">
                  <div>
                    <div className="font-heading text-sm font-bold text-gold-300">
                      — {COLLEGE.principal.name}
                    </div>
                    <div className="text-xs text-slate-300">
                      {COLLEGE.principal.designation}, {COLLEGE.displayName}
                    </div>
                  </div>
                  <Link
                    to="/faculty"
                    className="ml-auto inline-flex items-center gap-1.5 text-xs font-semibold text-gold-300 hover:text-gold-200"
                  >
                    Visit Faculty Directory
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Campus Facilities Preview */}
      <section className="section-padding bg-slate-50">
        <div className="container-page">
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <SectionHeading
              eyebrow="Campus Environment"
              title="Essential Campus Facilities"
              description="Supporting daily academic, practical, and co-curricular life on the Harraiya campus."
            />
            <Link to="/facilities" className="btn-outline shrink-0 text-xs">
              Explore All Facilities
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {FACILITY_PREVIEW.map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.label} className="card-surface-hover flex items-start gap-4 p-5">
                  <div className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-navy-50 text-navy-900">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="font-heading text-base font-bold text-navy-900">
                      {item.label}
                    </h3>
                    <p className="mt-1 text-sm text-slate-600">{item.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Important Notices */}
      <section className="section-padding bg-white">
        <div className="container-page">
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <SectionHeading
              eyebrow="Notice Board"
              title="Important Notices & Announcements"
              description="Stay informed with updates for students, parents, and prospective applicants."
            />
            <Link to="/notices" className="btn-outline shrink-0 text-xs">
              View All Notices
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <InfoCallout title="Sample Notices Shown" tone="gold" className="mt-6">
            Notices marked as <strong>Sample Placeholder</strong> demonstrate the notice board
            layout and will be replaced with official circulars and PDFs issued by the college
            administration.
          </InfoCallout>

          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
            {previewNotices.map((notice) => (
              <NoticeCard key={notice.id} notice={notice} />
            ))}
          </div>
        </div>
      </section>

      {/* Events & Activities Overview */}
      <section className="section-padding bg-slate-50">
        <div className="container-page">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-5">
              <SectionHeading
                eyebrow="Student Life"
                title="Events, Activities & Achievements"
                description="Beyond classroom study, national celebrations, sports, and cultural activities contribute to holistic growth."
              />
              <p className="mt-4 text-sm leading-relaxed text-slate-600">
                To maintain authenticity, this website displays only verified records and actual
                photographs supplied by the college. Official event albums and attested results
                will be added as they are approved.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Link to="/gallery" className="btn-primary text-xs">
                  <Sparkles className="h-4 w-4" aria-hidden="true" />
                  Photo Gallery
                </Link>
                <Link to="/achievements" className="btn-outline text-xs">
                  <Award className="h-4 w-4" aria-hidden="true" />
                  Achievements
                </Link>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-7">
              {UPCOMING_EVENT_CATEGORIES.map((ev) => (
                <div key={ev.title} className="card-surface p-5">
                  <div className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-gold-50 text-gold-700">
                    <CalendarDays className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h3 className="mt-3 font-heading text-base font-bold text-navy-900">
                    {ev.title}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-slate-500">{ev.note}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Bottom Enquiry CTA */}
      <section className="bg-navy-900 py-14 text-white">
        <div className="container-page flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-center">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-gold-300">
              <Building2 className="h-4 w-4" aria-hidden="true" />
              Visit or Reach the College Office
            </div>
            <h2 className="mt-2 font-heading text-2xl font-bold text-white sm:text-3xl">
              Have Questions About Admissions or Academics?
            </h2>
            <p className="mt-2 text-sm text-slate-300">
              {COLLEGE.admissionNote}
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <a href={COLLEGE.contact.phoneHref} className="btn-accent">
              <Phone className="h-4 w-4" aria-hidden="true" />
              {COLLEGE.contact.phoneDisplay}
            </a>
            <Link
              to="/contact"
              className="inline-flex items-center justify-center gap-2 rounded-lg border border-white/30 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-white/10"
            >
              Contact Page
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
