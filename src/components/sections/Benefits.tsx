"use client";

import { motion } from "framer-motion";
import { Sparkles, Wrench, HeartHandshake, Award } from "lucide-react";
import { benefits } from "@/data/services";
import { useReducedMotion } from "@/hooks/useIntersectionObserver";

const iconMap = {
  Sparkles,
  Wrench,
  HeartHandshake,
  Award,
};

export function Benefits() {
  const reducedMotion = useReducedMotion();

  return (
    <section
      id="beneficios"
      aria-labelledby="beneficios-title"
      className="scroll-mt-24 bg-ink-black py-12 sm:py-16 lg:py-[4.5rem]"
    >
      <div className="container-section">
        <div className="mx-auto mb-10 max-w-2xl text-center lg:mb-12">
          <p className="section-eyebrow">Diferenciais</p>
          <h2 id="beneficios-title" className="section-title mt-2 text-mist-white">
            Por que escolher a Ruby
          </h2>
          <p className="section-copy">
            Cuidado que vai além da aparência — técnica, dedicação e
            transparência em cada etapa.
          </p>
        </div>

        <div className="grid auto-rows-fr grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
          {benefits.map((benefit, index) => {
            const Icon = iconMap[benefit.icon as keyof typeof iconMap] ?? Sparkles;
            return (
              <motion.article
                key={benefit.id}
                initial={reducedMotion ? false : { opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={
                  reducedMotion
                    ? { duration: 0 }
                    : { duration: 0.5, delay: index * 0.08 }
                }
                className="card-premium group h-full min-w-0 p-5 sm:p-6"
              >
                <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-ruby/10 text-ruby-light transition-all duration-300 group-hover:bg-ruby/20">
                  <Icon className="h-6 w-6" aria-hidden="true" />
                </div>
                <h3 className="text-balance font-display text-xl font-semibold leading-tight text-mist-white">
                  {benefit.title}
                </h3>
                <p className="mt-3 text-base leading-7 text-mist-gray">
                  {benefit.description}
                </p>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
