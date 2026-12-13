import React, { createContext, useContext, useEffect, useState } from 'react';
import type {
  AppState,
  FeedType,
  KamikatsuLocation,
  MonsterLevel,
  RebornReport,
  ShopItem,
  SortingRule44,
  SosMonster,
} from '../types/domain';
import { DEMO_USERS, INITIAL_DISTRICTS, KAMIKATSU_LOCATIONS } from '../data/kamikatsuLocations';
import { INITIAL_MONSTERS, MONSTER_TEMPLATES } from '../data/monsters';
import { determineEvolvedStage } from '../data/pets';
import { INITIAL_REPORTS, INITIAL_TRACKING_ITEMS, REBORN_CARDS } from '../data/rebornCards';
import { INITIAL_MISSIONS } from '../data/shopItems';

const STORAGE_KEY = 'clean-guardians-kamikatsu-state-v1';

export interface ToastMessage {
  id: string;
  text: string;
  type: 'success' | 'info' | 'warning';
}

function createInitialState(): AppState {
  const why = KAMIKATSU_LOCATIONS[0];
  return {
    currentUser: DEMO_USERS[0],
    coins: 120,
    rebornCrystals: 0,
    recycleRate: 81.4,
    reduceProgress: 78,
    totalRecycledKg: 12.5,
    streakDays: 5,
    dailyScanCount: 1,
    dailyScanLimit: 10,
    pendingExpFromScan: 20,
    pet: {
      name: 'かみまる',
      stage: 'seed',
      level: 2,
      exp: 60,
      nextLevelExp: 100,
      feedHistory: {
        plastic: 2,
        metal: 1,
        paper: 2,
        organic: 1,
        reduce: 1,
      },
      equippedHat: undefined,
      equippedNeck: undefined,
      equippedAura: undefined,
    },
    feeds: {
      plastic: 2,
      metal: 1,
      paper: 2,
      organic: 1,
      reduce: 1,
    },
    missions: INITIAL_MISSIONS,
    userPosition: {
      lat: why.lat + 0.00018, // WHYのすぐ近く（約20m）から開始してすぐ体験しやすく
      lng: why.lng + 0.00012,
      label: 'ゼロ・ウェイストセンター「WHY」周辺',
    },
    isOffline: false,
    offlineQueue: [],
    districts: INITIAL_DISTRICTS,
    monsters: INITIAL_MONSTERS,
    trackingItems: INITIAL_TRACKING_ITEMS,
    reports: INITIAL_REPORTS,
    unlockedCardIds: ['card-compost'],
    ownedItemIds: [],
    equippedFlagItemId: undefined,
    checkedInLocationIds: [],
    hasGoalRewardClaimed: false,
  };
}

function loadInitialState(): AppState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return createInitialState();
    const parsed = JSON.parse(raw) as AppState;
    if (!parsed || !parsed.pet || !parsed.districts) {
      return createInitialState();
    }
    return parsed;
  } catch {
    return createInitialState();
  }
}

interface AppContextValue {
  state: AppState;
  toasts: ToastMessage[];
  pushToast: (text: string, type?: ToastMessage['type']) => void;
  recordScan: (rule: SortingRule44) => { ok: boolean; reason?: string };
  feedPet: (feedType: FeedType) => { leveledUp: boolean; evolved: boolean; newStage: string };
  completeMission: (missionId: string) => void;
  claimGoalReward: () => void;
  moveUserPosition: (lat: number, lng: number, label: string) => void;
  toggleOffline: () => void;
  checkInLocation: (location: KamikatsuLocation) => { queued: boolean; coinsEarned: number; expConfirmed: number };
  reportSosMonster: (payload: {
    level: MonsterLevel;
    description: string;
    lat: number;
    lng: number;
    districtId: string;
    photoDataUrl?: string;
  }) => void;
  defeatMonster: (monsterId: string) => { ok: boolean; reason?: string; rewardCoins?: number };
  triggerInstantRebornReport: () => void;
  openRebornReport: (reportId: string) => void;
  buyOrToggleShopItem: (item: ShopItem) => void;
  switchDemoUser: (userId: string) => void;
  resetDemoState: () => void;
}

