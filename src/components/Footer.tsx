import React from 'react';
import { ArrowRight, ArrowUpRight, Instagram, Mail, MessageCircle } from 'lucide-react';
import { BRAND, CONTACTS } from '../data/siteContent';
import BrandLogo from './BrandLogo';

const FOOTER_NAV_LINKS = [
  { label: 'Beranda', href: '#home' },
  { label: 'Layanan', href: '#services' },
  { label: 'Cara Kerja', href: '#how-it-works' },
  { label: 'Testimoni', href: '#testimonials' },
  { label: 'FAQ', href: '#faq' },
] as const;

const FOOTER_SERVICES = [
  'Makalah & Artikel',
  'Laporan Magang',
  'PowerPoint',
  'Cisco Packet Tracer',
  'Desain',
  'Cek Turnitin',
] as const;

const Footer: React.FC = () => {
  return (
    <footer className="relative overflow-x-clip bg-white pb-8 pt-6 text-slate-900 sm:pb-10 sm:pt-10 lg:pb-12 lg:pt-12">
      <div className="mx-auto max-w-7xl px-3 sm:px-6 lg:px-8">
        {/* Main Editorial Rounded Canvas */}
        <div className="relative overflow-clip rounded-[28px] border border-slate-200/80 bg-gradient-to-b from-[#F6F8FC] via-[#F3F6FD] to-[#EEF3FC] shadow-[0_24px_60px_-32px_rgba(15,23,42,0.12)] sm:rounded-[40px] lg:rounded-[52px]">
          {/* Subtle Ambient Editorial Wash */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-blue-100/45 blur-3xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-20 left-1/4 h-72 w-96 rounded-full bg-indigo-100/35 blur-3xl"
          />

          {/* Upper Editorial Navigation & Brand Grid */}
          <div className="relative z-10 px-6 pt-10 sm:px-10 sm:pt-14 lg:px-14 lg:pt-16 xl:px-16 xl:pt-20">
            <div className="grid grid-cols-1 gap-y-10 sm:grid-cols-2 sm:gap-x-10 lg:grid-cols-[1.35fr_0.72fr_0.93fr_1.2fr] lg:gap-x-7 xl:gap-x-10">
              {/* Column 1: Brand Statement */}
              <div className="sm:col-span-2 lg:col-span-1">
                <a
                  href="#home"
                  className="group inline-flex items-center rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 focus-visible:ring-offset-[#F6F8FC]"
                  aria-label={`${BRAND.name} - Kembali ke beranda`}
                >
                  <BrandLogo variant="horizontal" theme="light" size="md" />
                </a>

                <p className="mt-5 max-w-[310px] text-[15px] font-medium leading-[1.65] text-slate-700 sm:text-base">
                  Solusi tugas akademik, desain, dan kebutuhan digital yang cepat, profesional,
                  dan terpercaya.
                </p>

                <p className="mt-3 text-xs font-medium tracking-wide text-slate-400">
                  {BRAND.tagline}
                </p>
              </div>

              {/* Column 2: Navigasi */}
              <div>
                <h3 className="font-display text-sm font-semibold tracking-tight text-slate-900">
                  Navigasi
                </h3>
                <ul className="mt-4 space-y-2.5 text-sm">
                  {FOOTER_NAV_LINKS.map((link) => (
                    <li key={link.href}>
                      <a
                        href={link.href}
                        className="footer-editorial-link focus-visible:outline-none"
                      >
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Column 3: Layanan */}
              <div>
                <h3 className="font-display text-sm font-semibold tracking-tight text-slate-900">
                  Layanan
                </h3>
                <ul className="mt-4 space-y-2.5 text-sm">
                  {FOOTER_SERVICES.map((serviceName) => (
                    <li key={serviceName}>
                      <a
                        href="#services"
                        className="footer-editorial-link focus-visible:outline-none"
                      >
                        {serviceName}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Column 4: Hubungi Kami & Editorial CTA */}
              <div className="sm:col-span-2 lg:col-span-1">
                <h3 className="font-display text-sm font-semibold tracking-tight text-slate-900">
                  Hubungi Kami
                </h3>

                {/* Primary Editorial Action CTA */}
                <div className="mt-4">
                  <a
                    href={CONTACTS.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center gap-3 rounded-full bg-gradient-to-r from-blue-600 to-indigo-600 px-5 py-2.5 text-sm font-semibold text-white shadow-[0_10px_24px_-8px_rgba(37,99,235,0.45)] transition-all duration-200 ease-out hover:translate-x-1 hover:from-blue-700 hover:to-indigo-700 hover:shadow-[0_14px_28px_-8px_rgba(37,99,235,0.58)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 focus-visible:ring-offset-[#F6F8FC]"
                  >
                    <span>Order Sekarang</span>
                    <ArrowRight
                      className="h-4 w-4 transition-transform duration-200 ease-out group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </a>
                  <p className="mt-2.5 text-xs text-slate-500">
                    Respon cepat &amp; konsultasi gratis via WhatsApp
                  </p>
                </div>

                {/* Hairline Divider + Existing Contact Channels */}
                <ul className="mt-5 space-y-2.5 border-t border-slate-200/80 pt-4 text-[13.5px]">
                  <li>
                    <a
                      href={CONTACTS.whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group inline-flex max-w-full items-center gap-2 text-slate-600 transition-colors duration-200 hover:text-blue-600 focus-visible:outline-none focus-visible:text-blue-600"
                    >
                      <MessageCircle
                        className="h-4 w-4 shrink-0 text-blue-600/80 transition-colors duration-200 group-hover:text-blue-600"
                        aria-hidden="true"
                      />
                      <span className="font-medium">{CONTACTS.whatsappDisplay}</span>
                      <ArrowUpRight
                        className="h-3.5 w-3.5 shrink-0 text-slate-400 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-blue-600"
                        aria-hidden="true"
                      />
                    </a>
                  </li>

                  <li>
                    <a
                      href={CONTACTS.emailUrl}
                      className="group inline-flex max-w-full items-center gap-2 text-slate-600 transition-colors duration-200 hover:text-blue-600 focus-visible:outline-none focus-visible:text-blue-600"
                    >
                      <Mail
                        className="h-4 w-4 shrink-0 text-blue-600/80 transition-colors duration-200 group-hover:text-blue-600"
                        aria-hidden="true"
                      />
                      <span className="truncate font-medium">{CONTACTS.email}</span>
                    </a>
                  </li>

                  <li>
                    <a
                      href={CONTACTS.instagramUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group inline-flex max-w-full items-center gap-2 text-slate-600 transition-colors duration-200 hover:text-blue-600 focus-visible:outline-none focus-visible:text-blue-600"
                    >
                      <Instagram
                        className="h-4 w-4 shrink-0 text-blue-600/80 transition-colors duration-200 group-hover:text-blue-600"
                        aria-hidden="true"
                      />
                      <span className="font-medium">{CONTACTS.instagramHandle}</span>
                      <ArrowUpRight
                        className="h-3.5 w-3.5 shrink-0 text-slate-400 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-blue-600"
                        aria-hidden="true"
                      />
                    </a>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          {/* Monumental Oversized Editorial Wordmark (Intentionally Bleeds Bottom Edge) */}
          <div
            aria-hidden="true"
            className="pointer-events-none relative z-10 mt-12 flex w-full select-none justify-center sm:mt-16 lg:mt-24"
          >
            <p className="footer-giant-wordmark -mb-[0.17em] whitespace-nowrap font-display font-extrabold sm:-mb-[0.18em] lg:-mb-[0.19em]">
              <span className="bg-gradient-to-b from-navy-950 via-[#0F1F4B] to-[#172B66] bg-clip-text text-transparent">
                JokiTugas
              </span>
              <span className="bg-gradient-to-b from-blue-600 via-blue-600 to-indigo-600 bg-clip-text text-transparent">
                .plg
              </span>
            </p>
          </div>
        </div>

        {/* Minimal Bottom Legal & Copyright Strip */}
        <div className="mt-6 flex flex-col items-center justify-between gap-3 px-2 text-center sm:mt-7 sm:flex-row sm:px-4 sm:text-left">
          <p className="text-xs font-medium text-slate-500">
            © 2026 {BRAND.name}. All rights reserved.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs font-medium text-slate-500">
            <a
              href="#faq"
              className="footer-editorial-link !text-slate-500 hover:!text-blue-600 focus-visible:outline-none"
            >
              Privasi &amp; Keamanan
            </a>
            <a
              href="#faq"
              className="footer-editorial-link !text-slate-500 hover:!text-blue-600 focus-visible:outline-none"
            >
              Ketentuan Layanan
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
