import { useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import {
  METHOD_EXPECTATIONS,
  METHOD_INTRO,
  METHOD_STAGES,
  SITE_IMAGES,
  WHATSAPP_CONVERSATION_URL,
} from '../data/siteData';
import { EditorialImage } from './EditorialImage';
import { WhatsAppIcon } from './SocialLinks';

export function MethodSection() {
  const [activeStage, setActiveStage] = useState<1 | 2 | 3>(1);
  const shouldReduceMotion = useReducedMotion();

  const handleSelectStage = (stageId: 1 | 2 | 3) => {
    setActiveStage(stageId);
    const el = document.getElementById(`etapa-${stageId}`);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
  };

  return (
    <section id="metodo" className="border-b border-[#E5D7BC] bg-[#FBF7EC] py-16 md:py-24">
      <div className="mx-auto max-w-[1200px] px-5 md:px-8">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Coluna esquerda fixa em desktop: introdução, seletor e fotografia */}
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-24">
              <p className="text-xs font-medium text-[#6B5041]">Minha metodologia</p>
              <h2 className="font-display mt-2 text-balance text-3xl leading-tight font-semibold text-[#3B281E] md:text-[2.6rem]">
                Método{' '}
                <span
                  style={{ fontFamily: 'var(--font-script)' }}
                  className="text-[1.18em] font-normal text-[#8E6220]"
                >
                  Viver Bem
                </span>
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#543D30]">{METHOD_INTRO}</p>

              {/* Seletor interativo de etapa com indicador deslizante suave */}
              <div
                role="tablist"
                aria-label="Etapas do Método Viver Bem"
                className="mt-6 flex flex-wrap gap-2"
              >
                {METHOD_STAGES.map((stage) => {
                  const isActive = activeStage === stage.id;
                  return (
                    <button
                      key={stage.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => handleSelectStage(stage.id)}
                      className={`relative min-h-[40px] shrink-0 cursor-pointer whitespace-nowrap rounded-lg px-3.5 py-2 text-xs font-medium transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C9963B] ${
                        isActive
                          ? 'text-[#FBF7EC]'
                          : 'border border-[#E5D7BC] bg-[#F5ECD7]/70 text-[#3B281E] hover:bg-[#EFE0B4]/70'
                      }`}
                    >
                      {isActive && (
                        <motion.span
                          layoutId={shouldReduceMotion ? undefined : 'activeMethodTab'}
                          transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
                          aria-hidden="true"
                          className="absolute inset-0 rounded-lg bg-[#4A3224]"
                        />
                      )}
                      <span className="relative z-10">
                        {stage.number}. {stage.title}
                      </span>
                    </button>
                  );
                })}
              </div>

              <EditorialImage
                src={SITE_IMAGES.method}
                alt="Caderno em linho claro, caneta marrom, xícara de chá e peras frescas sob luz suave da manhã"
                caption="Escuta, acolhimento e constância"
                className="mt-8 aspect-[4/3] w-full rounded-2xl border border-[#E5D7BC]"
              />
            </div>
          </div>

          {/* Coluna direita: as 3 etapas completas acessíveis no DOM */}
          <div className="space-y-6 lg:col-span-7">
            {METHOD_STAGES.map((stage) => {
              const isHighlighted = activeStage === stage.id;
              return (
                <article
                  key={stage.id}
                  id={`etapa-${stage.id}`}
                  onClick={() => setActiveStage(stage.id)}
                  className={`cursor-pointer rounded-2xl border p-6 transition-[border-color,background-color,transform] duration-150 md:p-8 ${
                    isHighlighted
                      ? 'border-[#C9963B] bg-[#F5ECD7]/85'
                      : 'border-[#E5D7BC] bg-[#FBF7EC] hover:border-[#D4B87E]'
                  }`}
                >
                  <div className="flex flex-wrap items-baseline justify-between gap-3">
                    <div className="flex items-baseline gap-3">
                      <span className="font-display text-2xl font-semibold text-[#8E6220] tabular-nums md:text-3xl">
                        {stage.number}.
                      </span>
                      <h3 className="font-display text-2xl font-semibold text-[#3B281E] md:text-3xl">
                        {stage.title}
                      </h3>
                    </div>
                    <span className="text-xs font-medium text-[#6B5041]">
                      Fase {stage.id} de 3
                    </span>
                  </div>

                  <p className="mt-2 text-sm font-medium text-[#6B5041]">{stage.subtitle}</p>

                  <div className="mt-5 space-y-3 text-base leading-relaxed text-[#543D30]">
                    {stage.paragraphs.map((text, idx) => (
                      <p key={idx}>{text}</p>
                    ))}
                  </div>

                  <div className="mt-6 border-t border-[#E5D7BC] pt-5">
                    <p className="text-sm leading-relaxed font-medium text-[#3B281E]">
                      {stage.objective}
                    </p>
                    <ul className="mt-4 grid gap-2 sm:grid-cols-2">
                      {stage.highlights.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2 text-sm text-[#543D30]"
                        >
                          <span aria-hidden="true" className="mt-0.5 text-[#8E6220]">
                            •
                          </span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </article>
              );
            })}
          </div>
        </div>

        {/* O que você pode esperar do meu método */}
        <div className="mt-16 border-t border-[#E5D7BC] pt-12">
          <div className="max-w-2xl">
            <p className="text-xs font-medium text-[#6B5041]">Na prática do acompanhamento</p>
            <h3 className="font-display mt-2 text-2xl font-semibold text-[#3B281E] md:text-3xl">
              O que você pode esperar do meu método?
            </h3>
          </div>

          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {METHOD_EXPECTATIONS.map((item) => (
              <div
                key={item.number}
                className="rounded-2xl border border-[#E5D7BC] bg-[#F5ECD7]/45 p-6"
              >
                <span className="font-display text-xl font-semibold text-[#8E6220] tabular-nums">
                  {item.number}.
                </span>
                <h4 className="font-display mt-2 text-xl font-semibold text-[#3B281E]">
                  {item.title}
                </h4>
                <p className="mt-2.5 text-sm leading-relaxed text-[#543D30]">
                  {item.description}
                </p>
              </div>
            ))}
          </div>

          {/* Único botão exclusivo para tirar dúvidas e conhecer o método sem compromisso */}
          <div className="mt-10 flex flex-col justify-between gap-5 rounded-2xl border border-[#C9963B] bg-[#F5ECD7]/80 p-6 md:flex-row md:items-center md:p-7">
            <div className="max-w-xl">
              <h4 className="font-display text-2xl font-semibold text-[#3B281E]">
                Quer conhecer o método antes de escolher um plano?
              </h4>
              <p className="mt-1.5 text-sm leading-relaxed text-[#543D30] md:text-base">
                Converse comigo no WhatsApp sem compromisso para tirar suas dúvidas e decidir depois
                com calma.
              </p>
            </div>

            <a
              href={WHATSAPP_CONVERSATION_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[48px] shrink-0 items-center justify-center gap-2.5 whitespace-nowrap rounded-lg bg-[#4A3224] px-5 py-3 text-sm font-medium text-[#FBF7EC] transition-colors duration-150 hover:bg-[#3B281E] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C9963B]"
            >
              <WhatsAppIcon className="h-4 w-4" />
              Tirar dúvidas e conhecer o método
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
