import React from 'react';
import { ArrowRight } from 'lucide-react';
import Reveal from './Reveal';

const SparkleStarIcon: React.FC<{ className?: string }> = ({ className = 'h-3.5 w-3.5' }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
    <path d="M12 2L14.6 9.4L22 12L14.6 14.6L12 22L9.4 14.6L2 12L9.4 9.4L12 2Z" />
  </svg>
);

const AcademicCapIcon: React.FC<{ className?: string }> = ({ className = 'h-7 w-7' }) => (
  <svg viewBox="0 0 40 40" fill="none" className={className} aria-hidden="true">
    <defs>
      <linearGradient id="cap-top" x1="6" y1="10" x2="34" y2="24" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#60A5FA" />
        <stop offset="55%" stopColor="#2563EB" />
        <stop offset="100%" stopColor="#1D4ED8" />
      </linearGradient>
      <linearGradient id="cap-base" x1="12" y1="20" x2="28" y2="31" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#1D4ED8" />
        <stop offset="100%" stopColor="#1E3A8A" />
      </linearGradient>
    </defs>
    <path
      d="M11 20.5V27.2C11 29.1 15.1 31.5 20 31.5C24.9 31.5 29 29.1 29 27.2V20.5L20 25L11 20.5Z"
      fill="url(#cap-base)"
    />
    <path
      d="M20 9L5.5 16.2C4.8 16.55 4.8 17.45 5.5 17.8L20 25L34.5 17.8C35.2 17.45 35.2 16.55 34.5 16.2L20 9Z"
      fill="url(#cap-top)"
    />
    <path
      d="M20 16.6L30.5 21.5V28.5"
      stroke="#F59E0B"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <circle cx="30.5" cy="29.8" r="2.2" fill="#FBBF24" />
  </svg>
);

