import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, BookOpen, GraduationCap, Phone } from 'lucide-react';
import { COLLEGE } from '../data/college.js';

export default function Hero() {
  return (
    <section className="relative bg-navy-950 text-white">
      {/* Background real college building photograph */}
      <div className="relative min-h-[540px] w-full overflow-hidden lg:min-h-[600px]">
        <img
          src={COLLEGE.heroImage}
          alt={COLLEGE.heroImageAlt}
          className="absolute inset-0 h-full w-full object-cover object-center"
        />
        {/* Clean navy directional gradient keeps text crisp while showing the real campus building */}
        <div
          className="absolute inset-0 bg-gradient-to-r from-navy-950/95 via-navy-900/80 to-navy-950/25"
          aria-hidden="true"
        />
        <div
          className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-navy-950/85 to-transparent"
          aria-hidden="true"
        />

        <div className="container-page relative z-10 flex min-h-[540px] flex-col justify-center py-16 lg:min-h-[600px] lg:py-20">
          <div className="max-w-2xl animate-fade-up">
            {/* Emblem + Established tag */}
            <div className="mb-5 inline-flex items-center gap-2.5 rounded-full border border-gold-300/40 bg-navy-950/65 px-3.5 py-1.5 backdrop-blur-sm">
              <img
                src={COLLEGE.logo}
                alt=""
                aria-hidden="true"
                className="h-7 w-auto object-contain"
              />
              <span className="text-xs font-semibold tracking-wide text-gold-300">
                Established {COLLEGE.establishedYear} • {COLLEGE.boardShort} • {COLLEGE.locationShort}
              </span>
            </div>

            {/* College Name (English + Hindi) */}
            <h1 className="font-heading text-3xl font-extrabold leading-tight tracking-tight text-white sm:text-5xl">
              {COLLEGE.name}
            </h1>
            <p className="mt-2 font-hindi text-xl font-semibold text-gold-300 sm:text-2xl">
              {COLLEGE.nameHindi}{' '}
              <span className="text-white/90">({COLLEGE.subtitleHindi})</span>
            </p>
            <p className="mt-1 text-sm font-medium uppercase tracking-widest text-slate-200">
              {COLLEGE.subtitle} • {COLLEGE.address}
            </p>

            {/* Motto slogans from college poster */}
            <div className="mt-6 flex flex-wrap gap-2">
              {COLLEGE.slogans.map((slogan) => (
                <span
                  key={slogan.hindi}
                  className="inline-flex items-center rounded-md border border-gold-300/35 bg-navy-950/60 px-3 py-1 font-hindi text-sm font-medium text-white backdrop-blur-sm"
                >
                  {slogan.hindi}
                </span>
              ))}
            </div>

            <p className="mt-5 max-w-xl text-sm leading-relaxed text-slate-200 sm:text-base">
              A co-educational institution dedicated to nurturing students of{' '}
              <strong className="font-semibold text-white">{COLLEGE.classesRange}</strong> in{' '}
              <strong className="font-semibold text-white">Science and Arts</strong> streams with
              disciplined academics and strong values.
            </p>

            {/* Primary CTAs */}
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/academics" className="btn-accent">
                <BookOpen className="h-4 w-4" aria-hidden="true" />
                Explore Academics
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                to="/admissions"
                className="inline-flex items-center justify-center gap-2 rounded-lg border border-white/35 bg-white/10 px-5 py-2.5 text-sm font-semibold text-white backdrop-blur-sm transition-colors hover:bg-white/20"
              >
                <GraduationCap className="h-4 w-4" aria-hidden="true" />
                Admission Information
              </Link>
              <a
                href={COLLEGE.contact.phoneHref}
                className="inline-flex items-center justify-center gap-2 rounded-lg border border-gold-300/40 bg-navy-950/60 px-4 py-2.5 text-sm font-semibold text-gold-200 transition-colors hover:bg-navy-900"
              >
                <Phone className="h-4 w-4" aria-hidden="true" />
                {COLLEGE.contact.phoneDisplay}
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Institutional key facts strip */}
      <div className="border-t border-gold-500/40 bg-navy-900">
        <div className="container-page grid grid-cols-2 divide-y divide-navy-800 sm:grid-cols-4 sm:divide-x sm:divide-y-0">
          {COLLEGE.highlights.map((item) => (
            <div key={item.label} className="px-4 py-5 text-center sm:px-5">
              <div className="text-[11px] font-semibold uppercase tracking-wider text-gold-300">
                {item.label}
              </div>
              <div className="mt-1 font-heading text-lg font-bold text-white sm:text-xl">
                {item.value}
              </div>
              <div className="mt-0.5 text-xs text-slate-300">{item.detail}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
