import React, { useState } from 'react';
import {
  BookOpen,
  CheckCircle2,
  Clock,
  Mail,
  MailOpen,
  Sparkles,
  Truck,
  X,
} from 'lucide-react';
import { REBORN_CARDS } from '../../data/rebornCards';
import { useApp } from '../../store/AppContext';
import type { RebornCard } from '../../types/domain';
import { RebornCardSvg } from '../../components/svg/RebornCardSvg';

export const RebornTab: React.FC = () => {
  const { state, openRebornReport, triggerInstantRebornReport } = useApp();
  const [selectedCard, setSelectedCard] = useState<RebornCard | null>(null);

  const unreadCount = state.reports.filter((r) => !r.opened).length;

  return (
    <div className="space-y-4 p-4">
      {/* 1. リボーンレポート（感謝の手紙）受信箱 */}
      <section className="rounded-3xl border border-teal-200 bg-white p-4 shadow-sm">
        <div className="mb-2.5 flex items-center justify-between">
          <div className="flex items-center gap-1.5">
            <Mail className="h-4 w-4 text-teal-700" />
            <h2 className="text-xs font-extrabold text-teal-950">
              リボーンレポート（感謝の手紙）
            </h2>
            {unreadCount > 0 && (
              <span className="rounded-full bg-teal-600 px-2 py-0.5 text-[10px] font-bold text-white">
                未読 {unreadCount}
              </span>
            )}
          </div>
          <button
            onClick={triggerInstantRebornReport}
            className="rounded-full bg-amber-100 px-2.5 py-1 text-[10px] font-extrabold text-amber-900 hover:bg-amber-200"
          >
            + デモ即時受信
          </button>
        </div>

        <div className="space-y-2">
          {state.reports.map((rep) => (
            <div
              key={rep.id}
              className={`rounded-2xl border p-3 transition ${
                rep.opened
                  ? 'border-slate-200 bg-slate-50/70'
                  : 'border-teal-400 bg-teal-50/70 shadow-xs'
              }`}
            >
              <div className="flex items-start justify-between gap-2">
                <div className="flex items-center gap-1.5">
                  {rep.opened ? (
                    <MailOpen className="h-4 w-4 shrink-0 text-slate-400" />
                  ) : (
                    <Mail className="h-4 w-4 shrink-0 text-teal-700" />
                  )}
                  <span className="text-xs font-extrabold text-emerald-950">{rep.title}</span>
                </div>
                <span className="shrink-0 text-[10px] text-slate-500">{rep.arrivedAt}</span>
              </div>
              <p className="mt-1.5 text-[11px] leading-relaxed text-slate-700">{rep.message}</p>
              <div className="mt-2.5 flex items-center justify-between">
                <span className="flex items-center gap-1 text-[10px] font-bold text-teal-800">
                  <Sparkles className="h-3 w-3 text-cyan-600" />
                  報酬: +{rep.rewardCoins}コイン ＆ リボーンの結晶×1
                </span>
                <button
                  onClick={() => openRebornReport(rep.id)}
                  disabled={rep.opened}
                  className={`rounded-xl px-3 py-1.5 text-[11px] font-extrabold transition ${
                    rep.opened
                      ? 'bg-slate-200 text-slate-500'
                      : 'bg-teal-700 text-white hover:bg-teal-800 active:scale-95'
                  }`}
                >
                  {rep.opened ? '開封済み' : '手紙を開封する'}
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 2. 持ち込み後の追跡トラッカー */}
      <section className="rounded-3xl border border-emerald-200 bg-white p-4 shadow-sm">
        <div className="mb-2.5 flex items-center gap-1.5">
          <Truck className="h-4 w-4 text-emerald-700" />
          <h3 className="text-xs font-extrabold text-emerald-950">持ち込んだ資源の追跡トラッカー</h3>
        </div>
        <div className="space-y-2.5">
          {state.trackingItems.slice(0, 4).map((item) => {
            const stepIndex = item.stage === 'reborn' ? 3 : item.stage === 'processing' ? 2 : 1;
            return (
              <div key={item.id} className="rounded-2xl border border-emerald-100 bg-emerald-50/40 p-3">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-extrabold text-emerald-950">{item.itemName}</span>
                  <span className="text-[10px] text-emerald-700">{item.checkedInAt}</span>
                </div>
                <p className="mt-0.5 text-[10px] text-slate-600">{item.locationName}</p>
                <div className="mt-2.5 grid grid-cols-3 gap-1 text-center text-[9px] font-bold">
                  <div
                    className={`rounded-lg py-1 ${
                      stepIndex >= 1 ? 'bg-emerald-600 text-white' : 'bg-slate-200 text-slate-500'
                    }`}
                  >
                    1. WHY選別
                  </div>
                  <div
                    className={`rounded-lg py-1 ${
                      stepIndex >= 2 ? 'bg-emerald-600 text-white' : 'bg-slate-200 text-slate-500'
                    }`}
                  >
                    2. 再資源化中
                  </div>
                  <div
                    className={`rounded-lg py-1 ${
                      stepIndex >= 3 ? 'bg-amber-500 text-white' : 'bg-slate-200 text-slate-500'
                    }`}
                  >
                    3. 生まれ変わり
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* 3. リボーン図鑑コレクション */}
      <section className="rounded-3xl border border-emerald-200 bg-white p-4 shadow-sm">
        <div className="mb-3 flex items-center justify-between">
          <div className="flex items-center gap-1.5">
            <BookOpen className="h-4 w-4 text-emerald-700" />
            <h3 className="text-xs font-extrabold text-emerald-950">リボーン図鑑（生まれ変わりコレクション）</h3>
          </div>
          <span className="rounded-full bg-emerald-100 px-2.5 py-0.5 text-[10px] font-extrabold text-emerald-900">
            {state.unlockedCardIds.length} / {REBORN_CARDS.length} 解放
          </span>
        </div>

        <div className="grid grid-cols-2 gap-2.5">
          {REBORN_CARDS.map((card) => {
            const unlocked = state.unlockedCardIds.includes(card.id);
            return (
              <button
                key={card.id}
                onClick={() => setSelectedCard(card)}
                className={`flex flex-col items-center rounded-2xl border p-3 text-center transition active:scale-[0.98] ${
                  unlocked
                    ? 'border-emerald-200 bg-white shadow-xs hover:border-emerald-400'
                    : 'border-slate-200 bg-slate-50'
                }`}
              >
                <RebornCardSvg iconKey={card.iconKey} locked={!unlocked} size={74} />
                <div className="mt-2 text-xs font-extrabold text-emerald-950">
                  {unlocked ? card.title : '？？？'}
                </div>
                <div className="mt-0.5 text-[10px] text-slate-500">{card.categoryLabel}</div>
                <span
                  className={`mt-1.5 inline-flex items-center gap-0.5 rounded-full px-2 py-0.5 text-[9px] font-bold ${
                    unlocked ? 'bg-emerald-100 text-emerald-800' : 'bg-slate-200 text-slate-600'
                  }`}
                >
                  {unlocked ? (
                    <>
                      <CheckCircle2 className="h-2.5 w-2.5" /> 登録済み
                    </>
                  ) : (
                    <>
                      <Clock className="h-2.5 w-2.5" /> 未解放
                    </>
                  )}
                </span>
              </button>
            );
          })}
        </div>
      </section>

      {/* 図鑑詳細モーダル */}
      {selectedCard && (
        <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/50 backdrop-blur-[2px] sm:items-center">
          <div className="w-full max-w-[400px] rounded-t-3xl bg-white p-5 shadow-2xl sm:rounded-3xl">
            <div className="mb-2 flex items-center justify-between">
              <span className="rounded-full bg-emerald-100 px-2.5 py-0.5 text-[10px] font-bold text-emerald-900">
                {selectedCard.categoryLabel}
              </span>
              <button
                onClick={() => setSelectedCard(null)}
                className="rounded-full p-1 text-slate-400 hover:bg-slate-100"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="flex flex-col items-center text-center">
              <RebornCardSvg
                iconKey={selectedCard.iconKey}
                locked={!state.unlockedCardIds.includes(selectedCard.id)}
                size={96}
              />
              <h3 className="mt-2 text-base font-black text-emerald-950">{selectedCard.title}</h3>
            </div>
            <div className="mt-3 space-y-2 text-xs">
              <div className="rounded-xl bg-emerald-50 p-2.5">
                <div className="text-[10px] font-bold text-emerald-800">元の分別品目</div>
                <div className="font-semibold text-emerald-950">{selectedCard.sourceItems}</div>
              </div>
              <div className="rounded-xl bg-slate-50 p-2.5">
                <div className="text-[10px] font-bold text-slate-600">上勝町での処理・再資源化ルート</div>
                <div className="font-semibold text-slate-900">{selectedCard.processRoute}</div>
              </div>
              <div className="rounded-xl bg-amber-50 p-2.5 text-amber-950">
                <div className="text-[10px] font-bold text-amber-800">豆知識・環境インパクト</div>
                <div className="font-semibold">{selectedCard.impactFact}</div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
