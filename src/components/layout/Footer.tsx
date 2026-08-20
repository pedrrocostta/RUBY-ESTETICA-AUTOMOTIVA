import Link from "next/link";
import { Instagram, MapPin, MessageCircle, Phone } from "lucide-react";
import { BrandLogo } from "@/components/layout/BrandLogo";
import { navigation } from "@/data/navigation";
import { company } from "@/data/company";
import { serviceCategories } from "@/data/services";

export function Footer() {
  const year = new Date().getFullYear();
  const allServices = serviceCategories.flatMap((cat) => cat.services);
  const footerLinkClass =
    "inline-flex min-h-11 max-w-full items-center rounded-md py-2 text-base leading-6 text-mist-gray transition-colors hover:text-mist-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ruby-light focus-visible:ring-offset-2 focus-visible:ring-offset-ink-graphite";

  return (
    <footer className="border-t border-white/5 bg-ink-graphite">
      <div className="container-section grid grid-cols-1 gap-10 py-12 md:grid-cols-2 md:gap-x-12 md:gap-y-14 md:py-16 lg:grid-cols-4 lg:gap-10 lg:py-20">
        {/* Marca */}
        <div className="flex min-w-0 flex-col items-start gap-5">
          <BrandLogo className="h-20 w-20 sm:h-24 sm:w-24" />
          <p className="max-w-sm text-base leading-7 text-[#C2C5CB]">
            Estética automotiva em Contagem, MG. Lavagem detalhada,
            higienização, polimento e proteção de pintura.
          </p>
          <p className="text-base leading-6 text-[#C2C5CB]">
            {company.locationShort}
          </p>
        </div>

        {/* Links rápidos */}
        <nav className="min-w-0" aria-label="Links rápidos">
          <h3 className="mb-3 font-display text-sm font-semibold uppercase tracking-[0.14em] text-mist-white">
            Navegação
          </h3>
          <ul className="flex flex-col">
            {navigation.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className={footerLinkClass}>
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        {/* Serviços resumidos */}
        <nav className="min-w-0" aria-label="Serviços">
          <h3 className="mb-3 font-display text-sm font-semibold uppercase tracking-[0.14em] text-mist-white">
            Serviços
          </h3>
          <ul className="flex flex-col">
            {allServices.slice(0, 7).map((service) => (
              <li key={service.id}>
                <Link href="#servicos" className={footerLinkClass}>
                  {service.name}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        {/* Contato */}
        <div className="min-w-0">
          <h3 className="mb-3 font-display text-sm font-semibold uppercase tracking-[0.14em] text-mist-white">
            Contato
          </h3>
          <address className="not-italic">
            <ul className="flex min-w-0 flex-col">
              <li className="min-w-0">
                <a
                  href={company.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`${footerLinkClass} gap-3`}
                >
                  <MessageCircle
                    className="h-5 w-5 shrink-0 text-ruby-light"
                    aria-hidden="true"
                  />
                  <span>WhatsApp</span>
                </a>
              </li>
              <li className="min-w-0">
                <a
                  href={`tel:${company.phone}`}
                  className={`${footerLinkClass} gap-3 [overflow-wrap:anywhere]`}
                >
                  <Phone
                    className="h-5 w-5 shrink-0 text-ruby-light"
                    aria-hidden="true"
                  />
                  <span className="min-w-0">{company.phoneDisplay}</span>
                </a>
              </li>
              <li className="min-w-0">
                <a
                  href={company.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`${footerLinkClass} gap-3 [overflow-wrap:anywhere]`}
                >
                  <Instagram
                    className="h-5 w-5 shrink-0 text-ruby-light"
                    aria-hidden="true"
                  />
                  <span className="min-w-0">{company.instagramHandle}</span>
                </a>
              </li>
              <li className="min-w-0">
                <a
                  href={company.googleMaps}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`${footerLinkClass} gap-3`}
                >
                  <MapPin
                    className="h-5 w-5 shrink-0 text-ruby-light"
                    aria-hidden="true"
                  />
                  <span>Ver no Google</span>
                </a>
              </li>
            </ul>
          </address>
        </div>
      </div>

      <div className="border-t border-white/5">
        <div className="container-section flex flex-col items-start justify-between gap-3 py-6 text-left md:flex-row md:items-center">
          <p className="max-w-3xl text-sm leading-6 text-mist-gray">
            © {year} Ruby Estética Automotiva — Retiro, Contagem – MG. Todos os
            direitos reservados.
          </p>
          <p className="text-sm leading-6 text-mist-gray/80">
            Ruby, o talento é aqui.
          </p>
        </div>
      </div>
    </footer>
  );
}
