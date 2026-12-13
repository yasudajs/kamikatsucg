import React from 'react';
import type { RebornCard } from '../../types/domain';

interface RebornCardSvgProps {
  iconKey: RebornCard['iconKey'];
  locked?: boolean;
  size?: number;
}

export const RebornCardSvg: React.FC<RebornCardSvgProps> = ({ iconKey, locked = false, size = 76 }) => {
  const filterClass = locked ? 'grayscale opacity-35' : '';
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" className={filterClass} aria-label={iconKey}>
      <rect x="6" y="6" width="88" height="88" rx="22" fill="#f0fdf4" stroke="#bbf7d0" strokeWidth="2.5" />
      {iconKey === 'fleece' && (
        <g>
          <path d="M28 36 L40 26 H60 L72 36 L66 48 L60 44 V74 H40 V44 L34 48 Z" fill="#38bdf8" stroke="#0369a1" strokeWidth="2.8" strokeLinejoin="round" />
          <line x1="50" y1="28" x2="50" y2="74" stroke="#0369a1" strokeWidth="2.5" />
        </g>
      )}
      {iconKey === 'can' && (
        <g>
          <rect x="34" y="24" width="32" height="52" rx="7" fill="#fbbf24" stroke="#92400e" strokeWidth="2.8" />
          <ellipse cx="50" cy="26" rx="14" ry="4" fill="#fef3c7" stroke="#92400e" strokeWidth="2" />
          <path d="M40 48 L50 38 L60 48 L50 58 Z" fill="#fef9c3" />
        </g>
      )}
      {iconKey === 'paper' && (
        <g>
          <rect x="28" y="30" width="44" height="42" rx="10" fill="#ffffff" stroke="#15803d" strokeWidth="2.8" />
          <ellipse cx="50" cy="30" rx="22" ry="7" fill="#dcfce7" stroke="#15803d" strokeWidth="2.5" />
          <ellipse cx="50" cy="30" rx="7" ry="2.5" fill="#15803d" />
          <path d="M62 50 H78 V68 H62" fill="#ffffff" stroke="#15803d" strokeWidth="2.5" />
        </g>
      )}
      {iconKey === 'compost' && (
        <g>
          <path d="M22 72 Q50 42 78 72 Z" fill="#854d0e" stroke="#422006" strokeWidth="2.5" />
          <path d="M50 54 V34" stroke="#15803d" strokeWidth="3.5" strokeLinecap="round" />
          <path d="M50 40 C36 38, 34 24, 48 28" fill="#84cc16" stroke="#15803d" strokeWidth="2.2" />
          <path d="M50 36 C64 34, 66 20, 52 24" fill="#4ade80" stroke="#15803d" strokeWidth="2.2" />
        </g>
      )}
      {iconKey === 'glass' && (
        <g>
          <path d="M44 20 H56 V32 L64 44 V76 H36 V44 L44 32 Z" fill="#99f6e4" stroke="#0f766e" strokeWidth="2.8" strokeLinejoin="round" />
          <path d="M42 52 H58" stroke="#0f766e" strokeWidth="2" />
          <circle cx="68" cy="30" r="4" fill="#fde047" />
        </g>
      )}
      {iconKey === 'kurukuru' && (
        <g>
          <rect x="26" y="42" width="48" height="32" rx="8" fill="#fdba74" stroke="#9a3412" strokeWidth="2.8" />
          <path d="M26 52 H74" stroke="#9a3412" strokeWidth="2.5" />
          <path d="M50 42 V74" stroke="#9a3412" strokeWidth="2.5" />
          <path d="M50 42 C40 26, 30 34, 44 42" fill="#f97316" stroke="#9a3412" strokeWidth="2" />
          <path d="M50 42 C60 26, 70 34, 56 42" fill="#fb923c" stroke="#9a3412" strokeWidth="2" />
        </g>
      )}
    </svg>
  );
};
