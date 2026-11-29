import { NUTRITIONIST_PROFILE, SITE_IMAGES } from '../data/siteData';
import { EditorialImage } from './EditorialImage';

interface AboutSectionProps {
  onScheduleClick: () => void;
}

export function AboutSection({ onScheduleClick }: AboutSectionProps) {
  return (
    <section id="sobre" className="border-b border-[#E5D7BC] bg-[#F5ECD7]/55 py-16 md:py-24">
      <div className="mx-auto max-w-[1200px] px-5 md:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-5">
            <EditorialImage
              src={SITE_IMAGES.about}
              alt="Nutricionista Fernanda Freitas vestindo conjunto de alfaiataria cinza e blazer preto"
              caption="Nutricionista Fernanda Freitas"
              className="mx-auto aspect-[3/4] max-w-md rounded-2xl border border-[#E5D7BC] lg:max-w-none"
              imgClassName="object-cover object-top"
            />
          </div>

          <div className="lg:col-span-7">
            <p className="text-xs font-medium text-[#6B5041]">Apresentação</p>

            <h2 className="font-display mt-2 text-balance text-3xl leading-tight font-semibold text-[#3B281E] md:text-4xl">
              Construindo uma relação de equilíbrio, respeito e leveza com a comida e com o seu corpo.
            </h2>

            <div className="mt-3 flex flex-wrap items-center gap-2 text-sm font-medium text-[#6B5041]">
              <span className="text-[#3B281E]">{NUTRITIONIST_PROFILE.name}</span>
              <span aria-hidden="true">·</span>
              <span>{NUTRITIONIST_PROFILE.professionalTitle}</span>
              <span aria-hidden="true">·</span>
              <span>{NUTRITIONIST_PROFILE.crn}</span>
              <span aria-hidden="true">·</span>
              <a
                href={NUTRITIONIST_PROFILE.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="underline decoration-[#C9963B] underline-offset-4 hover:text-[#3B281E]"
              >
                {NUTRITIONIST_PROFILE.instagramHandle}
              </a>
            </div>

            <div className="mt-6 space-y-4 text-base leading-relaxed text-[#543D30]">
              {NUTRITIONIST_PROFILE.aboutParagraphs.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>

            <div className="mt-8 flex flex-wrap items-end justify-between gap-6 border-t border-[#E5D7BC] pt-6">
              <div>
                <p
                  style={{ fontFamily: 'var(--font-script)' }}
                  className="text-3xl leading-none text-[#4A3224]"
                >
                  {NUTRITIONIST_PROFILE.signatureText}
                </p>
                <p className="mt-2 text-xs text-[#6B5041]">
                  {NUTRITIONIST_PROFILE.location} · {NUTRITIONIST_PROFILE.specialty}
                </p>
              </div>

              <button
                type="button"
                onClick={onScheduleClick}
                className="inline-flex min-h-[44px] shrink-0 cursor-pointer items-center whitespace-nowrap rounded-lg border border-[#4A3224] bg-transparent px-5 py-2.5 text-sm font-medium text-[#3B281E] transition-colors duration-150 hover:bg-[#EFE0B4]/60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C9963B]"
              >
                Vamos começar?
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
