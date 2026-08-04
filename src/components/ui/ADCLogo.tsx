import React from 'react';

interface ADCLogoProps {
  size?: 'sm' | 'md' | 'lg' | 'xl';
  variant?: 'dark' | 'light';
  className?: string;
  showSlogan?: boolean;
}

export const ADCLogo: React.FC<ADCLogoProps> = ({
  size = 'md',
  variant = 'dark',
  className = '',
  showSlogan = true
}) => {
  const containerWidths = {
    sm: 'w-40',
    md: 'w-56',
    lg: 'w-72',
    xl: 'w-96'
  }[size];

  const isLight = variant === 'light';

  return (
    <div className={`flex flex-col items-center justify-center select-none ${containerWidths} ${className}`}>
      <svg
        viewBox="0 0 400 230"
        className="w-full h-auto overflow-visible filter drop-shadow-[0_4px_12px_rgba(0,0,0,0.9)]"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          {/* Metallic Chrome Gradient for ADC letters */}
          <linearGradient id="adcChromeGrad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="15%" stopColor="#E2E8F0" />
            <stop offset="35%" stopColor="#CBD5E1" />
            <stop offset="48%" stopColor="#475569" />
            <stop offset="52%" stopColor="#0F172A" />
            <stop offset="70%" stopColor="#94A3B8" />
            <stop offset="88%" stopColor="#E2E8F0" />
            <stop offset="100%" stopColor="#334155" />
          </linearGradient>

          {/* Top Arch Supercar Roofline Metallic Gradient */}
          <linearGradient id="adcArchGrad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#64748B" />
            <stop offset="20%" stopColor="#FFFFFF" />
            <stop offset="50%" stopColor="#CBD5E1" />
            <stop offset="80%" stopColor="#FFFFFF" />
            <stop offset="100%" stopColor="#475569" />
          </linearGradient>

          {/* Red Needle Accent Gradient */}
          <linearGradient id="redAccentGrad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#991B1B" stopOpacity="0.2" />
            <stop offset="15%" stopColor="#DC2626" />
            <stop offset="50%" stopColor="#EF4444" />
            <stop offset="85%" stopColor="#DC2626" />
            <stop offset="100%" stopColor="#991B1B" stopOpacity="0.2" />
          </linearGradient>

          {/* Metallic Text Gradient for ANDERSON */}
          <linearGradient id="silverTextGrad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="50%" stopColor="#E2E8F0" />
            <stop offset="100%" stopColor="#94A3B8" />
          </linearGradient>

          {/* Bevel Stroke Highlight */}
          <linearGradient id="bevelHighlight" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.9" />
            <stop offset="100%" stopColor="#1E293B" stopOpacity="0.7" />
          </linearGradient>

          {/* Soft Glow Effect */}
          <filter id="redGlow" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="1.5" result="blur" />
            <feComposite in="SourceGraphic" in2="blur" operator="over" />
          </filter>
        </defs>

        {/* --- 1. Top Sweeping Metallic Arch --- */}
        <path
          d="M 25 90 Q 200 12 375 78 C 290 32 110 32 25 90 Z"
          fill="url(#adcArchGrad)"
          stroke="url(#bevelHighlight)"
          strokeWidth="0.5"
        />

        {/* --- 2. Slanted Italic "ADC" Monogram Emblem --- */}
        <g transform="skewX(-20)">
          {/* Main Metallic Lettering */}
          <text
            x="72"
            y="105"
            fill="url(#adcChromeGrad)"
            stroke="url(#bevelHighlight)"
            strokeWidth="0.8"
            fontSize="78"
            fontWeight="900"
            fontFamily="system-ui, -apple-system, sans-serif"
            letterSpacing="-4px"
            style={{ fontStyle: 'italic', fontStretch: 'condensed' }}
          >
            ADC
          </text>
        </g>

        {/* --- 3. Sharp Red Underline Accent Bar --- */}
        <polygon points="20,118 200,116 380,118 200,120" fill="url(#redAccentGrad)" filter="url(#redGlow)" />

        {/* --- 4. Brand Name: ANDERSON --- */}
        <text
          x="200"
          y="152"
          textAnchor="middle"
          fill={isLight ? '#0F172A' : 'url(#silverTextGrad)'}
          fontSize="26"
          fontWeight="900"
          fontFamily="system-ui, -apple-system, sans-serif"
          letterSpacing="12px"
        >
          ANDERSON
        </text>

        {/* --- 5. Subheader: DRIVE CLUB with Needle Accents --- */}
        {/* Left Needle */}
        <polygon points="35,172 110,172 110,173 35,172" fill="#DC2626" />
        {/* Center Text */}
        <text
          x="200"
          y="176"
          textAnchor="middle"
          fill={isLight ? '#334155' : 'url(#silverTextGrad)'}
          fontSize="14"
          fontWeight="700"
          fontFamily="system-ui, -apple-system, sans-serif"
          letterSpacing="8px"
        >
          DRIVE CLUB
        </text>
        {/* Right Needle */}
        <polygon points="290,172 365,172 365,173 290,172" fill="#DC2626" />

        {/* --- 6. Official Tagline: DRIVE IT. DON'T OWN IT. --- */}
        {showSlogan && (
          <g>
            {/* Left Tagline Needle */}
            <polygon points="35,198 75,198 75,199 35,198" fill="#DC2626" />

            {/* Tagline Text with Red Accents */}
            <text
              x="200"
              y="202"
              textAnchor="middle"
              fontSize="12.5"
              fontWeight="900"
              fontFamily="system-ui, -apple-system, sans-serif"
              letterSpacing="3.5px"
            >
              <tspan fill={isLight ? '#1E293B' : '#FFFFFF'}>DRIVE </tspan>
              <tspan fill="#DC2626">IT.</tspan>
              <tspan fill={isLight ? '#1E293B' : '#FFFFFF'}> DON'T </tspan>
              <tspan fill="#DC2626">OWN IT.</tspan>
            </text>

            {/* Right Tagline Needle */}
            <polygon points="325,198 365,198 365,199 325,198" fill="#DC2626" />
          </g>
        )}
      </svg>
    </div>
  );
};

