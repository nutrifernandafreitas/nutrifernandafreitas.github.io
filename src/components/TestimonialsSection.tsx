import { TESTIMONIALS, TESTIMONIALS_DISCLAIMER } from '../data/siteData';

export function TestimonialsSection() {
  return (
    <section id="depoimentos" className="border-b border-[#E5D7BC] bg-[#FBF7EC] py-16 md:py-24">
      <div className="mx-auto max-w-[1200px] px-5 md:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-medium text-[#6B5041]">O que minhas pacientes estão falando</p>
          <h2 className="font-display mt-2 text-balance text-3xl leading-tight font-semibold text-[#3B281E] md:text-4xl">
            Transformações construídas com respeito ao corpo e à mente.
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[#543D30]">
            Relatos de pacientes que vivenciaram o Método Viver Bem em diferentes objetivos, do ganho
            de massa muscular à recuperação da paz com a alimentação.
          </p>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {TESTIMONIALS.map((item) => (
            <figure
              key={item.id}
              className="flex flex-col justify-between rounded-2xl border border-[#E5D7BC] bg-[#F5ECD7]/50 p-6 md:p-8"
            >
              <div>
                <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-[#6B5041]">
                  <span className="text-[#3B281E]">{item.focusLabel}</span>
                  <span aria-hidden="true">·</span>
                  <span>{item.planContext}</span>
                </div>

                <blockquote className="font-display mt-4 text-xl leading-relaxed font-normal text-[#3B281E] md:text-2xl">
                  “{item.quote}”
                </blockquote>
              </div>

              <figcaption className="mt-6 border-t border-[#E5D7BC] pt-4 text-sm font-medium text-[#543D30]">
                {item.patientName}
              </figcaption>
            </figure>
          ))}
        </div>

        <p className="mt-8 text-xs text-[#6B5041]">{TESTIMONIALS_DISCLAIMER}</p>
      </div>
    </section>
  );
}
