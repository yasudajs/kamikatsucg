import React from 'react';
import type { PetStage } from '../../types/domain';

interface PetAvatarSvgProps {
  stage: PetStage;
  equippedHat?: string;
  equippedNeck?: string;
  equippedAura?: string;
  happy?: boolean;
  size?: number;
}

export const PetAvatarSvg: React.FC<PetAvatarSvgProps> = ({
  stage,
  equippedHat,
  equippedNeck,
  equippedAura,
  happy = false,
  size = 180,
}) => {
  const palette: Record<PetStage, { top: string; bottom: string; cheek: string; leaf: string }> = {
    seed: { top: '#a7f3d0', bottom: '#52b788', cheek: '#f4a261', leaf: '#2d6a4f' },
    tanada: { top: '#d9f99d', bottom: '#65a30d', cheek: '#fb923c', leaf: '#3f6212' },
    seiryu: { top: '#bae6fd', bottom: '#0284c7', cheek: '#38bdf8', leaf: '#0369a1' },
    sudachi: { top: '#fef08a', bottom: '#84cc16', cheek: '#f59e0b', leaf: '#15803d' },
    legend: { top: '#fde68a', bottom: '#1b4332', cheek: '#f59e0b', leaf: '#10b981' },
  };
  const c = palette[stage];

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 200 200"
      className={happy ? 'animate-pet-happy' : 'animate-pet-float'}
      aria-label="Myペット"
    >
      <defs>
        <linearGradient id={`pet-body-${stage}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={c.top} />
          <stop offset="100%" stopColor={c.bottom} />
        </linearGradient>
        <radialGradient id="firefly-glow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#fef08a" stopOpacity="0.9" />
          <stop offset="100%" stopColor="#fef08a" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* ホタルの光オーラ（装備時） */}
      {equippedAura === 'aura-firefly' && (
        <g>
          <circle cx="100" cy="115" r="78" fill="url(#firefly-glow)" opacity="0.45" />
          <circle cx="38" cy="76" r="5" fill="#fde047" />
          <circle cx="164" cy="84" r="4" fill="#fef08a" />
          <circle cx="48" cy="146" r="3.5" fill="#fde047" />
          <circle cx="158" cy="142" r="5" fill="#fef08a" />
          <circle cx="100" cy="36" r="4" fill="#fde047" />
        </g>
      )}

      {/* 地面の影 */}
      <ellipse cx="100" cy="176" rx="48" ry="10" fill="#1b4332" opacity="0.16" />

      {/* 進化形態ごとの背面装飾 */}
      {stage === 'tanada' && (
        <g opacity="0.9">
          <path d="M36 142 Q100 122 164 142 L156 164 Q100 148 44 164 Z" fill="#a3e635" />
          <path d="M46 154 Q100 138 154 154 L148 170 Q100 158 52 170 Z" fill="#65a30d" />
        </g>
      )}
      {stage === 'seiryu' && (
        <g opacity="0.85">
          <path d="M34 146 Q68 128 100 146 T166 146" stroke="#38bdf8" strokeWidth="8" fill="none" strokeLinecap="round" />
          <circle cx="45" cy="95" r="7" fill="#bae6fd" />
          <circle cx="155" cy="92" r="9" fill="#bae6fd" />
        </g>
      )}
      {stage === 'legend' && (
        <g>
          <circle cx="100" cy="110" r="68" stroke="#f59e0b" strokeWidth="3" strokeDasharray="8 6" fill="none" opacity="0.7" />
        </g>
      )}

      {/* 本体 */}
      <ellipse cx="100" cy="118" rx="52" ry="48" fill={`url(#pet-body-${stage})`} stroke="#1b4332" strokeWidth="3" />

      {/* 手足 */}
      <ellipse cx="52" cy="122" rx="10" ry="7" fill={c.bottom} stroke="#1b4332" strokeWidth="2.5" transform="rotate(-20 52 122)" />
      <ellipse cx="148" cy="122" rx="10" ry="7" fill={c.bottom} stroke="#1b4332" strokeWidth="2.5" transform="rotate(20 148 122)" />
      <ellipse cx="78" cy="162" rx="12" ry="8" fill={c.bottom} stroke="#1b4332" strokeWidth="2.5" />
      <ellipse cx="122" cy="162" rx="12" ry="8" fill={c.bottom} stroke="#1b4332" strokeWidth="2.5" />

      {/* 頭頂の葉っぱ（帽子未装備または装飾として） */}
      <g>
        <path d="M100 70 C95 45, 72 38, 66 52 C75 62, 89 67, 100 70 Z" fill="#74c69d" stroke="#1b4332" strokeWidth="2.5" />
        <path d="M100 70 C106 42, 130 36, 136 52 C125 63, 111 67, 100 70 Z" fill={c.leaf} stroke="#1b4332" strokeWidth="2.5" />
      </g>

      {/* すだち系のおでこマーク */}
      {stage === 'sudachi' && (
        <circle cx="100" cy="86" r="8" fill="#fef9c3" stroke="#15803d" strokeWidth="2" />
      )}

      {/* 顔パーツ */}
      <g>
        {happy ? (
          <>
            <path d="M74 114 Q82 104 90 114" stroke="#1b4332" strokeWidth="4" strokeLinecap="round" fill="none" />
            <path d="M110 114 Q118 104 126 114" stroke="#1b4332" strokeWidth="4" strokeLinecap="round" fill="none" />
          </>
        ) : (
          <>
            <circle cx="82" cy="112" r="6.5" fill="#1b4332" />
            <circle cx="118" cy="112" r="6.5" fill="#1b4332" />
            <circle cx="84" cy="110" r="2.2" fill="#ffffff" />
            <circle cx="120" cy="110" r="2.2" fill="#ffffff" />
          </>
        )}
        <ellipse cx="68" cy="124" rx="8" ry="4.5" fill={c.cheek} opacity="0.65" />
        <ellipse cx="132" cy="124" rx="8" ry="4.5" fill={c.cheek} opacity="0.65" />
        <path d="M91 124 Q100 134 109 124" stroke="#1b4332" strokeWidth="3.5" strokeLinecap="round" fill="none" />
      </g>

      {/* 着せ替え：すだちリーフマフラー */}
      {equippedNeck === 'neck-sudachi' && (
        <g>
          <path d="M58 144 Q100 158 142 144 L138 156 Q100 168 62 156 Z" fill="#facc15" stroke="#1b4332" strokeWidth="2.5" />
          <path d="M116 150 L126 174 L112 172 L106 153 Z" fill="#eab308" stroke="#1b4332" strokeWidth="2.5" />
          <circle cx="100" cy="155" r="5" fill="#52b788" stroke="#1b4332" strokeWidth="2" />
        </g>
      )}

      {/* 着せ替え：棚田麦わら帽子 */}
      {equippedHat === 'hat-straw' && (
        <g transform="translate(0, -6)">
          <ellipse cx="100" cy="74" rx="54" ry="12" fill="#fcd34d" stroke="#78350f" strokeWidth="2.5" />
          <path d="M68 72 C70 42, 130 42, 132 72 Z" fill="#fbbf24" stroke="#78350f" strokeWidth="2.5" />
          <path d="M69 66 Q100 72 131 66" stroke="#dc2626" strokeWidth="5" fill="none" />
        </g>
      )}

      {/* 着せ替え：阿波おどり編み笠 */}
      {equippedHat === 'hat-awaodori' && (
        <g transform="translate(0, -8)">
          <path d="M40 80 Q100 24 160 80 Q100 92 40 80 Z" fill="#fde68a" stroke="#92400e" strokeWidth="2.5" />
          <path d="M72 62 Q100 44 128 62" stroke="#b45309" strokeWidth="2" fill="none" />
          <path d="M70 84 Q100 100 130 84" stroke="#ef4444" strokeWidth="3" fill="none" />
        </g>
      )}
    </svg>
  );
};
