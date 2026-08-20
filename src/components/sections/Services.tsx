"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ChevronDown,
  ChevronUp,
  Check,
  Sparkles,
  Droplets,
  SprayCan,
  Paintbrush,
  Lightbulb,
} from "lucide-react";
import { serviceCategories } from "@/data/services";
import { company } from "@/data/company";
import { useReducedMotion } from "@/hooks/useIntersectionObserver";

const iconMap = {
  Droplets,
  SprayCan,
  Paintbrush,
  Lightbulb,
};

export function Services() {
  const reducedMotion = useReducedMotion();
  const [expandedCategory, setExpandedCategory] = useState<string | null>(null);

  const handleSelectService = (categoryId: string, serviceId: string) => {
    const category = serviceCategories.find((c) => c.id === categoryId);
    const service = category?.services.find((s) => s.id === serviceId);
    if (!service) return;

    // Preenche o formulário com o serviço selecionado via CustomEvent
    const event = new CustomEvent("ruby:service-selected", {
      detail: { serviceId: service.id, serviceName: service.name },
    });
    window.dispatchEvent(event);

    document.getElementById("orcamento")?.scrollIntoView({
      behavior: reducedMotion ? "auto" : "smooth",
      block: "start",
    });
  };

  return (
    <section
      id="servicos"
      aria-labelledby="servicos-title"
      className="scroll-mt-24 bg-ink-graphite/30 py-12 sm:py-16 lg:py-[4.5rem]"
    >
      <div className="container-section">
        <div className="mx-auto mb-10 max-w-2xl text-center lg:mb-12">
          <p className="section-eyebrow">O que fazemos</p>
          <h2 id="servicos-title" className="section-title mt-2 text-mist-white">
            Serviços de estética automotiva
          </h2>
          <p className="section-copy">
            Cada categoria é pensada para uma necessidade. Expanda para ver os
            detalhes e solicitar seu orçamento.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          {serviceCategories.map((category, catIndex) => {
            const Icon = iconMap[category.icon as keyof typeof iconMap] ?? Sparkles;
            const isOpen = expandedCategory === category.id;
            return (
              <motion.article
                key={category.id}
                initial={reducedMotion ? false : { opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={
                  reducedMotion
                    ? { duration: 0 }
                    : { duration: 0.5, delay: catIndex * 0.08 }
                }
                className="card-premium h-fit min-w-0 overflow-hidden p-0"
              >
                <button
                  type="button"
                  onClick={() =>
                    setExpandedCategory(isOpen ? null : category.id)
                  }
                  className="flex min-h-24 w-full min-w-0 items-center justify-between gap-4 p-5 text-left transition-colors hover:bg-white/[0.025] focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-ruby-light sm:p-6"
                  aria-expanded={isOpen}
                  aria-controls={`services-${category.id}`}
                  id={`services-trigger-${category.id}`}
                >
                  <span className="flex min-w-0 items-center gap-4">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-ruby/10 text-ruby-light">
                      <Icon className="h-6 w-6" aria-hidden="true" />
                    </div>
                    <span className="min-w-0">
                      <span className="block font-display text-xl font-semibold leading-tight text-mist-white">
                        {category.title}
                      </span>
                      <span className="mt-2 block text-base leading-7 text-mist-gray">
                        {category.description}
                      </span>
                    </span>
                  </span>
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-white/10 text-mist-gray" aria-hidden="true">
                    {isOpen ? (
                      <ChevronUp className="h-5 w-5" aria-hidden="true" />
                    ) : (
                      <ChevronDown className="h-5 w-5" aria-hidden="true" />
                    )}
                  </span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={`services-${category.id}`}
                      role="region"
                      aria-labelledby={`services-trigger-${category.id}`}
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: reducedMotion ? 0 : 0.3 }}
                      className="overflow-hidden border-t border-white/[0.07]"
                    >
                      <ul className="space-y-3 p-5 sm:p-6">
                        {category.services.map((service) => (
                          <li
                            key={service.id}
                            className="flex min-w-0 flex-col gap-4 rounded-xl border border-white/[0.07] bg-white/[0.04] p-4 sm:p-5"
                          >
                            <div className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded border border-white/10 text-ruby-light">
                              <Check className="h-3 w-3" aria-hidden="true" />
                            </div>
                            <div className="min-w-0 flex-1">
                              <h4 className="text-base font-semibold leading-6 text-mist-white">
                                {service.name}
                              </h4>
                              <p className="mt-2 text-base leading-7 text-mist-gray">
                                {service.description}
                              </p>
                            </div>
                            <button
                              type="button"
                              onClick={() =>
                                handleSelectService(category.id, service.id)
                              }
                              className="inline-flex min-h-11 w-full shrink-0 items-center justify-center self-start rounded-xl border border-ruby/30 bg-ruby/5 px-4 py-2.5 text-sm font-semibold text-ruby-light transition-colors hover:bg-ruby/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ruby-light sm:w-auto"
                              aria-label={`Solicitar orçamento para ${service.name}`}
                            >
                              Quero este serviço
                            </button>
                          </li>
                        ))}
                      </ul>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.article>
            );
          })}
        </div>

        <div className="mt-10 rounded-2xl border border-ruby/20 bg-ruby/5 p-5 text-center sm:p-7">
          <Sparkles className="mx-auto mb-3 h-8 w-8 text-ruby-light" aria-hidden="true" />
          <h3 className="font-display text-xl font-semibold text-mist-white">
            Não sabe qual serviço precisa?
          </h3>
          <p className="mx-auto mt-3 max-w-md text-base leading-7 text-mist-gray">
            Fale com a gente pelo WhatsApp. Enviamos fotos e explicamos o que
            faz sentido para o seu veículo.
          </p>
          <a
            href={company.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary mt-5 inline-flex min-h-11 w-full sm:w-auto"
          >
            Conversar no WhatsApp
          </a>
        </div>
      </div>
    </section>
  );
}
