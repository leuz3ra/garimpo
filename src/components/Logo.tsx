// ============================================================
// GARIMPO — Logo SVG Autoral
// ============================================================
import React from 'react';

interface LogoProps {
  variant?: 'light' | 'dark';
  size?: 'sm' | 'md' | 'lg';
}

const sizes = { sm: 100, md: 140, lg: 180 };

export const GarimpoLogo: React.FC<LogoProps> = ({ variant = 'light', size = 'md' }) => {
  const w = sizes[size];
  const h = Math.round(w * 0.32);
  const textColor = variant === 'light' ? '#FFFFFF' : '#003A6A';
  const sealColor = variant === 'light' ? 'rgba(255,255,255,0.7)' : 'rgba(0,58,106,0.6)';

  return (
    <svg width={w} height={h + 10} viewBox={`0 0 ${w} ${h + 10}`} fill="none" xmlns="http://www.w3.org/2000/svg" aria-label="GARIMPO Logo">
      {/* Text: GARIMPО */}
      <text
        x="0"
        y={h - 2}
        fontFamily="'Space Grotesk', 'Syne', sans-serif"
        fontWeight="800"
        fontSize={h}
        fill={textColor}
        letterSpacing="-1"
      >
        GARIMPO
      </text>

      {/* Replace the last "O" with lupa icon overlay — positioned at end */}
      {/* Lupa/radar circle overlay on last O */}
      <circle cx={w - h * 0.46} cy={h * 0.44} r={h * 0.38} fill="#FF6500" opacity="0.92" />
      {/* Inner crystal */}
      <circle cx={w - h * 0.46} cy={h * 0.44} r={h * 0.22} fill="#FFFFFF" opacity="0.9" />
      <circle cx={w - h * 0.46} cy={h * 0.44} r={h * 0.11} fill="#FF6500" />
      {/* Lupa handle */}
      <line
        x1={w - h * 0.46 + h * 0.27}
        y1={h * 0.44 + h * 0.27}
        x2={w - h * 0.46 + h * 0.42}
        y2={h * 0.44 + h * 0.42}
        stroke={textColor}
        strokeWidth={h * 0.09}
        strokeLinecap="round"
      />
      {/* Radar rings */}
      <circle cx={w - h * 0.46} cy={h * 0.44} r={h * 0.33} stroke="rgba(255,255,255,0.4)" strokeWidth="1.2" fill="none" />

      {/* TECH & GEEK micro-seal */}
      <text
        x="1"
        y={h + 9}
        fontFamily="'Inter', sans-serif"
        fontWeight="600"
        fontSize="7"
        fill={sealColor}
        letterSpacing="2"
      >
        TECH &amp; GEEK
      </text>
    </svg>
  );
};
