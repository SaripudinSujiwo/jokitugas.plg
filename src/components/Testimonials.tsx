import React from 'react';
import { ArrowRight, CheckCircle2, MessageCircle, Quote, Star } from 'lucide-react';
import { CONTACTS, TESTIMONIALS } from '../data/siteContent';
import Reveal from './Reveal';

const Testimonials: React.FC = () => {
  return (
    <section
      id="testimonials"
      className="relative overflow-x-clip bg-gradient-to-b from-surface via-surface-soft to-white py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <Reveal>
          <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-2xl space-y-4">
              <span className="eyebrow-pill">
                <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
                <span>TESTIMONI PELANGGAN</span>
              </span>
              <h2 className="heading-section font-display font-extrabold text-slate-900">
                Apa Kata <span className="text-gradient-brand">Mereka</span>
              </h2>
              <p className="text-base leading-relaxed text-slate-600 sm:text-lg">
                Testimoni dari mahasiswa dan pelajar yang telah mempercayakan tugas mereka
                kepada kami
              </p>
            </div>

            {/* Aggregate Rating Summary Card */}
            <div className="flex items-center gap-4 rounded-2xl border border-slate-200/80 bg-white px-5 py-3.5 shadow-soft">
              <div className="text-center">
                <p className="font-display text-2xl font-extrabold text-slate-900">5.0</p>
                <div className="mt-0.5 flex items-center gap-0.5" aria-label="Rating rata-rata 5 bintang">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className="h-3.5 w-3.5 fill-amber-400 text-amber-400"
                      aria-hidden="true"
                    />
                  ))}
                </div>
              </div>
              <div className="h-9 w-px bg-slate-200" aria-hidden="true" />
              <div>
                <p className="text-sm font-bold text-slate-900">Terbukti Memuaskan</p>
                <p className="text-xs text-slate-500">Review mahasiswa lintas kampus</p>
              </div>
            </div>
          </div>
        </Reveal>

        {/* Testimonial Cards Grid */}
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3 lg:mt-12 lg:gap-7">
          {TESTIMONIALS.map((testimonial, index) => (
            <Reveal key={testimonial.name} delayMs={index * 90} className="h-full">
              <article className="group relative flex h-full flex-col rounded-2xl border border-slate-200/85 bg-white p-6 shadow-soft transition-all duration-200 ease-out hover:-translate-y-1.5 hover:border-blue-200 hover:shadow-card-hover sm:p-7">
                {/* Top Rating + Service Tag + Quote Accent */}
                <div className="mb-5 flex items-start justify-between gap-3">
                  <div>
                    <div
                      className="flex items-center gap-1"
                      aria-label={`Rating ${testimonial.rating} dari 5 bintang`}
                    >
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <Star
                          key={i}
                          className="h-4 w-4 fill-amber-400 text-amber-400"
                          aria-hidden="true"
                        />
                      ))}
                    </div>
                    <span className="mt-2 inline-block rounded-full border border-blue-100 bg-blue-50/80 px-2.5 py-0.5 text-[11px] font-semibold text-blue-700">
                      {testimonial.service}
                    </span>
                  </div>
                  <div
                    aria-hidden="true"
                    className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-surface text-blue-500/80 transition-colors duration-200 group-hover:bg-blue-600 group-hover:text-white"
                  >
                    <Quote className="h-4 w-4" />
                  </div>
                </div>

                {/* Quote Body */}
                <blockquote className="flex-1 text-sm leading-relaxed text-slate-600 sm:text-[15px]">
                  “{testimonial.content}”
                </blockquote>

                {/* Author Footer */}
                <div className="mt-6 flex items-center gap-3.5 border-t border-slate-100 pt-5">
                  <div
                    aria-hidden="true"
                    className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-gradient-to-br ${testimonial.avatarTone} font-display text-sm font-bold text-white shadow-sm`}
                  >
                    {testimonial.initials}
                  </div>
                  <div className="min-w-0">
                    <div className="flex items-center gap-1.5">
                      <h3 className="truncate font-display text-sm font-bold text-slate-900">
                        {testimonial.name}
                      </h3>
                      <CheckCircle2
                        className="h-3.5 w-3.5 shrink-0 text-blue-600"
                        aria-hidden="true"
                      />
                    </div>
                    <p className="truncate text-xs font-medium text-slate-500">
                      {testimonial.role}
                    </p>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        {/* Bottom Prompt */}
        <Reveal delayMs={100}>
          <div className="mt-12 text-center">
            <p className="mx-auto max-w-xl text-sm text-slate-600 sm:text-base">
              Bergabunglah dengan ribuan mahasiswa yang telah merasakan pelayanan terbaik kami
            </p>
            <div className="mt-5">
              <a
                href={CONTACTS.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary group w-full sm:w-auto"
              >
                <MessageCircle className="h-5 w-5" />
                <span>Konsultasi Sekarang</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
};

export default Testimonials;
