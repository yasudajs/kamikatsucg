import React, { useEffect, useRef, useState } from 'react';
import {
  Home,
  Camera,
  Map,
  BookOpen,
  ShoppingBag,
  Coins,
  Sparkles,
  WifiOff,
  FlaskConical,
} from 'lucide-react';
import type { TabId } from '../../types/domain';
import { useApp } from '../../store/AppContext';
import { DemoDrawer } from './DemoDrawer';

interface MobileShellProps {
  activeTab: TabId;
  onChangeTab: (tab: TabId) => void;
  children: React.ReactNode;
}

export const MobileShell: React.FC<MobileShellProps> = ({ activeTab, onChangeTab, children }) => {
  const { state, toasts } = useApp();
  const [demoOpen, setDemoOpen] = useState(false);
  const mainRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (mainRef.current) {
      mainRef.current.scrollTop = 0;
    }
  }, [activeTab]);

  const unreadReportsCount = state.reports.filter((r) => !r.opened).length;
  const activeMonstersCount = state.monsters.filter((m) => m.status === 'active').length;

  return (
    <div className="flex min-h-screen w-full items-center justify-center bg-gradient-to-br from-[#dce8d8] via-[#e9f1e6] to-[#cfe0cc] sm:py-4">
      {/* モバイルアプリ本体コンテナ */}
      <div className="relative flex h-screen w-full max-w-[430px] flex-col overflow-hidden bg-[#f4f7f2] shadow-2xl sm:h-[860px] sm:max-h-[94vh] sm:rounded-[34px] sm:border-[6px] sm:border-[#1b4332]">
        {/* トップステータスヘッダー */}
        <header className="z-20 flex shrink-0 items-center justify-between bg-[#1b4332] px-4 py-3 text-white shadow-sm">
          <div className="min-w-0">
            <div className="flex items-center gap-1.5">
              <span className="truncate text-sm font-extrabold tracking-tight">クリーン・ガーディアンズ上勝</span>
              {state.isOffline && (
                <span className="inline-flex items-center gap-0.5 rounded-full bg-amber-400 px-1.5 py-0.5 text-[10px] font-bold text-amber-950">
                  <WifiOff className="h-2.5 w-2.5" />
                  圏外
                </span>
              )}
            </div>
            <p className="truncate text-[10px] text-emerald-200">{state.currentUser.name}</p>
          </div>

          <div className="flex items-center gap-1.5">
            <div className="flex items-center gap-1 rounded-full bg-white/15 px-2.5 py-1 text-xs font-bold">
              <Coins className="h-3.5 w-3.5 text-amber-300" />
              <span>{state.coins}</span>
            </div>
            <div className="flex items-center gap-0.5 rounded-full bg-white/15 px-2 py-1 text-xs font-bold" title="リボーンの結晶">
              <Sparkles className="h-3.5 w-3.5 text-cyan-300" />
              <span>{state.rebornCrystals}</span>
            </div>
            <button
              onClick={() => setDemoOpen(true)}
              className="flex items-center gap-1 rounded-full bg-amber-500 px-2.5 py-1 text-[11px] font-bold text-white shadow transition hover:bg-amber-600 active:scale-95"
              title="屋内デモ用シミュレーターを開く"
            >
              <FlaskConical className="h-3.5 w-3.5" />
              <span>デモ</span>
            </button>
          </div>
        </header>

        {/* オフライン通知バー */}
        {state.isOffline && (
          <div className="z-20 flex shrink-0 items-center justify-between bg-amber-100 px-4 py-1.5 text-[11px] font-semibold text-amber-950">
            <span>山間部オフライン中（一時保存キュー: {state.offlineQueue.length}件）</span>
            <button
              onClick={() => setDemoOpen(true)}
              className="underline decoration-amber-700 underline-offset-2"
            >
              通信復帰する
            </button>
          </div>
        )}

        {/* トースト通知スタック */}
        <div className="pointer-events-none absolute inset-x-3 top-16 z-40 flex flex-col gap-1.5">
          {toasts.map((t) => (
            <div
              key={t.id}
              className={`rounded-2xl px-3.5 py-2.5 text-xs font-bold shadow-lg transition-all ${
                t.type === 'warning'
                  ? 'bg-amber-600 text-white'
                  : t.type === 'info'
                    ? 'bg-sky-700 text-white'
                    : 'bg-emerald-800 text-white'
              }`}
            >
              {t.text}
            </div>
          ))}
        </div>

        {/* メインコンテンツ領域 */}
        <main ref={mainRef} className="no-scrollbar flex-1 overflow-y-auto pb-20">{children}</main>

        {/* ボトム 5 タブナビゲーション */}
        <nav className="absolute inset-x-0 bottom-0 z-30 flex h-[70px] items-center justify-around border-t border-emerald-100 bg-white/95 px-1 pb-1 backdrop-blur-md">
          <TabButton
            active={activeTab === 'home'}
            onClick={() => onChangeTab('home')}
            icon={<Home className="h-5 w-5" />}
            label="ホーム"
          />
          <TabButton
            active={activeTab === 'map'}
            onClick={() => onChangeTab('map')}
            icon={<Map className="h-5 w-5" />}
            label="街マップ"
            badge={activeMonstersCount > 0 ? activeMonstersCount : undefined}
            badgeColor="bg-rose-500"
          />

          {/* 中央：1タップ起動カメラ分別ボタン */}
          <button
            onClick={() => onChangeTab('scanner')}
            className={`-mt-6 flex flex-col items-center justify-center transition active:scale-95`}
            aria-label="カメラ分別"
          >
            <div
              className={`flex h-14 w-14 items-center justify-center rounded-full border-4 border-[#f4f7f2] shadow-lg ${
                activeTab === 'scanner'
                  ? 'bg-amber-500 text-white ring-2 ring-amber-300'
                  : 'bg-[#2d6a4f] text-white hover:bg-[#1b4332]'
              }`}
            >
              <Camera className="h-6 w-6" />
            </div>
            <span
              className={`mt-0.5 text-[10px] font-bold ${
                activeTab === 'scanner' ? 'text-amber-700' : 'text-emerald-900'
              }`}
            >
              AI分別
            </span>
          </button>

          <TabButton
            active={activeTab === 'reborn'}
            onClick={() => onChangeTab('reborn')}
            icon={<BookOpen className="h-5 w-5" />}
            label="リボーン"
            badge={unreadReportsCount > 0 ? unreadReportsCount : undefined}
            badgeColor="bg-teal-600"
          />
          <TabButton
            active={activeTab === 'shop'}
            onClick={() => onChangeTab('shop')}
            icon={<ShoppingBag className="h-5 w-5" />}
            label="ショップ"
          />
        </nav>

        <DemoDrawer open={demoOpen} onClose={() => setDemoOpen(false)} />
      </div>
    </div>
  );
};

interface TabButtonProps {
  active: boolean;
  onClick: () => void;
  icon: React.ReactNode;
  label: string;
  badge?: number;
  badgeColor?: string;
}

const TabButton: React.FC<TabButtonProps> = ({
  active,
  onClick,
  icon,
  label,
  badge,
  badgeColor = 'bg-emerald-600',
}) => (
  <button
    onClick={onClick}
    className={`relative flex w-16 flex-col items-center justify-center gap-0.5 rounded-xl py-1 transition ${
      active ? 'text-[#1b4332]' : 'text-slate-400 hover:text-emerald-700'
    }`}
  >
    <div className="relative">
      {icon}
      {badge !== undefined && (
        <span
          className={`absolute -right-2 -top-1.5 flex h-4 min-w-[16px] items-center justify-center rounded-full px-1 text-[9px] font-extrabold text-white ${badgeColor}`}
        >
          {badge}
        </span>
      )}
    </div>
    <span className={`text-[10px] ${active ? 'font-extrabold' : 'font-medium'}`}>{label}</span>
  </button>
);
