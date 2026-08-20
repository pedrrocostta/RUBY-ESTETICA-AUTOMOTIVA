"use client";

import { motion } from "framer-motion";
import { Instagram, Mail, MapPin, MessageSquare, Navigation, Phone } from "lucide-react";
import { company } from "@/data/company";
import { useReducedMotion } from "@/hooks/useIntersectionObserver";

const contactItems = [
  { icon: Phone, label: "Telefone", value: company.phoneDisplay, href: `tel:${company.phone}`, external: false, ariaLabel: "Ligar" },
  { icon: MessageSquare, label: "WhatsApp", value: "Conversar agora", href: company.whatsapp, external: true, ariaLabel: "Abrir WhatsApp" },
  { icon: Instagram, label: "Instagram", value: company.instagramHandle, href: company.instagram, external: true, ariaLabel: "Seguir no Instagram" },
  { icon: Mail, label: "E-mail", value: company.email, href: `mailto:${company.email}`, external: false, ariaLabel: "Enviar e-mail" },
];

export function Contact() {
  const reducedMotion = useReducedMotion();

  return (
    <section
      id="localizacao"
      aria-labelledby="localizacao-title"
      className="scroll-mt-24 bg-ink-black py-12 sm:py-16 lg:py-[4.5rem]"
    >
      <div className="container-section">
        <div className="mx-auto mb-9 max-w-2xl text-center lg:mb-11">
          <p className="section-eyebrow">Contato e localização</p>
          <h2 id="localizacao-title" className="section-title mt-2 text-mist-white">
            Onde estamos e como falar com a gente
          </h2>
          <p className="section-copy">{company.locationShort}. Atendimento com hora marcada.</p>
        </div>

        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-5 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)]">
          <motion.div
            initial={reducedMotion ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="relative min-w-0 overflow-hidden rounded-[1.5rem] border border-white/[0.08] bg-[radial-gradient(circle_at_20%_20%,rgba(216,0,18,0.12),transparent_34%),linear-gradient(145deg,#171a1f,#08090b)] p-5 shadow-[0_20px_60px_rgba(0,0,0,0.34)] sm:p-8"
          >
            <div className="flex h-full min-h-64 flex-col justify-between gap-6">
              <div>
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-ruby/10 text-ruby-light">
                  <MapPin className="h-6 w-6" aria-hidden="true" />
                </div>
                <p className="mt-5 text-balance font-display text-2xl font-bold leading-tight text-mist-white sm:text-3xl">{company.locationShort}</p>
                <p className="mt-3 max-w-md text-base leading-7 text-[#BDC1C7]">Bairro Retiro, Contagem – MG</p>
              </div>
              <div className="flex flex-col gap-3 sm:flex-row">
                <a href={company.googleMaps} target="_blank" rel="noopener noreferrer" className="btn-primary min-h-11 w-full flex-1" aria-label="Abrir no Google Maps">
                  <Navigation className="h-4 w-4" aria-hidden="true" />
                  Abrir no Google Maps
                </a>
                <a href={company.whatsapp} target="_blank" rel="noopener noreferrer" className="btn-secondary min-h-11 w-full flex-1" aria-label="Chamar no WhatsApp">
                  <MessageSquare className="h-4 w-4" aria-hidden="true" />
                  Chamar no WhatsApp
                </a>
              </div>
            </div>
          </motion.div>

          <div className="grid min-w-0 grid-cols-1 gap-4 md:grid-cols-2">
            {contactItems.map((item, index) => {
              const Icon = item.icon;
              return (
                <motion.a
                  key={item.label}
                  href={item.href}
                  target={item.external ? "_blank" : undefined}
                  rel={item.external ? "noopener noreferrer" : undefined}
                  initial={reducedMotion ? false : { opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={
                    reducedMotion
                      ? { duration: 0 }
                      : { duration: 0.4, delay: index * 0.05 }
                  }
                  className="card-premium flex min-h-32 min-w-0 items-center gap-4 p-5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ruby-light"
                  aria-label={item.ariaLabel}
                >
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-ruby/10 text-ruby-light">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-sm font-bold uppercase tracking-[0.1em] text-[#AEB3BB]">{item.label}</p>
                    <p className="mt-2 [overflow-wrap:anywhere] text-base font-semibold leading-7 text-mist-white">{item.value}</p>
                  </div>
                </motion.a>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
