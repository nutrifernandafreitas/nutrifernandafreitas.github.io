import { NUTRITIONIST_PROFILE } from '../data/siteData';
import { SocialLinks } from './SocialLinks';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[#FBF7EC] py-10">
      <div className="mx-auto flex max-w-[1200px] flex-col justify-between gap-6 px-5 md:flex-row md:items-center md:px-8">
        <div>
          <p className="font-display text-xl font-semibold text-[#3B281E]">
            {NUTRITIONIST_PROFILE.brandName}
          </p>
          <p className="mt-1 text-xs text-[#6B5041]">
            {NUTRITIONIST_PROFILE.crn} · {NUTRITIONIST_PROFILE.location}
          </p>
          <div className="mt-1.5 flex flex-wrap items-center gap-2 text-xs text-[#543D30]">
            <span>{NUTRITIONIST_PROFILE.whatsappFormatted}</span>
            <span aria-hidden="true">·</span>
            <span>{NUTRITIONIST_PROFILE.instagramHandle}</span>
          </div>
        </div>

        <nav aria-label="Links do rodapé" className="flex flex-wrap items-center gap-6 text-sm text-[#543D30]">
          <a href="#sobre" className="hover:text-[#3B281E] hover:underline underline-offset-4">
            Sobre mim
          </a>
          <a href="#metodo" className="hover:text-[#3B281E] hover:underline underline-offset-4">
            O Método
          </a>
          <a href="#depoimentos" className="hover:text-[#3B281E] hover:underline underline-offset-4">
            Depoimentos
          </a>
          <a href="#planos" className="hover:text-[#3B281E] hover:underline underline-offset-4">
            Planos
          </a>
          <a href="#faq" className="hover:text-[#3B281E] hover:underline underline-offset-4">
            FAQ
          </a>
        </nav>

        <div className="flex flex-col items-start gap-3 md:items-end">
          <SocialLinks showLabels />
          <p className="text-xs text-[#6B5041]">
            © {year} {NUTRITIONIST_PROFILE.brandName}. Todos os direitos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
}
