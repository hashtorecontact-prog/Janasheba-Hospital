import React from 'react';
import { Stethoscope } from 'lucide-react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

interface SafeImageProps {
  src?: string;
  alt?: string;
  className?: string;
  containerClassName?: string;
  fallbackLabel?: string;
  loading?: 'lazy' | 'eager';
}

export default function SafeImage({
  src,
  alt,
  className,
  containerClassName,
  fallbackLabel,
  loading = 'lazy',
}: SafeImageProps) {
  const [hasError, setHasError] = React.useState(false);
  const [loaded, setLoaded] = React.useState(false);

  React.useEffect(() => {
    setHasError(false);
    setLoaded(false);
  }, [src]);

  if (hasError || !src) {
    return (
      <div
        role="img"
        aria-label={alt || fallbackLabel || 'Medical illustration'}
        className={cn(
          'w-full h-full flex flex-col items-center justify-center gap-2 bg-gradient-to-br from-slate-100 via-blue-50/70 to-emerald-50/60 text-slate-500 p-4 text-center',
          containerClassName
        )}
      >
        <div className="w-12 h-12 rounded-2xl bg-white/90 border border-slate-200/80 flex items-center justify-center text-primary shadow-xs">
          <Stethoscope size={22} />
        </div>
        {(fallbackLabel || alt) && (
          <span className="text-xs font-semibold text-slate-600 line-clamp-2 max-w-[180px]">
            {fallbackLabel || alt}
          </span>
        )}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt || ''}
      referrerPolicy="no-referrer"
      loading={loading}
      onLoad={() => setLoaded(true)}
      onError={() => setHasError(true)}
      className={cn(
        'transition-opacity duration-300',
        loaded ? 'opacity-100' : 'opacity-90',
        className
      )}
    />
  );
}
