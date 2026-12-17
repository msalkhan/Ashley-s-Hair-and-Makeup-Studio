import { useState } from 'react';
import { Droplets, Palette, Scissors, Sparkles } from 'lucide-react';

interface StudioImageProps {
  src: string;
  alt: string;
  caption?: string;
  icon?: 'sparkles' | 'droplets' | 'scissors' | 'palette';
  className?: string;
  aspectClassName?: string;
  priority?: boolean;
}

export function StudioImage({
  src,
  alt,
  caption,
  icon = 'sparkles',
  className = '',
  aspectClassName = '',
  priority = false,
}: StudioImageProps) {
  const [failed, setFailed] = useState(false);
  const [loaded, setLoaded] = useState(false);

  const IconComponent =
    icon === 'scissors'
      ? Scissors
      : icon === 'droplets'
        ? Droplets
        : icon === 'palette'
          ? Palette
          : Sparkles;

  return (
    <div
      className={`relative overflow-hidden bg-gradient-to-br from-[#F4F4F2] via-[#ECECE8] to-[#C83E5B]/20 ${aspectClassName} ${className}`}
    >
      {/* Graceful Studio-Gray to Rose-Berry Editorial Fallback */}
      <div
        aria-hidden={loaded && !failed}
        className={`absolute inset-0 flex flex-col items-center justify-center p-6 text-center transition-opacity duration-300 ${
          loaded && !failed ? 'opacity-0 pointer-events-none' : 'opacity-100'
        }`}
      >
        <div
          className="absolute inset-4 border border-[#111111]/10 pointer-events-none"
          aria-hidden="true"
        />
        <div className="relative z-10 flex flex-col items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center border border-[#C83E5B]/30 bg-white/85 text-[#C83E5B]">
            <IconComponent className="h-5 w-5" strokeWidth={1.6} />
          </div>
          <p className="font-mono text-[11px] tracking-[0.14em] text-[#111111]/70 uppercase max-w-[24ch]">
            {caption || alt}
          </p>
        </div>
      </div>

      {!failed && (
        <img
          src={src}
          alt={alt}
          loading={priority ? 'eager' : 'lazy'}
          decoding={priority ? 'sync' : 'async'}
          referrerPolicy="no-referrer"
          onLoad={() => setLoaded(true)}
          onError={() => setFailed(true)}
          className={`h-full w-full object-cover transition-opacity duration-500 ${
            loaded ? 'opacity-100' : 'opacity-0'
          }`}
        />
      )}
    </div>
  );
}
