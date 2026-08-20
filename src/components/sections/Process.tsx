"use client";

import { motion } from "framer-motion";
import { processSteps } from "@/data/services";
import { useReducedMotion } from "@/hooks/useIntersectionObserver";

export function Process() {
  const reducedMotion = useReducedMotion();

  return (
    <section
      id="processo"
      aria-labelledby="processo-title"
      className="scroll-mt-24 bg-ink-graphite/30 py-12 sm:py-16 lg:py-[4.5rem]"
    >
      <div className="container-section">
        <div className="mx-auto mb-9 max-w-2xl text-center lg:mb-11">
          <p className="section-eyebrow">Como funciona</p>
          <h2 id="processo-title" className="section-title mt-2 text-mist-white">
            Do formulário ao atendimento
          </h2>
          <p className="section-copy">
            Um caminho direto para escolher o serviço e conversar com a equipe da Ruby.
          </p>
        </div>

        <div className="relative mx-auto max-w-6xl">
          <div className="absolute bottom-8 left-6 top-8 w-px bg-gradient-to-b from-ruby/50 via-ruby/20 to-white/5 md:hidden xl:bottom-auto xl:left-8 xl:right-8 xl:top-8 xl:block xl:h-px xl:w-auto xl:bg-gradient-to-r" aria-hidden="true" />

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-4">
            {processSteps.map((step, index) => (
              <motion.article
                key={step.step}
                initial={reducedMotion ? false : { opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={
                  reducedMotion
                    ? { duration: 0 }
                    : { duration: 0.4, delay: index * 0.07 }
                }
                className="relative flex min-w-0 gap-4 xl:block"
              >
                <div className="relative z-10 flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-ruby/35 bg-ink-graphite text-ruby-light shadow-[0_0_0_6px_rgba(12,15,18,0.92)] xl:mx-auto xl:h-16 xl:w-16">
                  <span className="font-display text-xl font-bold xl:text-2xl">{step.step}</span>
                </div>
                <div className="card-premium min-w-0 flex-1 p-5 sm:p-6 xl:mt-5 xl:min-h-48 xl:text-center">
                  <h3 className="font-display text-xl font-semibold leading-tight text-mist-white">{step.title}</h3>
                  <p className="mt-3 text-base leading-7 text-[#B8BCC3]">{step.description}</p>
                </div>
              </motion.article>
            ))}
          </div>

          <p className="mt-8 rounded-xl border border-ruby/20 bg-ruby/5 p-4 text-center text-base leading-7 text-[#BEC2C8] sm:p-5">
            <strong className="text-ruby-light">Importante:</strong> a confirmação de horário acontece diretamente com a equipe pelo WhatsApp.
          </p>
        </div>
      </div>
    </section>
  );
}
