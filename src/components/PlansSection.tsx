import { Check, Minus } from 'lucide-react';
import {
  PLAN_COMPARISON_ROWS,
  PLAN_MOMENT_GUIDE,
  PLANS,
  type PlanId,
} from '../data/siteData';

interface PlansSectionProps {
  selectedPlan: PlanId | null;
  onSelectPlan: (planId: PlanId) => void;
}

const PLAN_STYLES: Record<
  PlanId,
  {
    wrapper: string;
    card: string;
    selectedBorder: string;
    defaultBorder: string;
    divider: string;
    badge?: string;
    badgeLabel?: string;
    title: string;
    titleSize: string;
    priceSize: string;
    subtitle: string;
    kicker: string;
    kickerColor: string;
    valueNote: string;
    check: string;
    itemText: string;
    listSpacing: string;
    buttonDefault: string;
    buttonSelected: string;
    buttonSize: string;
  }
> = {
  prata: {
    wrapper: 'lg:self-center',
    card: 'bg-[#EDEEF0] p-5 md:p-6 opacity-95',
    selectedBorder: 'border-[#5A5F69]',
    defaultBorder: 'border-[#D1D4DA]',
    divider: 'border-[#D1D4DA]',
    title: 'text-[#434852]',
    titleSize: 'text-xl md:text-2xl',
    priceSize: 'text-2xl md:text-[1.65rem]',
    subtitle: 'text-[#5C626E]',
    kicker: 'Atendimento pontual · Sem continuidade',
    kickerColor: 'text-[#5C626E]',
    valueNote: 'text-[#5C626E]',
    check: 'text-[#6B7280]',
    itemText: 'text-[#4A4F59] text-[13px]',
    listSpacing: 'space-y-2.5',
    buttonDefault:
      'border border-[#A5AAB5] bg-transparent text-[#4A4F59] hover:bg-[#E1E3E8]',
    buttonSelected: 'bg-[#434852] text-[#F8F9FA] hover:bg-[#2F333B]',
    buttonSize: 'min-h-[42px] text-xs',
  },
  ouro: {
    wrapper: '',
    card: 'bg-gradient-to-br from-[#F7D76E] via-[#FCEB9F] to-[#EFC752] p-7 md:p-8 shadow-[0_14px_34px_-14px_rgba(74,50,36,0.18)] ring-2 ring-[#D5A741]/45',
    selectedBorder: 'border-[#4A3224]',
    defaultBorder: 'border-[#C9963B]',
    divider: 'border-[#D5A741]',
    badge: 'bg-[#4A3224] text-[#FBF7EC]',
    badgeLabel: 'Recomendado',
    title: 'text-[#3B281E]',
    titleSize: 'text-2xl md:text-[2rem]',
    priceSize: 'text-3xl md:text-[2.15rem]',
    subtitle: 'text-[#543D30]',
    kicker: 'Jornada contínua · 3 etapas do Método Viver Bem',
    kickerColor: 'text-[#5A3B0C]',
    valueNote: 'text-[#5A3B0C]',
    check: 'text-[#7A5212]',
    itemText: 'text-[#3B281E] text-sm',
    listSpacing: 'space-y-3',
    buttonDefault: 'bg-[#4A3224] text-[#FBF7EC] hover:bg-[#3B281E]',
    buttonSelected: 'bg-[#2B1D15] text-[#FBF7EC] hover:bg-[#1E140E]',
    buttonSize: 'min-h-[48px] text-sm',
  },
  diamante: {
    wrapper: '',
    card: 'bg-gradient-to-br from-[#F7C7DE] via-[#FBE2E8] to-[#F4E3C3] p-7 md:p-8 shadow-[0_14px_34px_-14px_rgba(84,50,65,0.18)] ring-2 ring-[#CE8BA8]/45',
    selectedBorder: 'border-[#4A3224]',
    defaultBorder: 'border-[#C684A0]',
    divider: 'border-[#DDBBC8]',
    badge: 'bg-[#543241] text-[#FBF7EC]',
    badgeLabel: 'Recomendado',
    title: 'text-[#3B281E]',
    titleSize: 'text-2xl md:text-[2rem]',
    priceSize: 'text-3xl md:text-[2.15rem]',
    subtitle: 'text-[#543D30]',
    kicker: 'Experiência completa · 3 etapas + app e kit exclusivo',
    kickerColor: 'text-[#6A354A]',
    valueNote: 'text-[#6A354A]',
    check: 'text-[#8E4F69]',
    itemText: 'text-[#3B281E] text-sm',
    listSpacing: 'space-y-3',
    buttonDefault: 'bg-[#543241] text-[#FBF7EC] hover:bg-[#3E232F]',
    buttonSelected: 'bg-[#2E1922] text-[#FBF7EC] hover:bg-[#1E1016]',
    buttonSize: 'min-h-[48px] text-sm',
  },
};

