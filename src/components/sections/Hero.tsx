"use client";

import { motion } from "framer-motion";
import { ArrowRight, Instagram, MapPin } from "lucide-react";
import { CoverflowGallery } from "@/components/ui/CoverflowGallery";
import type { CoverflowImage } from "@/components/ui/CoverflowGallery";
import { company } from "@/data/company";
import { useReducedMotion } from "@/hooks/useIntersectionObserver";

const heroVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] } },
};

type HeroProps = {
  images: readonly CoverflowImage[];
};

export function Hero({ images }: HeroProps) {
  const reducedMotion = useReducedMotion();

  return (
    <section
      id="inicio"
      aria-labelledby="hero-title"
      className="relative isolate flex items-center overflow-hidden pb-8 pt-24 sm:pb-10 sm:pt-28 lg:min-h-[680px] lg:py-20"
    >
      <div className="absolute inset-0 -z-20 bg-[radial-gradient(circle_at_78%_32%,rgba(216,0,18,0.12),transparent_30%),radial-gradient(circle_at_12%_70%,rgba(255,255,255,0.045),transparent_28%),linear-gradient(125deg,#050505_18%,#0c0f12_62%,#050505)]" aria-hidden="true" />
      <div className="absolute inset-0 -z-10 bg-grid-pattern opacity-[0.03]" aria-hidden="true" />

      <div className="container-section relative z-10">
        <div className="grid min-w-0 items-center gap-4 sm:gap-6 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-6 xl:gap-8">
          <motion.div
            initial={reducedMotion ? false : "hidden"}
            animate="visible"
            className="relative z-20 min-w-0 max-w-2xl"
          >
            <motion.div variants={heroVariants} className="mb-4 flex flex-wrap items-center sm:mb-5">
              <span className="inline-flex max-w-full items-center gap-2 rounded-full border border-ruby/30 bg-ruby/10 px-3.5 py-2 text-[0.8rem] font-bold uppercase tracking-[0.1em] text-ruby-light sm:text-sm sm:tracking-[0.12em]">
                <MapPin className="h-4 w-4" aria-hidden="true" />
                Estética automotiva em Contagem
              </span>
            </motion.div>

            <motion.h1
              id="hero-title"
              variants={heroVariants}
              className="max-w-[12ch] font-display text-[clamp(2.25rem,11vw,2.75rem)] font-bold leading-[1.02] tracking-[-0.045em] text-mist-white sm:text-[clamp(3rem,7vw,3.5rem)] lg:text-[clamp(3.75rem,5vw,4.5rem)]"
            >
              Seu carro com aparência de novo.
              <span className="mt-2 block text-gradient-ruby">Em cada detalhe.</span>
            </motion.h1>

            <motion.p variants={heroVariants} className="mt-4 max-w-[36rem] text-base leading-7 text-[#CDD0D5] sm:mt-5 sm:text-lg sm:leading-8 lg:text-xl lg:leading-9">
              Lavagem detalhada, higienização, polimento e proteção com técnica,
              acabamento preciso e cuidado real com cada superfície.
            </motion.p>

            <motion.div variants={heroVariants} className="mt-5 flex w-full flex-col gap-3 min-[390px]:w-auto min-[390px]:flex-row sm:mt-7">
              <a href="#orcamento" className="btn-primary group w-full min-[390px]:w-auto">
                Agendar serviço
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
              </a>
              <a href="#servicos" className="btn-secondary w-full min-[390px]:w-auto">
                Conhecer os serviços
              </a>
            </motion.div>

            <motion.div variants={heroVariants} className="mt-5 flex min-w-0 flex-wrap items-center gap-x-6 gap-y-3 text-[0.95rem] text-[#B7BBC2] sm:mt-6">
              <a href={company.instagram} target="_blank" rel="noopener noreferrer" className="flex min-w-0 items-center gap-2 break-all transition-colors hover:text-mist-white">
                <Instagram className="h-4 w-4" aria-hidden="true" />
                {company.instagramHandle}
              </a>
              <span className="flex min-w-0 items-center gap-2">
                <MapPin className="h-4 w-4 text-ruby-light" aria-hidden="true" />
                {company.locationShort}
              </span>
            </motion.div>
          </motion.div>

          <motion.div
            initial={reducedMotion ? false : { opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.75, delay: 0.08 }}
            className="relative z-10 min-w-0"
          >
            <CoverflowGallery images={images} autoplayInterval={3600} transitionDuration={760} />
          </motion.div>
        </div>
      </div>
    </section>
  );
}

