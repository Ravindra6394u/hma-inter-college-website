import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Compass } from 'lucide-react';
import { usePageMeta } from '../hooks/usePageMeta.js';

export default function NotFound() {
  usePageMeta('Page Not Found', 'The requested page could not be found.');

  return (
    <section className="section-padding bg-slate-50">
      <div className="container-page">
        <div className="mx-auto max-w-lg rounded-2xl border border-slate-200 bg-white p-10 text-center shadow-card">
          <div className="mx-auto inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-navy-50 text-navy-900">
            <Compass className="h-8 w-8" aria-hidden="true" />
          </div>
          <p className="mt-4 text-xs font-bold uppercase tracking-widest text-gold-700">
            404 Error
          </p>
          <h1 className="mt-2 font-heading text-2xl font-bold text-navy-900">
            Page Not Found
          </h1>
          <p className="mt-2 text-sm text-slate-600">
            The page you are looking for may have been moved or does not exist.
          </p>
          <Link to="/" className="btn-primary mt-6">
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Return to Homepage
          </Link>
        </div>
      </div>
    </section>
  );
}
