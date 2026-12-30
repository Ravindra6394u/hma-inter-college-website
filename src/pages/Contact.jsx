import React, { useState } from 'react';
import {
  Check,
  Clock,
  Copy,
  ExternalLink,
  Mail,
  MapPin,
  Phone,
  Share2,
} from 'lucide-react';
import PageHeader from '../components/PageHeader.jsx';
import SectionHeading from '../components/SectionHeading.jsx';
import InfoCallout from '../components/InfoCallout.jsx';
import { COLLEGE } from '../data/college.js';
import { usePageMeta } from '../hooks/usePageMeta.js';

export default function Contact() {
  usePageMeta(
    'Contact Us',
    'Contact H.M.A. Inter College, Harraiya, Basti, Uttar Pradesh. Official phone: +91 9453415550. View location map and office information.'
  );

  const [copied, setCopied] = useState(false);

  const handleCopyPhone = async () => {
    try {
      await navigator.clipboard.writeText(COLLEGE.contact.phoneDisplay);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  return (
    <>
      <PageHeader
        title="Contact Us"
        titleHindi="संपर्क सूत्र — हर्रैया, बस्ती"
        breadcrumb="Contact Us"
        description="Reach the college office of H.M.A. Inter College for verified academic, admission, and institutional information."
      />

      <section className="section-padding bg-white">
        <div className="container-page">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            {/* Contact details */}
            <div className="space-y-6 lg:col-span-5">
              <SectionHeading
                eyebrow="Get in Touch"
                title={COLLEGE.name}
                titleHindi={`${COLLEGE.nameHindi} (${COLLEGE.subtitleHindi})`}
                description="Visitors, parents, and prospective students can contact the college office using the verified details below."
              />

              <div className="space-y-4">
                <div className="card-surface flex items-start gap-4 p-5">
                  <div className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-navy-900 text-gold-400">
                    <MapPin className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <h2 className="text-xs font-bold uppercase tracking-wider text-slate-500">
                      College Address
                    </h2>
                    <p className="mt-1 text-sm font-semibold text-navy-900">
                      {COLLEGE.name}
                    </p>
                    <p className="text-sm text-slate-600">{COLLEGE.address}</p>
                    <p className="mt-0.5 font-hindi text-xs text-slate-500">
                      {COLLEGE.locationHindi}
                    </p>
                  </div>
                </div>

                <div className="card-surface flex items-start gap-4 p-5">
                  <div className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gold-50 text-gold-700">
                    <Phone className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <h2 className="text-xs font-bold uppercase tracking-wider text-slate-500">
                      Official Contact Number
                    </h2>
                    <a
                      href={COLLEGE.contact.phoneHref}
                      className="mt-1 block font-heading text-lg font-bold text-navy-900 hover:text-navy-700"
                    >
                      {COLLEGE.contact.phoneDisplay}
                    </a>
                    <div className="mt-2.5 flex flex-wrap gap-2">
                      <a href={COLLEGE.contact.phoneHref} className="btn-primary px-3.5 py-1.5 text-xs">
                        <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                        Call Now
                      </a>
                      <button
                        type="button"
                        onClick={handleCopyPhone}
                        className="btn-outline px-3.5 py-1.5 text-xs"
                      >
                        {copied ? (
                          <>
                            <Check className="h-3.5 w-3.5 text-emerald-600" aria-hidden="true" />
                            Copied
                          </>
                        ) : (
                          <>
                            <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                            Copy Number
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                </div>

                <div className="card-surface flex items-start gap-4 p-5">
                  <div className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-navy-50 text-navy-800">
                    <Mail className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <h2 className="text-xs font-bold uppercase tracking-wider text-slate-500">
                      Official Email
                    </h2>
                    {COLLEGE.contact.email ? (
                      <a
                        href={`mailto:${COLLEGE.contact.email}`}
                        className="mt-1 block text-sm font-semibold text-navy-900 hover:underline"
                      >
                        {COLLEGE.contact.email}
                      </a>
                    ) : (
                      <>
                        <p className="mt-1 inline-block rounded bg-slate-100 px-2 py-0.5 font-mono text-xs font-semibold text-slate-700">
                          {COLLEGE.contact.emailPlaceholder}
                        </p>
                        <p className="mt-1 text-xs text-slate-500">
                          An official institutional email address will be published here once
                          provided by the college administration.
                        </p>
                      </>
                    )}
                  </div>
                </div>

                <div className="card-surface flex items-start gap-4 p-5">
                  <div className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-navy-50 text-navy-800">
                    <Clock className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <h2 className="text-xs font-bold uppercase tracking-wider text-slate-500">
                      Office Hours
                    </h2>
                    <p className="mt-1 text-sm text-slate-600">
                      {COLLEGE.contact.officeHours}
                    </p>
                  </div>
                </div>
              </div>

              {/* Social Media placeholder */}
              <div className="rounded-xl border border-dashed border-slate-300 bg-slate-50 p-5">
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-navy-900">
                  <Share2 className="h-4 w-4 text-gold-600" aria-hidden="true" />
                  Official Social Media
                </div>
                {COLLEGE.socialLinks.length > 0 ? (
                  <div className="mt-3 flex flex-wrap gap-2">
                    {COLLEGE.socialLinks.map((link) => (
                      <a
                        key={link.url}
                        href={link.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-outline px-3 py-1.5 text-xs"
                      >
                        {link.label}
                        <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    ))}
                  </div>
                ) : (
                  <p className="mt-2 text-xs leading-relaxed text-slate-600">
                    No official social media accounts have been confirmed yet. Verified links
                    will be added here once supplied by the college administration.
                  </p>
                )}
              </div>
            </div>

            {/* Map Column */}
            <div className="space-y-5 lg:col-span-7">
              <div className="card-surface overflow-hidden">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 bg-navy-900 px-5 py-4 text-white">
                  <div>
                    <h2 className="font-heading text-base font-bold">
                      Location Map — {COLLEGE.locationShort}, {COLLEGE.state}
                    </h2>
                    <p className="text-xs text-slate-300">{COLLEGE.address}</p>
                  </div>
                  <a
                    href={COLLEGE.contact.mapExternalUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-lg bg-gold-500 px-3 py-1.5 text-xs font-semibold text-navy-950 transition-colors hover:bg-gold-400"
                  >
                    Open in Google Maps
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
                <div className="aspect-[16/11] w-full bg-slate-100">
                  <iframe
                    title="Map showing Harraiya, Basti, Uttar Pradesh, India"
                    src={COLLEGE.contact.mapEmbedUrl}
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    className="h-full w-full border-0"
                    allowFullScreen
                  />
                </div>
              </div>

              <InfoCallout title="Map Pin Accuracy Note" tone="gold">
                {COLLEGE.contact.mapNote}
              </InfoCallout>

              <InfoCallout title="Direct Enquiry Recommended" tone="navy">
                Because this informational website has no backend messaging server or online
                portal, please use the official contact number{' '}
                <strong>{COLLEGE.contact.phoneDisplay}</strong> or visit the campus office in
                Harraiya for prompt assistance.
              </InfoCallout>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
