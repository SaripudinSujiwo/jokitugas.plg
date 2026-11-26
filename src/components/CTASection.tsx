import React from 'react';
import { ArrowRight, MessageCircle, ShieldCheck, Sparkles } from 'lucide-react';
import { CONTACTS } from '../data/siteContent';
import Reveal from './Reveal';

const CTASection: React.FC = () => {
  return (
    <section
      aria-labelledby="cta-heading"
      className="relative bg-gradient-to-b from-white to-surface pb-20 pt-4 sm:pb-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-blue-600 via-blue-700 to-indigo-700 px-6 py-12 shadow-soft-lg sm:px-12 sm:py-16 lg:px-16">
            {/* Decorative Soft Glows & Geometric Rings */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-20 -top-24 h-72 w-72 rounded-full bg-white/15 blur-3xl"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-24 -left-16 h-64 w-64 rounded-full bg-sky-300/20 blur-3xl"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute right-10 top-10 hidden h-32 w-32 rounded-full border border-white/15 lg:block"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute bottom-6 right-28 hidden h-16 w-16 rounded-full border border-white/10 lg:block"
            />

            <div className="relative z-10 flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center lg:gap-12">
              {/* Left Copy */}
              <div className="max-w-2xl space-y-4">
                <span className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-3.5 py-1.5 text-xs font-semibold tracking-wide text-blue-50 backdrop-blur-sm">
                  <Sparkles className="h-3.5 w-3.5 text-blue-200" />
                  <span>KONSULTASI GRATIS • FAST RESPONSE</span>
                </span>
                <h2
                  id="cta-heading"
                  className="heading-section font-display font-extrabold text-white"
                >
                  Siap Mulai Tugasmu?
                </h2>
                <p className="text-base leading-relaxed text-blue-100 sm:text-lg">
                  Jangan biarkan tugas menumpuk. Kirim detail tugasmu dan konsultasikan
                  kebutuhanmu sekarang bersama tim profesional JokiTugas.plg.
                </p>
              </div>

              {/* Right Action Block */}
              <div className="flex w-full flex-col items-stretch gap-3.5 sm:w-auto sm:items-start lg:items-center">
                <a
                  href={CONTACTS.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex w-full items-center justify-center gap-2.5 rounded-xl bg-white px-7 py-4 text-sm font-bold text-blue-700 shadow-xl transition-all duration-200 ease-out hover:-translate-y-0.5 hover:bg-blue-50 hover:shadow-2xl active:translate-y-0 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-blue-700 sm:w-auto sm:text-base"
                >
                  <MessageCircle className="h-5 w-5" />
                  <span>Mulai Konsultasi</span>
                  <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                </a>

                <p className="inline-flex items-center justify-center gap-2 text-xs font-medium text-blue-100/95">
                  <ShieldCheck className="h-4 w-4 shrink-0 text-emerald-300" aria-hidden="true" />
                  <span>100% Rahasia • Gratis Revisi 2x • DP 50%</span>
                </p>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
};

export default CTASection;
