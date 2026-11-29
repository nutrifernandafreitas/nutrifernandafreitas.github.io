import { NUTRITIONIST_PROFILE, WHATSAPP_CONVERSATION_URL } from '../data/siteData';

interface SocialLinksProps {
  showLabels?: boolean;
  compact?: boolean;
  className?: string;
}

export function InstagramIcon({ className = 'h-4 w-4' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

export function WhatsAppIcon({ className = 'h-4 w-4' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
    </svg>
  );
}

export function SocialLinks({
  showLabels = false,
  compact = false,
  className = '',
}: SocialLinksProps) {
  const sizeClass = showLabels
    ? 'min-h-[42px] gap-2 px-3.5 py-2 text-xs font-medium'
    : compact
      ? 'h-9 w-9 sm:h-10 sm:w-10'
      : 'h-10 w-10';

  const iconClass = compact ? 'h-4 w-4 sm:h-[18px] sm:w-[18px]' : 'h-[18px] w-[18px]';

  return (
    <div className={`flex items-center gap-1.5 sm:gap-2 ${className}`}>
      <a
        href={NUTRITIONIST_PROFILE.instagramUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Instagram da Nutricionista Fernanda Freitas"
        title={`Instagram ${NUTRITIONIST_PROFILE.instagramHandle}`}
        className={`inline-flex shrink-0 items-center justify-center rounded-lg border border-[#E5D7BC] bg-[#F5ECD7]/60 text-[#4A3224] transition-colors duration-150 hover:border-[#C9963B] hover:bg-[#EFE0B4] hover:text-[#3B281E] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C9963B] ${sizeClass}`}
      >
        <InstagramIcon className={iconClass} />
        {showLabels && <span className="whitespace-nowrap">Instagram</span>}
      </a>

      <a
        href={WHATSAPP_CONVERSATION_URL}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Conversar sobre o método no WhatsApp sem compromisso"
        title="Conversar sobre o método no WhatsApp (sem compromisso)"
        className={`inline-flex shrink-0 items-center justify-center rounded-lg border border-[#E5D7BC] bg-[#F5ECD7]/60 text-[#4A3224] transition-colors duration-150 hover:border-[#C9963B] hover:bg-[#EFE0B4] hover:text-[#3B281E] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C9963B] ${sizeClass}`}
      >
        <WhatsAppIcon className={iconClass} />
        {showLabels && <span className="whitespace-nowrap">Tirar dúvidas no WhatsApp</span>}
      </a>
    </div>
  );
}