const AppContext = createContext<AppContextValue | null>(null);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, setState] = useState<AppState>(() => loadInitialState());
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // ストレージ容量超過時は無視
    }
  }, [state]);

  const pushToast = (text: string, type: ToastMessage['type'] = 'success') => {
    const id = `${Date.now()}-${Math.random()}`;
    setToasts((prev) => [...prev.slice(-2), { id, text, type }]);
    window.setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3400);
  };

  const applyExpAndEvolution = (
    prev: AppState,
    gainExp: number,
    feedHistoryOverride?: Record<FeedType, number>,
    crystalsOverride?: number
  ) => {
    let exp = prev.pet.exp + gainExp;
    let level = prev.pet.level;
    let nextLevelExp = prev.pet.nextLevelExp;
    let leveledUp = false;

    while (exp >= nextLevelExp) {
      exp -= nextLevelExp;
      level += 1;
      nextLevelExp = Math.round(nextLevelExp * 1.25);
      leveledUp = true;
    }

    const history = feedHistoryOverride ?? prev.pet.feedHistory;
    const crystals = crystalsOverride ?? prev.rebornCrystals;
    const newStage = determineEvolvedStage(history, level, crystals);
    const evolved = newStage !== prev.pet.stage;

    return {
      pet: {
        ...prev.pet,
        level,
        exp,
        nextLevelExp,
        stage: newStage,
        feedHistory: history,
      },
      leveledUp,
      evolved,
      newStage,
    };
  };

  const recordScan = (rule: SortingRule44): { ok: boolean; reason?: string } => {
    if (state.dailyScanCount >= state.dailyScanLimit) {
      pushToast('本日のスキャン上限（10回）に達しました！不正防止のため明日リセットされます。', 'warning');
      return { ok: false, reason: 'limit' };
    }
    setState((prev) => ({
      ...prev,
      dailyScanCount: prev.dailyScanCount + 1,
      pendingExpFromScan: prev.pendingExpFromScan + 15,
      feeds: {
        ...prev.feeds,
        [rule.feedType]: (prev.feeds[rule.feedType] || 0) + 1,
      },
      recycleRate: Math.min(99.9, Number((prev.recycleRate + 0.1).toFixed(1))),
      totalRecycledKg: Number((prev.totalRecycledKg + 0.3).toFixed(1)),
    }));
    pushToast(`「${rule.feedName}」を獲得！持ち込みチェックインで待機EXPも確定します。`, 'success');
    return { ok: true };
  };

  const feedPet = (feedType: FeedType) => {
    let result = { leveledUp: false, evolved: false, newStage: state.pet.stage as string };
    if ((state.feeds[feedType] || 0) <= 0) {
      pushToast('この餌が足りません！カメラ分別やミッションで手に入れよう。', 'warning');
      return result;
    }
    setState((prev) => {
      const nextHistory = {
        ...prev.pet.feedHistory,
        [feedType]: (prev.pet.feedHistory[feedType] || 0) + 1,
      };
      const gain = feedType === 'reduce' ? 45 : 35;
      const calc = applyExpAndEvolution(prev, gain, nextHistory);
      result = {
        leveledUp: calc.leveledUp,
        evolved: calc.evolved,
        newStage: calc.newStage,
      };
      return {
        ...prev,
        pet: calc.pet,
        feeds: {
          ...prev.feeds,
          [feedType]: Math.max(0, (prev.feeds[feedType] || 0) - 1),
        },
        reduceProgress: Math.min(100, prev.reduceProgress + (feedType === 'reduce' || feedType === 'organic' ? 5 : 2)),
      };
    });

    if (result.evolved) {
      pushToast('おめでとう！Myペットが新しい姿に進化しました！', 'success');
    } else if (result.leveledUp) {
      pushToast('レベルアップ！Myペットがすくすく成長中！', 'success');
    } else {
      pushToast('もぐもぐ…Myペットが喜んで経験値アップ！', 'info');
    }
    return result;
  };

  const completeMission = (missionId: string) => {
    const target = state.missions.find((m) => m.id === missionId);
    if (!target || target.completed) return;

    setState((prev) => ({
      ...prev,
      coins: prev.coins + target.rewardCoins,
      reduceProgress: Math.min(100, prev.reduceProgress + 6),
      recycleRate: Math.min(99.9, Number((prev.recycleRate + 0.2).toFixed(1))),
      feeds: {
        ...prev.feeds,
        [target.feedType]: (prev.feeds[target.feedType] || 0) + 1,
      },
      missions: prev.missions.map((m) =>
        m.id === missionId ? { ...m, completed: true } : m
      ),
    }));
    pushToast(`ミッション達成！+${target.rewardCoins}コイン＆特別餌を獲得！`, 'success');
  };

  const claimGoalReward = () => {
    if (state.reduceProgress < 100 || state.hasGoalRewardClaimed) return;
    setState((prev) => ({
      ...prev,
      coins: prev.coins + 100,
      rebornCrystals: prev.rebornCrystals + 1,
      hasGoalRewardClaimed: true,
    }));
    pushToast('全町民達成ボーナス！+100コイン ＆ リボーンの結晶を獲得！', 'success');
  };

  const moveUserPosition = (lat: number, lng: number, label: string) => {
    setState((prev) => ({
      ...prev,
      userPosition: { lat, lng, label },
    }));
    pushToast(`GPS現在地を「${label}」へ移動しました（デモ機能）`, 'info');
  };

  const toggleOffline = () => {
    setState((prev) => {
      const nextOffline = !prev.isOffline;
      // オフラインからオンライン復帰時に一時保存キューを自動同期
      if (!nextOffline && prev.offlineQueue.length > 0) {
        const syncedCoins = prev.offlineQueue.reduce((sum, item) => sum + item.rewardCoins, 0);
        const expGain = prev.pendingExpFromScan + prev.offlineQueue.length * 25;
        const calc = applyExpAndEvolution(prev, expGain);
        window.setTimeout(() => {
          pushToast(
            `通信復帰！一時保存していた${prev.offlineQueue.length}件のチェックインを自動同期（+${syncedCoins}コイン）`,
            'success'
          );
        }, 100);
        return {
          ...prev,
          isOffline: false,
          coins: prev.coins + syncedCoins,
          pendingExpFromScan: 0,
          pet: calc.pet,
          offlineQueue: [],
        };
      }
      window.setTimeout(() => {
        pushToast(
          nextOffline
            ? '山間部オフライン（圏外）モードに切替えました。チェックインはローカル一時保存されます。'
            : 'オンラインに復帰しました。',
          nextOffline ? 'warning' : 'info'
        );
      }, 100);
      return {
        ...prev,
        isOffline: nextOffline,
      };
    });
  };

  const checkInLocation = (location: KamikatsuLocation) => {
    if (state.isOffline) {
      const queueItem = {
        id: `q-${Date.now()}`,
        locationId: location.id,
        locationName: location.name,
        queuedAt: new Date().toLocaleTimeString('ja-JP', { hour: '2-digit', minute: '2-digit' }),
        rewardCoins: location.rewardCoins,
      };
      setState((prev) => ({
        ...prev,
        offlineQueue: [...prev.offlineQueue, queueItem],
      }));
      pushToast('圏外のためチェックインをスマホに一時保存しました！通信復帰時に自動確定します。', 'warning');
      return { queued: true, coinsEarned: 0, expConfirmed: 0 };
    }

    const expConfirmed = state.pendingExpFromScan + 25;
    const sampleCard =
      location.type === 'kurukuru'
        ? 'card-kurukuru'
        : location.type === 'compost'
          ? 'card-compost'
          : 'card-can';
    const sampleName =
      location.type === 'kurukuru'
        ? 'リユース雑貨・食器'
        : location.type === 'compost'
          ? '生ごみ堆肥（キエーロ）'
          : 'アルミ缶・ペットボトル資源';

    setState((prev) => {
      const calc = applyExpAndEvolution(prev, expConfirmed);
      return {
        ...prev,
        coins: prev.coins + location.rewardCoins,
        pendingExpFromScan: 0,
        pet: calc.pet,
        reduceProgress: Math.min(100, prev.reduceProgress + 4),
        checkedInLocationIds: prev.checkedInLocationIds.includes(location.id)
          ? prev.checkedInLocationIds
          : [...prev.checkedInLocationIds, location.id],
        districts: prev.districts.map((d) =>
          d.id === location.districtId
            ? { ...d, cleanliness: Math.min(100, d.cleanliness + 2), points: d.points + 40 }
            : d
        ),
        trackingItems: [
          {
            id: `track-${Date.now()}`,
            itemName: sampleName,
            locationName: location.name,
            checkedInAt: 'たった今',
            stage: 'sorting',
            rebornCardId: sampleCard,
          },
          ...prev.trackingItems,
        ],
      };
    });

    pushToast(
      `チェックイン完了！+${location.rewardCoins}コイン ＆ 待機EXP(${expConfirmed})が確定しました！`,
      'success'
    );
    return { queued: false, coinsEarned: location.rewardCoins, expConfirmed };
  };

  const reportSosMonster = (payload: {
    level: MonsterLevel;
    description: string;
    lat: number;
    lng: number;
    districtId: string;
    photoDataUrl?: string;
  }) => {
    const tpl = MONSTER_TEMPLATES[payload.level];
    const newMonster: SosMonster = {
      id: `sos-${Date.now()}`,
      level: payload.level,
      name: tpl.name,
      description: payload.description || tpl.desc,
      lat: payload.lat,
      lng: payload.lng,
      districtId: payload.districtId,
      reporterId: state.currentUser.id,
      reporterName: state.currentUser.name,
      reportedAt: 'たった今',
      rewardCoins: tpl.rewardCoins,
      rewardExp: tpl.rewardExp,
      status: 'active',
      beforePhotoDataUrl: payload.photoDataUrl,
      mosaicApplied: true,
    };

    setState((prev) => ({
      ...prev,
      coins: prev.coins + 20, // 通報者報酬
      monsters: [newMonster, ...prev.monsters],
      districts: prev.districts.map((d) =>
        d.id === payload.districtId
          ? { ...d, cleanliness: Math.max(40, d.cleanliness - 4) }
          : d
      ),
    }));
    pushToast(`SOS発信完了（+20コイン）！地図に「${tpl.name}」が出現しました！`, 'warning');
  };

  const defeatMonster = (monsterId: string) => {
    const target = state.monsters.find((m) => m.id === monsterId);
    if (!target || target.status !== 'active') {
      return { ok: false, reason: 'すでに討伐済みです' };
    }
    // マッチポンプ防止チェック
    if (target.reporterId === state.currentUser.id) {
      pushToast(
        '自作自演防止のため、SOS通報者本人は討伐報酬を受け取れません。デモパネルで別ユーザーに切り替えて試せます！',
        'warning'
      );
      return { ok: false, reason: 'self-report' };
    }

    setState((prev) => {
      const calc = applyExpAndEvolution(prev, target.rewardExp);
      return {
        ...prev,
        coins: prev.coins + target.rewardCoins,
        pet: calc.pet,
        reduceProgress: Math.min(100, prev.reduceProgress + 6),
        monsters: prev.monsters.map((m) =>
          m.id === monsterId
            ? {
                ...m,
                status: 'defeated',
                defeatedBy: prev.currentUser.name,
                defeatedAt: 'たった今',
              }
            : m
        ),
        districts: prev.districts.map((d) =>
          d.id === target.districtId
            ? { ...d, cleanliness: Math.min(100, d.cleanliness + 8), points: d.points + target.rewardCoins }
            : d
        ),
      };
    });

    pushToast(
      `AI清掃前後判定クリア！${target.name}を討伐（+${target.rewardCoins}コイン ＆ 地区クリーン度UP）！`,
      'success'
    );
    return { ok: true, rewardCoins: target.rewardCoins };
  };

  const triggerInstantRebornReport = () => {
    setState((prev) => {
      // 未解放カードを優先して選ぶ
      const locked = REBORN_CARDS.filter((c) => !prev.unlockedCardIds.includes(c.id));
      const picked = locked.length > 0 ? locked[0] : REBORN_CARDS[Math.floor(Math.random() * REBORN_CARDS.length)];
      const newReport: RebornReport = {
        id: `rep-${Date.now()}`,
        title: `【感謝の手紙】資源が「${picked.title}」に生まれ変わりました！`,
        message: `${picked.processRoute}。あなたの丁寧な44分別のおかげで、上勝の循環ストーリーがまた一つ繋がりました！`,
        rebornCardId: picked.id,
        arrivedAt: 'たった今（デモ即時受信）',
        opened: false,
        rewardCoins: 20,
      };
      const updatedTracking = prev.trackingItems.map((t, idx) =>
        idx === 0 && t.stage !== 'reborn'
          ? { ...t, stage: 'reborn' as const, rebornCardId: picked.id, reportId: newReport.id }
          : t
      );
      return {
        ...prev,
        trackingItems: updatedTracking,
        reports: [newReport, ...prev.reports],
      };
    });
    pushToast('リボーンレポート（感謝の手紙）が届きました！「リボーン図鑑」タブで開封しよう！', 'success');
  };

  const openRebornReport = (reportId: string) => {
    const target = state.reports.find((r) => r.id === reportId);
    if (!target || target.opened) return;

    setState((prev) => {
      const nextCrystals = prev.rebornCrystals + 1;
      const calc = applyExpAndEvolution(prev, 30, undefined, nextCrystals);
      return {
        ...prev,
        coins: prev.coins + target.rewardCoins,
        rebornCrystals: nextCrystals,
        pet: calc.pet,
        reports: prev.reports.map((r) => (r.id === reportId ? { ...r, opened: true } : r)),
        unlockedCardIds: prev.unlockedCardIds.includes(target.rebornCardId)
          ? prev.unlockedCardIds
          : [...prev.unlockedCardIds, target.rebornCardId],
      };
    });
    pushToast('感謝の手紙を開封！+20コイン ＆ 特別進化素材「リボーンの結晶」を獲得！', 'success');
  };

  const buyOrToggleShopItem = (item: ShopItem) => {
    const isOwned = state.ownedItemIds.includes(item.id);
    if (!isOwned) {
      if (state.coins < item.price) {
        pushToast(`コインが足りません（あと ${item.price - state.coins} 枚必要です）`, 'warning');
        return;
      }
      setState((prev) => {
        const nextPet = { ...prev.pet };
        if (item.category === 'wear' && item.slot === 'hat') nextPet.equippedHat = item.id;
        if (item.category === 'wear' && item.slot === 'neck') nextPet.equippedNeck = item.id;
        if (item.category === 'wear' && item.slot === 'aura') nextPet.equippedAura = item.id;
        return {
          ...prev,
          coins: prev.coins - item.price,
          ownedItemIds: [...prev.ownedItemIds, item.id],
          pet: nextPet,
          equippedFlagItemId: item.category === 'flag' ? item.id : prev.equippedFlagItemId,
        };
      });
      pushToast(`「${item.name}」を交換＆装備しました！`, 'success');
      return;
    }

    // すでに所持している場合は装備トグル
    setState((prev) => {
      const nextPet = { ...prev.pet };
      if (item.category === 'wear' && item.slot === 'hat') {
        nextPet.equippedHat = prev.pet.equippedHat === item.id ? undefined : item.id;
      }
      if (item.category === 'wear' && item.slot === 'neck') {
        nextPet.equippedNeck = prev.pet.equippedNeck === item.id ? undefined : item.id;
      }
      if (item.category === 'wear' && item.slot === 'aura') {
        nextPet.equippedAura = prev.pet.equippedAura === item.id ? undefined : item.id;
      }
      const nextFlag =
        item.category === 'flag'
          ? prev.equippedFlagItemId === item.id
            ? undefined
            : item.id
          : prev.equippedFlagItemId;
      return {
        ...prev,
        pet: nextPet,
        equippedFlagItemId: nextFlag,
      };
    });
    pushToast(`「${item.name}」の装備を切り替えました！`, 'info');
  };

  const switchDemoUser = (userId: string) => {
    const found = DEMO_USERS.find((u) => u.id === userId);
    if (!found) return;
    setState((prev) => ({
      ...prev,
      currentUser: found,
    }));
    pushToast(`ユーザーを「${found.name}」に切替えました`, 'info');
  };

  const resetDemoState = () => {
    localStorage.removeItem(STORAGE_KEY);
    setState(createInitialState());
    pushToast('デモ状態を初期値にリセットしました', 'info');
  };

  return (
    <AppContext.Provider
      value={{
        state,
        toasts,
        pushToast,
        recordScan,
        feedPet,
        completeMission,
        claimGoalReward,
        moveUserPosition,
        toggleOffline,
        checkInLocation,
        reportSosMonster,
        defeatMonster,
        triggerInstantRebornReport,
        openRebornReport,
        buyOrToggleShopItem,
        switchDemoUser,
        resetDemoState,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) {
    throw new Error('useApp must be used inside AppProvider');
  }
  return ctx;
}