function ComparisonCell({ value }: { value: string | boolean }) {
  if (typeof value === 'string') {
    return <span className="text-xs font-medium text-[#3B281E] tabular-nums">{value}</span>;
  }
  if (value) {
    return (
      <span className="inline-flex items-center gap-1 text-xs font-medium text-[#3B281E]">
        <Check className="h-4 w-4 text-[#8E6220]" aria-hidden="true" />
        <span className="sr-only sm:not-sr-only">Incluído</span>
      </span>
    );
  }
  return (
    <span className="inline-flex items-center text-xs text-[#8A7060]" aria-label="Não incluído">
      <Minus className="h-4 w-4" aria-hidden="true" />
    </span>
  );
}

export function PlansSection({ selectedPlan, onSelectPlan }: PlansSectionProps) {
  return (
    <section id="planos" className="border-b border-[#E5D7BC] bg-[#F5ECD7]/55 py-16 md:py-24">
      <div className="mx-auto max-w-[1200px] px-5 md:px-8">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-6">
            <p className="text-xs font-medium text-[#6B5041]">Planos de acompanhamento</p>
            <h2 className="font-display mt-2 text-balance text-3xl leading-tight font-semibold text-[#3B281E] md:text-4xl">
              Escolha o formato ideal para o seu momento.
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#543D30]">
              Todos os planos incluem atendimento 100% online, escuta individualizada e condução livre
              de dietas restritivas.
            </p>
          </div>

          {/* Orientação direta para escolher conforme o momento */}
          <div className="rounded-2xl border border-[#D4B87E] bg-[#FBF7EC] p-5 md:p-6 lg:col-span-6">
            <h3 className="font-display text-xl font-semibold text-[#3B281E]">
              {PLAN_MOMENT_GUIDE.question}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[#543D30]">
              {PLAN_MOMENT_GUIDE.answer}
            </p>
          </div>
        </div>

        {/* Cartões dos 3 planos com escala menor para o Prata e destaque para Ouro e Diamante */}
        <div className="mt-12 grid items-stretch gap-6 lg:grid-cols-[0.82fr_1.09fr_1.09fr] lg:gap-7">
          {PLANS.map((plan) => {
            const isSelected = selectedPlan === plan.id;
            const styles = PLAN_STYLES[plan.id];

            return (
              <div
                key={plan.id}
                className={`flex flex-col justify-between rounded-2xl border transition-[transform,border-color] duration-150 hover:-translate-y-0.5 ${styles.wrapper} ${styles.card} ${
                  isSelected ? styles.selectedBorder : styles.defaultBorder
                }`}
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className={`font-display font-semibold ${styles.titleSize} ${styles.title}`}>
                      {plan.name}
                    </h3>

                    {styles.badgeLabel && (
                      <span
                        className={`inline-flex items-center whitespace-nowrap rounded-full px-3 py-1 text-[11px] font-semibold tracking-wide ${styles.badge}`}
                      >
                        {styles.badgeLabel}
                        {plan.highlightNote ? ` · ${plan.highlightNote}` : ''}
                      </span>
                    )}
                  </div>

                  <p className={`mt-2.5 min-h-[3rem] text-sm leading-relaxed ${styles.subtitle}`}>
                    {plan.subtitle}
                  </p>

                  <div className={`mt-5 border-y py-4 ${styles.divider}`}>
                    <p className={`mb-2 text-xs font-medium ${styles.kickerColor}`}>
                      {styles.kicker}
                    </p>
                    {plan.priceInstallment ? (
                      <>
                        <p
                          className={`font-display font-semibold tabular-nums ${styles.priceSize} ${styles.title}`}
                        >
                          {plan.priceInstallment}
                        </p>
                        <p className={`mt-1 text-sm tabular-nums ${styles.subtitle}`}>
                          ou {plan.priceCash} à vista
                        </p>
                      </>
                    ) : (
                      <>
                        <p
                          className={`font-display font-semibold tabular-nums ${styles.priceSize} ${styles.title}`}
                        >
                          {plan.priceCash}
                        </p>
                        <p className={`mt-1 text-xs ${styles.subtitle}`}>
                          Consulta única avulsa
                        </p>
                      </>
                    )}
                    {plan.valueNote && (
                      <p className={`mt-2 text-xs font-medium tabular-nums ${styles.valueNote}`}>
                        {plan.valueNote}
                      </p>
                    )}
                  </div>

                  <ul className={`mt-5 ${styles.listSpacing}`}>
                    {plan.features.map((feature) => (
                      <li
                        key={feature}
                        className={`flex items-start gap-2.5 ${styles.itemText}`}
                      >
                        <Check
                          className={`mt-0.5 h-4 w-4 shrink-0 ${styles.check}`}
                          aria-hidden="true"
                        />
                        <span>{feature}</span>
                      </li>
                    ))}

                    {plan.excludedFeatures?.map((excluded) => (
                      <li
                        key={excluded}
                        className="flex items-start gap-2.5 text-[13px] text-[#787D87] line-through decoration-[#A5AAB5]"
                      >
                        <Minus
                          className="mt-0.5 h-4 w-4 shrink-0 text-[#9CA3AF]"
                          aria-hidden="true"
                        />
                        <span>{excluded}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-7 pt-2">
                  <button
                    type="button"
                    onClick={() => onSelectPlan(plan.id)}
                    className={`flex w-full cursor-pointer items-center justify-center whitespace-nowrap rounded-lg px-5 py-3 font-medium transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C9963B] ${styles.buttonSize} ${
                      isSelected ? styles.buttonSelected : styles.buttonDefault
                    }`}
                  >
                    {isSelected ? `Plano selecionado: Agendar` : `Escolher ${plan.name}`}
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Comparativo rápido lado a lado */}
        <div className="mt-12 rounded-2xl border border-[#E5D7BC] bg-[#FBF7EC] p-5 md:p-8">
          <div className="flex flex-wrap items-baseline justify-between gap-2 pb-4">
            <div>
              <h3 className="font-display text-2xl font-semibold text-[#3B281E]">
                Comparativo rápido dos planos
              </h3>
              <p className="mt-1 text-sm text-[#543D30]">
                Veja lado a lado por que os planos Ouro e Diamante oferecem o acompanhamento ideal
                para atravessar as três etapas do Método Viver Bem.
              </p>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[560px] border-collapse text-left">
              <thead>
                <tr className="border-y border-[#E5D7BC] text-xs font-semibold text-[#6B5041]">
                  <th scope="col" className="py-3.5 pr-4">
                    Recursos e acompanhamentos
                  </th>
                  <th scope="col" className="px-3 py-3.5 text-center text-[#5C626E]">
                    Prata · <span className="tabular-nums">R$ 400</span>
                  </th>
                  <th scope="col" className="bg-[#FCEB9F]/45 px-3 py-3.5 text-center text-[#3B281E]">
                    Ouro · <span className="tabular-nums">3x R$ 340</span>
                  </th>
                  <th scope="col" className="bg-[#FBE2E8]/55 pl-3 py-3.5 text-center text-[#3B281E]">
                    Diamante · <span className="tabular-nums">6x R$ 275</span>
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E5D7BC]">
                {PLAN_COMPARISON_ROWS.map((row) => (
                  <tr
                    key={row.label}
                    className="transition-colors duration-150 hover:bg-[#F5ECD7]/35"
                  >
                    <th scope="row" className="py-3 pr-4 text-sm font-normal text-[#3B281E]">
                      {row.label}
                    </th>
                    <td className="px-3 py-3 text-center">
                      <ComparisonCell value={row.prata} />
                    </td>
                    <td className="bg-[#FCEB9F]/25 px-3 py-3 text-center">
                      <ComparisonCell value={row.ouro} />
                    </td>
                    <td className="bg-[#FBE2E8]/30 pl-3 py-3 text-center">
                      <ComparisonCell value={row.diamante} />
                    </td>
                  </tr>
                ))}
              </tbody>
              <tfoot>
                <tr className="border-t border-[#E5D7BC]">
                  <th scope="row" className="pt-4 pr-4 text-xs font-medium text-[#6B5041]">
                    Selecionar diretamente
                  </th>
                  {PLANS.map((plan) => (
                    <td key={plan.id} className="px-2 pt-4 text-center">
                      <button
                        type="button"
                        onClick={() => onSelectPlan(plan.id)}
                        className={`inline-flex min-h-[38px] cursor-pointer items-center justify-center whitespace-nowrap rounded-lg px-3.5 py-1.5 text-xs font-medium transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C9963B] ${
                          plan.id === 'prata'
                            ? 'border border-[#A5AAB5] text-[#525763] hover:bg-[#E5E7EB]/60'
                            : plan.id === 'ouro'
                              ? 'bg-[#4A3224] text-[#FBF7EC] hover:bg-[#3B281E]'
                              : 'bg-[#543241] text-[#FBF7EC] hover:bg-[#3E232F]'
                        }`}
                      >
                        Escolher {plan.name.replace('Plano ', '')}
                      </button>
                    </td>
                  ))}
                </tr>
              </tfoot>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
}
