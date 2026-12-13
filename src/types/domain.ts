// アプリ全体で使用するドメイン型定義

export type TabId = 'home' | 'scanner' | 'map' | 'reborn' | 'shop';

export type FeedType = 'plastic' | 'metal' | 'paper' | 'organic' | 'reduce';

export type PetStage = 'seed' | 'tanada' | 'seiryu' | 'sudachi' | 'legend';

export type AccessorySlot = 'hat' | 'neck' | 'aura';

export interface SortingStep {
  icon: 'wash' | 'peel' | 'dry' | 'flatten' | 'separate' | 'bring';
  text: string;
}

export interface SortingRule44 {
  id: number;
  name: string;
  majorCategory:
    | 'プラスチック類'
    | '紙類'
    | '金属・びん類'
    | '布・木・危険物'
    | '生ごみ・リユース・その他';
  description: string;
  steps: SortingStep[];
  feedType: FeedType;
  feedName: string;
  rebornRoute: string;
  rebornCardId: string;
  keywords: string[];
}

export interface ScanSamplePreset {
  id: string;
  label: string;
  subtitle: string;
  ruleId: number;
  confidence: number;
  aiTip: string;
  color: string;
}

export interface KamikatsuLocation {
  id: string;
  name: string;
  type: 'why' | 'kurukuru' | 'hotel' | 'station' | 'compost';
  districtId: string;
  lat: number;
  lng: number;
  description: string;
  qrCode: string;
  rewardCoins: number;
  flagItemId?: string;
}

export interface DistrictInfo {
  id: string;
  name: string;
  lat: number;
  lng: number;
  radiusMeters: number;
  cleanliness: number; // 0-100
  points: number;
}

export type MonsterLevel = 1 | 2 | 3;

export interface SosMonster {
  id: string;
  level: MonsterLevel;
  name: string;
  description: string;
  lat: number;
  lng: number;
  districtId: string;
  reporterId: string;
  reporterName: string;
  reportedAt: string;
  rewardCoins: number;
  rewardExp: number;
  status: 'active' | 'defeated';
  defeatedBy?: string;
  defeatedAt?: string;
  beforePhotoDataUrl?: string;
  mosaicApplied: boolean;
}

export interface RebornCard {
  id: string;
  title: string;
  categoryLabel: string;
  sourceItems: string;
  processRoute: string;
  impactFact: string;
  themeColor: string;
  iconKey: 'fleece' | 'can' | 'paper' | 'compost' | 'glass' | 'kurukuru';
}

export interface RebornTrackingItem {
  id: string;
  itemName: string;
  locationName: string;
  checkedInAt: string;
  stage: 'sorting' | 'processing' | 'reborn';
  rebornCardId: string;
  reportId?: string;
}

export interface RebornReport {
  id: string;
  title: string;
  message: string;
  rebornCardId: string;
  arrivedAt: string;
  opened: boolean;
  rewardCoins: number;
}

export interface ShopItem {
  id: string;
  name: string;
  category: 'wear' | 'flag' | 'charm';
  slot?: AccessorySlot;
  price: number;
  description: string;
  badgeText: string;
}

export interface OfflineCheckInQueueItem {
  id: string;
  locationId: string;
  locationName: string;
  queuedAt: string;
  rewardCoins: number;
}

export interface DailyMission {
  id: string;
  title: string;
  subtitle: string;
  feedType: FeedType;
  rewardCoins: number;
  completed: boolean;
}

export interface DemoUserProfile {
  id: string;
  name: string;
  role: string;
  districtId: string;
}

export interface AppState {
  currentUser: DemoUserProfile;
  coins: number;
  rebornCrystals: number;
  recycleRate: number; // 上勝町リサイクル率（%）
  reduceProgress: number; // 削減目標ゲージ（%）
  totalRecycledKg: number;
  streakDays: number;
  dailyScanCount: number;
  dailyScanLimit: number;
  pendingExpFromScan: number; // 持ち込みチェックインで確定する待機EXP
  pet: {
    name: string;
    stage: PetStage;
    level: number;
    exp: number;
    nextLevelExp: number;
    feedHistory: Record<FeedType, number>;
    equippedHat?: string;
    equippedNeck?: string;
    equippedAura?: string;
  };
  feeds: Record<FeedType, number>;
  missions: DailyMission[];
  userPosition: {
    lat: number;
    lng: number;
    label: string;
  };
  isOffline: boolean;
  offlineQueue: OfflineCheckInQueueItem[];
  districts: DistrictInfo[];
  monsters: SosMonster[];
  trackingItems: RebornTrackingItem[];
  reports: RebornReport[];
  unlockedCardIds: string[];
  ownedItemIds: string[];
  equippedFlagItemId?: string;
  checkedInLocationIds: string[];
  hasGoalRewardClaimed: boolean;
}
