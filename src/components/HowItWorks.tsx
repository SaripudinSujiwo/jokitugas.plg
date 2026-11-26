import React from 'react';
import { ArrowRight, Check, MessageCircle, Workflow } from 'lucide-react';
import { CONTACTS, WORKFLOW_STEPS } from '../data/siteContent';
import Reveal from './Reveal';

const HowItWorks: React.FC = () => {
  return (
    <section id="how-it-works" className="relative bg-white py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <Reveal>
          <div className="mx-auto max-w-3xl text-center">
            <span className="eyebrow-pill">
              <Workflow className="h-3.5 w-3.5 text-blue-600" />
              <span>PROSES CEPAT &amp; TRANSPARAN</span>
            </span>
            <h2 className="heading-section mt-4 font-display font-extrabold text-slate-900">
              Cara <span className="text-gradient-brand">Kerja</span>
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-600 sm:text-lg">
              Proses sederhana dan mudah untuk mendapatkan bantuan tugas berkualitas
            </p>
          </div>
        </Reveal>

        {/* Responsive Timeline: Horizontal on Desktop (lg+), Vertical Rail on Mobile/Tablet */}
        <div className="relative mt-12 sm:mt-16">
          {/* Desktop Horizontal Connecting Line */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-[16.67%] right-[16.67%] top-8 hidden h-0.5 bg-gradient-to-r from-blue-200 via-blue-500 to-indigo-300 lg:block"
          />

          {/* Mobile/Tablet Vertical Connecting Line */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute bottom-10 left-6 top-8 w-0.5 bg-gradient-to-b from-blue-500 via-blue-300 to-indigo-200 lg:hidden"
          />

          <ol className="relative space-y-6 lg:grid lg:grid-cols-3 lg:gap-8 lg:space-y-0">
            {WORKFLOW_STEPS.map((step, index) => {
              const Icon = step.icon;
              return (
                <li key={step.number} className="relative">
                  <Reveal delayMs={index * 90} className="h-full">
                    <div className="group flex h-full items-start gap-4 lg:flex-col lg:items-center lg:gap-0 lg:text-center">
                      {/* Step Indicator Node */}
                      <div className="relative z-10 flex shrink-0 flex-col items-center lg:mb-7">
                        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-600 to-indigo-600 font-display text-sm font-extrabold text-white shadow-cta ring-4 ring-white transition-transform duration-200 group-hover:scale-105 lg:h-16 lg:w-16 lg:rounded-2xl lg:text-lg">
                          {step.number}
                        </div>
                      </div>

                      {/* Step Card */}
                      <div className="flex h-full flex-1 flex-col rounded-2xl border border-slate-200/85 bg-white p-6 shadow-soft transition-all duration-200 ease-out group-hover:-translate-y-1 group-hover:border-blue-200 group-hover:shadow-card-hover sm:p-7">
                        <div className="mb-4 flex items-center gap-3 lg:justify-center">
                          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-blue-600 transition-colors duration-200 group-hover:bg-blue-600 group-hover:text-white">
                            <Icon className="h-5 w-5" aria-hidden="true" />
                          </div>
                          <span className="text-xs font-bold uppercase tracking-wider text-blue-600">
                            Langkah {step.number}
                          </span>
                        </div>

                        <h3 className="font-display text-lg font-bold text-slate-900 sm:text-xl">
                          {step.title}
                        </h3>
                        <p className="mt-2.5 flex-1 text-sm leading-relaxed text-slate-600 sm:text-[15px]">
                          {step.description}
                        </p>

                        <div className="mt-5 border-t border-slate-100 pt-4">
                          <span className="inline-flex items-center gap-1.5 rounded-full bg-surface-soft px-3 py-1 text-xs font-semibold text-blue-700">
                            <Check className="h-3.5 w-3.5 text-emerald-600" aria-hidden="true" />
                            {step.highlight}
                          </span>
                        </div>
                      </div>
                    </div>
                  </Reveal>
                </li>
              );
            })}
          </ol>
        </div>

        {/* Bottom Action */}
        <Reveal delayMs={120}>
          <div className="mt-12 text-center sm:mt-14">
            <a
              href={CONTACTS.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary group w-full sm:w-auto"
            >
              <MessageCircle className="h-5 w-5" />
              <span>Mulai Sekarang</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
};

export default HowItWorks;
