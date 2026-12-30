import React from 'react';
import {
  BookOpenCheck,
  Building2,
  Droplets,
  FlaskConical,
  Library,
  Monitor,
  Trophy,
} from 'lucide-react';
import PageHeader from '../components/PageHeader.jsx';
import SectionHeading from '../components/SectionHeading.jsx';
import InfoCallout from '../components/InfoCallout.jsx';
import { FACILITIES } from '../data/facilities.js';
import { usePageMeta } from '../hooks/usePageMeta.js';

const ICON_MAP = {
  BookOpenCheck,
  Library,
  FlaskConical,
  Monitor,
  Trophy,
  Droplets,
  Building2,
};

export default function Facilities() {
  usePageMeta(
    'Facilities',
    'Campus facilities at H.M.A. Inter College, Harraiya, Basti — classrooms, library, science laboratories, computer laboratory, playground, drinking water, and main campus building.'
  );

  const featuredFacility = FACILITIES.find((f) => f.image);
  const otherFacilities = FACILITIES.filter((f) => !f.image);

  return (
    <>
      <PageHeader
        title="Campus Facilities"
        titleHindi="परिसर की सुविधाएँ"
        breadcrumb="Facilities"
        description="Overview of campus infrastructure and student amenities supporting academic and co-curricular life at H.M.A. Inter College, Harraiya, Basti."
      />

      {/* Featured actual campus building photo */}
      {featuredFacility && (
        <section className="section-padding bg-white">
          <div className="container-page">
            <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
              <div className="lg:col-span-6">
                <div className="overflow-hidden rounded-2xl border border-slate-200 shadow-card-hover">
                  <img
                    src={featuredFacility.image}
                    alt={featuredFacility.imageAlt || featuredFacility.title}
                    className="aspect-[4/3] w-full object-cover"
                  />
                </div>
              </div>
              <div className="lg:col-span-6">
                <span className="badge-gold">Actual Campus Photograph</span>
                <h2 className="mt-3 font-heading text-2xl font-bold text-navy-900 sm:text-3xl">
                  {featuredFacility.title}
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
                  {featuredFacility.description}
                </p>
                <p className="mt-3 text-xs font-medium text-navy-700">
                  {featuredFacility.details}
                </p>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Facility Directory */}
      <section className="section-padding bg-slate-50">
        <div className="container-page">
          <SectionHeading
            eyebrow="Campus Amenities"
            title="Academic & Student Facilities"
            description="No unrelated stock images are used on this website. Actual facility photographs will appear here as soon as they are supplied by the college."
          />

          <InfoCallout title="Authentic Photography Policy" tone="navy" className="mt-6">
            Additional interior photographs of classrooms, laboratories, library, computer lab,
            playground, and drinking water stations can be placed inside{' '}
            <code>public/images/facilities/</code> and linked cleanly in{' '}
            <code>src/data/facilities.js</code>.
          </InfoCallout>

          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {otherFacilities.map((facility) => {
              const Icon = ICON_MAP[facility.icon] || Building2;
              return (
                <article
                  key={facility.id}
                  className="card-surface-hover flex flex-col overflow-hidden"
                >
                  <div className="flex h-36 flex-col items-center justify-center border-b border-slate-100 bg-gradient-to-br from-navy-50 to-white px-4 text-center">
                    <div className="inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-navy-900 text-gold-400 shadow-sm">
                      <Icon className="h-7 w-7" aria-hidden="true" />
                    </div>
                    <span className="mt-2.5 text-[11px] font-medium text-slate-500">
                      {facility.statusNote}
                    </span>
                  </div>

                  <div className="flex flex-1 flex-col p-6">
                    <h3 className="font-heading text-lg font-bold text-navy-900">
                      {facility.title}
                    </h3>
                    <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-600">
                      {facility.description}
                    </p>
                    <p className="mt-4 border-t border-slate-100 pt-3 text-xs text-slate-500">
                      {facility.details}
                    </p>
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
