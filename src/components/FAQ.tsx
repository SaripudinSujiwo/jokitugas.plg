import React, { useState } from 'react';
import { ArrowRight, ChevronDown, HelpCircle, MessageCircle } from 'lucide-react';
import { CONTACTS, FAQS } from '../data/siteContent';
import Reveal from './Reveal';

const FaqSection: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleFAQ = (index: number) => {
    setOpenIndex((prev) => (prev === index ? null : index));
  };

  return (
    <section id="faq" className="relative bg-white py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
          {/* Left Sticky Header + Quick Help Card */}
          <div className="lg:col-span-5">
            <Reveal className="lg:sticky lg:top-28">
              <span className="eyebrow-pill">
                <HelpCircle className="h-3.5 w-3.5 text-blue-600" />
                <span>PERTANYAAN POPULER</span>
              </span>
              <h2 className="heading-section mt-4 font-display font-extrabold text-slate-900">
                Pertanyaan <span className="text-gradient-brand">Umum</span>
              </h2>
              <p className="mt-4 text-base leading-relaxed text-slate-600">
                Temukan jawaban untuk pertanyaan yang sering diajukan tentang layanan, revisi,
                pembayaran, dan keamanan data di JokiTugas.plg.
              </p>

              {/* Help Card (Desktop visible here, also shown nicely below FAQ on mobile) */}
              <div className="mt-8 hidden rounded-2xl border border-blue-100 bg-surface-soft p-6 lg:block">
                <p className="font-display text-base font-bold text-slate-900">
                  Masih ada pertanyaan lain?
                </p>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                  Jangan ragu untuk menghubungi tim kami secara langsung. Respon cepat &amp;
                  konsultasi gratis.
                </p>
                <a
                  href={CONTACTS.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary group mt-5 w-full justify-center text-sm"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>Hubungi Kami</span>
                  <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                </a>
              </div>
            </Reveal>
          </div>

          {/* Right Accessible Accordion List */}
          <div className="lg:col-span-7">
            <div className="space-y-3.5">
              {FAQS.map((faq, index) => {
                const isOpen = openIndex === index;
                const buttonId = `faq-trigger-${faq.id}`;
                const panelId = `faq-panel-${faq.id}`;

                return (
                  <Reveal key={faq.id} delayMs={index * 45}>
                    <div
                      className={`rounded-2xl border transition-all duration-200 ${
                        isOpen
                          ? 'border-blue-200 bg-surface-soft/80 shadow-soft'
                          : 'border-slate-200/85 bg-white hover:border-blue-200/70 hover:bg-slate-50/50'
                      }`}
                    >
                      <h3>
                        <button
                          id={buttonId}
                          type="button"
                          onClick={() => toggleFAQ(index)}
                          aria-expanded={isOpen}
                          aria-controls={panelId}
                          className="flex w-full items-center justify-between gap-4 rounded-2xl px-5 py-4 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-inset sm:px-6 sm:py-5"
                        >
                          <span
                            className={`font-display text-[15px] font-bold transition-colors duration-200 sm:text-base ${
                              isOpen ? 'text-blue-700' : 'text-slate-900'
                            }`}
                          >
                            {faq.question}
                          </span>
                          <span
                            aria-hidden="true"
                            className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg transition-all duration-200 ${
                              isOpen
                                ? 'rotate-180 bg-blue-600 text-white'
                                : 'bg-slate-100 text-slate-500'
                            }`}
                          >
                            <ChevronDown className="h-4 w-4" />
                          </span>
                        </button>
                      </h3>

                      <div
                        id={panelId}
                        role="region"
                        aria-labelledby={buttonId}
                        data-open={isOpen}
                        className="accordion-grid"
                      >
                        <div className="accordion-inner">
                          <div className="px-5 pb-5 sm:px-6 sm:pb-6">
                            <div className="border-t border-slate-200/70 pt-4">
                              <p className="text-sm leading-relaxed text-slate-600 sm:text-[15px]">
                                {faq.answer}
                              </p>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </Reveal>
                );
              })}
            </div>

            {/* Mobile Help Card */}
            <div className="mt-8 rounded-2xl border border-blue-100 bg-surface-soft p-6 text-center lg:hidden">
              <p className="font-display text-base font-bold text-slate-900">
                Masih ada pertanyaan lain?
              </p>
              <p className="mt-1.5 text-sm text-slate-600">
                Jangan ragu untuk menghubungi kami via WhatsApp untuk konsultasi gratis.
              </p>
              <a
                href={CONTACTS.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary group mt-5 w-full sm:w-auto"
              >
                <MessageCircle className="h-4 w-4" />
                <span>Hubungi Kami</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FaqSection;
