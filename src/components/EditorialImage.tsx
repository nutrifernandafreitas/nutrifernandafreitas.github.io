import { useState } from 'react';
import { Leaf } from 'lucide-react';

interface EditorialImageProps {
  src: string;
  alt: string;
  caption?: string;
  className?: string;
  imgClassName?: string;
  priority?: boolean;
}

export function EditorialImage({
  src,
  alt,
  caption,
  className = '',
  imgClassName = '',
  priority = false,
}: EditorialImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#F5ECD7] via-[#EFE0B4] to-[#E5D7BC] p-8 text-center text-[#543D30] ${className}`}
      >
        <Leaf className="mb-3 h-7 w-7 text-[#6B5041]" aria-hidden="true" />
        <p className="font-display text-xl font-medium text-[#3B281E]">{caption || alt}</p>
      </div>
    );
  }

  return (
    <div className={`overflow-hidden bg-[#F5ECD7] ${className}`}>
      <img
        src={src}
        alt={alt}
        loading={priority ? 'eager' : 'lazy'}
        decoding={priority ? 'sync' : 'async'}
        fetchPriority={priority ? 'high' : 'auto'}
        referrerPolicy="no-referrer"
        onError={() => setHasError(true)}
        className={`h-full w-full object-cover ${imgClassName}`}
      />
    </div>
  );
}
