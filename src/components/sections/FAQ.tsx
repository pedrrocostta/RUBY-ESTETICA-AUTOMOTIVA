"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, ChevronUp, HelpCircle } from "lucide-react";
import { company } from "@/data/company";
import { faq } from "@/data/faq";
import { useReducedMotion } from "@/hooks/useIntersectionObserver";

export function FAQ() {
  const reducedMotion = useReducedMotion();
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggle = (index: number) => {
    setOpenIndex((prev) => (prev === index ? null : index));
  };

  return (
    <section
      id="faq"
      aria-labelledby="faq-title"
      className="scroll-mt-24 bg-ink-graphite/30 py-12 sm:py-16 lg:py-[4.5rem]"
    >
      <div className="container-section">
        <div className="mx-auto mb-9 max-w-2xl text-center lg:mb-11">
          <p className="section-eyebrow">Dúvidas frequentes</p>
          <h2 id="faq-title" className="section-title mt-2 text-mist-white">
            Perguntas e respostas
          </h2>
          <p className="section-copy">
            Não encontrou o que procura? Fale conosco pelo WhatsApp.
          </p>
        </div>

        <div className="mx-auto max-w-3xl">
          <dl className="space-y-4">
            {faq.map((item, index) => (
              <motion.div
                key={item.id}
                initial={reducedMotion ? false : { opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={
                  reducedMotion
                    ? { duration: 0 }
                    : { duration: 0.35, delay: index * 0.05 }
                }
                className="card-premium min-w-0 p-0"
              >
                <dt>
                  <button
                    type="button"
                    onClick={() => toggle(index)}
                    id={`faq-question-${item.id}`}
                    className="flex min-h-16 w-full min-w-0 items-center justify-between gap-4 px-5 py-4 text-left transition-colors hover:bg-white/[0.025] focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-ruby-light sm:px-6"
                    aria-expanded={openIndex === index}
                    aria-controls={`faq-answer-${item.id}`}
                  >
                    <span className="flex min-w-0 flex-1 items-center gap-3">
                      <HelpCircle className="h-5 w-5 shrink-0 text-ruby-light" aria-hidden="true" />
                      <span className="text-base font-semibold leading-7 text-mist-white sm:text-[1.05rem]">{item.question}</span>
                    </span>
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl text-mist-gray" aria-hidden="true">
                      {openIndex === index ? (
                        <ChevronUp className="h-5 w-5" />
                      ) : (
                        <ChevronDown className="h-5 w-5" />
                      )}
                    </span>
                  </button>
                </dt>

                <AnimatePresence initial={false}>
                  {openIndex === index && (
                    <motion.dd
                      id={`faq-answer-${item.id}`}
                      aria-labelledby={`faq-question-${item.id}`}
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: reducedMotion ? 0 : 0.2 }}
                      className="overflow-hidden"
                    >
                      <div className="border-t border-white/[0.07] px-5 pb-5 pt-4 text-base leading-7 text-[#C3C7CD] sm:px-6 sm:pb-6">
                        {item.answer}
                      </div>
                    </motion.dd>
                  )}
                </AnimatePresence>
              </motion.div>
            ))}
          </dl>

          {/* CTA para WhatsApp */}
          <motion.div
            initial={reducedMotion ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={reducedMotion ? { duration: 0 } : { duration: 0.4 }}
            className="mt-10 rounded-2xl border border-ruby/20 bg-ruby/5 p-5 text-center sm:p-7"
          >
            <HelpCircle className="mx-auto mb-3 h-8 w-8 text-ruby-light" aria-hidden="true" />
            <h3 className="font-display text-xl font-semibold text-mist-white">
              Não encontrou sua dúvida?
            </h3>
            <p className="mx-auto mt-3 max-w-md text-base leading-7 text-mist-gray">
              Fale direto com a gente pelo WhatsApp. Respondemos rápido e sem
              compromisso.
            </p>
            <a
              href={`${company.whatsapp.split("?", 1)[0]}?text=Ol%C3%A1%2C%20tenho%20uma%20d%C3%BAvida%20sobre%20os%20servi%C3%A7os.`}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary mt-5 inline-flex min-h-11 w-full sm:w-auto"
            >
              Perguntar no WhatsApp
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
