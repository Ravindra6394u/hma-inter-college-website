import React, { useEffect } from 'react';
import { X } from 'lucide-react';

export default function LightboxModal({ item, onClose }) {
  useEffect(() => {
    if (!item) return;
    const onKeyDown = (event) => {
      if (event.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [item, onClose]);

  if (!item) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={item.title}
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center bg-navy-950/85 p-4 backdrop-blur-sm animate-fade-in"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-4xl overflow-hidden rounded-2xl bg-white shadow-2xl"
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close photo preview"
          className="absolute right-3 top-3 z-10 inline-flex h-10 w-10 items-center justify-center rounded-full bg-navy-950/80 text-white transition-colors hover:bg-navy-900"
        >
          <X className="h-5 w-5" />
        </button>
        <div className="bg-slate-900">
          <img
            src={item.src}
            alt={item.alt}
            className="max-h-[70vh] w-full object-contain"
          />
        </div>
        <div className="p-5 sm:p-6">
          <span className="badge-gold">{item.category}</span>
          <h3 className="mt-2 font-heading text-lg font-bold text-navy-900 sm:text-xl">
            {item.title}
          </h3>
          {item.caption && (
            <p className="mt-1.5 text-sm text-slate-600">{item.caption}</p>
          )}
        </div>
      </div>
    </div>
  );
}
