import React, { useState } from 'react';
import { Award, Check, Coins, Crown, ShoppingBag, Sparkles, Trophy } from 'lucide-react';
import { PERSONAL_RANKING_SEED, SHOP_ITEMS } from '../../data/shopItems';
import { useApp } from '../../store/AppContext';
import type { ShopItem } from '../../types/domain';

export const ShopTab: React.FC = () => {
  const { state, buyOrToggleShopItem } = useApp();
  const [section, setSection] = useState<'shop' | 'ranking'>('shop');

  const isEquipped = (item: ShopItem) => {
    if (item.category === 'wear') {
      return (
        state.pet.equippedHat === item.id ||
        state.pet.equippedNeck === item.id ||
        state.pet.equippedAura === item.id
      );
    }
    if (item.category === 'flag') {
      return state.equippedFlagItemId === item.id;
    }
    return false;
  };

  const sortedDistricts = [...state.districts].sort((a, b) => b.points - a.points);
  const myScore = 1500 + state.coins * 2 + state.pet.level * 120;
  const combinedPersonal = [
    ...PERSONAL_RANKING_SEED,
    {
      name: `${state.currentUser.name.split('（')[0]}（あなた）`,
      district:
        state.districts.find((d) => d.id === state.currentUser.districtId)?.name ?? '福原・WHYエリア',
      score: myScore,
      title: `Lv.${state.pet.level} ガーディアン`,
      isMe: true,
    },
  ].sort((a, b) => b.score - a.score);

  return (
    <div className="space-y-4 p-4">
      {/* サブタブ切替 */}
      <div className="flex rounded-2xl bg-emerald-100/80 p-1">
        <button
          onClick={() => setSection('shop')}
          className={`flex flex-1 items-center justify-center gap-1 rounded-xl py-2 text-xs font-bold transition ${
            section === 'shop' ? 'bg-[#1b4332] text-white shadow-sm' : 'text-emerald-900'
          }`}
        >
          <ShoppingBag className="h-3.5 w-3.5" />
          クリーンコイン交換所
        </button>
        <button
          onClick={() => setSection('ranking')}
          className={`flex flex-1 items-center justify-center gap-1 rounded-xl py-2 text-xs font-bold transition ${
            section === 'ranking' ? 'bg-[#1b4332] text-white shadow-sm' : 'text-emerald-900'
          }`}
        >
          <Trophy className="h-3.5 w-3.5" />
          個人・地区ランキング
        </button>
      </div>

      {section === 'shop' ? (
        <>
          {/* 保有コインバナー */}
          <div className="flex items-center justify-between rounded-3xl bg-gradient-to-r from-[#1b4332] to-[#2d6a4f] p-4 text-white shadow-sm">
            <div>
              <div className="text-[11px] font-semibold text-emerald-200">現在の上勝クリーンコイン</div>
              <div className="mt-0.5 flex items-center gap-1.5 text-2xl font-black">
                <Coins className="h-6 w-6 text-amber-300" />
                {state.coins} <span className="text-xs font-bold text-emerald-100">枚</span>
              </div>
            </div>
            <div className="rounded-2xl bg-white/15 px-3 py-2 text-right">
              <div className="text-[10px] text-emerald-100">リボーンの結晶</div>
              <div className="flex items-center justify-end gap-1 text-sm font-black">
                <Sparkles className="h-4 w-4 text-cyan-300" />
                {state.rebornCrystals} 個
              </div>
            </div>
          </div>

          {/* アイテム一覧 */}
          <div className="space-y-2.5">
            {SHOP_ITEMS.map((item) => {
              const owned = state.ownedItemIds.includes(item.id);
              const equipped = isEquipped(item);
              const canAfford = state.coins >= item.price;

              return (
                <div
                  key={item.id}
                  className={`flex items-center justify-between gap-3 rounded-3xl border p-3.5 shadow-xs transition ${
                    equipped ? 'border-emerald-500 bg-emerald-50/70' : 'border-emerald-100 bg-white'
                  }`}
                >
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-1.5">
                      <span className="rounded-full bg-amber-100 px-2 py-0.5 text-[9px] font-extrabold text-amber-900">
                        {item.badgeText}
                      </span>
                      {equipped && (
                        <span className="inline-flex items-center gap-0.5 rounded-full bg-emerald-600 px-2 py-0.5 text-[9px] font-bold text-white">
                          <Check className="h-2.5 w-2.5" /> 装備中
                        </span>
                      )}
                    </div>
                    <h3 className="mt-1 text-xs font-extrabold text-emerald-950">{item.name}</h3>
                    <p className="mt-0.5 text-[10px] leading-relaxed text-slate-600">{item.description}</p>
                  </div>

                  <button
                    onClick={() => buyOrToggleShopItem(item)}
                    disabled={!owned && !canAfford}
                    className={`shrink-0 rounded-2xl px-3.5 py-2 text-xs font-extrabold transition active:scale-95 ${
                      owned
                        ? equipped
                          ? 'border border-emerald-400 bg-white text-emerald-900 hover:bg-emerald-50'
                          : 'bg-emerald-700 text-white hover:bg-emerald-800'
                        : canAfford
                          ? 'bg-amber-500 text-white shadow hover:bg-amber-600'
                          : 'cursor-not-allowed bg-slate-200 text-slate-400'
                    }`}
                  >
                    {owned ? (
                      equipped ? (
                        '外す'
                      ) : (
                        '装備する'
                      )
                    ) : (
                      <span className="flex items-center gap-1">
                        <Coins className="h-3.5 w-3.5" />
                        {item.price}
                      </span>
                    )}
                  </button>
                </div>
              );
            })}
          </div>
        </>
      ) : (
        <>
          {/* 地区対抗ランキング */}
          <section className="rounded-3xl border border-emerald-200 bg-white p-4 shadow-sm">
            <h3 className="mb-2.5 flex items-center gap-1.5 text-xs font-extrabold text-emerald-950">
              <Crown className="h-4 w-4 text-amber-500" />
              上勝町 地区対抗クリーンランキング
            </h3>
            <div className="space-y-2">
              {sortedDistricts.map((d, idx) => (
                <div
                  key={d.id}
                  className="flex items-center justify-between rounded-2xl border border-emerald-100 bg-emerald-50/40 px-3.5 py-2.5"
                >
                  <div className="flex items-center gap-2.5">
                    <span
                      className={`flex h-6 w-6 items-center justify-center rounded-full text-xs font-black ${
                        idx === 0
                          ? 'bg-amber-400 text-amber-950'
                          : idx === 1
                            ? 'bg-slate-300 text-slate-800'
                            : 'bg-orange-200 text-orange-900'
                      }`}
                    >
                      {idx + 1}
                    </span>
                    <div>
                      <div className="text-xs font-extrabold text-emerald-950">{d.name}</div>
                      <div className="text-[10px] text-emerald-700">クリーン度 {d.cleanliness}%</div>
                    </div>
                  </div>
                  <div className="text-xs font-black text-emerald-900">{d.points} pt</div>
                </div>
              ))}
            </div>
          </section>

          {/* 個人貢献ランキング */}
          <section className="rounded-3xl border border-emerald-200 bg-white p-4 shadow-sm">
            <h3 className="mb-2.5 flex items-center gap-1.5 text-xs font-extrabold text-emerald-950">
              <Award className="h-4 w-4 text-emerald-600" />
              今月のガーディアン個人ランキング
            </h3>
            <div className="space-y-2">
              {combinedPersonal.map((p, idx) => {
                const isMe = 'isMe' in p && p.isMe;
                return (
                  <div
                    key={`${p.name}-${idx}`}
                    className={`flex items-center justify-between rounded-2xl border px-3.5 py-2.5 ${
                      isMe
                        ? 'border-emerald-500 bg-emerald-50 font-bold'
                        : 'border-slate-100 bg-white'
                    }`}
                  >
                    <div className="flex items-center gap-2.5">
                      <span className="w-5 text-center text-xs font-black text-emerald-900">
                        {idx + 1}
                      </span>
                      <div>
                        <div className="text-xs font-extrabold text-emerald-950">{p.name}</div>
                        <div className="text-[10px] text-slate-500">
                          {p.district} ・ {p.title}
                        </div>
                      </div>
                    </div>
                    <div className="text-xs font-black text-emerald-900">{p.score} pt</div>
                  </div>
                );
              })}
            </div>
          </section>
        </>
      )}
    </div>
  );
};
