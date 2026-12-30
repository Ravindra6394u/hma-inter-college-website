import React from 'react';
import { Calendar, Download, FileText, Pin } from 'lucide-react';

const CATEGORY_STYLES = {
  Admissions: 'badge-gold',
  Academics: 'badge-navy',
  Examinations: 'badge-maroon',
  General: 'inline-flex items-center rounded-full border border-slate-200 bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-700',
};

function formatDate(isoDate) {
  const parsed = new Date(`${isoDate}T00:00:00`);
  if (Number.isNaN(parsed.getTime())) return isoDate;
  return parsed.toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
}

export default function NoticeCard({ notice }) {
  const badgeClass = CATEGORY_STYLES[notice.category] || CATEGORY_STYLES.General;

  return (
    <article className="card-surface-hover flex flex-col justify-between p-5 sm:p-6">
      <div>
        <div className="flex flex-wrap items-center gap-2">
          <span className={badgeClass}>{notice.category}</span>
          {notice.isPinned && (
            <span className="inline-flex items-center gap-1 rounded-full bg-navy-900 px-2.5 py-0.5 text-[11px] font-semibold text-white">
              <Pin className="h-3 w-3" aria-hidden="true" />
              Important
            </span>
          )}
          {notice.isSample && (
            <span className="inline-flex items-center rounded-full border border-amber-200 bg-amber-50 px-2.5 py-0.5 text-[11px] font-medium text-amber-800">
              Sample Placeholder
            </span>
          )}
        </div>

        <h3 className="mt-3 font-heading text-base font-bold leading-snug text-navy-900 sm:text-lg">
          {notice.title}
        </h3>

        <p className="mt-2 text-sm leading-relaxed text-slate-600">{notice.description}</p>
      </div>

      <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-4 text-xs text-slate-500">
        <span className="inline-flex items-center gap-1.5 font-medium text-slate-600">
          <Calendar className="h-3.5 w-3.5 text-navy-700" aria-hidden="true" />
          <time dateTime={notice.date}>{formatDate(notice.date)}</time>
        </span>

        {notice.pdfUrl ? (
          <a
            href={notice.pdfUrl}
            target="_blank"
            rel="noopener noreferrer"
            download
            className="inline-flex items-center gap-1.5 rounded-lg bg-navy-50 px-3 py-1.5 text-xs font-semibold text-navy-900 transition-colors hover:bg-navy-100"
          >
            <Download className="h-3.5 w-3.5" aria-hidden="true" />
            Download PDF
          </a>
        ) : (
          <span className="inline-flex items-center gap-1 text-slate-400">
            <FileText className="h-3.5 w-3.5" aria-hidden="true" />
            PDF not attached yet
          </span>
        )}
      </div>
    </article>
  );
}
