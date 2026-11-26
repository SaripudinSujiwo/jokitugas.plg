import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { ArrowRight, MessageCircle, Sparkles } from 'lucide-react';
import {
  CONTACTS,
  SERVICE_CATEGORIES,
  SERVICES,
  getWhatsAppUrl,
  type CategoryTone,
  type ServiceCategory,
} from '../data/siteContent';
import Reveal from './Reveal';

const TONE_STYLES: Record<
  CategoryTone,
  {
    iconChip: string;
    badge: string;
    accentRing: string;
  }
> = {
  blue: {
    iconChip: 'bg-blue-50 text-blue-600',
    badge: 'bg-blue-50/90 text-blue-700 border-blue-100',
    accentRing: 'group-hover:ring-blue-200/90',
  },
  indigo: {
    iconChip: 'bg-indigo-50 text-indigo-600',
    badge: 'bg-indigo-50/90 text-indigo-700 border-indigo-100',
    accentRing: 'group-hover:ring-indigo-200/90',
  },
  sky: {
    iconChip: 'bg-sky-50 text-sky-600',
    badge: 'bg-sky-50/90 text-sky-700 border-sky-100',
    accentRing: 'group-hover:ring-sky-200/90',
  },
  emerald: {
    iconChip: 'bg-emerald-50 text-emerald-600',
    badge: 'bg-emerald-50/90 text-emerald-700 border-emerald-100',
    accentRing: 'group-hover:ring-emerald-200/90',
  },
};

