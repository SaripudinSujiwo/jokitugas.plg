import React from 'react';
import {
  ArrowRight,
  GraduationCap,
  Layers,
  MessageCircle,
  RefreshCw,
  ShieldCheck,
  Star,
  Zap,
} from 'lucide-react';
import { CONTACTS } from '../data/siteContent';

const HERO_VISUAL_SRC = `${import.meta.env.BASE_URL}images/hero-academic-studio.webp`;

const HERO_FLOATING_METRICS = [
  {
    id: 'services-count',
    value: '15+',
    label: 'Layanan Akademik',
    icon: GraduationCap,
    iconBox: 'bg-blue-50 text-blue-600 ring-1 ring-blue-100',
    desktopPos: 'lg:left-0 lg:top-1 xl:left-2 xl:top-2',
    floatClass: 'hero-float-a',
  },
  {
    id: 'privacy',
    value: '100%',
    label: 'Privasi Terjaga',
    icon: ShieldCheck,
    iconBox: 'bg-indigo-50 text-indigo-600 ring-1 ring-indigo-100',
    desktopPos: 'lg:right-0 lg:top-2 xl:right-2 xl:top-4',
    floatClass: 'hero-float-b',
  },
  {
    id: 'revision',
    value: '2×',
    label: 'Gratis Revisi',
    icon: RefreshCw,
    iconBox: 'bg-sky-50 text-blue-600 ring-1 ring-sky-100',
    desktopPos: 'lg:bottom-2 lg:left-1 xl:bottom-4 xl:left-4',
    floatClass: 'hero-float-c',
  },
  {
    id: 'response',
    value: '24/7',
    label: 'Respons Cepat',
    icon: Zap,
    iconBox: 'bg-emerald-50 text-emerald-600 ring-1 ring-emerald-100',
    desktopPos: 'lg:bottom-1 lg:right-0 xl:bottom-3 xl:right-3',
    floatClass: 'hero-float-d',
  },
] as const;

const SOCIAL_AVATARS = [
  { label: 'SP', bg: 'from-blue-600 to-blue-500' },
  { label: 'AR', bg: 'from-indigo-600 to-blue-600' },
  { label: 'IS', bg: 'from-sky-600 to-blue-600' },
  { label: '15+', bg: 'from-navy-900 to-slate-800' },
] as const;

