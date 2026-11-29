import { SITE_IMAGES } from '../data/siteData';
import { EditorialImage } from './EditorialImage';

interface HeroSectionProps {
  onExplorePlans: () => void;
  onExploreMethod: () => void;
}

const PILLARS = [
  {
    label: 'Atendimento',
    value: '100% Online',
    detail: 'Consultas por vídeo com acolhimento onde você estiver',
  },
  {
    label: 'Abordagem',
    value: 'Sem dietas restritivas',
    detail: 'Estratégias gentis, flexíveis e possíveis na vida real',
  },
  {
    label: 'Especialidade',
    value: 'Saúde da Mulher',
    detail: 'Cuidado integral para cada fase do corpo feminino',
  },
  {
    label: 'Direcionamento',
    value: 'Comportamento Alimentar',
    detail: 'Autonomia para comer sem culpa e sem regras rígidas',
  },
];

export function HeroSection({ onExplorePlans, onExploreMethod }: HeroSectionProps) {
  return (
    <section id="inicio" className="border-b border-[#E5D7BC] bg-[#FBF7EC]">
      <div className="mx-auto max-w-[1200px] px-5 pt-10 pb-12 md:px-8 md:pt-16 md:pb-16">
        <div className="grid items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Coluna Editorial */}
          <div className="flex flex-col justify-center lg:col-span-6">
            <div className="mb-4 flex flex-wrap items-center gap-2 text-xs font-medium tracking-wide text-[#6B5041]">
              <span>Saúde da Mulher</span>
              <span aria-hidden="true">·</span>
              <span>Comportamento Alimentar</span>
              <span aria-hidden="true">·</span>
              <span>Atendimento 100% Online</span>
            </div>

            <h1 className="font-display text-balance text-[clamp(2.35rem,4.2vw,3.75rem)] leading-[1.08] font-semibold tracking-tight text-[#3B281E]">
              Uma nova relação com a comida para{' '}
              <span
                style={{ fontFamily: 'var(--font-script)' }}
                className="inline-block pr-1 text-[1.18em] font-normal text-[#8E6220]"
              >
                Viver Bem
              </span>{' '}
              todos os dias.
            </h1>

            <p className="mt-6 max-w-xl text-base leading-relaxed text-[#543D30] md:text-[17px]">
              Acompanhamento nutricional online para saúde da mulher, ganho de massa muscular e
              cuidado com a compulsão alimentar, construindo uma rotina leve e{' '}
              <strong className="font-semibold text-[#3B281E]">sem dietas restritivas</strong>,
              culpa ou regras rígidas.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-5">
              <button
                type="button"
                onClick={onExplorePlans}
                className="inline-flex min-h-[48px] shrink-0 cursor-pointer items-center whitespace-nowrap rounded-lg bg-[#4A3224] px-6 py-3 text-sm font-medium text-[#FBF7EC] transition-[background-color,transform] duration-150 hover:-translate-y-0.5 hover:bg-[#3B281E] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C9963B]"
              >
                Conhecer os planos
              </button>

              <button
                type="button"
                onClick={onExploreMethod}
                className="inline-flex min-h-[44px] shrink-0 cursor-pointer items-center whitespace-nowrap text-sm font-medium text-[#4A3224] underline decoration-[#C9963B] underline-offset-4 transition-colors duration-150 hover:text-[#3B281E] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C9963B]"
              >
                Entender o Método em 3 etapas
              </button>
            </div>
          </div>

          {/* Coluna Fotográfica */}
          <div className="lg:col-span-6">
            <EditorialImage
              src={SITE_IMAGES.hero}
              alt="Mesa matinal acolhedora com tigela de aveia e figos frescos, mel dourado, chá de camomila e linho amarelo suave"
              caption="Nutrição gentil e acolhedora"
              className="aspect-[4/3] w-full rounded-2xl border border-[#E5D7BC] lg:h-full lg:aspect-auto"
              priority
            />
          </div>
        </div>

        {/* Faixa de 4 pilares em largura total abaixo do split */}
        <div className="mt-12 grid gap-6 border-t border-[#E5D7BC] pt-8 sm:grid-cols-2 lg:grid-cols-4">
          {PILLARS.map((pillar) => (
            <div key={pillar.value} className="space-y-1.5">
              <p className="text-xs font-medium text-[#6B5041]">{pillar.label}</p>
              <p className="font-display text-xl font-semibold text-[#3B281E]">{pillar.value}</p>
              <p className="text-sm leading-relaxed text-[#543D30]">{pillar.detail}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
