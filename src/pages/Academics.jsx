import React from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  BookOpen,
  CalendarRange,
  ClipboardCheck,
  FileText,
  FlaskConical,
  GraduationCap,
  Palette,
} from 'lucide-react';
import PageHeader from '../components/PageHeader.jsx';
import SectionHeading from '../components/SectionHeading.jsx';
import InfoCallout from '../components/InfoCallout.jsx';
import {
  ACADEMIC_INFO_BLOCKS,
  ACADEMIC_STAGES,
  INTERMEDIATE_STREAMS,
} from '../data/academics.js';
import { COLLEGE } from '../data/college.js';
import { usePageMeta } from '../hooks/usePageMeta.js';

const INFO_ICONS = {
  examinations: ClipboardCheck,
  syllabus: BookOpen,
  calendar: CalendarRange,
};

export default function Academics() {
  usePageMeta(
    'Academics',
    'Academic structure of H.M.A. Inter College, Harraiya, Basti — Classes 6–8, Classes 9–10, and Classes 11–12 with Science and Arts streams.'
  );

  return (
    <>
      <PageHeader
        title="Academics"
        titleHindi="शैक्षणिक जानकारी — कक्षा 6 से 12 तक"
        breadcrumb="Academics"
        description={`Organized academic information for Classes 6th to 12th under the ${COLLEGE.boardShort} framework, including Science and Arts streams for Intermediate learners.`}
      />

      {/* Academic Stages */}
      <section className="section-padding bg-white">
        <div className="container-page">
          <SectionHeading
            eyebrow="Academic Structure"
            title="Classes Offered (6th to 12th)"
            description="Every stage is structured to support gradual academic maturity, conceptual strength, and examination readiness."
          />

          <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-3">
            {ACADEMIC_STAGES.map((stage, idx) => (
              <div
                key={stage.id}
                className="card-surface flex flex-col justify-between border-t-4 border-t-navy-900 p-6"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-navy-50 text-navy-900">
                      <GraduationCap className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <span className="badge-navy">Level 0{idx + 1}</span>
                  </div>
                  <h3 className="mt-4 font-heading text-2xl font-bold text-navy-900">
                    {stage.title}
                  </h3>
                  <p className="text-xs font-semibold uppercase tracking-wide text-gold-700">
                    {stage.subtitle}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-slate-600">{stage.summary}</p>
                </div>

                <div className="mt-5 rounded-lg border border-gold-200 bg-gold-50 p-3.5 text-xs text-slate-700">
                  <div className="font-semibold text-navy-900">Subjects Status</div>
                  <p className="mt-1">{stage.subjectsNotice}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Classes 11-12 Streams */}
      <section className="section-padding bg-slate-50">
        <div className="container-page">
          <SectionHeading
            eyebrow="Intermediate (Classes 11–12)"
            title="Available Academic Streams"
            titleHindi="इण्टरमीडिएट वर्ग: विज्ञान एवं कला वर्ग"
            description="Subject sections are ready below and will display exact subject lists only after formal confirmation from the college administration."
          />

          <InfoCallout title="Subject Confirmation Notice" tone="gold" className="mt-6">
            To ensure accuracy for students and parents, specific subject combinations, optional
            electives, and practical offerings are not assumed here. Please confirm current stream
            subjects with the college office at <strong>{COLLEGE.contact.phoneDisplay}</strong>.
          </InfoCallout>

          <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-2">
            {INTERMEDIATE_STREAMS.map((stream) => {
              const Icon = stream.id === 'science' ? FlaskConical : Palette;
              const isScience = stream.id === 'science';

              return (
                <article
                  key={stream.id}
                  className="card-surface overflow-hidden"
                >
                  <div
                    className={`flex items-center gap-4 px-6 py-5 text-white ${
                      isScience ? 'bg-navy-900' : 'bg-navy-800'
                    }`}
                  >
                    <div className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gold-500 text-navy-950">
                      <Icon className="h-6 w-6" aria-hidden="true" />
                    </div>
                    <div>
                      <h3 className="font-heading text-xl font-bold">{stream.name}</h3>
                      <p className="font-hindi text-sm text-gold-300">{stream.hindi}</p>
                    </div>
                  </div>

                  <div className="p-6">
                    <p className="text-sm leading-relaxed text-slate-600">{stream.description}</p>

                    <div className="mt-5 rounded-xl border border-dashed border-slate-300 bg-slate-50 p-5">
                      <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-navy-800">
                        <FileText className="h-4 w-4 text-gold-600" aria-hidden="true" />
                        Subjects Offered
                      </div>

                      {stream.subjectsConfirmed && stream.confirmedSubjects.length > 0 ? (
                        <ul className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
                          {stream.confirmedSubjects.map((subj) => (
                            <li
                              key={subj}
                              className="rounded-lg bg-white px-3 py-2 text-sm font-medium text-navy-900 shadow-sm"
                            >
                              {subj}
                            </li>
                          ))}
                        </ul>
                      ) : (
                        <p className="mt-2 text-sm text-slate-600">{stream.placeholderNote}</p>
                      )}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Academic Info: Exams, Syllabus, Calendar */}
      <section className="section-padding bg-white">
        <div className="container-page">
          <SectionHeading
            eyebrow="Academic Reference"
            title="Examinations, Syllabus & Academic Calendar"
            description="Key guidance for UP Board learners and guardians."
          />

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            {ACADEMIC_INFO_BLOCKS.map((block) => {
              const Icon = INFO_ICONS[block.id] || BookOpen;
              return (
                <div key={block.id} className="card-surface flex flex-col p-6">
                  <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-gold-50 text-gold-700">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h3 className="mt-4 font-heading text-lg font-bold text-navy-900">
                    {block.title}
                  </h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-600">
                    {block.description}
                  </p>
                  <p className="mt-4 border-t border-slate-100 pt-3 text-xs font-medium text-slate-500">
                    {block.note}
                  </p>
                </div>
              );
            })}
          </div>

          <div className="mt-10 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-navy-100 bg-navy-50 p-6 sm:p-8">
            <div>
              <h3 className="font-heading text-lg font-bold text-navy-900">
                Interested in Joining H.M.A. Inter College?
              </h3>
              <p className="mt-1 text-sm text-slate-600">
                Review admission procedure, eligibility, and required documents.
              </p>
            </div>
            <Link to="/admissions" className="btn-primary">
              Go to Admissions
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
