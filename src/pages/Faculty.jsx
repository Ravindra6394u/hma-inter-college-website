import React from 'react';
import { Users } from 'lucide-react';
import PageHeader from '../components/PageHeader.jsx';
import SectionHeading from '../components/SectionHeading.jsx';
import FacultyCard from '../components/FacultyCard.jsx';
import InfoCallout from '../components/InfoCallout.jsx';
import {
  FACULTY_DEPARTMENTS,
  FACULTY_MEMBERS,
  PRINCIPAL_PROFILE,
} from '../data/faculty.js';
import { COLLEGE } from '../data/college.js';
import { usePageMeta } from '../hooks/usePageMeta.js';

export default function Faculty() {
  usePageMeta(
    'Faculty',
    'Principal KN VERMA and faculty directory of H.M.A. Inter College, Harraiya, Basti.'
  );

  return (
    <>
      <PageHeader
        title="Faculty & Leadership"
        titleHindi="प्रधानाचार्य एवं शिक्षक वर्ग"
        breadcrumb="Faculty"
        description="Meet the academic leadership and teaching community of H.M.A. Inter College, Harraiya, Basti."
      />

      {/* Principal Profile */}
      <section className="section-padding bg-white">
        <div className="container-page">
          <SectionHeading
            eyebrow="Institutional Leadership"
            title="Principal Profile"
            titleHindi="प्रधानाचार्य परिचय"
          />

          <div className="mt-8">
            <FacultyCard member={PRINCIPAL_PROFILE} featured />
          </div>
        </div>
      </section>

      {/* Teaching Faculty Directory */}
      <section className="section-padding bg-slate-50">
        <div className="container-page">
          <SectionHeading
            eyebrow="Teaching Staff"
            title="Faculty Directory"
            description="Only officially verified teacher names, designations, subjects, qualifications, and approved photographs are displayed here."
          />

          {FACULTY_MEMBERS.length > 0 ? (
            <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {FACULTY_MEMBERS.map((member) => (
                <FacultyCard key={member.id} member={member} />
              ))}
            </div>
          ) : (
            <div className="mt-8 space-y-6">
              <InfoCallout title="Verified Faculty Profiles Pending Upload" tone="gold">
                In accordance with institutional accuracy standards, no placeholder names,
                synthetic photographs, or assumed qualifications are displayed. Verified teacher
                profiles will be added to <code>src/data/faculty.js</code> and photographs to{' '}
                <code>public/images/faculty/</code> once provided by the college office.
              </InfoCallout>

              <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
                {FACULTY_DEPARTMENTS.map((dept) => (
                  <div
                    key={dept.name}
                    className="card-surface flex flex-col justify-between border-dashed p-6"
                  >
                    <div>
                      <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-navy-50 text-navy-900">
                        <Users className="h-5 w-5" aria-hidden="true" />
                      </div>
                      <h3 className="mt-4 font-heading text-lg font-bold text-navy-900">
                        {dept.name}
                      </h3>
                      <p className="font-hindi text-xs font-medium text-maroon-700">
                        {dept.hindi}
                      </p>
                      <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                        {dept.description}
                      </p>
                    </div>
                    <div className="mt-5 border-t border-slate-100 pt-3 text-xs font-medium text-slate-400">
                      Directory ready for official entries
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          <p className="mt-8 text-xs text-slate-500">
            For current faculty inquiries, please contact {COLLEGE.displayName} directly at{' '}
            <a
              href={COLLEGE.contact.phoneHref}
              className="font-semibold text-navy-800 hover:underline"
            >
              {COLLEGE.contact.phoneDisplay}
            </a>
            .
          </p>
        </div>
      </section>
    </>
  );
}
