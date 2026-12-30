import React from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  CheckCircle2,
  ClipboardList,
  FileCheck2,
  MapPin,
  Phone,
  ShieldAlert,
} from 'lucide-react';
import PageHeader from '../components/PageHeader.jsx';
import SectionHeading from '../components/SectionHeading.jsx';
import InfoCallout from '../components/InfoCallout.jsx';
import { ADMISSIONS_INFO } from '../data/academics.js';
import { COLLEGE } from '../data/college.js';
import { NOTICES } from '../data/notices.js';
import { usePageMeta } from '../hooks/usePageMeta.js';

export default function Admissions() {
  usePageMeta(
    'Admissions',
    'Admission information, available classes (6th to 12th Science & Arts), eligibility, offline admission procedure, and required documents for H.M.A. Inter College, Harraiya, Basti.'
  );

  const admissionNotices = NOTICES.filter((n) => n.category === 'Admissions');

  return (
    <>
      <PageHeader
        title="Admissions"
        titleHindi="प्रवेश संबंधी जानकारी"
        breadcrumb="Admissions"
        description="Informational guide covering available classes, eligibility, offline admission steps, and required documentation. No online payment or fee transaction is conducted on this website."
      />

      {/* Status Banner */}
      <section className="bg-white pt-10">
        <div className="container-page">
          <InfoCallout title="Admission Availability Confirmation Required" tone="gold">
            <p>{COLLEGE.admissionNote}</p>
            <p className="mt-1.5 font-medium text-navy-900">
              For verified session dates, seat availability, and official fees, please contact
              the college office directly at{' '}
              <a
                href={COLLEGE.contact.phoneHref}
                className="underline decoration-gold-500 underline-offset-2 hover:text-navy-700"
              >
                {COLLEGE.contact.phoneDisplay}
              </a>
              .
            </p>
          </InfoCallout>
        </div>
      </section>

      {/* Available Classes & Eligibility */}
      <section className="section-padding bg-white">
        <div className="container-page">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <SectionHeading
                eyebrow="Classes Open for Enquiry"
                title="Available Classes & Streams"
                description="Co-educational institution serving students from Classes 6th through 12th."
              />
              <ul className="mt-6 space-y-3">
                {ADMISSIONS_INFO.classesAvailable.map((cls) => (
                  <li
                    key={cls}
                    className="flex items-start gap-3 rounded-xl border border-slate-200 bg-slate-50 px-4 py-3.5 text-sm font-medium text-navy-900"
                  >
                    <CheckCircle2
                      className="mt-0.5 h-5 w-5 shrink-0 text-gold-600"
                      aria-hidden="true"
                    />
                    <span>{cls}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-6 flex items-start gap-3 rounded-xl border border-navy-100 bg-navy-50 p-4 text-xs leading-relaxed text-slate-700">
                <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-navy-800" aria-hidden="true" />
                <span>
                  <strong>Important:</strong> This website is purely informational. There are no
                  online admission forms, payment gateways, or login portals here. All official
                  admissions are completed through the college office.
                </span>
              </div>
            </div>

            <div className="lg:col-span-7">
              <SectionHeading
                eyebrow="Eligibility Criteria"
                title="General Eligibility Information"
                description="Final eligibility is determined by UP Board rules and verification by the college office."
              />
              <div className="mt-6 space-y-4">
                {ADMISSIONS_INFO.eligibility.map((item) => (
                  <div key={item.level} className="card-surface p-5">
                    <h3 className="font-heading text-base font-bold text-navy-900">
                      {item.level}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                      {item.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Admission Procedure */}
      <section className="section-padding bg-slate-50">
        <div className="container-page">
          <SectionHeading
            eyebrow="How to Apply"
            title="Offline Admission Procedure"
            description="Follow these steps to enquire and complete admission directly at the campus office."
            align="center"
          />

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
            {ADMISSIONS_INFO.procedure.map((item) => (
              <div key={item.step} className="card-surface flex flex-col p-6">
                <div className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-navy-900 font-heading text-sm font-bold text-gold-400">
                  {item.step}
                </div>
                <h3 className="mt-4 font-heading text-base font-bold text-navy-900">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Required Documents & Announcements */}
      <section className="section-padding bg-white">
        <div className="container-page">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <SectionHeading
                eyebrow="Checklist"
                title="Required Documents"
                description="Parents and applicants are advised to bring originals for verification along with clear photocopies."
              />
              <ul className="mt-6 grid grid-cols-1 gap-3">
                {ADMISSIONS_INFO.requiredDocuments.map((doc) => (
                  <li
                    key={doc}
                    className="flex items-start gap-3 rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-700 shadow-sm"
                  >
                    <FileCheck2
                      className="mt-0.5 h-5 w-5 shrink-0 text-navy-700"
                      aria-hidden="true"
                    />
                    <span>{doc}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-3 text-xs text-slate-500">
                Exact document requirements may vary by class and transfer status. Confirm with
                the college office prior to submission.
              </p>
            </div>

            <div className="space-y-6 lg:col-span-5">
              <div className="card-surface p-6">
                <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-gold-700">
                  <ClipboardList className="h-4 w-4" aria-hidden="true" />
                  Admission Announcements
                </div>
                {admissionNotices.length > 0 ? (
                  <div className="mt-4 space-y-4">
                    {admissionNotices.map((notice) => (
                      <div
                        key={notice.id}
                        className="rounded-lg border border-gold-200 bg-gold-50 p-4"
                      >
                        <div className="text-xs font-semibold text-amber-800">
                          {notice.isSample ? 'Sample Placeholder Notice' : 'Official Notice'} •{' '}
                          {notice.date}
                        </div>
                        <h3 className="mt-1 font-heading text-sm font-bold text-navy-900">
                          {notice.title}
                        </h3>
                        <p className="mt-1.5 text-xs leading-relaxed text-slate-700">
                          {notice.description}
                        </p>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="mt-3 text-sm text-slate-600">
                    No active admission announcement has been posted yet.
                  </p>
                )}
                <Link
                  to="/notices"
                  className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-navy-900 hover:text-navy-700"
                >
                  View all college notices
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>

              <div className="rounded-2xl bg-navy-900 p-6 text-white shadow-card">
                <h3 className="font-heading text-lg font-bold text-white">
                  Admission Help Desk
                </h3>
                <p className="mt-2 text-sm text-slate-300">
                  Speak directly with the college office for verified guidance on Classes 6th to
                  12th admissions.
                </p>
                <div className="mt-4 space-y-3 text-sm">
                  <a
                    href={COLLEGE.contact.phoneHref}
                    className="flex items-center gap-2.5 font-semibold text-gold-300 hover:text-gold-200"
                  >
                    <Phone className="h-4 w-4" aria-hidden="true" />
                    {COLLEGE.contact.phoneDisplay}
                  </a>
                  <div className="flex items-start gap-2.5 text-slate-200">
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold-400" aria-hidden="true" />
                    <span>{COLLEGE.address}</span>
                  </div>
                </div>
                <Link to="/contact" className="btn-accent mt-5 w-full text-xs">
                  View Map & Contact Details
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
