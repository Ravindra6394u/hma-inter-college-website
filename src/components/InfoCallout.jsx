import React from 'react';
import { Info } from 'lucide-react';

export default function InfoCallout({ title, children, tone = 'gold', className = '' }) {
  const styles =
    tone === 'navy'
      ? 'border-navy-200 bg-navy-50 text-navy-900'
      : 'border-gold-200 bg-gold-50 text-navy-900';

  const iconColor = tone === 'navy' ? 'text-navy-700' : 'text-gold-700';

  return (
    <div
      className={`flex items-start gap-3 rounded-xl border px-4 py-3.5 text-sm leading-relaxed ${styles} ${className}`}
      role="note"
    >
      <Info className={`mt-0.5 h-5 w-5 shrink-0 ${iconColor}`} aria-hidden="true" />
      <div>
        {title && <p className="font-semibold text-navy-900">{title}</p>}
        <div className="mt-0.5 text-slate-700">{children}</div>
      </div>
    </div>
  );
}
