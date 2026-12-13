import React from 'react';
import type { MonsterLevel } from '../../types/domain';

interface MonsterSvgProps {
  level: MonsterLevel;
  size?: number;
}

export const MonsterSvg: React.FC<MonsterSvgProps> = ({ level, size = 72 }) => {
  if (level === 1) {
    // Lv.1 カラスのいたずら鳥
    return (
      <svg width={size} height={size} viewBox="0 0 100 100" aria-label="Lv.1 カラスのいたずら鳥">
        <circle cx="50" cy="54" r="34" fill="#334155" stroke="#0f172a" strokeWidth="3" />
        <path d="M18 52 Q8 36 28 38" fill="#1e293b" stroke="#0f172a" strokeWidth="2.5" />
        <path d="M82 52 Q92 36 72 38" fill="#1e293b" stroke="#0f172a" strokeWidth="2.5" />
        <circle cx="38" cy="48" r="6" fill="#fef08a" />
        <circle cx="62" cy="48" r="6" fill="#fef08a" />
        <circle cx="39" cy="48" r="2.5" fill="#dc2626" />
        <circle cx="61" cy="48" r="2.5" fill="#dc2626" />
        <polygon points="44,58 56,58 50,70" fill="#f59e0b" stroke="#0f172a" strokeWidth="2" />
        <path d="M32 38 L44 43" stroke="#0f172a" strokeWidth="3" strokeLinecap="round" />
        <path d="M68 38 L56 43" stroke="#0f172a" strokeWidth="3" strokeLinecap="round" />
      </svg>
    );
  }

  if (level === 2) {
    // Lv.2 ヘドロ・カラス群
    return (
      <svg width={size} height={size} viewBox="0 0 100 100" aria-label="Lv.2 ヘドロ・カラス群">
        <path
          d="M16 74 C14 44, 30 22, 50 24 C72 22, 86 44, 84 74 C76 86, 62 78, 50 84 C36 78, 24 86, 16 74 Z"
          fill="#581c87"
          stroke="#1e1b4b"
          strokeWidth="3"
        />
        <circle cx="36" cy="52" r="7" fill="#a3e635" />
        <circle cx="64" cy="52" r="7" fill="#a3e635" />
        <circle cx="36" cy="52" r="3" fill="#1e1b4b" />
        <circle cx="64" cy="52" r="3" fill="#1e1b4b" />
        <path d="M36 68 Q50 60 64 68" stroke="#facc15" strokeWidth="3.5" fill="none" strokeLinecap="round" />
        <circle cx="24" cy="28" r="6" fill="#9333ea" opacity="0.8" />
        <circle cx="78" cy="24" r="5" fill="#a855f7" opacity="0.8" />
      </svg>
    );
  }

  // Lv.3 藪の漂着ゴーレム
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" aria-label="Lv.3 藪の漂着ゴーレム">
      <rect x="18" y="22" width="64" height="62" rx="16" fill="#7f1d1d" stroke="#450a0a" strokeWidth="3.5" />
      <path d="M26 22 L34 10 L46 22 L54 8 L66 22 L74 12 L80 24" fill="#991b1b" stroke="#450a0a" strokeWidth="2.5" />
      <rect x="28" y="42" width="16" height="9" rx="3" fill="#fde047" />
      <rect x="56" y="42" width="16" height="9" rx="3" fill="#fde047" />
      <path d="M32 68 L40 62 L48 68 L56 62 L64 68 L70 64" stroke="#fca5a5" strokeWidth="3.5" fill="none" strokeLinecap="round" />
    </svg>
  );
};
