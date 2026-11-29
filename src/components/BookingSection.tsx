import { useMemo, useState, type FormEvent } from 'react';
import { Check, Copy, ExternalLink } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import {
  NUTRITIONIST_PROFILE,
  PLANS,
  type PlanId,
} from '../data/siteData';

interface BookingSectionProps {
  selectedPlan: PlanId | null;
  onChangePlan: (planId: PlanId | null) => void;
}

const OBJECTIVES = [
  'Conhecer melhor o Método Viver Bem antes de decidir',
  'Melhorar minha relação com a comida (sem dietas)',
  'Ganho de massa muscular',
  'Sair da obesidade com saúde e leveza',
  'Superar episódios de compulsão alimentar',
  'Recuperação de comportamentos restritivos',
  'Saúde da mulher e organização da rotina',
  'Outro',
];

const TIME_SLOTS = [
  'Manhã (08h às 12h)',
  'Tarde (13h às 18h)',
  'Início da noite (18h às 20h)',
  'Horário flexível (ou só quero tirar dúvidas)',
  'Outro',
];

interface FormErrors {
  name?: string;
  phone?: string;
  customObjective?: string;
  customTimeSlot?: string;
}

function formatBrazilianPhone(value: string): string {
  const digits = value.replace(/\D/g, '').slice(0, 11);
  if (digits.length === 0) return '';
  if (digits.length <= 2) return `(${digits}`;
  if (digits.length <= 6) return `(${digits.slice(0, 2)}) ${digits.slice(2)}`;
  if (digits.length <= 10) {
    return `(${digits.slice(0, 2)}) ${digits.slice(2, 6)}-${digits.slice(6)}`;
  }
  return `(${digits.slice(0, 2)}) ${digits.slice(2, 7)}-${digits.slice(7)}`;
}

