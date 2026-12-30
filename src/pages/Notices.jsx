import React, { useMemo, useState } from 'react';
import { BellRing, Search } from 'lucide-react';
import PageHeader from '../components/PageHeader.jsx';
import NoticeCard from '../components/NoticeCard.jsx';
import InfoCallout from '../components/InfoCallout.jsx';
import { NOTICE_CATEGORIES, NOTICES } from '../data/notices.js';
import { usePageMeta } from '../hooks/usePageMeta.js';

export default function Notices() {
  usePageMeta(
    'Notices & Announcements',
    'Notice board and announcements for H.M.A. Inter College, Harraiya, Basti — admissions, academic updates, examinations, and circulars.'
  );

  const [category, setCategory] = useState('All');
  const [query, setQuery] = useState('');

  const filteredNotices = useMemo(() => {
    const q = query.trim().toLowerCase();
    return NOTICES.filter((notice) => {
      const matchesCategory = category === 'All' || notice.category === category;
      const matchesQuery =
        !q ||
        notice.title.toLowerCase().includes(q) ||
        notice.description.toLowerCase().includes(q);
      return matchesCategory && matchesQuery;
    }).sort((a, b) => {
      if (a.isPinned !== b.isPinned) return a.isPinned ? -1 : 1;
      return b.date.localeCompare(a.date);
    });
  }, [category, query]);

  return (
    <>
      <PageHeader
        title="Notices & Announcements"
        titleHindi="सूचना पट्ट एवं घोषणाएँ"
        breadcrumb="Notices"
        description="Stay informed with institutional updates, admission guidance, examination reminders, and downloadable circulars when available."
      />

      <section className="section-padding bg-slate-50">
        <div className="container-page">
          <InfoCallout title="Sample Placeholders Notice" tone="gold">
            Entries currently labelled <strong>Sample Placeholder</strong> are provided to
            demonstrate notice board layout and filtering until official notices and PDF
            circulars are supplied by the college administration via <code>src/data/notices.js</code>.
          </InfoCallout>

          {/* Controls: Category pills + Search */}
          <div className="mt-8 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter notices">
              {NOTICE_CATEGORIES.map((cat) => {
                const active = category === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setCategory(cat)}
                    className={`rounded-full px-4 py-2 text-xs font-semibold transition-colors sm:text-sm ${
                      active
                        ? 'bg-navy-900 text-white shadow-sm'
                        : 'border border-slate-200 bg-white text-slate-700 hover:border-navy-300 hover:bg-navy-50'
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>

            <div className="relative w-full md:w-72">
              <Search
                className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
                aria-hidden="true"
              />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search notices..."
                aria-label="Search notices"
                className="w-full rounded-lg border border-slate-200 bg-white py-2 pl-9 pr-3 text-sm text-slate-800 placeholder:text-slate-400 focus:border-navy-400"
              />
            </div>
          </div>

          {/* Notices Grid */}
          {filteredNotices.length > 0 ? (
            <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
              {filteredNotices.map((notice) => (
                <NoticeCard key={notice.id} notice={notice} />
              ))}
            </div>
          ) : (
            <div className="mt-8 rounded-2xl border border-dashed border-slate-300 bg-white p-12 text-center">
              <BellRing className="mx-auto h-10 w-10 text-slate-400" aria-hidden="true" />
              <h2 className="mt-3 font-heading text-lg font-bold text-navy-900">
                No Matching Notices Found
              </h2>
              <p className="mt-1 text-sm text-slate-600">
                Try clearing your search or selecting another category.
              </p>
              <button
                type="button"
                onClick={() => {
                  setCategory('All');
                  setQuery('');
                }}
                className="btn-outline mt-5 text-xs"
              >
                Reset Filters
              </button>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
