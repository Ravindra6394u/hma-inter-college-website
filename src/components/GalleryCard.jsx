import React from 'react';
import { Expand } from 'lucide-react';

export default function GalleryCard({ item, onSelect }) {
  return (
    <button
      type="button"
      onClick={() => onSelect(item)}
      className="card-surface-hover group flex h-full w-full flex-col overflow-hidden text-left"
    >
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-slate-100">
        <img
          src={item.src}
          alt={item.alt}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div
          className="absolute inset-0 bg-navy-950/0 transition-colors duration-300 group-hover:bg-navy-950/25"
          aria-hidden="true"
        />
        <span className="absolute right-3 top-3 inline-flex h-8 w-8 items-center justify-center rounded-full bg-white/90 text-navy-900 opacity-0 shadow transition-opacity duration-300 group-hover:opacity-100">
          <Expand className="h-4 w-4" aria-hidden="true" />
        </span>
      </div>
      <div className="flex flex-1 flex-col p-4">
        <span className="text-[11px] font-semibold uppercase tracking-wide text-gold-700">
          {item.category}
        </span>
        <h3 className="mt-1 font-heading text-base font-bold text-navy-900">
          {item.title}
        </h3>
        {item.caption && (
          <p className="mt-1.5 text-xs leading-relaxed text-slate-600">{item.caption}</p>
        )}
      </div>
    </button>
  );
}
