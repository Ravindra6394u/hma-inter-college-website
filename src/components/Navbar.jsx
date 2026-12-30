import React, { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { ChevronDown, MapPin, Menu, Phone, X } from 'lucide-react';
import { COLLEGE } from '../data/college.js';

const PRIMARY_LINKS = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/academics', label: 'Academics' },
  { to: '/admissions', label: 'Admissions' },
];

const CAMPUS_LINKS = [
  { to: '/faculty', label: 'Faculty', desc: 'Leadership & teaching staff directory' },
  { to: '/facilities', label: 'Facilities', desc: 'Classrooms, labs, library & campus' },
  { to: '/gallery', label: 'Gallery', desc: 'Campus & event photo gallery' },
  { to: '/achievements', label: 'Achievements', desc: 'Results, awards & recognitions' },
];

const TRAILING_LINKS = [
  { to: '/notices', label: 'Notices' },
  { to: '/contact', label: 'Contact' },
];

const ALL_MOBILE_LINKS = [
  ...PRIMARY_LINKS,
  ...CAMPUS_LINKS.map(({ to, label }) => ({ to, label })),
  ...TRAILING_LINKS,
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [campusOpen, setCampusOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const dropdownRef = useRef(null);
  const location = useLocation();

  const isCampusActive = CAMPUS_LINKS.some((link) => location.pathname === link.to);

  useEffect(() => {
    setMobileOpen(false);
    setCampusOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setCampusOpen(false);
      }
    };
    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        setCampusOpen(false);
        setMobileOpen(false);
      }
    };
    document.addEventListener('mousedown', onClickOutside);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('mousedown', onClickOutside);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, []);

  const navLinkClass = ({ isActive }) =>
    `relative px-3 py-2 text-sm font-medium rounded-lg transition-colors duration-200 ${
      isActive
        ? 'text-navy-900 bg-navy-50'
        : 'text-slate-700 hover:text-navy-900 hover:bg-slate-100/80'
    }`;

  return (
    <header className="sticky top-0 z-50 w-full">
      {/* Top utility bar */}
      <div className="bg-navy-950 text-slate-200">
        <div className="container-page flex flex-wrap items-center justify-between gap-2 py-1.5 text-xs">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
            <span className="inline-flex items-center gap-1.5 font-medium text-gold-300">
              <MapPin className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              {COLLEGE.locationShort}, {COLLEGE.state}
            </span>
            <span className="hidden text-slate-500 sm:inline" aria-hidden="true">
              |
            </span>
            <span className="hidden text-slate-300 sm:inline">
              {COLLEGE.boardShort} • Est. {COLLEGE.establishedYear} • {COLLEGE.classesRange}
            </span>
          </div>
          <div className="flex items-center gap-4">
            <span className="hidden font-hindi text-gold-200 lg:inline">
              योग्य शिक्षक! • उत्तम शिक्षा! • स्वर्णिम भविष्य!
            </span>
            <a
              href={COLLEGE.contact.phoneHref}
              className="inline-flex items-center gap-1.5 font-semibold text-white transition-colors hover:text-gold-300"
            >
              <Phone className="h-3.5 w-3.5 shrink-0 text-gold-400" aria-hidden="true" />
              <span>{COLLEGE.contact.phoneDisplay}</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main navigation bar */}
      <nav
        aria-label="Primary navigation"
        className={`border-b bg-white/95 backdrop-blur transition-shadow duration-200 ${
          scrolled ? 'border-slate-200 shadow-header' : 'border-slate-200/80'
        }`}
      >
        <div className="container-page flex h-20 items-center justify-between gap-4">
          {/* Brand lockup with actual college logo */}
          <Link
            to="/"
            className="flex min-w-0 items-center gap-3 rounded-lg py-1 focus-visible:ring-offset-0"
          >
            <img
              src={COLLEGE.logo}
              alt="H.M.A. Inter College official emblem logo"
              className="h-12 w-auto shrink-0 object-contain sm:h-14"
              width="68"
              height="50"
            />
            <div className="min-w-0">
              <div className="truncate font-heading text-sm font-bold tracking-tight text-navy-900 sm:text-base lg:text-lg">
                {COLLEGE.name}
              </div>
              <div className="truncate font-hindi text-[11px] font-medium text-maroon-700 sm:text-xs">
                {COLLEGE.nameHindi}{' '}
                <span className="hidden text-slate-500 sm:inline">• {COLLEGE.subtitleHindi}</span>
              </div>
            </div>
          </Link>

          {/* Desktop navigation */}
          <div className="hidden items-center gap-1 lg:flex">
            {PRIMARY_LINKS.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.to === '/'}
                className={navLinkClass}
              >
                {link.label}
              </NavLink>
            ))}

            {/* Campus dropdown */}
            <div
              className="relative"
              ref={dropdownRef}
              onMouseEnter={() => setCampusOpen(true)}
              onMouseLeave={() => setCampusOpen(false)}
            >
              <button
                type="button"
                aria-expanded={campusOpen}
                aria-haspopup="menu"
                onClick={() => setCampusOpen((prev) => !prev)}
                className={`inline-flex items-center gap-1 rounded-lg px-3 py-2 text-sm font-medium transition-colors duration-200 ${
                  isCampusActive || campusOpen
                    ? 'bg-navy-50 text-navy-900'
                    : 'text-slate-700 hover:bg-slate-100/80 hover:text-navy-900'
                }`}
              >
                <span>Campus</span>
                <ChevronDown
                  className={`h-4 w-4 transition-transform duration-200 ${
                    campusOpen ? 'rotate-180' : ''
                  }`}
                  aria-hidden="true"
                />
              </button>

              {campusOpen && (
                <div
                  role="menu"
                  className="absolute left-0 top-full w-64 pt-2 animate-fade-in"
                >
                  <div className="overflow-hidden rounded-xl border border-slate-200 bg-white p-1.5 shadow-card-hover">
                    {CAMPUS_LINKS.map((item) => (
                      <NavLink
                        key={item.to}
                        to={item.to}
                        role="menuitem"
                        className={({ isActive }) =>
                          `block rounded-lg px-3 py-2.5 transition-colors ${
                            isActive
                              ? 'bg-navy-50 text-navy-900'
                              : 'text-slate-700 hover:bg-slate-50 hover:text-navy-900'
                          }`
                        }
                      >
                        <div className="text-sm font-semibold">{item.label}</div>
                        <div className="text-xs text-slate-500">{item.desc}</div>
                      </NavLink>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {TRAILING_LINKS.map((link) => (
              <NavLink key={link.to} to={link.to} className={navLinkClass}>
                {link.label}
              </NavLink>
            ))}

            <a
              href={COLLEGE.contact.phoneHref}
              className="ml-2 inline-flex items-center gap-1.5 rounded-lg bg-gold-500 px-3.5 py-2 text-xs font-bold text-navy-950 shadow-sm transition-colors hover:bg-gold-400"
            >
              <Phone className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Call Office</span>
            </a>
          </div>

          {/* Mobile menu toggle */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-menu"
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 text-navy-900 transition-colors hover:bg-navy-50 lg:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        {/* Mobile slide-down menu */}
        {mobileOpen && (
          <div
            id="mobile-nav-menu"
            className="border-t border-slate-200 bg-white lg:hidden animate-fade-in"
          >
            <div className="container-page py-4">
              <div className="grid grid-cols-1 gap-1 sm:grid-cols-2">
                {ALL_MOBILE_LINKS.map((link) => (
                  <NavLink
                    key={link.to}
                    to={link.to}
                    end={link.to === '/'}
                    className={({ isActive }) =>
                      `rounded-lg px-3.5 py-2.5 text-sm font-medium transition-colors ${
                        isActive
                          ? 'bg-navy-900 text-white'
                          : 'text-slate-700 hover:bg-navy-50 hover:text-navy-900'
                      }`
                    }
                  >
                    {link.label}
                  </NavLink>
                ))}
              </div>
              <div className="mt-4 flex flex-col gap-2 border-t border-slate-100 pt-4 sm:flex-row sm:items-center sm:justify-between">
                <span className="font-hindi text-xs font-medium text-navy-800">
                  {COLLEGE.emblemMotto} — {COLLEGE.emblemMottoMeaning}
                </span>
                <a href={COLLEGE.contact.phoneHref} className="btn-accent text-xs">
                  <Phone className="h-4 w-4" aria-hidden="true" />
                  Call {COLLEGE.contact.phoneDisplay}
                </a>
              </div>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}
