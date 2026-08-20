"use client";

import { motion } from "framer-motion";
import { Sparkles, Shield, Heart, Award } from "lucide-react";
import { company } from "@/data/company";
import { useReducedMotion } from "@/hooks/useIntersectionObserver";

const values = [
  { icon: Sparkles, title: "Técnica", desc: "Métodos adequados a cada superfície" },
  { icon: Shield, title: "Proteção", desc: "Produtos que preservam o veículo" },
  { icon: Heart, title: "Dedicação", desc: "Atenção individual a cada carro" },
  { icon: Award, title: "Resultado", desc: "Acabamento que se vê e se sente" },
];

export function About() {
  const reducedMotion = useReducedMotion();

  return (
    <section
      id="sobre"
      aria-labelledby="sobre-title"
      className="scroll-mt-24 bg-ink-black py-12 sm:py-16 lg:py-[4.5rem]"
    >
      <div className="container-section">
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-8 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:items-start lg:gap-12">
          <div className="min-w-0 lg:sticky lg:top-28">
            <p className="section-eyebrow">Quem somos</p>
            <h2 id="sobre-title" className="section-title mt-2 max-w-[14ch] text-balance text-mist-white">
              Detalhamento não é excesso. É cuidado.
            </h2>
            <p className="section-copy max-w-[42ch] text-pretty">
              A Ruby trabalha cada superfície com atenção, técnica e uma avaliação adequada ao estado real do veículo.
            </p>
          </div>

          <div className="min-w-0">
            <div className="grid gap-5 text-base leading-7 text-[#C4C8CE] sm:text-[1.04rem] sm:leading-8">
              <motion.p
                initial={reducedMotion ? false : { opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
              >
                A <strong className="text-mist-white">{company.name}</strong> nasceu da convicção de que estética automotiva não é luxo — é preservação. Localizada no bairro Retiro, em Contagem (MG), atua com lavagem detalhada, higienização interna, polimento técnico e proteção de pintura.
              </motion.p>

              <motion.p
                initial={reducedMotion ? false : { opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
              >
                Cada veículo passa por uma avaliação honesta antes do serviço. A condição da pintura, do interior e a expectativa do cliente orientam um trabalho sob medida, com produtos e técnicas adequados a cada superfície.
              </motion.p>

              <motion.p
                initial={reducedMotion ? false : { opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
              >
                O conceito da marca resume essa abordagem: <em className="font-semibold text-ruby-light">&ldquo;{company.concept}&rdquo;</em>. O talento está na execução e no detalhe que transforma a percepção ao toque e ao olhar.
              </motion.p>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-2">
              {values.map((item, index) => {
                const Icon = item.icon;
                return (
                  <motion.article
                    key={item.title}
                    initial={reducedMotion ? false : { opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={
                      reducedMotion
                        ? { duration: 0 }
                        : { duration: 0.4, delay: index * 0.06 }
                    }
                    className="card-premium flex h-full min-w-0 items-start gap-4 p-5 text-left"
                  >
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-ruby/10 text-ruby-light">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div className="min-w-0">
                      <h3 className="font-display text-lg font-semibold leading-tight text-mist-white">{item.title}</h3>
                      <p className="mt-2 text-base leading-7 text-[#B8BCC3]">{item.desc}</p>
                    </div>
                  </motion.article>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
