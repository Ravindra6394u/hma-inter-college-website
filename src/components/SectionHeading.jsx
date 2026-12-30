import React from 'react';

export default function SectionHeading({
  eyebrow,
  title,
  titleHindi,
  description,
  align = 'left',
  className = '',
}) {
  const isCenter = align === 'center';

  return (
    <div className={`${isCenter ? 'mx-auto max-w-2xl text-center' : 'max-w-2xl'} ${className}`}>
      {eyebrow && (
        <span className="badge-gold mb-3">{eyebrow}</span>
      )}
      <h2 className="font-heading text-2xl font-bold tracking-tight text-navy-900 sm:text-3xl">
        {title}
      </h2>
      {titleHindi && (
        <p className="mt-1 font-hindi text-base font-medium text-maroon-700">{titleHindi}</p>
      )}
      {description && (
        <p className="mt-2.5 text-sm leading-relaxed text-slate-600 sm:text-base">
          {description}
        </p>
      )}
      <div
        className={`mt-4 h-1 w-14 rounded-full bg-gold-500 ${isCenter ? 'mx-auto' : ''}`}
        aria-hidden="true"
      />
    </div>
  );
}
