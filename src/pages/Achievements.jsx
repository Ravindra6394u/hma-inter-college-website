import React from 'react';
import {
  Award,
  FileSpreadsheet,
  GraduationCap,
  Sparkles,
  Trophy,
} from 'lucide-react';
import PageHeader from '../components/PageHeader.jsx';
import SectionHeading from '../components/SectionHeading.jsx';
import InfoCallout from '../components/InfoCallout.jsx';
import { ACHIEVEMENT_CATEGORIES } from '../data/achievements.js';
import { COLLEGE } from '../data/college.js';
import { usePageMeta } from '../hooks/usePageMeta.js';

const ICON_MAP = {
  GraduationCap,
  FileSpreadsheet,
  Trophy,
  Sparkles,
  Award,
};

export default function Achievements() {
  usePageMeta(
    'Achievements',
    'Academic achievements, UP Board results, sports and cultural distinctions, and institutional recognitions of H.M.A. Inter College, Harraiya, Basti.'
  );

  return (
    <>
      <PageHeader
        title="Achievements & Honours"
        titleHindi="उपलब्धियाँ एवं सम्मान"
        breadcrumb="Achievements"
        description="A dedicated archive for officially verified academic results, sports distinctions, cultural honours, and institutional awards."
      />

      <section className="section-padding bg-slate-50">
        <div className="container-page">
          <SectionHeading
            eyebrow="Verified Records Policy"
            title="Celebrating Student & Institutional Excellence"
            description="Only officially verified achievements, session-stamped board results, and approved photographs are published on this page."
          />

          <InfoCallout title="Verification Before Publication" tone="gold" className="mt-6">
            While the college promotional poster highlights UP Board academic achievements since{' '}
            {COLLEGE.establishedYear}, individual rankings, student percentages, and photographs
            are intentionally withheld here until confirmed with exact session years and written
            approval by the college administration.
          </InfoCallout>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
            {ACHIEVEMENT_CATEGORIES.map((cat) => {
              const Icon = ICON_MAP[cat.icon] || Award;
              return (
                <article
                  key={cat.id}
                  className="card-surface flex flex-col overflow-hidden"
                >
                  <div className="flex items-center gap-4 border-b border-slate-100 bg-white px-6 py-5">
                    <div className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-navy-900 text-gold-400">
                      <Icon className="h-6 w-6" aria-hidden="true" />
                    </div>
                    <div>
                      <h2 className="font-heading text-lg font-bold text-navy-900 sm:text-xl">
                        {cat.title}
                      </h2>
                      <p className="font-hindi text-xs font-medium text-maroon-700">
                        {cat.hindi}
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-1 flex-col p-6">
                    <p className="text-sm leading-relaxed text-slate-600">{cat.description}</p>

                    {cat.verifiedItems.length > 0 ? (
                      <ul className="mt-4 space-y-2.5">
                        {cat.verifiedItems.map((item) => (
                          <li
                            key={item.id}
                            className="rounded-lg border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-navy-900"
                          >
                            {item.title}
                          </li>
                        ))}
                      </ul>
                    ) : (
                      <div className="mt-5 rounded-xl border border-dashed border-slate-300 bg-slate-50 p-4 text-xs leading-relaxed text-slate-600">
                        <div className="font-semibold text-navy-900">
                          Awaiting Verified Records
                        </div>
                        <p className="mt-1">{cat.pendingNote}</p>
                      </div>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
