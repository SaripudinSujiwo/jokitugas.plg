import React, { useId } from 'react';

export type BrandLogoVariant = 'primary' | 'horizontal' | 'icon';
export type BrandLogoTheme = 'light' | 'dark';
export type BrandLogoSize = 'sm' | 'md' | 'lg';

interface BrandLogoProps {
  variant?: BrandLogoVariant;
  theme?: BrandLogoTheme;
  size?: BrandLogoSize;
  className?: string;
}

const SIZE_CONFIG: Record<
  BrandLogoSize,
  { icon: string; radius: string; text: string; gap: string }
> = {
  sm: {
    icon: 'h-8 w-8',
    radius: 'rounded-[9px]',
    text: 'text-[17px]',
    gap: 'gap-2',
  },
  md: {
    icon: 'h-9 w-9 sm:h-[38px] sm:w-[38px]',
    radius: 'rounded-[10px]',
    text: 'text-[19px] sm:text-[21px]',
    gap: 'gap-2.5 sm:gap-3',
  },
  lg: {
    icon: 'h-12 w-12',
    radius: 'rounded-[13px]',
    text: 'text-2xl',
    gap: 'gap-3.5',
  },
};

export const BrandMark: React.FC<{
  theme?: BrandLogoTheme;
  className?: string;
}> = ({ theme = 'light', className = 'h-9 w-9' }) => {
  const uid = useId().replace(/:/g, '');
  const bgId = `jt-bg-${uid}`;
  const sheenId = `jt-sheen-${uid}`;
  const rimId = `jt-rim-${uid}`;
  const tGradId = `jt-t-${uid}`;

  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`${className} block shrink-0`}
      aria-hidden="true"
    >
      <defs>
        {/* Vibrant Royal Blue -> Deep Sapphire Blue */}
        <linearGradient
          id={bgId}
          x1="6"
          y1="2"
          x2="58"
          y2="62"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#3B82F6" />
          <stop offset="48%" stopColor="#2563EB" />
          <stop offset="100%" stopColor={theme === 'dark' ? '#1D4ED8' : '#1E3A8A'} />
        </linearGradient>

        {/* Subtle Top-Left Specular Depth Sheen */}
        <radialGradient
          id={sheenId}
          cx="0"
          cy="0"
          r="1"
          gradientUnits="userSpaceOnUse"
          gradientTransform="translate(16 8) rotate(50) scale(48)"
        >
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.28" />
          <stop offset="52%" stopColor="#FFFFFF" stopOpacity="0.06" />
          <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
        </radialGradient>

        {/* Delicate Hairline Specular Rim */}
        <linearGradient
          id={rimId}
          x1="32"
          y1="0"
          x2="32"
          y2="64"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.4" />
          <stop offset="40%" stopColor="#FFFFFF" stopOpacity="0.08" />
          <stop offset="100%" stopColor="#0F172A" stopOpacity="0.22" />
        </linearGradient>

        {/* Crisp Luminous White -> Cool Sky-Ice T Gradient */}
        <linearGradient
          id={tGradId}
          x1="42"
          y1="16"
          x2="42"
          y2="47"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="58%" stopColor="#E0F2FE" />
          <stop offset="100%" stopColor="#93C5FD" />
        </linearGradient>
      </defs>

      {/* Full-Bleed Precision Squircle */}
      <rect x="0" y="0" width="64" height="64" rx="17" fill={`url(#${bgId})`} />
      <rect x="0" y="0" width="64" height="64" rx="17" fill={`url(#${sheenId})`} />
      <rect
        x="0.75"
        y="0.75"
        width="62.5"
        height="62.5"
        rx="16.25"
        stroke={`url(#${rimId})`}
        strokeWidth="1.5"
      />

      {/* Custom Geometric JT Monogram — "J" (Pure Crisp White) */}
      <path
        d="M18 16.5H32.5L30.5 23.5V38C30.5 42.9706 26.4706 47 21.5 47C16.5294 47 12.5 42.9706 12.5 38V37.25C12.5 36.2835 13.2835 35.5 14.25 35.5H17.75C18.7165 35.5 19.5 36.2835 19.5 37.25V38C19.5 39.1046 20.3954 40 21.5 40C22.6046 40 23.5 39.1046 23.5 38V23.5H18C16.6193 23.5 15.5 22.3807 15.5 21V19C15.5 17.6193 16.6193 16.5 18 16.5Z"
        fill="#FFFFFF"
      />

      {/* Custom Geometric JT Monogram — "T" (Interlocked via Parallel Diagonal Negative-Space Cut) */}
      <path
        d="M35.5 16.5H49C50.3807 16.5 51.5 17.6193 51.5 19V21C51.5 22.3807 50.3807 23.5 49 23.5H46V44C46 45.3807 44.8807 46.5 43.5 46.5H41.5C40.1193 46.5 39 45.3807 39 44V23.5H33.5L35.5 16.5Z"
        fill={`url(#${tGradId})`}
      />
    </svg>
  );
};

const BrandLogo: React.FC<BrandLogoProps> = ({
  variant = 'primary',
  theme = 'light',
  size = 'md',
  className = '',
}) => {
  const cfg = SIZE_CONFIG[size];

  if (variant === 'icon') {
    return (
      <span
        className={`inline-flex shrink-0 items-center justify-center ${cfg.radius} shadow-[0_6px_16px_-5px_rgba(37,99,235,0.45)] ${className}`}
      >
        <BrandMark theme={theme} className={cfg.icon} />
      </span>
    );
  }

  return (
    <span className={`inline-flex items-center ${cfg.gap} ${className}`}>
      <span
        className={`inline-flex shrink-0 ${cfg.radius} shadow-[0_6px_16px_-5px_rgba(37,99,235,0.44)] transition-transform duration-200 group-hover:scale-[1.04]`}
      >
        <BrandMark theme={theme} className={cfg.icon} />
      </span>
      <span
        className={`font-display leading-none tracking-[-0.03em] ${cfg.text}`}
      >
        <span
          className={
            theme === 'dark'
              ? 'font-bold text-white'
              : 'font-bold text-slate-900'
          }
        >
          JokiTugas
        </span>
        <span
          className={
            theme === 'dark'
              ? 'bg-gradient-to-r from-blue-400 to-sky-300 bg-clip-text font-semibold tracking-[-0.015em] text-transparent'
              : 'bg-gradient-to-r from-blue-600 to-blue-500 bg-clip-text font-semibold tracking-[-0.015em] text-transparent'
          }
        >
          .plg
        </span>
      </span>
    </span>
  );
};

export default BrandLogo;
