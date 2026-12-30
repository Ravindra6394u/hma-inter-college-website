import React, { useMemo, useState } from 'react';
import { Camera } from 'lucide-react';
import PageHeader from '../components/PageHeader.jsx';
import GalleryCard from '../components/GalleryCard.jsx';
import LightboxModal from '../components/LightboxModal.jsx';
import InfoCallout from '../components/InfoCallout.jsx';
import {
  CATEGORY_PLACEHOLDER_NOTES,
  GALLERY_CATEGORIES,
  GALLERY_ITEMS,
} from '../data/gallery.js';
import { usePageMeta } from '../hooks/usePageMeta.js';

export default function Gallery() {
  usePageMeta(
    'Gallery',
    'Photo gallery of H.M.A. Inter College, Harraiya, Basti — featuring verified campus photographs and categories for cultural, sports, and national events.'
  );

  const [selectedCategory, setSelectedCategory] = useState('All');
  const [activePhoto, setActivePhoto] = useState(null);

  const filteredItems = useMemo(() => {
    if (selectedCategory === 'All') return GALLERY_ITEMS;
    return GALLERY_ITEMS.filter((item) => item.category === selectedCategory);
  }, [selectedCategory]);

  const countForCategory = (category) =>
    category === 'All'
      ? GALLERY_ITEMS.length
      : GALLERY_ITEMS.filter((item) => item.category === category).length;

  return (
    <>
      <PageHeader
        title="Photo Gallery"
        titleHindi="चित्र दीर्घा — परिसर एवं कार्यक्रम"
        breadcrumb="Gallery"
        description="Authentic photographs of H.M.A. Inter College, Harraiya, Basti organized across campus and event categories."
      />

      <section className="section-padding bg-slate-50">
        <div className="container-page">
          <InfoCallout title="Only Actual College Photographs Displayed" tone="navy">
            We do not use unrelated stock images or generated student photos. Currently showing
            the verified main campus building photograph; additional approved photographs placed
            inside <code>public/images/</code> will appear in their respective categories.
          </InfoCallout>

          {/* Category filter pills */}
          <div
            className="mt-8 flex flex-wrap gap-2"
            role="tablist"
            aria-label="Filter gallery by category"
          >
            {GALLERY_CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              const count = countForCategory(category);
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedCategory(category)}
                  className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold transition-colors sm:text-sm ${
                    active
                      ? 'bg-navy-900 text-white shadow-sm'
                      : 'border border-slate-200 bg-white text-slate-700 hover:border-navy-300 hover:bg-navy-50 hover:text-navy-900'
                  }`}
                >
                  <span>{category}</span>
                  <span
                    className={`rounded-full px-1.5 py-0.5 text-[10px] ${
                      active ? 'bg-gold-500 text-navy-950' : 'bg-slate-100 text-slate-600'
                    }`}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Grid or honest empty category placeholder */}
          {filteredItems.length > 0 ? (
            <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {filteredItems.map((item) => (
                <GalleryCard
                  key={item.id}
                  item={item}
                  onSelect={(photo) => setActivePhoto(photo)}
                />
              ))}
            </div>
          ) : (
            <div className="mt-8 rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center sm:p-14">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-navy-50 text-navy-800">
                <Camera className="h-8 w-8" aria-hidden="true" />
              </div>
              <h2 className="mt-4 font-heading text-xl font-bold text-navy-900">
                No Photographs Uploaded Yet for {selectedCategory}
              </h2>
              <p className="mx-auto mt-2 max-w-lg text-sm leading-relaxed text-slate-600">
                {CATEGORY_PLACEHOLDER_NOTES[selectedCategory] ||
                  'Official photographs for this category will be published once supplied by the college.'}
              </p>
              <button
                type="button"
                onClick={() => setSelectedCategory('All')}
                className="btn-outline mt-6 text-xs"
              >
                Show All Available Photos
              </button>
            </div>
          )}

          {/* Overview of awaiting categories when viewing All */}
          {selectedCategory === 'All' && (
            <div className="mt-12">
              <h2 className="font-heading text-lg font-bold text-navy-900">
                Upcoming Gallery Categories
              </h2>
              <p className="mt-1 text-sm text-slate-600">
                These categories are ready to receive official photographs from the college office:
              </p>
              <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {GALLERY_CATEGORIES.filter(
                  (c) => c !== 'All' && countForCategory(c) === 0
                ).map((cat) => (
                  <div
                    key={cat}
                    className="rounded-xl border border-dashed border-slate-300 bg-white p-4"
                  >
                    <div className="text-sm font-semibold text-navy-900">{cat}</div>
                    <p className="mt-1 text-xs text-slate-500">
                      {CATEGORY_PLACEHOLDER_NOTES[cat]}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      <LightboxModal item={activePhoto} onClose={() => setActivePhoto(null)} />
    </>
  );
}
