import React, { useEffect, useMemo, useRef, useState } from 'react';
import L from 'leaflet';
import {
  AlertTriangle,
  Crosshair,
  MapPin,
  QrCode,
  Shield,
  Swords,
} from 'lucide-react';
import {
  KAMIKATSU_CENTER,
  KAMIKATSU_LOCATIONS,
  calcDistanceMeters,
} from '../../data/kamikatsuLocations';
import { useApp } from '../../store/AppContext';
import type { KamikatsuLocation, SosMonster } from '../../types/domain';
import { MonsterSvg } from '../../components/svg/MonsterSvg';
import { MonsterBattleModal, QrCheckInModal, SosReportModal } from './SosModals';

export const MapTab: React.FC = () => {
  const { state, moveUserPosition } = useApp();
  const mapContainerRef = useRef<HTMLDivElement | null>(null);
  const mapInstanceRef = useRef<L.Map | null>(null);
  const layerGroupRef = useRef<L.LayerGroup | null>(null);

  const [selectedLocation, setSelectedLocation] = useState<KamikatsuLocation | null>(null);
  const [selectedMonster, setSelectedMonster] = useState<SosMonster | null>(null);
  const [sosModalOpen, setSosModalOpen] = useState(false);

  // 最寄り拠点を距離順にソート
  const locationsWithDist = useMemo(() => {
    return KAMIKATSU_LOCATIONS.map((loc) => ({
      ...loc,
      distance: calcDistanceMeters(
        state.userPosition.lat,
        state.userPosition.lng,
        loc.lat,
        loc.lng
      ),
    })).sort((a, b) => a.distance - b.distance);
  }, [state.userPosition]);

  const nearestLoc = locationsWithDist[0];
  const isWithin50m = nearestLoc && nearestLoc.distance <= 50;
  const activeMonsters = state.monsters.filter((m) => m.status === 'active');

  // Leaflet マップ初期化
  useEffect(() => {
    if (!mapContainerRef.current || mapInstanceRef.current) return;

    const map = L.map(mapContainerRef.current, {
      center: [KAMIKATSU_CENTER.lat, KAMIKATSU_CENTER.lng],
      zoom: 14,
      zoomControl: true,
    });

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '&copy; OpenStreetMap contributors',
      maxZoom: 18,
    }).addTo(map);

    layerGroupRef.current = L.layerGroup().addTo(map);
    mapInstanceRef.current = map;

    return () => {
      map.remove();
      mapInstanceRef.current = null;
      layerGroupRef.current = null;
    };
  }, []);

  // マーカー・地区クリーン度・現在地・モンスターの描画更新
  useEffect(() => {
    const map = mapInstanceRef.current;
    const group = layerGroupRef.current;
    if (!map || !group) return;

    group.clearLayers();

    // 1. 地区別クリーン度サークル
    state.districts.forEach((dist) => {
      const color =
        dist.cleanliness >= 85 ? '#10b981' : dist.cleanliness >= 75 ? '#f59e0b' : '#ef4444';
      L.circle([dist.lat, dist.lng], {
        radius: dist.radiusMeters,
        color,
        weight: 1.5,
        fillColor: color,
        fillOpacity: 0.12,
      })
        .bindTooltip(`${dist.name}（クリーン度 ${dist.cleanliness}%）`, { direction: 'top' })
        .addTo(group);
    });

    // 2. 拠点ピン（WHY・くるくるショップ・集落拠点）
    KAMIKATSU_LOCATIONS.forEach((loc) => {
      const hasFlag = loc.id === 'loc-why' && state.equippedFlagItemId === 'flag-why';
      const iconHtml = `
        <div style="display:flex;flex-direction:column;align-items:center;">
          <div style="background:${loc.type === 'why' ? '#1b4332' : '#2d6a4f'};color:#fff;border:2px solid ${hasFlag ? '#facc15' : '#ffffff'};border-radius:9999px;padding:4px 8px;font-size:10px;font-weight:800;white-space:nowrap;box-shadow:0 3px 8px rgba(0,0,0,0.28);">
            ${hasFlag ? '🚩 ' : ''}${loc.type === 'why' ? 'WHY拠点' : loc.type === 'kurukuru' ? 'くるくる' : loc.type === 'compost' ? '堆肥拠点' : '地域拠点'}
          </div>
          <div style="width:0;height:0;border-left:5px solid transparent;border-right:5px solid transparent;border-top:6px solid #1b4332;"></div>
        </div>
      `;
      const marker = L.marker([loc.lat, loc.lng], {
        icon: L.divIcon({
          html: iconHtml,
          className: 'leaflet-div-icon',
          iconSize: [74, 30],
          iconAnchor: [37, 28],
        }),
      }).addTo(group);

      marker.on('click', () => {
        const dist = calcDistanceMeters(
          state.userPosition.lat,
          state.userPosition.lng,
          loc.lat,
          loc.lng
        );
        if (dist <= 50) {
          setSelectedLocation(loc);
        } else {
          // 50m外でも分かりやすくワープ移動して即確認できるポップアップを表示
          marker
            .bindPopup(
              `<div style="font-size:11px;line-height:1.4;">
                <strong>${loc.name}</strong><br/>
                現在地から約 ${dist}m（チェックインは50m以内）<br/>
                <span style="color:#047857;">※下の拠点ボタンまたはデモパネルでGPSワープ可能です</span>
              </div>`
            )
            .openPopup();
        }
      });
    });

    // 3. アクティブ SOS モンスター
    activeMonsters.forEach((m) => {
      const bg = m.level === 3 ? '#b91c1c' : m.level === 2 ? '#7e22ce' : '#334155';
      const iconHtml = `
        <div class="animate-monster-pulse" style="display:flex;flex-direction:column;align-items:center;">
          <div style="background:${bg};color:#fff;border:2px solid #fef08a;border-radius:14px;padding:3px 7px;font-size:10px;font-weight:900;white-space:nowrap;box-shadow:0 3px 10px rgba(220,38,38,0.45);">
            👾 SOS Lv.${m.level}
          </div>
        </div>
      `;
      const marker = L.marker([m.lat, m.lng], {
        icon: L.divIcon({
          html: iconHtml,
          className: 'leaflet-div-icon',
          iconSize: [78, 28],
          iconAnchor: [39, 14],
        }),
      }).addTo(group);

      marker.on('click', () => setSelectedMonster(m));
    });

    // 4. ユーザー現在地マーカー
    const userHtml = `
      <div style="width:18px;height:18px;border-radius:9999px;background:#2563eb;border:3px solid #ffffff;box-shadow:0 0 0 6px rgba(37,99,235,0.28);"></div>
    `;
    L.marker([state.userPosition.lat, state.userPosition.lng], {
      icon: L.divIcon({
        html: userHtml,
        className: 'leaflet-div-icon',
        iconSize: [18, 18],
        iconAnchor: [9, 9],
      }),
    })
      .bindTooltip(`現在地：${state.userPosition.label}`)
      .addTo(group);

    map.panTo([state.userPosition.lat, state.userPosition.lng], { animate: true });
  }, [state.userPosition, state.districts, state.monsters, state.equippedFlagItemId]);

  return (
    <div className="space-y-3 p-3">
      {/* マップヘッダー＆SOS発信ボタン */}
      <div className="flex items-center justify-between gap-2">
        <div className="min-w-0">
          <h2 className="text-xs font-extrabold text-emerald-950">上勝町 地域活動マップ（Leaflet）</h2>
          <p className="truncate text-[10px] text-emerald-700">
            現在地: {state.userPosition.label}
          </p>
        </div>
        <button
          onClick={() => setSosModalOpen(true)}
          className="flex shrink-0 items-center gap-1 rounded-full bg-rose-600 px-3 py-1.5 text-[11px] font-extrabold text-white shadow transition hover:bg-rose-700 active:scale-95"
        >
          <AlertTriangle className="h-3.5 w-3.5" />
          汚れSOS発信
        </button>
      </div>

      {/* Leaflet マップ本体 */}
      <div className="relative overflow-hidden rounded-3xl border-2 border-emerald-200 shadow-sm">
        <div ref={mapContainerRef} className="h-[260px] w-full" />
        <button
          onClick={() =>
            mapInstanceRef.current?.setView([state.userPosition.lat, state.userPosition.lng], 15)
          }
          className="absolute bottom-3 right-3 z-20 flex h-9 w-9 items-center justify-center rounded-full bg-white text-emerald-900 shadow-md hover:bg-emerald-50"
          title="現在地へフォーカス"
        >
          <Crosshair className="h-4 w-4" />
        </button>
      </div>

      {/* GPS + QR 二段階チェックインカード */}
      <section className="rounded-3xl border border-emerald-200 bg-white p-3.5 shadow-sm">
        <div className="mb-2 flex items-center justify-between">
          <span className="flex items-center gap-1 text-xs font-extrabold text-emerald-950">
            <MapPin className="h-4 w-4 text-emerald-600" />
            最寄り拠点チェックイン（GPS 50m + QR）
          </span>
          <span
            className={`rounded-full px-2 py-0.5 text-[10px] font-extrabold ${
              isWithin50m ? 'bg-emerald-100 text-emerald-800' : 'bg-slate-100 text-slate-600'
            }`}
          >
            {isWithin50m ? `圏内（${nearestLoc.distance}m）` : `あと ${nearestLoc.distance}m`}
          </span>
        </div>

        <div className="mb-2.5 text-xs font-bold text-emerald-900">{nearestLoc.name}</div>
        <p className="mb-3 text-[11px] text-slate-600">{nearestLoc.description}</p>

        <div className="flex gap-2">
          <button
            onClick={() => setSelectedLocation(nearestLoc)}
            disabled={!isWithin50m}
            className={`flex flex-1 items-center justify-center gap-1.5 rounded-2xl py-2.5 text-xs font-extrabold transition ${
              isWithin50m
                ? 'bg-[#2d6a4f] text-white shadow hover:bg-[#1b4332] active:scale-[0.98]'
                : 'cursor-not-allowed bg-slate-200 text-slate-500'
            }`}
          >
            <QrCode className="h-4 w-4" />
            {isWithin50m ? `QRチェックイン（+${nearestLoc.rewardCoins}枚）` : '半径50m以内で有効'}
          </button>

          {!isWithin50m && (
            <button
              onClick={() => moveUserPosition(nearestLoc.lat, nearestLoc.lng, nearestLoc.name)}
              className="shrink-0 rounded-2xl border border-amber-300 bg-amber-50 px-3 py-2 text-[11px] font-bold text-amber-900 hover:bg-amber-100"
            >
              デモ移動
            </button>
          )}
        </div>
      </section>

      {/* 出現中のSOSモンスター一覧 */}
      <section className="rounded-3xl border border-rose-200 bg-white p-3.5 shadow-sm">
        <div className="mb-2 flex items-center justify-between">
          <h3 className="flex items-center gap-1.5 text-xs font-extrabold text-rose-950">
            <Swords className="h-4 w-4 text-rose-600" />
            出現中のSOSモンスター（清掃討伐レイド）
          </h3>
          <span className="rounded-full bg-rose-100 px-2 py-0.5 text-[10px] font-bold text-rose-800">
            残り {activeMonsters.length} 体
          </span>
        </div>

        {activeMonsters.length === 0 ? (
          <div className="rounded-2xl bg-emerald-50 p-4 text-center text-xs font-bold text-emerald-800">
            🎉 現在上勝町にモンスターはいません！ピカピカです！
          </div>
        ) : (
          <div className="space-y-2">
            {activeMonsters.map((monster) => {
              const isSelf = monster.reporterId === state.currentUser.id;
              return (
                <button
                  key={monster.id}
                  onClick={() => setSelectedMonster(monster)}
                  className="flex w-full items-center gap-2.5 rounded-2xl border border-rose-100 bg-rose-50/40 p-2.5 text-left transition hover:border-rose-300 hover:bg-rose-50 active:scale-[0.99]"
                >
                  <MonsterSvg level={monster.level} size={48} />
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-1">
                      <span className="truncate text-xs font-extrabold text-rose-950">{monster.name}</span>
                      <span className="shrink-0 rounded-full bg-amber-100 px-2 py-0.5 text-[10px] font-extrabold text-amber-900">
                        +{monster.rewardCoins}枚
                      </span>
                    </div>
                    <p className="mt-0.5 line-clamp-1 text-[10px] text-slate-600">{monster.description}</p>
                    <div className="mt-1 flex items-center gap-2 text-[9px] font-bold">
                      <span className="text-slate-500">通報: {monster.reporterName.split('（')[0]}</span>
                      {isSelf && (
                        <span className="rounded bg-amber-200 px-1.5 py-0.5 text-amber-950">
                          自分の通報（討伐不可）
                        </span>
                      )}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        )}
      </section>

      {/* 地区別クリーン度バー */}
      <section className="rounded-3xl border border-emerald-200 bg-white p-3.5 shadow-sm">
        <h3 className="mb-2 flex items-center gap-1.5 text-xs font-extrabold text-emerald-950">
          <Shield className="h-4 w-4 text-emerald-600" />
          地区対抗テリトリー クリーン度
        </h3>
        <div className="space-y-2">
          {state.districts.map((d) => (
            <div key={d.id}>
              <div className="mb-0.5 flex justify-between text-[11px] font-bold text-emerald-900">
                <span>{d.name}</span>
                <span>{d.cleanliness}%</span>
              </div>
              <div className="h-2 w-full overflow-hidden rounded-full bg-emerald-100">
                <div
                  className="h-full rounded-full bg-emerald-600 transition-all duration-500"
                  style={{ width: `${d.cleanliness}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </section>

      <QrCheckInModal location={selectedLocation} onClose={() => setSelectedLocation(null)} />
      <SosReportModal open={sosModalOpen} onClose={() => setSosModalOpen(false)} />
      <MonsterBattleModal monster={selectedMonster} onClose={() => setSelectedMonster(null)} />
    </div>
  );
};