export function BookingSection({ selectedPlan, onChangePlan }: BookingSectionProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [objective, setObjective] = useState(OBJECTIVES[0]);
  const [customObjective, setCustomObjective] = useState('');
  const [timeSlot, setTimeSlot] = useState(TIME_SLOTS[0]);
  const [customTimeSlot, setCustomTimeSlot] = useState('');
  const [notes, setNotes] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  const activePlan = useMemo(
    () => (selectedPlan ? PLANS.find((p) => p.id === selectedPlan) ?? null : null),
    [selectedPlan]
  );

  const resolvedObjective = useMemo(() => {
    if (objective === 'Outro') {
      return customObjective.trim() || 'Outro objetivo';
    }
    return objective;
  }, [objective, customObjective]);

  const resolvedTimeSlot = useMemo(() => {
    if (timeSlot === 'Outro') {
      return customTimeSlot.trim() || 'Outro horário';
    }
    return timeSlot;
  }, [timeSlot, customTimeSlot]);

  const formattedMessage = useMemo(() => {
    const cleanName = name.trim() || 'Paciente';
    const cleanPhone = phone.trim();
    const cleanNotes = notes.trim();

    const introLine = activePlan
      ? `Olá, Fernanda! Gostaria de agendar minha consulta pelo Método Viver Bem (100% online).`
      : `Olá, Fernanda! Gostaria de conversar sobre como funciona o Método Viver Bem para depois decidir se vou aderir a algum plano.`;

    const planLine = activePlan
      ? `*Plano de interesse:* ${activePlan.name} (${
          activePlan.priceInstallment
            ? `${activePlan.priceInstallment} ou ${activePlan.priceCash} à vista`
            : activePlan.priceCash
        })`
      : `*Interesse:* Conversar sobre o método antes de escolher um plano`;

    const lines = [
      introLine,
      ``,
      `*Nome:* ${cleanName}`,
      cleanPhone ? `*WhatsApp:* ${cleanPhone}` : '',
      planLine,
      `*Objetivo principal:* ${resolvedObjective}`,
      `*Melhor período:* ${resolvedTimeSlot}`,
      cleanNotes ? `*Observações:* ${cleanNotes}` : '',
    ].filter(Boolean);

    return lines.join('\n');
  }, [name, phone, activePlan, resolvedObjective, resolvedTimeSlot, notes]);

  const whatsappUrl = useMemo(() => {
    const cleanNumber = NUTRITIONIST_PROFILE.whatsappNumber.replace(/\D/g, '');
    return `https://wa.me/${cleanNumber}?text=${encodeURIComponent(formattedMessage)}`;
  }, [formattedMessage]);

  const validate = (): boolean => {
    const nextErrors: FormErrors = {};
    if (name.trim().length < 2) {
      nextErrors.name = 'Informe seu nome para continuarmos.';
    }
    const digitsOnly = phone.replace(/\D/g, '');
    if (digitsOnly.length < 10) {
      nextErrors.phone = 'Informe um WhatsApp válido com DDD.';
    }
    if (objective === 'Outro' && customObjective.trim().length < 3) {
      nextErrors.customObjective = 'Descreva brevemente o seu objetivo.';
    }
    if (timeSlot === 'Outro' && customTimeSlot.trim().length < 2) {
      nextErrors.customTimeSlot = 'Informe qual período ou horário prefere.';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!validate()) {
      return;
    }
    setSubmitted(true);
  };

  const handleCopyMessage = async () => {
    try {
      await navigator.clipboard.writeText(formattedMessage);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section id="agendamento" className="border-b border-[#E5D7BC] bg-[#F5ECD7]/70 py-16 md:py-24">
      <div className="mx-auto max-w-[1200px] px-5 md:px-8">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Coluna informativa */}
          <div className="lg:col-span-5">
            <p className="text-xs font-medium text-[#6B5041]">Pré-agendamento online</p>
            <h2 className="font-display mt-2 text-balance text-3xl leading-tight font-semibold text-[#3B281E] md:text-4xl">
              Vamos dar o primeiro passo juntas?
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#543D30]">
              Preencha seus dados ao lado para preparar sua mensagem e alinharmos o melhor horário
              para o seu atendimento.
            </p>

            <div className="mt-8 rounded-2xl border border-[#E5D7BC] bg-[#FBF7EC] p-6">
              {activePlan ? (
                <>
                  <p className="text-xs font-medium text-[#6B5041]">Plano selecionado</p>
                  <p className="font-display mt-1 text-2xl font-semibold text-[#3B281E]">
                    {activePlan.name}
                  </p>
                  <p className="mt-1 text-sm font-medium text-[#543D30] tabular-nums">
                    {activePlan.priceInstallment
                      ? `${activePlan.priceInstallment} ou ${activePlan.priceCash} à vista`
                      : activePlan.priceCash}
                  </p>
                </>
              ) : (
                <>
                  <p className="text-xs font-medium text-[#6B5041]">Atendimento flexível</p>
                  <p className="font-display mt-1 text-2xl font-semibold text-[#3B281E]">
                    Ainda sem plano definido
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-[#543D30]">
                    Você pode escolher um plano ao lado ou seguir sem compromisso para conversarmos
                    primeiro.
                  </p>
                </>
              )}
            </div>

            <div className="mt-6 space-y-1 text-sm text-[#543D30]">
              <p>
                <span className="font-medium text-[#3B281E]">WhatsApp:</span>{' '}
                {NUTRITIONIST_PROFILE.whatsappFormatted}
              </p>
              <p>
                <span className="font-medium text-[#3B281E]">Instagram:</span>{' '}
                <a
                  href={NUTRITIONIST_PROFILE.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline decoration-[#C9963B] underline-offset-4 hover:text-[#3B281E]"
                >
                  {NUTRITIONIST_PROFILE.instagramHandle}
                </a>
              </p>
            </div>
          </div>

          {/* Formulário rápido */}
          <div className="lg:col-span-7">
            <div className="rounded-2xl border border-[#E5D7BC] bg-[#FBF7EC] p-6 md:p-8">
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="booking-name"
                      className="block text-sm font-medium text-[#3B281E]"
                    >
                      Seu nome completo
                    </label>
                    <input
                      id="booking-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => {
                        setName(e.target.value);
                        if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                      }}
                      placeholder="Como prefere ser chamada"
                      className="mt-1.5 w-full rounded-lg border border-[#D4B87E] bg-[#FBF7EC] px-3.5 py-2.5 text-sm text-[#3B281E] placeholder:text-[#8A7060] focus:border-[#4A3224] focus:outline-none"
                    />
                    {errors.name && (
                      <p role="alert" className="mt-1 text-xs font-medium text-[#8B2E1F]">
                        {errors.name}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="booking-phone"
                      className="block text-sm font-medium text-[#3B281E]"
                    >
                      Seu WhatsApp (com DDD)
                    </label>
                    <input
                      id="booking-phone"
                      type="tel"
                      inputMode="numeric"
                      required
                      value={phone}
                      onChange={(e) => {
                        setPhone(formatBrazilianPhone(e.target.value));
                        if (errors.phone) setErrors((prev) => ({ ...prev, phone: undefined }));
                      }}
                      placeholder="(11) 99999-9999"
                      className="mt-1.5 w-full rounded-lg border border-[#D4B87E] bg-[#FBF7EC] px-3.5 py-2.5 text-sm text-[#3B281E] tabular-nums placeholder:text-[#8A7060] focus:border-[#4A3224] focus:outline-none"
                    />
                    {errors.phone && (
                      <p role="alert" className="mt-1 text-xs font-medium text-[#8B2E1F]">
                        {errors.phone}
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <span className="block text-sm font-medium text-[#3B281E]">
                    Como prefere iniciar?
                  </span>
                  <div className="mt-2 grid gap-2 sm:grid-cols-2">
                    <button
                      type="button"
                      onClick={() => {
                        onChangePlan(null);
                        setSubmitted(false);
                      }}
                      className={`min-h-[42px] cursor-pointer rounded-lg border px-3.5 py-2.5 text-left text-xs font-medium transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C9963B] sm:col-span-2 ${
                        selectedPlan === null
                          ? 'border-[#4A3224] bg-[#4A3224] text-[#FBF7EC]'
                          : 'border-[#E5D7BC] bg-[#F5ECD7]/55 text-[#3B281E] hover:bg-[#EFE0B4]/60'
                      }`}
                    >
                      <span className="block">Ainda não escolhi um plano</span>
                      <span
                        className={`mt-0.5 block ${
                          selectedPlan === null ? 'text-[#EFE0B4]' : 'text-[#6B5041]'
                        }`}
                      >
                        Conversar primeiro antes de decidir
                      </span>
                    </button>

                    {PLANS.map((plan) => {
                      const active = plan.id === selectedPlan;
                      return (
                        <button
                          key={plan.id}
                          type="button"
                          onClick={() => {
                            onChangePlan(plan.id);
                            setSubmitted(false);
                          }}
                          className={`min-h-[42px] cursor-pointer rounded-lg border px-3 py-2 text-left text-xs font-medium transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C9963B] ${
                            active
                              ? 'border-[#4A3224] bg-[#4A3224] text-[#FBF7EC]'
                              : 'border-[#E5D7BC] bg-[#F5ECD7]/55 text-[#3B281E] hover:bg-[#EFE0B4]/60'
                          }`}
                        >
                          <span className="block">{plan.name}</span>
                          <span
                            className={`mt-0.5 block tabular-nums ${
                              active ? 'text-[#EFE0B4]' : 'text-[#6B5041]'
                            }`}
                          >
                            {plan.priceInstallment || plan.priceCash}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="booking-objective"
                      className="block text-sm font-medium text-[#3B281E]"
                    >
                      Principal objetivo hoje
                    </label>
                    <select
                      id="booking-objective"
                      value={objective}
                      onChange={(e) => {
                        setObjective(e.target.value);
                        if (errors.customObjective) {
                          setErrors((prev) => ({ ...prev, customObjective: undefined }));
                        }
                      }}
                      className="mt-1.5 w-full rounded-lg border border-[#D4B87E] bg-[#FBF7EC] px-3.5 py-2.5 text-sm text-[#3B281E] focus:border-[#4A3224] focus:outline-none"
                    >
                      {OBJECTIVES.map((item) => (
                        <option key={item} value={item}>
                          {item}
                        </option>
                      ))}
                    </select>

                    {objective === 'Outro' && (
                      <div className="mt-2.5">
                        <label htmlFor="booking-custom-objective" className="sr-only">
                          Descreva seu objetivo
                        </label>
                        <input
                          id="booking-custom-objective"
                          type="text"
                          value={customObjective}
                          onChange={(e) => {
                            setCustomObjective(e.target.value);
                            if (errors.customObjective) {
                              setErrors((prev) => ({ ...prev, customObjective: undefined }));
                            }
                          }}
                          placeholder="Conte qual é o seu objetivo"
                          className="w-full rounded-lg border border-[#D4B87E] bg-[#FBF7EC] px-3.5 py-2 text-sm text-[#3B281E] placeholder:text-[#8A7060] focus:border-[#4A3224] focus:outline-none"
                        />
                        {errors.customObjective && (
                          <p role="alert" className="mt-1 text-xs font-medium text-[#8B2E1F]">
                            {errors.customObjective}
                          </p>
                        )}
                      </div>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="booking-time"
                      className="block text-sm font-medium text-[#3B281E]"
                    >
                      Melhor período para conversar ou consultar
                    </label>
                    <select
                      id="booking-time"
                      value={timeSlot}
                      onChange={(e) => {
                        setTimeSlot(e.target.value);
                        if (errors.customTimeSlot) {
                          setErrors((prev) => ({ ...prev, customTimeSlot: undefined }));
                        }
                      }}
                      className="mt-1.5 w-full rounded-lg border border-[#D4B87E] bg-[#FBF7EC] px-3.5 py-2.5 text-sm text-[#3B281E] focus:border-[#4A3224] focus:outline-none"
                    >
                      {TIME_SLOTS.map((slot) => (
                        <option key={slot} value={slot}>
                          {slot}
                        </option>
                      ))}
                    </select>

                    {timeSlot === 'Outro' && (
                      <div className="mt-2.5">
                        <label htmlFor="booking-custom-time" className="sr-only">
                          Informe seu melhor horário
                        </label>
                        <input
                          id="booking-custom-time"
                          type="text"
                          value={customTimeSlot}
                          onChange={(e) => {
                            setCustomTimeSlot(e.target.value);
                            if (errors.customTimeSlot) {
                              setErrors((prev) => ({ ...prev, customTimeSlot: undefined }));
                            }
                          }}
                          placeholder="Ex.: Sábados pela manhã ou após 20h"
                          className="w-full rounded-lg border border-[#D4B87E] bg-[#FBF7EC] px-3.5 py-2 text-sm text-[#3B281E] placeholder:text-[#8A7060] focus:border-[#4A3224] focus:outline-none"
                        />
                        {errors.customTimeSlot && (
                          <p role="alert" className="mt-1 text-xs font-medium text-[#8B2E1F]">
                            {errors.customTimeSlot}
                          </p>
                        )}
                      </div>
                    )}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="booking-notes"
                    className="block text-sm font-medium text-[#3B281E]"
                  >
                    Quer me contar algo antes? (opcional)
                  </label>
                  <textarea
                    id="booking-notes"
                    rows={3}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Ex.: rotina de trabalho, histórico ou dúvida sobre como funciona o método"
                    className="mt-1.5 w-full rounded-lg border border-[#D4B87E] bg-[#FBF7EC] px-3.5 py-2.5 text-sm text-[#3B281E] placeholder:text-[#8A7060] focus:border-[#4A3224] focus:outline-none"
                  />
                </div>

                <div className="flex flex-wrap items-center gap-4 pt-1">
                  <button
                    type="submit"
                    className="inline-flex min-h-[48px] cursor-pointer items-center justify-center whitespace-nowrap rounded-lg bg-[#4A3224] px-6 py-3 text-sm font-medium text-[#FBF7EC] transition-colors duration-150 hover:bg-[#3B281E] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C9963B]"
                  >
                    {activePlan ? 'Preparar pré-agendamento' : 'Preparar mensagem para WhatsApp'}
                  </button>

                  <button
                    type="button"
                    onClick={handleCopyMessage}
                    className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 whitespace-nowrap rounded-lg border border-[#E5D7BC] px-4 py-2.5 text-sm font-medium text-[#4A3224] transition-colors duration-150 hover:bg-[#F5ECD7] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C9963B]"
                  >
                    {copied ? (
                      <>
                        <Check className="h-4 w-4 text-[#8E6220]" aria-hidden="true" />
                        Mensagem copiada
                      </>
                    ) : (
                      <>
                        <Copy className="h-4 w-4" aria-hidden="true" />
                        Copiar resumo
                      </>
                    )}
                  </button>
                </div>
              </form>

              {submitted && (
                <motion.div
                  role="status"
                  initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
                  className="mt-6 rounded-xl border border-[#C9963B] bg-[#EFE0B4]/60 p-5"
                >
                  <p className="font-display text-xl font-semibold text-[#3B281E]">
                    Mensagem pronta para envio
                  </p>
                  <p className="mt-1 text-sm text-[#543D30]">
                    Clique no botão abaixo para abrir a conversa no WhatsApp já com os seus dados
                    preenchidos.
                  </p>

                  <pre className="mt-3 overflow-x-auto rounded-lg border border-[#E5D7BC] bg-[#FBF7EC] p-3.5 font-sans text-xs leading-relaxed whitespace-pre-wrap text-[#3B281E]">
                    {formattedMessage}
                  </pre>

                  <div className="mt-4 flex flex-wrap items-center gap-3">
                    <a
                      href={whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[44px] items-center gap-2 whitespace-nowrap rounded-lg bg-[#4A3224] px-5 py-2.5 text-sm font-medium text-[#FBF7EC] transition-colors duration-150 hover:bg-[#3B281E] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C9963B]"
                    >
                      Conversar no WhatsApp
                      <ExternalLink className="h-4 w-4" aria-hidden="true" />
                    </a>

                    <button
                      type="button"
                      onClick={() => setSubmitted(false)}
                      className="min-h-[44px] cursor-pointer px-3 text-sm font-medium text-[#543D30] underline underline-offset-4 hover:text-[#3B281E]"
                    >
                      Editar informações
                    </button>
                  </div>
                </motion.div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
