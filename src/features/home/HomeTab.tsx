import React, { useState } from 'react';
import {
  Camera,
  CheckCircle2,
  Gift,
  Leaf,
  MapPin,
  Sparkles,
  TrendingUp,
} from 'lucide-react';
import { useApp } from '../../store/AppContext';
import { PET_STAGE_META } from '../../data/pets';
import { FEED_META } from '../../data/sortingRules44';
import { PetAvatarSvg } from '../../components/svg/PetAvatarSvg';
import type { FeedType, TabId } from '../../types/domain';

interface HomeTabProps {
  onNavigate: (tab: TabId) => void;
}

export const HomeTab: React.FC<HomeTabProps> = ({ onNavigate }) => {
  const { state, feedPet, completeMission, claimGoalReward } = useApp();
  const [petHappy, setPetHappy] = useState(false);
  const [quoteIdx, setQuoteIdx] = useState(0);

  const stageMeta = PET_STAGE_META[state.pet.stage];
  const expPercent = Math.min(100, Math.round((state.pet.exp / state.pet.nextLevelExp) * 100));
  const currentQuote = stageMeta.quotes[quoteIdx % stageMeta.quotes.length];

  const handleFeed = (feedType: FeedType) => {
    const res = feedPet(feedType);
    if (state.feeds[feedType] > 0) {
      setPetHappy(true);
      setQuoteIdx((prev) => prev + 1);
      window.setTimeout(() => setPetHappy(false), 900);
    }
    if (res.evolved) {
      setQuoteIdx(0);
    }
  };

  const feedOrder: FeedType[] = ['plastic', 'metal', 'paper', 'organic', 'reduce'];

  return (
    <div className="space-y-4 p-4">
      {/* 1. 上勝町全体 リサイクル率＆削減目標ゲージ */}
      <section className="rounded-3xl border border-emerald-200 bg-white p-4 shadow-sm">
        <div className="mb-2 flex items-center justify-between">
          <div className="flex items-center gap-1.5">
            <TrendingUp className="h-4 w-4 text-emerald-700" />
            <h2 className="text-xs font-extrabold text-emerald-950">上勝町 リサイクル率 ＆ ごみ削減ゲージ</h2>
          </div>
          <span className="rounded-full bg-emerald-100 px-2 py-0.5 text-[10px] font-bold text-emerald-800">
            連続 {state.streakDays} 日目
          </span>
        </div>

        <div className="mb-2.5 grid grid-cols-3 gap-2 text-center">
          <div className="rounded-2xl bg-emerald-50 p-2">
            <div className="text-[10px] font-semibold text-emerald-700">町リサイクル率</div>
            <div className="text-base font-black text-emerald-950">{state.recycleRate}%</div>
          </div>
          <div className="rounded-2xl bg-amber-50 p-2">
            <div className="text-[10px] font-semibold text-amber-800">削減目標達成</div>
            <div className="text-base font-black text-amber-900">{state.reduceProgress}%</div>
          </div>
          <div className="rounded-2xl bg-teal-50 p-2">
            <div className="text-[10px] font-semibold text-teal-800">累計分別資源</div>
            <div className="text-base font-black text-teal-950">{state.totalRecycledKg} kg</div>
          </div>
        </div>

        <div className="relative h-3 w-full overflow-hidden rounded-full bg-emerald-100">
          <div
            className="h-full rounded-full bg-gradient-to-r from-[#52b788] via-[#2d6a4f] to-[#e07a2f] transition-all duration-500"
            style={{ width: `${state.reduceProgress}%` }}
          />
        </div>
        <div className="mt-1.5 flex items-center justify-between text-[10px] text-emerald-800">
          <span>全町民の協力で100%到達すると全員に記念報酬！</span>
          {state.reduceProgress >= 100 && !state.hasGoalRewardClaimed && (
            <button
              onClick={claimGoalReward}
              className="inline-flex items-center gap-1 rounded-full bg-amber-500 px-2.5 py-0.5 font-bold text-white shadow hover:bg-amber-600"
            >
              <Gift className="h-3 w-3" />
              報酬を受取る
            </button>
          )}
        </div>
      </section>

      {/* 2. Myペット育成ルーム */}
      <section className="relative overflow-hidden rounded-3xl border border-emerald-200 bg-gradient-to-b from-[#e8f7ee] via-[#f4fbf6] to-[#dcfce7] p-4 shadow-sm">
        {/* 上勝の棚田・山並み背景装飾 */}
        <svg
          className="pointer-events-none absolute inset-x-0 bottom-0 h-28 w-full opacity-35"
          viewBox="0 0 400 120"
          preserveAspectRatio="none"
        >
          <path d="M0 70 Q100 30 220 65 T400 50 L400 120 L0 120 Z" fill="#74c69d" />
          <path d="M0 90 Q120 60 260 88 T400 75 L400 120 L0 120 Z" fill="#52b788" />
        </svg>

        <div className="relative z-10">
          <div className="flex items-start justify-between">
            <div>
              <span className="inline-flex items-center gap-1 rounded-full bg-white/90 px-2.5 py-0.5 text-[10px] font-bold text-emerald-800 shadow-xs">
                <Leaf className="h-3 w-3 text-emerald-600" />
                {stageMeta.subtitle}
              </span>
              <h2 className="mt-1 text-base font-black text-emerald-950">
                {state.pet.name}
                <span className="ml-1.5 text-xs font-bold text-emerald-700">Lv.{state.pet.level}</span>
              </h2>
              <p className="text-[11px] font-semibold text-emerald-800">{stageMeta.title}</p>
            </div>

            {state.pendingExpFromScan > 0 && (
              <button
                onClick={() => onNavigate('map')}
                className="flex flex-col items-end rounded-2xl border border-amber-300 bg-amber-50/95 px-2.5 py-1.5 text-right shadow-xs transition hover:bg-amber-100"
              >
                <span className="text-[9px] font-bold text-amber-800">持ち込み待機EXP</span>
                <span className="flex items-center gap-0.5 text-xs font-black text-amber-900">
                  <MapPin className="h-3 w-3" />+{state.pendingExpFromScan} EXP
                </span>
              </button>
            )}
          </div>

          {/* 吹き出し */}
          <div className="mx-auto mt-2 max-w-[92%] rounded-2xl border border-emerald-200 bg-white/95 px-3.5 py-2 text-center text-xs font-semibold text-emerald-950 shadow-xs">
            「{currentQuote}」
          </div>

          {/* ペットSVG本体 */}
          <div
            className="my-1 flex cursor-pointer justify-center"
            onClick={() => {
              setPetHappy(true);
              setQuoteIdx((prev) => prev + 1);
              window.setTimeout(() => setPetHappy(false), 700);
            }}
            title="タップすると反応します"
          >
            <PetAvatarSvg
              stage={state.pet.stage}
              equippedHat={state.pet.equippedHat}
              equippedNeck={state.pet.equippedNeck}
              equippedAura={state.pet.equippedAura}
              happy={petHappy}
              size={172}
            />
          </div>

          {/* 経験値バー */}
          <div className="rounded-2xl bg-white/90 p-2.5 shadow-xs">
            <div className="mb-1 flex items-center justify-between text-[11px] font-bold text-emerald-900">
              <span>次のレベルまで</span>
              <span>
                {state.pet.exp} / {state.pet.nextLevelExp} EXP
              </span>
            </div>
            <div className="h-2.5 w-full overflow-hidden rounded-full bg-emerald-100">
              <div
                className="h-full rounded-full bg-emerald-600 transition-all duration-500"
                style={{ width: `${expPercent}%` }}
              />
            </div>
            <p className="mt-1 text-[10px] text-emerald-700">
              {state.pet.level < 3
                ? 'Lv.3で与えた餌の傾向（棚田・清流・すだち）に応じて分岐進化！'
                : 'リボーンの結晶を2個集めてLv.6になると伝説の守護神へ進化！'}
            </p>
          </div>
        </div>
      </section>

      {/* 3. 素材別の餌やりパネル */}
      <section className="rounded-3xl border border-emerald-200 bg-white p-4 shadow-sm">
        <div className="mb-2.5 flex items-center justify-between">
          <h3 className="flex items-center gap-1.5 text-xs font-extrabold text-emerald-950">
            <Sparkles className="h-4 w-4 text-amber-500" />
            分別で集めた「餌」をあげる
          </h3>
          <button
            onClick={() => onNavigate('scanner')}
            className="inline-flex items-center gap-1 rounded-full bg-emerald-100 px-2.5 py-1 text-[10px] font-bold text-emerald-900 hover:bg-emerald-200"
          >
            <Camera className="h-3 w-3" />
            分別して増やす
          </button>
        </div>

        <div className="grid grid-cols-5 gap-1.5">
          {feedOrder.map((type) => {
            const meta = FEED_META[type];
            const count = state.feeds[type] || 0;
            return (
              <button
                key={type}
                onClick={() => handleFeed(type)}
                disabled={count <= 0}
                className={`flex flex-col items-center rounded-2xl border p-2 text-center transition active:scale-95 ${
                  count > 0
                    ? 'border-emerald-200 bg-white shadow-xs hover:bg-emerald-50'
                    : 'cursor-not-allowed border-slate-100 bg-slate-50 opacity-50'
                }`}
              >
                <span
                  className="mb-1 flex h-8 w-8 items-center justify-center rounded-full text-xs font-black text-white"
                  style={{ backgroundColor: meta.color }}
                >
                  {count}
                </span>
                <span className="line-clamp-2 text-[9px] font-bold leading-tight text-emerald-950">
                  {meta.name}
                </span>
                <span className="mt-0.5 text-[8px] font-semibold text-emerald-700">{meta.branchHint}</span>
              </button>
            );
          })}
        </div>
      </section>

      {/* 4. 本日の循環ミッション（リデュースボーナス） */}
      <section className="rounded-3xl border border-emerald-200 bg-white p-4 shadow-sm">
        <div className="mb-2.5 flex items-center justify-between">
          <h3 className="text-xs font-extrabold text-emerald-950">本日の循環ミッション（リデュースボーナス）</h3>
          <span className="text-[10px] font-bold text-emerald-700">
            {state.missions.filter((m) => m.completed).length} / {state.missions.length} 達成
          </span>
        </div>

        <div className="space-y-2">
          {state.missions.map((mission) => (
            <div
              key={mission.id}
              className={`flex items-center justify-between rounded-2xl border p-3 transition ${
                mission.completed
                  ? 'border-emerald-200 bg-emerald-50/70'
                  : 'border-slate-200 bg-white'
              }`}
            >
              <div className="min-w-0 pr-2">
                <div className="flex items-center gap-1.5 text-xs font-bold text-emerald-950">
                  {mission.completed && <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" />}
                  <span className={mission.completed ? 'line-through opacity-70' : ''}>{mission.title}</span>
                </div>
                <p className="mt-0.5 text-[10px] text-slate-600">{mission.subtitle}</p>
              </div>
              <button
                onClick={() => completeMission(mission.id)}
                disabled={mission.completed}
                className={`shrink-0 rounded-xl px-3 py-1.5 text-[11px] font-bold transition ${
                  mission.completed
                    ? 'bg-emerald-200 text-emerald-800'
                    : 'bg-[#2d6a4f] text-white hover:bg-[#1b4332] active:scale-95'
                }`}
              >
                {mission.completed ? '達成済' : '記録する'}
              </button>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
