import { ONLINE_STEPS, SITE_IMAGES } from '../data/siteData';
import { EditorialImage } from './EditorialImage';

export function OnlineCareSection() {
  return (
    <section className="border-b border-[#E5D7BC] bg-[#F5ECD7]/55 py-16 md:py-24">
      <div className="mx-auto max-w-[1200px] px-5 md:px-8">
        <div className="grid items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="flex flex-col justify-between lg:col-span-6">
            <div>
              <p className="text-xs font-medium text-[#6B5041]">Atendimento 100% online</p>
              <h2 className="font-display mt-2 text-balance text-3xl leading-tight font-semibold text-[#3B281E] md:text-4xl">
                Acolhimento próximo e estruturado, sem sair de casa.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#543D30]">
                Atendimento nutricional online para mulheres em São Paulo e em todo o Brasil, desenhado
                para que você se sinta amparada antes, durante e depois das consultas.
              </p>
            </div>

            <EditorialImage
              src={SITE_IMAGES.online}
              alt="Mesa de madeira para atendimento nutricional online com notebook, caderno, xícara de chá e flores de camomila diante de cortina amarelo suave"
              caption="Sua consulta online com tranquilidade"
              className="mt-8 aspect-[4/3] w-full rounded-2xl border border-[#E5D7BC]"
            />
          </div>

          <div className="flex flex-col justify-center lg:col-span-6">
            <div className="divide-y divide-[#E5D7BC] rounded-2xl border border-[#E5D7BC] bg-[#FBF7EC] px-6 md:px-8">
              {ONLINE_STEPS.map((step) => (
                <div key={step.number} className="py-6 first:pt-7 last:pb-7">
                  <div className="flex items-baseline gap-3">
                    <span className="font-display text-xl font-semibold text-[#8E6220] tabular-nums">
                      {step.number}.
                    </span>
                    <h3 className="font-display text-2xl font-semibold text-[#3B281E]">
                      {step.title}
                    </h3>
                  </div>
                  <p className="mt-2 pl-7 text-sm leading-relaxed text-[#543D30] md:text-base">
                    {step.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
