"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, Check, MessageCircle } from "lucide-react";
import { company } from "@/data/company";
import { buildSchedulingMessage, buildWhatsAppUrl } from "@/lib/whatsapp";
import { cn } from "@/lib/utils";

type ContactData = {
  name: string;
  phone: string;
  email: string;
};

type ContactErrors = Partial<Record<keyof ContactData, string>>;

const schedulingServices = [
  { label: "POLIMENTO TÉCNICO", messageLabel: "Polimento Técnico" },
  { label: "LAVAGEM DETALHADA", messageLabel: "Lavagem Detalhada" },
  { label: "VITRIFICAÇÃO", messageLabel: "Vitrificação" },
  { label: "HIGIENIZAÇÃO INTERNA", messageLabel: "Higienização Interna" },
  { label: "TRATAMENTO DE COURO", messageLabel: "Tratamento de Couro" },
  { label: "RESTAURAÇÃO DE FAROL", messageLabel: "Restauração de Farol" },
  { label: "RESTAURAÇÃO DE PLÁSTICOS", messageLabel: "Restauração de Plásticos" },
] as const;

function formatBrazilianPhone(value: string) {
  const digits = value.replace(/\D/g, "").slice(0, 11);
  if (digits.length <= 2) return digits ? `(${digits}` : "";
  if (digits.length <= 6) return `(${digits.slice(0, 2)}) ${digits.slice(2)}`;
  if (digits.length <= 10) {
    return `(${digits.slice(0, 2)}) ${digits.slice(2, 6)}-${digits.slice(6)}`;
  }
  return `(${digits.slice(0, 2)}) ${digits.slice(2, 7)}-${digits.slice(7)}`;
}