const PrivacyShieldIcon: React.FC<{ className?: string }> = ({ className = 'h-7 w-7' }) => (
  <svg viewBox="0 0 40 40" fill="none" className={className} aria-hidden="true">
    <defs>
      <linearGradient id="shield-fill" x1="8" y1="6" x2="32" y2="34" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#60A5FA" />
        <stop offset="55%" stopColor="#2563EB" />
        <stop offset="100%" stopColor="#1D4ED8" />
      </linearGradient>
    </defs>
    <path
      d="M20 6L9 10.6V19.4C9 26.8 13.7 32.5 20 34.5C26.3 32.5 31 26.8 31 19.4V10.6L20 6Z"
      fill="url(#shield-fill)"
    />
    <path
      d="M15.2 20.1L18.5 23.4L25.2 16.6"
      stroke="#FFFFFF"
      strokeWidth="2.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const RevisionRefreshIcon: React.FC<{ className?: string }> = ({ className = 'h-7 w-7' }) => (
  <svg viewBox="0 0 40 40" fill="none" className={className} aria-hidden="true">
    <defs>
      <linearGradient id="rev-stroke" x1="8" y1="8" x2="32" y2="32" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#3B82F6" />
        <stop offset="100%" stopColor="#1D4ED8" />
      </linearGradient>
    </defs>
    <path
      d="M29.6 15.2C27.8 11.5 24.2 9 20 9C14.8 9 10.4 12.6 9.3 17.5"
      stroke="url(#rev-stroke)"
      strokeWidth="3"
      strokeLinecap="round"
    />
    <path
      d="M25.6 15.6H30.5V10.6"
      stroke="url(#rev-stroke)"
      strokeWidth="3"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M10.4 24.8C12.2 28.5 15.8 31 20 31C25.2 31 29.6 27.4 30.7 22.5"
      stroke="url(#rev-stroke)"
      strokeWidth="3"
      strokeLinecap="round"
    />
    <path
      d="M14.4 24.4H9.5V29.4"
      stroke="url(#rev-stroke)"
      strokeWidth="3"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const FlexibleWalletIcon: React.FC<{ className?: string }> = ({ className = 'h-7 w-7' }) => (
  <svg viewBox="0 0 40 40" fill="none" className={className} aria-hidden="true">
    <defs>
      <linearGradient id="wallet-body" x1="7" y1="12" x2="33" y2="32" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#60A5FA" />
        <stop offset="52%" stopColor="#2563EB" />
        <stop offset="100%" stopColor="#1D4ED8" />
      </linearGradient>
    </defs>
    {/* Subtle Accent Card Peeking from Wallet Top */}
    <rect x="11" y="9" width="18" height="8" rx="3" fill="#FBBF24" />
    {/* Main Wallet Body */}
    <rect x="7" y="13" width="26" height="19" rx="5.5" fill="url(#wallet-body)" />
    {/* Wallet Clasp */}
    <rect x="24" y="19.5" width="9.5" height="6.2" rx="3.1" fill="#DBEAFE" />
    <circle cx="27.2" cy="22.6" r="1.4" fill="#1D4ED8" />
  </svg>
);

const AboutUs: React.FC = () => {
  return (
    <section
      id="about"
      className="relative overflow-x-clip bg-gradient-to-b from-white via-[#F6F9FF] to-surface py-16 sm:py-24 lg:py-28"
    >
      {/* Atmospheric Floating Orbs & Subtle Architectural Accents */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="animate-about-orb-slow absolute -right-24 -top-12 h-72 w-72 rounded-full bg-gradient-to-br from-blue-200/55 via-sky-200/35 to-transparent blur-2xl sm:h-96 sm:w-96" />
        <div className="animate-about-orb-reverse absolute -bottom-24 -left-20 h-72 w-72 rounded-full bg-gradient-to-tr from-blue-300/30 via-indigo-200/25 to-transparent blur-3xl sm:h-96 sm:w-96" />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-3.5 sm:px-6 lg:px-8">
        {/* Centered Editorial Header */}
        <Reveal>
          <div className="mx-auto max-w-3xl text-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-blue-200/80 bg-white/90 px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.13em] text-blue-700 shadow-[0_8px_22px_-10px_rgba(37,99,235,0.3)] backdrop-blur-md">
              <SparkleStarIcon className="h-3.5 w-3.5 text-blue-600" />
              <span>KENAPA MEMILIH KAMI</span>
            </span>

            <h2 className="heading-about mt-4 font-display font-extrabold text-navy-950 sm:mt-5">
              Tentang{' '}
              <span className="bg-gradient-to-r from-blue-600 via-blue-600 to-indigo-600 bg-clip-text text-transparent">
                JokiTugas.plg
              </span>
            </h2>

            <p className="mx-auto mt-4 max-w-2xl text-[14.5px] leading-[1.7] text-slate-600 sm:mt-5 sm:text-base lg:text-[17px]">
              Kami adalah platform terpercaya yang menyediakan layanan bantuan tugas akademik
              untuk mahasiswa dan pelajar di seluruh Indonesia. Dengan tim profesional dan
              pengalaman bertahun-tahun, kami berkomitmen memberikan hasil terbaik.
            </p>
          </div>
        </Reveal>

        {/* Interactive Asymmetric Bento Showcase (2x2 Compact on Mobile, 7/5 & 5/7 on Tablet/Desktop) */}
        <div className="relative mx-auto mt-9 max-w-5xl sm:mt-14 lg:mt-16">
          {/* Delicate Background Orbit Curve, Sparkle Star & Floating Marble Sphere */}
          <svg
            aria-hidden="true"
            viewBox="0 0 960 540"
            fill="none"
            className="pointer-events-none absolute -inset-x-6 -inset-y-6 hidden h-[calc(100%+3rem)] w-[calc(100%+3rem)] md:block"
          >
            <path
              d="M70 430C15 260 220 95 565 110C820 121 940 24 900 175"
              stroke="url(#about-orbit-grad)"
              strokeWidth="1.5"
              strokeLinecap="round"
            />
            <defs>
              <linearGradient
                id="about-orbit-grad"
                x1="70"
                y1="430"
                x2="900"
                y2="80"
                gradientUnits="userSpaceOnUse"
              >
                <stop offset="0%" stopColor="#93C5FD" stopOpacity="0.18" />
                <stop offset="50%" stopColor="#3B82F6" stopOpacity="0.32" />
                <stop offset="100%" stopColor="#93C5FD" stopOpacity="0.12" />
              </linearGradient>
            </defs>
          </svg>

          <span
            aria-hidden="true"
            className="animate-about-sparkle pointer-events-none absolute -right-2 -top-4 z-20 hidden text-blue-600 drop-shadow-[0_4px_12px_rgba(37,99,235,0.4)] md:block lg:-right-5"
          >
            <SparkleStarIcon className="h-7 w-7" />
          </span>

          <span
            aria-hidden="true"
            className="animate-about-orb-slow pointer-events-none absolute -bottom-5 left-[41%] z-20 hidden h-6 w-6 rounded-full bg-gradient-to-br from-blue-300 via-blue-500 to-indigo-700 shadow-[0_10px_20px_-4px_rgba(37,99,235,0.5)] md:block"
          />

          <div className="relative z-10 grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-12 md:gap-5 lg:gap-6">
            {/* CARD 1 — FEATURED HIGHLIGHT: 15+ Layanan Akademik (Wide 7-col on Desktop) */}
            <Reveal delayMs={40} className="col-span-1 md:col-span-7">
              <a
                href="#services"
                aria-label="15+ Layanan Akademik - Lihat daftar layanan JokiTugas.plg"
                className="group relative flex h-full flex-col justify-between overflow-hidden rounded-[22px] border border-blue-300/45 bg-gradient-to-br from-[#3582FA] via-[#215AE9] to-[#163EC4] p-3.5 text-white shadow-[0_20px_46px_-16px_rgba(37,99,235,0.52)] transition-all duration-300 ease-out hover:-translate-y-1.5 hover:border-blue-200/80 hover:shadow-[0_28px_58px_-14px_rgba(37,99,235,0.65)] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 sm:rounded-[28px] sm:p-6 md:min-h-[268px] lg:rounded-[32px] lg:p-8"
              >
                {/* Layered Abstract Curved Waves inside Featured Card */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-14 -top-14 h-44 w-44 rounded-full bg-white/15 blur-2xl transition-transform duration-300 ease-out group-hover:-translate-x-2 group-hover:translate-y-2 sm:h-64 sm:w-64"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -bottom-20 -right-10 h-48 w-56 rounded-[48%] bg-indigo-950/25 transition-transform duration-300 ease-out group-hover:scale-105 sm:h-64 sm:w-72"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-transparent via-white/0 to-white/15 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                />

                {/* Top Row: Glossy 3D-Style Icon Tile + Kinetic Highlight Rays */}
                <div className="relative z-10 flex items-start justify-between gap-2">
                  <div className="relative flex items-center gap-2 sm:gap-2.5">
                    <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-white/80 bg-gradient-to-br from-white via-[#F7FAFF] to-[#E8F1FF] shadow-[0_10px_22px_-6px_rgba(12,32,102,0.34)] transition-transform duration-300 ease-out group-hover:-rotate-6 group-hover:scale-105 sm:h-14 sm:w-14 sm:rounded-[18px]">
                      <AcademicCapIcon className="h-6 w-6 sm:h-8 sm:w-8" />
                    </div>
                    <svg
                      viewBox="0 0 28 28"
                      fill="none"
                      aria-hidden="true"
                      className="h-5 w-5 text-white/85 transition-transform duration-300 ease-out group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:rotate-6 sm:h-7 sm:w-7"
                    >
                      <path
                        d="M5 9L11 4M7 16L17 13M8 22L16 23"
                        stroke="currentColor"
                        strokeWidth="2.4"
                        strokeLinecap="round"
                      />
                    </svg>
                  </div>

                  <span className="hidden rounded-full border border-white/25 bg-white/15 px-3 py-1 text-[11px] font-semibold tracking-wide text-blue-50 backdrop-blur-sm sm:inline-flex">
                    Terlengkap
                  </span>
                </div>

                {/* Middle Copy */}
                <div className="relative z-10 mt-4 sm:mt-6">
                  <p className="about-stat-value font-display font-extrabold text-white">15+</p>
                  <h3 className="mt-1 font-display text-[13px] font-bold leading-snug text-white sm:mt-1.5 sm:text-lg lg:text-[21px]">
                    Layanan Akademik
                  </h3>
                  <p className="mt-1 text-[11px] leading-[1.5] text-blue-100/95 sm:mt-1.5 sm:text-sm lg:max-w-md lg:text-[15px]">
                    Makalah, Coding, PPT, Cisco hingga Turnitin
                  </p>
                </div>

                {/* Bottom-Right Pill Arrow */}
                <div className="relative z-10 mt-3.5 flex justify-end sm:mt-5">
                  <span
                    aria-hidden="true"
                    className="inline-flex h-8 w-11 items-center justify-center rounded-full bg-white text-blue-600 shadow-[0_8px_18px_-6px_rgba(10,25,80,0.35)] transition-all duration-300 ease-out group-hover:scale-105 group-hover:shadow-lg sm:h-10 sm:w-14"
                  >
                    <ArrowRight className="h-4 w-4 transition-transform duration-300 ease-out group-hover:translate-x-1 sm:h-[18px] sm:w-[18px]" />
                  </span>
                </div>
              </a>
            </Reveal>

            {/* CARD 2 — 100% Privasi Terjaga (Compact 5-col on Desktop) */}
            <Reveal delayMs={100} className="col-span-1 md:col-span-5">
              <a
                href="#faq"
                aria-label="100% Privasi Terjaga - Pelajari keamanan data di FAQ"
                className="group relative flex h-full flex-col justify-between overflow-hidden rounded-[22px] border border-slate-200/85 bg-gradient-to-br from-white via-[#FAFCFF] to-[#EEF4FF]/85 p-3.5 shadow-[0_14px_34px_-16px_rgba(15,23,42,0.09),0_2px_8px_-2px_rgba(37,99,235,0.05)] backdrop-blur-md transition-all duration-300 ease-out hover:-translate-y-1.5 hover:border-blue-300/90 hover:shadow-[0_24px_48px_-16px_rgba(37,99,235,0.22)] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 sm:rounded-[28px] sm:p-6 md:min-h-[268px] lg:rounded-[32px] lg:p-7"
              >
                {/* Decorative Soft Aura */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full bg-blue-100/55 blur-2xl transition-transform duration-300 ease-out group-hover:translate-x-1.5 group-hover:translate-y-1.5 sm:h-44 sm:w-44"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-br from-blue-50/0 via-transparent to-blue-100/35 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                />

                {/* Top Icon Squircle */}
                <div className="relative z-10 flex items-center justify-between">
                  <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-blue-100/90 bg-gradient-to-br from-white via-[#F6FAFF] to-[#E6F0FF] shadow-[0_8px_20px_-8px_rgba(37,99,235,0.28)] transition-transform duration-300 ease-out group-hover:rotate-6 group-hover:scale-105 sm:h-14 sm:w-14 sm:rounded-[18px]">
                    <PrivacyShieldIcon className="h-6 w-6 sm:h-8 sm:w-8" />
                  </div>
                </div>

                {/* Middle Copy */}
                <div className="relative z-10 mt-4 sm:mt-6">
                  <p className="about-stat-value bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text font-display font-extrabold text-transparent">
                    100%
                  </p>
                  <h3 className="mt-1 font-display text-[13px] font-bold leading-snug text-navy-950 sm:mt-1.5 sm:text-lg lg:text-xl">
                    Privasi Terjaga
                  </h3>
                  <p className="mt-1 text-[11px] leading-[1.5] text-slate-600 sm:mt-1.5 sm:text-sm">
                    Identitas &amp; file tugas aman sepenuhnya
                  </p>
                </div>

                {/* Bottom-Right Pill Arrow */}
                <div className="relative z-10 mt-3.5 flex justify-end sm:mt-5">
                  <span
                    aria-hidden="true"
                    className="inline-flex h-8 w-11 items-center justify-center rounded-full border border-blue-100 bg-blue-50/90 text-blue-600 transition-all duration-300 ease-out group-hover:border-blue-600 group-hover:bg-blue-600 group-hover:text-white group-hover:shadow-md sm:h-10 sm:w-12"
                  >
                    <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 ease-out group-hover:translate-x-1 sm:h-4 sm:w-4" />
                  </span>
                </div>
              </a>
            </Reveal>

            {/* CARD 3 — 2x Gratis Revisi (Compact 5-col on Desktop) */}
            <Reveal delayMs={150} className="col-span-1 md:col-span-5">
              <a
                href="#faq"
                aria-label="2x Gratis Revisi - Lihat ketentuan revisi gratis di FAQ"
                className="group relative flex h-full flex-col justify-between overflow-hidden rounded-[22px] border border-slate-200/85 bg-gradient-to-tr from-[#F2F7FF]/90 via-white to-white p-3.5 shadow-[0_14px_34px_-16px_rgba(15,23,42,0.09),0_2px_8px_-2px_rgba(37,99,235,0.05)] backdrop-blur-md transition-all duration-300 ease-out hover:-translate-y-1.5 hover:border-blue-300/90 hover:shadow-[0_24px_48px_-16px_rgba(37,99,235,0.22)] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 sm:rounded-[28px] sm:p-6 md:min-h-[260px] lg:rounded-[32px] lg:p-7"
              >
                {/* Decorative Soft Ring */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -bottom-12 -right-12 h-32 w-32 rounded-full border-[16px] border-blue-100/55 transition-transform duration-300 ease-out group-hover:scale-110 sm:h-44 sm:w-44 sm:border-[18px]"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-blue-100/30 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                />

                {/* Top Icon Squircle with Smooth Rotation Micro-Interaction */}
                <div className="relative z-10 flex items-center justify-between">
                  <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-blue-100/90 bg-gradient-to-br from-white via-[#F6FAFF] to-[#E6F0FF] shadow-[0_8px_20px_-8px_rgba(37,99,235,0.28)] transition-transform duration-300 ease-out group-hover:scale-105 sm:h-14 sm:w-14 sm:rounded-[18px]">
                    <RevisionRefreshIcon className="h-6 w-6 transition-transform duration-300 ease-out group-hover:rotate-45 sm:h-8 sm:w-8" />
                  </div>
                </div>

                {/* Middle Copy */}
                <div className="relative z-10 mt-4 sm:mt-6">
                  <p className="about-stat-value bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text font-display font-extrabold text-transparent">
                    2x
                  </p>
                  <h3 className="mt-1 font-display text-[13px] font-bold leading-snug text-navy-950 sm:mt-1.5 sm:text-lg lg:text-xl">
                    Gratis Revisi
                  </h3>
                  <p className="mt-1 text-[11px] leading-[1.5] text-slate-600 sm:mt-1.5 sm:text-sm">
                    Sesuai instruksi awal agar hasil maksimal
                  </p>
                </div>

                {/* Bottom-Right Pill Arrow */}
                <div className="relative z-10 mt-3.5 flex justify-end sm:mt-5">
                  <span
                    aria-hidden="true"
                    className="inline-flex h-8 w-11 items-center justify-center rounded-full border border-blue-100 bg-blue-50/90 text-blue-600 transition-all duration-300 ease-out group-hover:border-blue-600 group-hover:bg-blue-600 group-hover:text-white group-hover:shadow-md sm:h-10 sm:w-12"
                  >
                    <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 ease-out group-hover:translate-x-1 sm:h-4 sm:w-4" />
                  </span>
                </div>
              </a>
            </Reveal>

            {/* CARD 4 — DP 50% Pembayaran Fleksibel (Wide Elevated 7-col on Desktop) */}
            <Reveal delayMs={200} className="col-span-1 md:col-span-7">
              <a
                href="#how-it-works"
                aria-label="DP 50% Pembayaran Fleksibel - Lihat alur pemesanan dan pembayaran"
                className="group relative flex h-full flex-col justify-between overflow-hidden rounded-[22px] border border-blue-200/85 bg-gradient-to-br from-white via-[#F5F9FF] to-[#E6F0FF]/95 p-3.5 shadow-[0_18px_40px_-18px_rgba(37,99,235,0.2),0_4px_12px_-4px_rgba(15,23,42,0.06)] backdrop-blur-md transition-all duration-300 ease-out hover:-translate-y-1.5 hover:border-blue-400/90 hover:shadow-[0_26px_54px_-16px_rgba(37,99,235,0.3)] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 sm:rounded-[28px] sm:p-6 md:min-h-[260px] lg:rounded-[32px] lg:p-8"
              >
                {/* Layered Soft Glow & Bottom Rim Accent */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-12 -top-12 h-40 w-40 rounded-full bg-gradient-to-br from-blue-200/60 via-sky-100/40 to-transparent blur-2xl transition-transform duration-300 ease-out group-hover:-translate-x-1.5 group-hover:translate-y-1.5 sm:h-56 sm:w-56"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-1 bg-gradient-to-r from-blue-400/40 via-blue-600/70 to-indigo-500/40 opacity-75 transition-opacity duration-300 group-hover:opacity-100"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-br from-transparent via-blue-50/20 to-blue-100/45 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                />

                {/* Top Row: Wallet Squircle + Subtle Badge */}
                <div className="relative z-10 flex items-start justify-between gap-2">
                  <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-blue-100/90 bg-gradient-to-br from-white via-[#F6FAFF] to-[#E6F0FF] shadow-[0_8px_20px_-8px_rgba(37,99,235,0.28)] transition-transform duration-300 ease-out group-hover:-rotate-6 group-hover:scale-105 sm:h-14 sm:w-14 sm:rounded-[18px]">
                    <FlexibleWalletIcon className="h-6 w-6 sm:h-8 sm:w-8" />
                  </div>

                  <span className="hidden rounded-full border border-blue-200/80 bg-white/85 px-3 py-1 text-[11px] font-semibold text-blue-700 shadow-sm backdrop-blur-sm sm:inline-flex">
                    Aman &amp; Transparan
                  </span>
                </div>

                {/* Middle Copy */}
                <div className="relative z-10 mt-4 sm:mt-6">
                  <p className="about-stat-value whitespace-nowrap bg-gradient-to-r from-blue-600 via-blue-600 to-indigo-600 bg-clip-text font-display font-extrabold text-transparent">
                    DP 50%
                  </p>
                  <h3 className="mt-1 font-display text-[13px] font-bold leading-snug text-navy-950 sm:mt-1.5 sm:text-lg lg:text-[21px]">
                    Pembayaran Fleksibel
                  </h3>
                  <p className="mt-1 text-[11px] leading-[1.5] text-slate-600 sm:mt-1.5 sm:text-sm lg:max-w-md lg:text-[15px]">
                    Transfer bank, e-wallet, pelunasan saat selesai
                  </p>
                </div>

                {/* Bottom-Right Vibrant Royal Blue Pill Arrow */}
                <div className="relative z-10 mt-3.5 flex justify-end sm:mt-5">
                  <span
                    aria-hidden="true"
                    className="inline-flex h-8 w-11 items-center justify-center rounded-full bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-[0_8px_20px_-6px_rgba(37,99,235,0.52)] transition-all duration-300 ease-out group-hover:scale-105 group-hover:from-blue-700 group-hover:to-indigo-700 group-hover:shadow-[0_12px_24px_-6px_rgba(37,99,235,0.65)] sm:h-10 sm:w-14"
                  >
                    <ArrowRight className="h-4 w-4 transition-transform duration-300 ease-out group-hover:translate-x-1 sm:h-[18px] sm:w-[18px]" />
                  </span>
                </div>
              </a>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutUs;