const Services: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<ServiceCategory>('Semua');
  const [activeIndex, setActiveIndex] = useState(0);

  const trackRef = useRef<HTMLDivElement | null>(null);
  const slideRefs = useRef<Array<HTMLDivElement | null>>([]);
  const rafRef = useRef<number | null>(null);

  const categoryCounts = useMemo(() => {
    const counts: Record<ServiceCategory, number> = {
      Semua: SERVICES.length,
      'Penulisan & Akademik': 0,
      'Desain & Multimedia': 0,
      'Teknis & Khusus': 0,
    };
    for (const service of SERVICES) {
      counts[service.category] += 1;
    }
    return counts;
  }, []);

  const filteredServices = useMemo(() => {
    if (activeCategory === 'Semua') return SERVICES;
    return SERVICES.filter((service) => service.category === activeCategory);
  }, [activeCategory]);

  // Reset carousel to first card cleanly when switching categories
  useEffect(() => {
    setActiveIndex(0);
    slideRefs.current = slideRefs.current.slice(0, filteredServices.length);
    const track = trackRef.current;
    if (track) {
      track.scrollTo({ left: 0, behavior: 'auto' });
    }
  }, [activeCategory, filteredServices.length]);

  useEffect(() => {
    return () => {
      if (rafRef.current !== null) {
        window.cancelAnimationFrame(rafRef.current);
      }
    };
  }, []);

  const syncActiveSlide = useCallback(() => {
    const track = trackRef.current;
    if (!track) return;

    const scrollLeft = track.scrollLeft;
    const trackRect = track.getBoundingClientRect();
    const styles = window.getComputedStyle(track);
    const padLeft = parseFloat(styles.paddingLeft) || 16;

    // If scrolled near the very end, snap indicator to the last card
    const maxScroll = track.scrollWidth - track.clientWidth;
    if (maxScroll > 0 && scrollLeft >= maxScroll - 8) {
      setActiveIndex(filteredServices.length - 1);
      return;
    }

    let closestIdx = 0;
    let closestDist = Number.POSITIVE_INFINITY;

    for (let i = 0; i < filteredServices.length; i += 1) {
      const slide = slideRefs.current[i];
      if (!slide) continue;
      const slideLeft = slide.getBoundingClientRect().left - trackRect.left;
      const dist = Math.abs(slideLeft - padLeft);
      if (dist < closestDist) {
        closestDist = dist;
        closestIdx = i;
      }
    }

    setActiveIndex(closestIdx);
  }, [filteredServices.length]);

  const handleTrackScroll = useCallback(() => {
    if (rafRef.current !== null) return;
    rafRef.current = window.requestAnimationFrame(() => {
      rafRef.current = null;
      syncActiveSlide();
    });
  }, [syncActiveSlide]);

  const scrollToSlide = useCallback((index: number) => {
    const track = trackRef.current;
    const target = slideRefs.current[index];
    if (!track || !target) return;

    const styles = window.getComputedStyle(track);
    const padLeft = parseFloat(styles.paddingLeft) || 16;
    const targetLeft =
      target.getBoundingClientRect().left -
      track.getBoundingClientRect().left +
      track.scrollLeft -
      padLeft;

    setActiveIndex(index);
    track.scrollTo({
      left: Math.max(0, targetLeft),
      behavior: 'smooth',
    });
  }, []);

  return (
    <section
      id="services"
      className="relative overflow-x-clip bg-gradient-to-b from-surface via-surface-soft to-white py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <Reveal>
          <div className="mx-auto max-w-3xl text-center">
            <span className="eyebrow-pill">
              <Sparkles className="h-3.5 w-3.5 text-blue-600" />
              <span>15+ LAYANAN AKADEMIK &amp; DIGITAL</span>
            </span>
            <h2 className="heading-section mt-4 font-display font-extrabold text-slate-900">
              Layanan <span className="text-gradient-brand">Kami</span>
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-600 sm:text-lg">
              Berbagai layanan bantuan tugas akademik untuk membantu kesuksesan studi Anda
            </p>
          </div>
        </Reveal>

        {/* Category Filter Tabs */}
        <Reveal delayMs={60}>
          <div
            role="group"
            aria-label="Filter kategori layanan"
            className="mt-8 flex flex-wrap items-center justify-center gap-2 sm:mt-10 sm:gap-2.5"
          >
            {SERVICE_CATEGORIES.map((category) => {
              const isSelected = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => setActiveCategory(category)}
                  className={`inline-flex min-h-[40px] items-center gap-2 rounded-xl px-3.5 py-2 text-xs font-semibold transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 sm:px-4 sm:text-sm ${
                    isSelected
                      ? 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-cta'
                      : 'border border-slate-200/90 bg-white text-slate-600 hover:border-blue-200 hover:bg-blue-50/70 hover:text-blue-700'
                  }`}
                >
                  <span>{category}</span>
                  <span
                    className={`rounded-full px-1.5 py-0.5 text-[11px] font-bold ${
                      isSelected
                        ? 'bg-white/20 text-white'
                        : 'bg-slate-100 text-slate-500'
                    }`}
                  >
                    {categoryCounts[category]}
                  </span>
                </button>
              );
            })}
          </div>
        </Reveal>

        {/* Mobile: Horizontal Swipe Carousel with 15–20% Next-Card Peek | Tablet & Desktop: 2-Col Grid */}
        <div className="relative mt-8 md:mt-10">
          <div
            ref={trackRef}
            onScroll={handleTrackScroll}
            role="region"
            aria-label="Daftar layanan JokiTugas.plg"
            className="services-carousel-track service-grid-fade -mx-4 flex items-stretch gap-3.5 overflow-x-auto px-4 pb-5 pt-2 sm:-mx-6 sm:gap-4 sm:px-6 md:mx-0 md:grid md:grid-cols-2 md:gap-6 md:overflow-visible md:p-0 lg:gap-7"
          >
            {filteredServices.map((service, index) => {
              const Icon = service.icon;
              const tone = TONE_STYLES[service.tone];
              const isActive = index === activeIndex;
              const waLink = getWhatsAppUrl(
                `Halo JokiTugas.plg, saya ingin konsultasi mengenai layanan ${service.title}.`
              );

              return (
                <div
                  key={`${activeCategory}-${service.id}`}
                  ref={(el) => {
                    slideRefs.current[index] = el;
                  }}
                  data-slide-index={index}
                  data-active={isActive ? 'true' : 'false'}
                  className={`services-carousel-slide flex w-[83%] max-w-[360px] shrink-0 transition-[transform,opacity,filter] duration-300 ease-out md:w-auto md:max-w-none md:shrink md:scale-100 md:opacity-100 md:filter-none ${
                    isActive
                      ? 'scale-100 opacity-100 brightness-100 saturate-100'
                      : 'scale-[0.955] opacity-[0.52] brightness-[0.97] saturate-[0.88]'
                  }`}
                >
                  <a
                    href={waLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Konsultasi layanan ${service.title} via WhatsApp`}
                    className={`service-poster-card group relative flex h-full w-full flex-col overflow-hidden rounded-3xl border bg-white p-3.5 transition-all duration-300 ease-out hover:-translate-y-1.5 hover:border-blue-200 hover:shadow-card-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 md:border-slate-200/85 md:p-4 md:shadow-soft lg:flex-row lg:items-stretch ${
                      isActive
                        ? 'border-blue-200/90 shadow-[0_16px_38px_-14px_rgba(37,99,235,0.22),0_4px_12px_-4px_rgba(15,23,42,0.06)]'
                        : 'border-slate-200/80 shadow-soft'
                    }`}
                  >
                    {/* LEFT / TOP — Consistent 4:5 Floating Service Poster */}
                    <div className="w-full shrink-0 lg:w-[40%]">
                      <div
                        className={`relative aspect-[4/5] w-full overflow-hidden rounded-[20px] bg-surface-soft shadow-[0_8px_24px_-12px_rgba(37,99,235,0.28)] ring-1 ring-slate-200/80 transition-all duration-300 ${tone.accentRing}`}
                      >
                        <img
                          src={service.poster}
                          alt={service.posterAlt}
                          width={750}
                          height={1000}
                          loading={index < 2 ? 'eager' : 'lazy'}
                          decoding="async"
                          className="h-full w-full object-cover object-center transition-transform duration-300 ease-out group-hover:scale-[1.03]"
                        />
                        <div
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-0 rounded-[20px] ring-1 ring-inset ring-white/40"
                        />
                      </div>
                    </div>

                    {/* RIGHT / BOTTOM — Service Details & Conversion CTA */}
                    <div className="flex min-w-0 flex-1 flex-col justify-between px-1.5 pb-1.5 pt-4 md:px-2 md:pb-2 md:pt-5 lg:py-2 lg:pl-6 lg:pr-2">
                      <div>
                        {/* Category + Popular Badge Row */}
                        <div className="flex flex-wrap items-center gap-2">
                          {service.popular && (
                            <span className="inline-flex items-center rounded-full bg-gradient-to-r from-blue-600 to-indigo-600 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-white shadow-sm">
                              Populer
                            </span>
                          )}
                          <span
                            className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11px] font-semibold ${tone.badge}`}
                          >
                            <Icon className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                            <span>{service.category}</span>
                          </span>
                        </div>

                        {/* Title & Description */}
                        <h3 className="mt-3.5 font-display text-lg font-extrabold leading-snug tracking-tight text-slate-900 transition-colors duration-200 group-hover:text-blue-700 sm:text-xl lg:mt-4">
                          {service.title}
                        </h3>
                        <p className="mt-2 text-sm leading-relaxed text-slate-600 sm:text-[15px] lg:mt-2.5">
                          {service.description}
                        </p>
                      </div>

                      {/* Prominent Conversion CTA Footer */}
                      <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-3.5 lg:mt-6 lg:pt-4">
                        <span className="text-sm font-bold text-blue-600 transition-colors duration-200 group-hover:text-blue-700">
                          Konsultasi Layanan
                        </span>
                        <span
                          aria-hidden="true"
                          className={`inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl transition-all duration-200 group-hover:translate-x-1 group-hover:bg-blue-600 group-hover:text-white group-hover:shadow-md ${tone.iconChip}`}
                        >
                          <ArrowRight className="h-4 w-4" />
                        </span>
                      </div>
                    </div>
                  </a>
                </div>
              );
            })}
            {/* Trailing spacer so the final card snaps cleanly to the left edge on mobile */}
            <div aria-hidden="true" className="w-[14%] shrink-0 md:hidden" />
          </div>

          {/* Mobile Carousel Position Indicator (Dots + Compact Counter) */}
          <div className="mt-2 flex flex-col items-center gap-2.5 md:hidden">
            <div
              role="tablist"
              aria-label="Indikator posisi layanan"
              className="flex items-center justify-center gap-1.5"
            >
              {filteredServices.map((service, index) => {
                const isCurrent = index === activeIndex;
                return (
                  <button
                    key={`dot-${service.id}`}
                    type="button"
                    role="tab"
                    aria-selected={isCurrent}
                    aria-label={`Layanan ${index + 1} dari ${filteredServices.length}: ${service.title}`}
                    onClick={() => scrollToSlide(index)}
                    className="group flex h-5 items-center justify-center px-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-1"
                  >
                    <span
                      className={`block h-1.5 rounded-full transition-all duration-300 ease-out ${
                        isCurrent
                          ? 'w-5 bg-gradient-to-r from-blue-600 to-indigo-600 shadow-[0_2px_8px_rgba(37,99,235,0.45)]'
                          : 'w-1.5 bg-slate-300 group-hover:bg-blue-300'
                      }`}
                    />
                  </button>
                );
              })}
            </div>
            <p className="text-[11px] font-medium tracking-wide text-slate-400">
              <span className="font-semibold text-blue-600">
                {String(activeIndex + 1).padStart(2, '0')}
              </span>
              <span> / {String(filteredServices.length).padStart(2, '0')}</span>
              <span className="mx-1.5 text-slate-300">•</span>
              <span>Geser ke samping untuk lihat layanan lainnya</span>
            </p>
          </div>
        </div>

        {/* Bottom Consultation CTA */}
        <Reveal delayMs={80}>
          <div className="mt-10 flex flex-col items-center justify-between gap-5 rounded-2xl border border-blue-100 bg-white p-6 text-center shadow-soft sm:mt-14 sm:flex-row sm:px-8 sm:text-left">
            <div>
              <p className="font-display text-base font-bold text-slate-900 sm:text-lg">
                Punya kebutuhan tugas khusus lainnya?
              </p>
              <p className="mt-1 text-sm text-slate-600">
                Diskusikan detail tugas dan deadline Anda secara gratis dengan tim kami via
                WhatsApp.
              </p>
            </div>
            <a
              href={CONTACTS.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary group w-full shrink-0 sm:w-auto"
            >
              <MessageCircle className="h-5 w-5" />
              <span>Konsultasi Gratis Sekarang</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
};

export default Services;
