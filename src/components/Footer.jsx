import React from 'react';
import { Link } from 'react-router-dom';
import { ExternalLink, Mail, MapPin, Phone } from 'lucide-react';
import { COLLEGE } from '../data/college.js';

const INSTITUTION_LINKS = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About Us' },
  { to: '/academics', label: 'Academics' },
  { to: '/admissions', label: 'Admissions' },
  { to: '/faculty', label: 'Faculty' },
];

const CAMPUS_FOOTER_LINKS = [
  { to: '/facilities', label: 'Facilities' },
  { to: '/gallery', label: 'Photo Gallery' },
  { to: '/notices', label: 'Notices & Announcements' },
  { to: '/achievements', label: 'Achievements' },
  { to: '/contact', label: 'Contact Us' },
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t-4 border-gold-500 bg-navy-950 text-slate-300">
      <div className="container-page py-12 lg:py-14">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Column 1: Identity */}
          <div className="space-y-4">
            <Link to="/" className="inline-flex items-center gap-3">
              <div className="rounded-lg bg-white p-1.5 shadow-sm">
                <img
                  src={COLLEGE.logo}
                  alt="H.M.A. Inter College emblem"
                  className="h-12 w-auto object-contain"
                  loading="lazy"
                />
              </div>
              <div>
                <div className="font-heading text-base font-bold text-white">
                  {COLLEGE.displayName}
                </div>
                <div className="font-hindi text-xs text-gold-300">{COLLEGE.nameHindi}</div>
                <div className="text-[11px] text-slate-400">{COLLEGE.subtitle}</div>
              </div>
            </Link>
            <p className="text-sm leading-relaxed text-slate-300">
              A co-educational institution established in {COLLEGE.establishedYear} in{' '}
              {COLLEGE.address}, offering {COLLEGE.classesRange} under the {COLLEGE.boardShort}{' '}
              framework.
            </p>
            <div className="rounded-lg border border-navy-800 bg-navy-900/80 px-3.5 py-2.5">
              <p className="font-hindi text-sm font-semibold text-gold-300">
                {COLLEGE.emblemMotto}
              </p>
              <p className="mt-0.5 text-xs text-slate-400">{COLLEGE.emblemMottoMeaning}</p>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h2 className="font-heading text-sm font-semibold uppercase tracking-wider text-white">
              Institution
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              {INSTITUTION_LINKS.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="transition-colors hover:text-gold-300"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Campus & Resources */}
          <div>
            <h2 className="font-heading text-sm font-semibold uppercase tracking-wider text-white">
              Campus & Updates
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              {CAMPUS_FOOTER_LINKS.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="transition-colors hover:text-gold-300"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Verified Contact Info */}
          <div>
            <h2 className="font-heading text-sm font-semibold uppercase tracking-wider text-white">
              Contact Information
            </h2>
            <ul className="mt-4 space-y-3 text-sm">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold-400" aria-hidden="true" />
                <span>{COLLEGE.address}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-gold-400" aria-hidden="true" />
                <a
                  href={COLLEGE.contact.phoneHref}
                  className="font-medium text-white transition-colors hover:text-gold-300"
                >
                  {COLLEGE.contact.phoneDisplay}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-gold-400" aria-hidden="true" />
                <span className="text-slate-400">
                  {COLLEGE.contact.email || COLLEGE.contact.emailPlaceholder}
                </span>
              </li>
              <li className="pt-1">
                <a
                  href={COLLEGE.contact.mapExternalUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-gold-300 transition-colors hover:text-gold-200"
                >
                  View Harraiya on Google Maps
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom strip */}
        <div className="mt-10 flex flex-col gap-3 border-t border-navy-800 pt-6 text-xs text-slate-400 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {COLLEGE.name}, {COLLEGE.locationShort}, {COLLEGE.state}. All rights
            reserved.
          </p>
          <p className="font-hindi text-slate-300">
            योग्य शिक्षक! • उत्तम शिक्षा! • स्वर्णिम भविष्य!
          </p>
        </div>
      </div>
    </footer>
  );
}