const Hero: React.FC = () => {
  return (
    <section
      id="home"
      className="bg-hero-surface relative overflow-x-clip pb-14 pt-24 sm:pb-16 sm:pt-28 lg:pb-20 lg:pt-32"
    >
      {/* LAYER 1: Ambient Background Depth, Dot Grid, Grain & Soft Orbs */}
      <div
        aria-hidden="true"
        className="bg-dot-subtle pointer-events-none absolute inset-0 opacity-45 [mask-image:radial-gradient(ellipse_at_top,black_32%,transparent_76%)]"
      />
      <div
        aria-hidden="true"
        className="hero-grain pointer-events-none absolute inset-0 opacity-[0.025]"
      />
      <div
        aria-hidden="true"
        className="animate-about-orb-slow pointer-events-none absolute -right-24 top-10 h-80 w-80 rounded-full bg-blue-400/15 blur-3xl sm:h-[420px] sm:w-[420px]"
      />
      <div
        aria-hidden="true"
        className="animate-about-orb-reverse pointer-events-none absolute -left-24 top-36 h-72 w-72 rounded-full bg-indigo-400/10 blur-3xl sm:h-96 sm:w-96"
      />

      {/* Thin Decorative Editorial Curve on Background Edge */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1440 420"
        fill="none"
        preserveAspectRatio="none"
        className="pointer-events-none absolute inset-x-0 bottom-0 hidden h-56 w-full opacity-55 lg:block"
      >
        <path
          d="M-60 320C220 220 510 390 880 280C1140 202 1330 245 1510 175"
          stroke="url(#hero-bg-line)"
          strokeWidth="1.5"
        />
        <defs>
          <linearGradient id="hero-bg-line" x1="0" y1="300" x2="1440" y2="200" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#93C5FD" stopOpacity="0" />
            <stop offset="45%" stopColor="#3B82F6" stopOpacity="0.22" />
            <stop offset="100%" stopColor="#6366F1" stopOpacity="0" />
          </linearGradient>
        </defs>
      </svg>

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Asymmetric Hero Grid */}
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-6 xl:gap-10">
          {/* LEFT COLUMN — Badge, Editorial Headline, Subheadline, CTAs, Social Proof */}
          <div className="min-w-0 lg:col-span-6 xl:col-span-5">
            {/* Eyebrow Status Badge */}
            <div className="hero-enter-1">
              <span className="inline-flex max-w-full items-center gap-1.5 rounded-full border border-blue-200/80 bg-white/90 px-3 py-1.5 text-[10px] font-semibold leading-snug tracking-tight text-blue-700 shadow-[0_8px_24px_-12px_rgba(37,99,235,0.3)] backdrop-blur-md min-[360px]:gap-2 min-[360px]:text-[11px] sm:px-4 sm:text-xs">
                <span className="relative flex h-2 w-2 shrink-0">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
                </span>
                <span>Bantuan Tugas Akademik Cepat &amp; Terpercaya</span>
                <svg
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  aria-hidden="true"
                  className="hidden h-3.5 w-3.5 shrink-0 text-blue-500 min-[375px]:inline-block"
                >
                  <path d="M12 2L14.3 9.7L22 12L14.3 14.3L12 22L9.7 14.3L2 12L9.7 9.7L12 2Z" />
                </svg>
              </span>
            </div>

            {/* Editorial Focal Headline */}
            <div className="hero-enter-2 mt-5 sm:mt-6">
              <h1 className="heading-hero break-words font-display font-extrabold text-navy-950">
                <span className="block">Joki Tugas</span>
                <span className="block">
                  <span className="bg-gradient-to-r from-blue-600 via-[#225BE8] to-indigo-600 bg-clip-text text-transparent">
                    Cepat &amp;{' '}
                  </span>
                  <span className="relative inline-block">
                    <span className="bg-gradient-to-r from-[#225BE8] to-indigo-600 bg-clip-text text-transparent">
                      Profesional
                    </span>
                    {/* Precision Editorial Brush Underline hugging "Profesional" */}
                    <svg
                      aria-hidden="true"
                      viewBox="0 0 240 14"
                      fill="none"
                      preserveAspectRatio="none"
                      className="pointer-events-none absolute -bottom-1.5 inset-x-0 h-2.5 w-full text-blue-500/85 sm:-bottom-2 sm:h-3"
                    >
                      <path
                        d="M3 10C66 3.5 170 2.5 237 7.5"
                        stroke="currentColor"
                        strokeWidth="4.2"
                        strokeLinecap="round"
                      />
                    </svg>
                  </span>
                </span>
              </h1>
            </div>

            {/* Concise Persuasive Subheadline */}
            <p className="hero-enter-3 mt-5 max-w-[560px] text-[15px] leading-[1.7] text-slate-600 sm:mt-6 sm:text-base lg:text-[17px]">
              Makalah, Coding, PPT, Desain, dan berbagai kebutuhan akademik dikerjakan secara
              profesional, tepat waktu, dan sesuai instruksi.
            </p>

            {/* Dual CTA Group */}
            <div className="hero-enter-4 mt-7 flex flex-col gap-3 sm:mt-8 sm:flex-row sm:items-center sm:gap-3.5">
              <a
                href={CONTACTS.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex min-h-[50px] w-full items-center justify-center gap-2.5 rounded-full bg-gradient-to-r from-blue-600 via-[#2563EB] to-indigo-600 px-6 py-3.5 text-sm font-semibold text-white shadow-[0_14px_32px_-8px_rgba(37,99,235,0.5)] transition-all duration-200 ease-out hover:-translate-y-0.5 hover:from-blue-700 hover:to-indigo-700 hover:shadow-[0_18px_38px_-8px_rgba(37,99,235,0.62)] active:translate-y-0 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 sm:w-auto sm:whitespace-nowrap sm:px-7 sm:text-[15px]"
              >
                <MessageCircle className="h-[18px] w-[18px] shrink-0" aria-hidden="true" />
                <span>Order via WhatsApp</span>
                <ArrowRight
                  className="h-4 w-4 shrink-0 transition-transform duration-200 ease-out group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </a>

              <a
                href="#services"
                className="group inline-flex min-h-[50px] w-full items-center justify-center gap-2.5 rounded-full border border-slate-200/95 bg-white/95 px-6 py-3.5 text-sm font-semibold text-slate-700 shadow-[0_6px_18px_-10px_rgba(15,23,42,0.14)] backdrop-blur-sm transition-all duration-200 ease-out hover:-translate-y-0.5 hover:border-blue-300 hover:bg-blue-50/75 hover:text-blue-700 hover:shadow-[0_12px_26px_-12px_rgba(37,99,235,0.22)] active:translate-y-0 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 sm:w-auto sm:whitespace-nowrap sm:px-6 sm:text-[15px]"
              >
                <Layers
                  className="h-4 w-4 shrink-0 text-blue-600 transition-transform duration-200 ease-out group-hover:-rotate-6 group-hover:scale-110"
                  aria-hidden="true"
                />
                <span>Lihat Layanan</span>
              </a>
            </div>

            {/* Redesigned Social Proof Strip */}
            <div className="hero-enter-5 mt-7 flex flex-col items-start gap-3 sm:mt-8 min-[400px]:flex-row min-[400px]:items-center sm:gap-4">
              <div className="group/avatars flex shrink-0 -space-x-2.5" aria-hidden="true">
                {SOCIAL_AVATARS.map((avatar) => (
                  <span
                    key={avatar.label}
                    className={`inline-flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br ${avatar.bg} text-[11px] font-bold text-white shadow-sm ring-2 ring-white transition-transform duration-200 ease-out hover:z-10 hover:-translate-y-1 hover:scale-105`}
                  >
                    {avatar.label}
                  </span>
                ))}
              </div>

              <div className="min-w-0 flex-1 space-y-0.5">
                <div className="flex flex-wrap items-center gap-x-1.5 gap-y-0.5">
                  <div className="flex items-center gap-0.5" aria-label="Rating 5 dari 5 bintang">
                    {[...Array(5)].map((_, idx) => (
                      <Star
                        key={idx}
                        className="h-4 w-4 fill-amber-400 text-amber-400"
                        aria-hidden="true"
                      />
                    ))}
                  </div>
                  <span className="text-xs font-extrabold text-navy-950 sm:text-[13px]">5.0</span>
                  <span className="text-xs font-medium text-slate-500">Rating Kepuasan</span>
                </div>
                <p className="text-xs leading-relaxed text-slate-600 sm:text-[13px]">
                  Dipercaya mahasiswa dari berbagai kampus di seluruh Indonesia
                </p>
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN — 5-Layer 3D Academic Visual Composition + Floating Cards */}
          <div className="relative min-w-0 lg:col-span-6 xl:col-span-7">
            {/* Desktop/Mobile Layered Visual Stage */}
            <div className="relative mx-auto max-w-[540px] lg:max-w-none xl:px-8 xl:py-9">
              {/* LAYER 2: Sculptural Angled Royal-Blue Studio Backdrop + Kinetic Rays */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-6 inset-y-4 rounded-[34px] bg-gradient-to-br from-[#5B9BFF]/40 via-[#2563EB]/28 to-[#1D4ED8]/18 -rotate-3 blur-[1px] sm:inset-x-10 sm:inset-y-5 sm:rounded-[44px] xl:inset-x-14 xl:inset-y-11"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute left-1/2 top-1/2 h-[72%] w-[78%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-blue-500/20 blur-3xl"
              />

              {/* LAYER 5: Small Kinetic Rays & 4-Point Sparkles */}
              <svg
                aria-hidden="true"
                viewBox="0 0 40 36"
                fill="none"
                className="animate-about-sparkle pointer-events-none absolute left-1/2 top-0 z-20 hidden h-7 w-8 -translate-x-1/2 text-blue-600/85 xl:block"
              >
                <path
                  d="M8 28L3 18M20 22V6M32 28L37 18"
                  stroke="currentColor"
                  strokeWidth="3.2"
                  strokeLinecap="round"
                />
              </svg>
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                fill="currentColor"
                className="animate-about-sparkle pointer-events-none absolute -right-1 top-1/2 z-20 hidden h-5 w-5 text-blue-500/75 xl:block"
              >
                <path d="M12 2L14.2 9.8L22 12L14.2 14.2L12 22L9.8 14.2L2 12L9.8 9.8L12 2Z" />
              </svg>
              <span
                aria-hidden="true"
                className="animate-about-orb-slow pointer-events-none absolute bottom-10 left-1 z-20 hidden h-4 w-4 rounded-full bg-gradient-to-br from-sky-300 via-blue-500 to-indigo-600 shadow-[0_6px_14px_rgba(37,99,235,0.45)] xl:block"
              />

              {/* LAYER 3: Main 3D Academic Studio Composition (Transparent Alpha WebP) */}
              <div className="hero-visual-enter relative z-10 transition-transform duration-500 ease-out hover:scale-[1.015]">
                <img
                  src={HERO_VISUAL_SRC}
                  alt="Ilustrasi 3D ruang kerja akademik digital JokiTugas.plg dengan laptop, makalah, presentasi PPT, dan kode program"
                  width={1230}
                  height={960}
                  loading="eager"
                  decoding="async"
                  fetchPriority="high"
                  draggable={false}
                  className="mx-auto block h-auto w-full select-none object-contain drop-shadow-[0_24px_48px_rgba(15,35,96,0.12)]"
                />
              </div>

              {/* LAYER 4 (Desktop xl+): 4 Asymmetric Floating Glassmorphic UI Cards around Visual */}
              {HERO_FLOATING_METRICS.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.id}
                    className={`pointer-events-auto absolute z-20 hidden xl:block ${item.desktopPos} ${item.floatClass}`}
                  >
                    <div className="group flex items-center gap-3 rounded-2xl border border-white/95 bg-white/90 px-4 py-3 shadow-[0_16px_36px_-14px_rgba(15,34,96,0.18),0_2px_8px_-2px_rgba(37,99,235,0.08)] backdrop-blur-md transition-all duration-300 ease-out hover:-translate-y-1 hover:border-blue-200 hover:bg-white hover:shadow-[0_22px_44px_-14px_rgba(37,99,235,0.26)]">
                      <span
                        className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl transition-transform duration-200 ease-out group-hover:scale-105 ${item.iconBox}`}
                      >
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <div className="min-w-0 leading-tight">
                        <p className="font-display text-[18px] font-extrabold tracking-tight text-navy-950">
                          {item.value}
                        </p>
                        <p className="mt-0.5 whitespace-nowrap text-xs font-medium text-slate-500">
                          {item.label}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Mobile, Tablet & Compact Laptop (< xl): Clean 2x2 Floating Statistics Grid Below Visual (Zero Overlap) */}
            <div className="hero-enter-5 mt-3 grid grid-cols-2 gap-2.5 sm:mt-4 sm:gap-3.5 xl:hidden">
              {HERO_FLOATING_METRICS.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={`mobile-${item.id}`}
                    className="flex items-center gap-2.5 rounded-2xl border border-white/95 bg-white/90 p-3 shadow-[0_10px_24px_-12px_rgba(15,34,96,0.14)] backdrop-blur-md transition-transform duration-200 active:scale-[0.98] sm:gap-3 sm:p-3.5"
                  >
                    <span
                      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl sm:h-10 sm:w-10 ${item.iconBox}`}
                    >
                      <Icon className="h-4 w-4 sm:h-5 sm:w-5" aria-hidden="true" />
                    </span>
                    <div className="min-w-0 leading-tight">
                      <p className="font-display text-sm font-extrabold tracking-tight text-navy-950 sm:text-base">
                        {item.value}
                      </p>
                      <p className="mt-0.5 text-[11px] font-medium leading-snug text-slate-500 sm:text-xs">
                        {item.label}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
