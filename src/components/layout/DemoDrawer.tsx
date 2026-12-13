import React from 'react';
import {
  MapPin,
  Wifi,
  WifiOff,
  MailCheck,
  Users,
  RotateCcw,
  X,
  FlaskConical,
} from 'lucide-react';
import { useApp } from '../../store/AppContext';
import { DEMO_USERS, KAMIKATSU_LOCATIONS } from '../../data/kamikatsuLocations';

interface DemoDrawerProps {
  open: boolean;
  onClose: () => void;
}

export const DemoDrawer: React.FC<DemoDrawerProps> = ({ open, onClose }) => {
  const {
    state,
    moveUserPosition,
    toggleOffline,
    triggerInstantRebornReport,
    switchDemoUser,
    resetDemoState,
  } = useApp();

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/50 backdrop-blur-[2px] sm:items-center">
      <div className="max-h-[88vh] w-full max-w-[430px] overflow-y-auto rounded-t-3xl bg-white p-5 shadow-2xl sm:rounded-3xl">
        <div className="mb-4 flex items-center justify-between border-b border-emerald-100 pb-3">
          <div className="flex items-center gap-2">
            <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-amber-100 text-amber-700">
              <FlaskConical className="h-4 w-4" />
            </span>
            <div>
              <h2 className="text-sm font-bold text-emerald-950">屋内デモ用シミュレーター</h2>
              <p className="text-[11px] text-emerald-700">
                プレゼン・実演中にGPS・通信・ユーザー・時間経過を即操作
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="rounded-full p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
            aria-label="閉じる"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="space-y-4">
          {/* 1. GPS 仮想ワープ */}
          <section className="rounded-2xl border border-emerald-100 bg-emerald-50/50 p-3.5">
            <div className="mb-2 flex items-center gap-1.5 text-xs font-bold text-emerald-900">
              <MapPin className="h-4 w-4 text-emerald-600" />
              <span>1. GPS 現在地ワープ（半径50mチェックイン実演）</span>
            </div>
            <p className="mb-2.5 text-[11px] text-emerald-800">
              現在位置: <span className="font-semibold">{state.userPosition.label}</span>
            </p>
            <div className="grid grid-cols-2 gap-1.5">
              {KAMIKATSU_LOCATIONS.map((loc) => (
                <button
                  key={loc.id}
                  onClick={() => moveUserPosition(loc.lat, loc.lng, loc.name)}
                  className="rounded-xl border border-emerald-200 bg-white px-2.5 py-2 text-left text-[11px] font-medium text-emerald-900 transition hover:bg-emerald-100 active:scale-[0.98]"
                >
                  {loc.name.replace('上勝町ゼロ・ウェイストセンター', '')}
                </button>
              ))}
              <button
                onClick={() => moveUserPosition(33.895, 134.425, '山道（拠点から500m以上離れた場所）')}
                className="col-span-2 rounded-xl border border-slate-200 bg-slate-50 px-2.5 py-2 text-center text-[11px] font-medium text-slate-700 transition hover:bg-slate-100"
              >
                拠点から遠くへ移動（GPS 50m圏外テスト）
              </button>
            </div>
          </section>

          {/* 2. 山間部オフライン切替 */}
          <section className="rounded-2xl border border-amber-100 bg-amber-50/50 p-3.5">
            <div className="mb-2 flex items-center justify-between">
              <div className="flex items-center gap-1.5 text-xs font-bold text-amber-950">
                {state.isOffline ? (
                  <WifiOff className="h-4 w-4 text-amber-600" />
                ) : (
                  <Wifi className="h-4 w-4 text-emerald-600" />
                )}
                <span>2. 山間部オフライン（圏外）シミュレーション</span>
              </div>
              <span
                className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${
                  state.isOffline ? 'bg-amber-200 text-amber-900' : 'bg-emerald-200 text-emerald-900'
                }`}
              >
                {state.isOffline ? '圏外モード' : 'オンライン'}
              </span>
            </div>
            <p className="mb-2.5 text-[11px] text-amber-900">
              圏外でチェックインするとスマホに一時保存され、オンライン復帰時に自動同期します（待機中: {state.offlineQueue.length}件）。
            </p>
            <button
              onClick={toggleOffline}
              className={`w-full rounded-xl py-2 text-xs font-bold text-white transition active:scale-[0.98] ${
                state.isOffline ? 'bg-emerald-700 hover:bg-emerald-800' : 'bg-amber-600 hover:bg-amber-700'
              }`}
            >
              {state.isOffline ? 'オンラインへ復帰して自動同期を実行' : '山間部オフライン（圏外）に切替える'}
            </button>
          </section>

          {/* 3. ユーザー切替（マッチポンプ防止実演） */}
          <section className="rounded-2xl border border-sky-100 bg-sky-50/50 p-3.5">
            <div className="mb-2 flex items-center gap-1.5 text-xs font-bold text-sky-950">
              <Users className="h-4 w-4 text-sky-600" />
              <span>3. デモユーザー切替（SOS通報者／討伐者の分離）</span>
            </div>
            <div className="grid grid-cols-1 gap-1.5">
              {DEMO_USERS.map((user) => {
                const active = state.currentUser.id === user.id;
                return (
                  <button
                    key={user.id}
                    onClick={() => switchDemoUser(user.id)}
                    className={`flex items-center justify-between rounded-xl border px-3 py-2 text-left text-xs transition ${
                      active
                        ? 'border-sky-500 bg-sky-600 font-bold text-white'
                        : 'border-sky-200 bg-white text-sky-950 hover:bg-sky-100'
                    }`}
                  >
                    <div>
                      <div>{user.name}</div>
                      <div className={`text-[10px] ${active ? 'text-sky-100' : 'text-sky-700'}`}>{user.role}</div>
                    </div>
                    {active && <span className="rounded-full bg-white/20 px-2 py-0.5 text-[10px]">使用中</span>}
                  </button>
                );
              })}
            </div>
          </section>

          {/* 4. リボーンレポート即時到着 */}
          <section className="rounded-2xl border border-teal-100 bg-teal-50/50 p-3.5">
            <div className="mb-2 flex items-center gap-1.5 text-xs font-bold text-teal-950">
              <MailCheck className="h-4 w-4 text-teal-600" />
              <span>4. 時間経過シミュレーション（感謝の手紙）</span>
            </div>
            <button
              onClick={() => {
                triggerInstantRebornReport();
                onClose();
              }}
              className="w-full rounded-xl bg-teal-700 py-2 text-xs font-bold text-white transition hover:bg-teal-800 active:scale-[0.98]"
            >
              数日後の「リボーンレポート」を今すぐ受信する
            </button>
          </section>

          {/* 5. リセット */}
          <button
            onClick={() => {
              resetDemoState();
              onClose();
            }}
            className="flex w-full items-center justify-center gap-1.5 rounded-xl border border-rose-200 bg-rose-50 py-2.5 text-xs font-bold text-rose-700 transition hover:bg-rose-100"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            デモデータを初期状態にリセット
          </button>
        </div>
      </div>
    </div>
  );
};
