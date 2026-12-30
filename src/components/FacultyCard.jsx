import React from 'react';
import { Award, BookOpen, User } from 'lucide-react';

export default function FacultyCard({ member, featured = false }) {
  return (
    <article
      className={`card-surface-hover overflow-hidden ${
        featured ? 'border-gold-300/80 ring-1 ring-gold-100' : ''
      }`}
    >
      <div className={featured ? 'grid grid-cols-1 md:grid-cols-12' : 'flex flex-col'}>
        {/* Photo or formal monogram placeholder — never fake photos */}
        <div
          className={`flex flex-col items-center justify-center bg-gradient-to-br from-navy-900 to-navy-800 p-8 text-center ${
            featured ? 'md:col-span-4' : 'h-52'
          }`}
        >
          {member.photo ? (
            <img
              src={member.photo}
              alt={`${member.name} — ${member.designation}`}
              className="h-36 w-36 rounded-full border-4 border-gold-400 object-cover shadow-md"
              loading="lazy"
            />
          ) : (
            <div className="flex flex-col items-center gap-2">
              <div className="flex h-24 w-24 items-center justify-center rounded-full border-2 border-gold-400/70 bg-navy-950/60 text-gold-300">
                <User className="h-11 w-11" aria-hidden="true" />
              </div>
              <span className="text-[11px] font-medium text-slate-300">
                Official photograph pending
              </span>
            </div>
          )}
        </div>

        {/* Profile details */}
        <div className={`p-6 ${featured ? 'md:col-span-8 md:p-8' : ''}`}>
          <div className="flex flex-wrap items-center gap-2">
            <span className={featured ? 'badge-gold' : 'badge-navy'}>
              {member.designation}
            </span>
            {member.designationHindi && (
              <span className="font-hindi text-xs font-medium text-maroon-700">
                {member.designationHindi}
              </span>
            )}
          </div>

          <h3
            className={`mt-2.5 font-heading font-bold text-navy-900 ${
              featured ? 'text-2xl' : 'text-lg'
            }`}
          >
            {member.name}
          </h3>

          {member.department && (
            <p className="mt-1 text-sm font-medium text-slate-500">{member.department}</p>
          )}

          {member.bio && (
            <p className="mt-3 text-sm leading-relaxed text-slate-600">{member.bio}</p>
          )}

          <div className="mt-4 space-y-2 border-t border-slate-100 pt-4 text-xs text-slate-600">
            <div className="flex items-start gap-2">
              <Award className="mt-0.5 h-3.5 w-3.5 shrink-0 text-gold-600" aria-hidden="true" />
              <span>
                <strong className="font-semibold text-navy-900">Qualifications:</strong>{' '}
                {member.qualifications || 'To be updated once officially provided'}
              </span>
            </div>
            {member.subjects !== undefined && (
              <div className="flex items-start gap-2">
                <BookOpen className="mt-0.5 h-3.5 w-3.5 shrink-0 text-navy-700" aria-hidden="true" />
                <span>
                  <strong className="font-semibold text-navy-900">Subjects:</strong>{' '}
                  {Array.isArray(member.subjects) && member.subjects.length > 0
                    ? member.subjects.join(', ')
                    : 'Not listed'}
                </span>
              </div>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}