export function QuoteForm() {
  const [step, setStep] = useState<1 | 2>(1);
  const [contact, setContact] = useState<ContactData>({ name: "", phone: "", email: "" });
  const [errors, setErrors] = useState<ContactErrors>({});
  const [selectedService, setSelectedService] = useState<string | null>(null);
  const nameRef = useRef<HTMLInputElement>(null);
  const phoneRef = useRef<HTMLInputElement>(null);
  const emailRef = useRef<HTMLInputElement>(null);
  const serviceHeadingRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    if (step === 2) serviceHeadingRef.current?.focus();
  }, [step]);

  const validateContact = (): ContactErrors => {
    const nextErrors: ContactErrors = {};
    const phoneDigits = contact.phone.replace(/\D/g, "");
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (contact.name.trim().length < 3) nextErrors.name = "Informe seu nome completo.";
    if (phoneDigits.length < 10) nextErrors.phone = "Informe um telefone com DDD.";
    if (!emailPattern.test(contact.email.trim())) nextErrors.email = "Informe um e-mail válido.";

    setErrors(nextErrors);
    return nextErrors;
  };

  const focusFirstInvalidField = (nextErrors: ContactErrors) => {
    const target = nextErrors.name ? nameRef : nextErrors.phone ? phoneRef : nextErrors.email ? emailRef : null;
    window.setTimeout(() => target?.current?.focus(), 0);
  };

  const continueToServices = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextErrors = validateContact();
    if (Object.keys(nextErrors).length > 0) {
      focusFirstInvalidField(nextErrors);
      return;
    }
    setStep(2);
  };

  const openWhatsApp = (service: (typeof schedulingServices)[number]) => {
    const nextErrors = validateContact();
    if (Object.keys(nextErrors).length > 0) {
      setStep(1);
      focusFirstInvalidField(nextErrors);
      return;
    }

    setSelectedService(service.label);
    const message = buildSchedulingMessage({
      service: service.messageLabel,
      name: contact.name.trim(),
      phone: contact.phone,
      email: contact.email.trim(),
    });
    const url = buildWhatsAppUrl(company.whatsappNumber, message);
    const whatsappWindow = window.open(url, "_blank", "noopener,noreferrer");
    if (!whatsappWindow) window.location.href = url;
  };

  const inputClassName = (hasError: boolean) =>
    cn(
      "w-full rounded-xl border bg-ink-black/55 px-4 py-4 text-[1.02rem] text-mist-white placeholder:text-mist-gray/55 transition-colors focus:ring-2 focus:ring-ruby/20",
      hasError ? "border-ruby focus:border-ruby" : "border-white/10 focus:border-ruby/60",
    );

  return (
    <div>
      <ol className="mb-8 grid grid-cols-2 gap-2 sm:gap-3" aria-label="Etapas do agendamento">
        <li
          className={cn(
            "min-w-0 flex items-center gap-2 rounded-xl border px-3 py-3 text-[0.82rem] font-semibold sm:gap-3 sm:px-4 sm:text-sm",
            step === 1 ? "border-ruby/45 bg-ruby/10 text-white" : "border-white/10 bg-white/[0.04] text-mist-gray",
          )}
          aria-current={step === 1 ? "step" : undefined}
        >
          <span className="flex h-7 w-7 items-center justify-center rounded-full bg-ruby text-xs text-white">
            {step === 2 ? <Check className="h-4 w-4" aria-hidden="true" /> : "1"}
          </span>
          1. Dados
        </li>
        <li
          className={cn(
            "min-w-0 flex items-center gap-2 rounded-xl border px-3 py-3 text-[0.82rem] font-semibold sm:gap-3 sm:px-4 sm:text-sm",
            step === 2 ? "border-ruby/45 bg-ruby/10 text-white" : "border-white/10 bg-white/[0.04] text-mist-gray",
          )}
          aria-current={step === 2 ? "step" : undefined}
        >
          <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white/10 text-xs text-white">2</span>
          2. Serviço
        </li>
      </ol>

      {step === 1 ? (
        <form onSubmit={continueToServices} noValidate className="space-y-5">
          <div>
            <label htmlFor="name" className="mb-2 block text-[0.95rem] font-semibold text-mist-white">
              Nome completo
            </label>
            <input
              ref={nameRef}
              id="name"
              name="name"
              type="text"
              autoComplete="name"
              value={contact.name}
              onChange={(event) => {
                setContact((current) => ({ ...current, name: event.target.value }));
                if (errors.name) setErrors((current) => ({ ...current, name: undefined }));
              }}
              className={inputClassName(Boolean(errors.name))}
              placeholder="Como podemos chamar você?"
              aria-invalid={Boolean(errors.name)}
              aria-describedby={errors.name ? "name-error" : undefined}
              required
            />
            {errors.name ? <p id="name-error" className="mt-2 text-sm font-medium leading-6 text-ruby-light" role="alert">{errors.name}</p> : null}
          </div>

          <div className="grid gap-5 md:grid-cols-2">
            <div className="min-w-0">
              <label htmlFor="phone" className="mb-2 block text-[0.95rem] font-semibold text-mist-white">
                WhatsApp / telefone
              </label>
              <input
                ref={phoneRef}
                id="phone"
                name="phone"
                type="tel"
                inputMode="tel"
                autoComplete="tel"
                value={contact.phone}
                onChange={(event) => {
                  setContact((current) => ({ ...current, phone: formatBrazilianPhone(event.target.value) }));
                  if (errors.phone) setErrors((current) => ({ ...current, phone: undefined }));
                }}
                className={inputClassName(Boolean(errors.phone))}
                placeholder="(31) 99999-9999"
                aria-invalid={Boolean(errors.phone)}
                aria-describedby={errors.phone ? "phone-error" : undefined}
                required
              />
              {errors.phone ? <p id="phone-error" className="mt-2 text-sm font-medium leading-6 text-ruby-light" role="alert">{errors.phone}</p> : null}
            </div>

            <div className="min-w-0">
              <label htmlFor="email" className="mb-2 block text-[0.95rem] font-semibold text-mist-white">
                E-mail
              </label>
              <input
                ref={emailRef}
                id="email"
                name="email"
                type="email"
                autoComplete="email"
                value={contact.email}
                onChange={(event) => {
                  setContact((current) => ({ ...current, email: event.target.value }));
                  if (errors.email) setErrors((current) => ({ ...current, email: undefined }));
                }}
                className={inputClassName(Boolean(errors.email))}
                placeholder="voce@email.com"
                aria-invalid={Boolean(errors.email)}
                aria-describedby={errors.email ? "email-error" : undefined}
                required
              />
              {errors.email ? <p id="email-error" className="mt-2 text-sm font-medium leading-6 text-ruby-light" role="alert">{errors.email}</p> : null}
            </div>
          </div>

          <button type="submit" className="btn-primary w-full sm:w-auto">
            Continuar para escolher o serviço
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </form>
      ) : (
        <div>
          <div className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="section-eyebrow">Escolha uma opção</p>
              <h3
                ref={serviceHeadingRef}
                tabIndex={-1}
                className="mt-2 font-display text-2xl font-bold text-mist-white outline-none sm:text-3xl"
              >
                Qual serviço você deseja agendar?
              </h3>
            </div>
            <button type="button" onClick={() => setStep(1)} className="btn-secondary self-start px-4">
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              Voltar
            </button>
          </div>

          <div className="grid gap-3 md:grid-cols-2">
            {schedulingServices.map((service) => (
              <button
                key={service.label}
                type="button"
                onClick={() => openWhatsApp(service)}
                className={cn(
                  "group flex min-h-24 min-w-0 items-center justify-between gap-4 rounded-2xl border bg-gradient-to-br from-white/[0.075] to-ink-card p-5 text-left shadow-lg transition-all hover:-translate-y-0.5 hover:border-ruby/50 hover:bg-ruby/10 focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-ruby-light",
                  selectedService === service.label ? "border-ruby bg-ruby/10" : "border-white/10",
                )}
                aria-label={`Agendar ${service.messageLabel} pelo WhatsApp`}
              >
                <span className="min-w-0 font-display text-base font-bold leading-6 text-mist-white">{service.label}</span>
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-ruby/15 text-ruby-light transition-colors group-hover:bg-ruby group-hover:text-white">
                  <MessageCircle className="h-5 w-5" aria-hidden="true" />
                </span>
              </button>
            ))}
          </div>
          <p className="mt-5 text-sm leading-6 text-mist-gray">
            Ao selecionar um serviço, o WhatsApp da Ruby será aberto com seus dados e a solicitação já preenchidos.
          </p>
        </div>
      )}
    </div>
  );
}
