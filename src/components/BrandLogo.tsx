import { BRAND } from '../data/brand';

interface BrandLogoProps {
  tone?: 'light' | 'dark';
  compact?: boolean;
}

export function BrandLogo({ tone = 'light', compact = false }: BrandLogoProps) {
  const isLightText = tone === 'light';

  return (
    <span className="inline-flex items-center gap-2.5 shrink-0 select-none">
      {BRAND.logoUrl ? (
        <span
          className={`inline-flex items-center justify-center rounded-xl overflow-hidden shrink-0 ring-1 ${
            compact ? 'w-9 h-9' : 'w-10 h-10'
          } ${isLightText ? 'ring-white/25 bg-[#f5f2ee]' : 'ring-[var(--brand-border)] bg-[#f5f2ee]'}`}
        >
          <img
            src={BRAND.logoUrl}
            alt={BRAND.persianName}
            className="w-full h-full object-cover object-top"
            referrerPolicy="no-referrer"
          />
        </span>
      ) : (
        <span
          className={`inline-flex items-center justify-center rounded-xl shrink-0 font-extrabold ${
            compact ? 'w-8 h-8 text-sm' : 'w-9 h-9 text-base'
          } ${
            isLightText
              ? 'bg-white text-[var(--brand-dark)]'
              : 'bg-[var(--brand-dark)] text-white'
          }`}
          aria-hidden="true"
        >
          م
        </span>
      )}

      <span className="flex flex-col leading-none text-right">
        <span
          className={`font-extrabold tracking-tight ${
            compact ? 'text-base' : 'text-lg'
          } ${isLightText ? 'text-white' : 'text-[var(--brand-text)]'}`}
        >
          {BRAND.persianName}
        </span>
        {!compact && (
          <span
            dir="ltr"
            className={`text-[10px] font-semibold tracking-[0.16em] mt-1 ${
              isLightText ? 'text-[#d9cfc7]' : 'text-[var(--brand-muted)]'
            }`}
          >
            {BRAND.latinName}
          </span>
        )}
      </span>
    </span>
  );
}
