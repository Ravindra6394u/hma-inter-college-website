import React from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight, Home } from 'lucide-react';

export default function PageHeader({ title, titleHindi, description, breadcrumb }) {
  return (
    <section className="relative overflow-hidden border-b-4 border-gold-500 bg-navy-900 text-white">
      <div className="bg-subtle-grid absolute inset-0" aria-hidden="true" />
      <div className="container-page relative z-10 py-12 sm:py-14 lg:py-16">
        <nav aria-label="Breadcrumb" className="mb-4 flex items-center gap-1.5 text-xs text-slate-300">
          <Link
            to="/"
            className="inline-flex items-center gap-1 transition-colors hover:text-gold-300"
          >
            <Home className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Home</span>
          </Link>
          <ChevronRight className="h-3.5 w-3.5 text-slate-500" aria-hidden="true" />
          <span className="font-medium text-gold-300">{breadcrumb || title}</span>
        </nav>

        <h1 className="font-heading text-3xl font-bold tracking-tight text-white sm:text-4xl">
          {title}
        </h1>
        {titleHindi && (
          <p className="mt-1.5 font-hindi text-lg font-medium text-gold-300">{titleHindi}</p>
        )}
        {description && (
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-200 sm:text-base">
            {description}
          </p>
        )}
      </div>
    </section>
  );
}
