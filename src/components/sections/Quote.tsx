"use client";

import { motion } from "framer-motion";
import { MessageSquare, Phone } from "lucide-react";
import { QuoteForm } from "@/components/forms/QuoteForm";
import { company } from "@/data/company";
import { useReducedMotion } from "@/hooks/useIntersectionObserver";

export function Quote() {
  const reducedMotion = useReducedMotion();

  return (
    <section
      id="orcamento"
      aria-labelledby="orcamento-title"
      className="bg-ink-black py-12 sm:py-16 lg:py-[4.5rem]"
    >
      <div className="container-section">
        <div className="mx-auto min-w-0 max-w-4xl">
          <div className="mb-10 text-left sm:text-center lg:mb-12">
            <p className="section-eyebrow">Peça seu orçamento</p>
            <h2 id="orcamento-title" className="section-title mt-2 text-mist-white">
              Agende seu serviço pelo WhatsApp
            </h2>
            <p className="section-copy">
              Informe seus dados, escolha o serviço e fale diretamente com a Ruby
              para consultar os horários disponíveis.
            </p>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={reducedMotion ? { duration: 0 } : { duration: 0.5 }}
            className="card-premium min-w-0"
          >
            <QuoteForm />
          </motion.div>

          {/* Contatos diretos */}
          <div className="mt-10 grid gap-4 md:grid-cols-2">
            <a
              href={company.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="card-premium flex min-w-0 items-center justify-start gap-3 p-6 text-left transition-colors hover:border-ruby/40 hover:bg-ruby/5 sm:justify-center"
              aria-label={`Falar no WhatsApp com a ${company.name}`}
            >
              <MessageSquare className="h-7 w-7 text-ruby-light" aria-hidden="true" />
              <div className="min-w-0 text-left">
                <p className="font-medium text-mist-white">WhatsApp direto</p>
                <p className="break-words text-[0.95rem] text-mist-gray">{company.phoneDisplay}</p>
              </div>
            </a>
            <a
              href={`tel:${company.phone}`}
              className="card-premium flex min-w-0 items-center justify-start gap-3 p-6 text-left transition-colors hover:border-white/10 hover:bg-white/5 sm:justify-center"
              aria-label={`Ligar para ${company.phoneDisplay}`}
            >
              <Phone className="h-7 w-7 text-ruby-light" aria-hidden="true" />
              <div className="min-w-0 text-left">
                <p className="font-medium text-mist-white">Ligar agora</p>
                <p className="break-words text-[0.95rem] text-mist-gray">{company.phoneDisplay}</p>
              </div>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
