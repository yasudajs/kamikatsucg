import type { MonsterLevel, SosMonster } from '../types/domain';

export const MONSTER_TEMPLATES: Record<
  MonsterLevel,
  { name: string; rewardCoins: number; rewardExp: number; desc: string }
> = {
  1: {
    name: 'Lv.1 カラスのいたずら鳥',
    rewardCoins: 120,
    rewardExp: 45,
    desc: '集積スペースの袋をつついて散らかした小規模な散乱ごみ。',
  },
  2: {
    name: 'Lv.2 ヘドロ・カラス群',
    rewardCoins: 260,
    rewardExp: 90,
    desc: '道端や側溝にペットボトルやプラ袋が溜まった中規模の汚れ。',
  },
  3: {
    name: 'Lv.3 藪の漂着ゴーレム',
    rewardCoins: 500,
    rewardExp: 180,
    desc: '川辺や山道に漂着・投棄された大規模なごみ塊。協力レイド推奨！',
  },
};

export const INITIAL_MONSTERS: SosMonster[] = [
  {
    id: 'sos-init-1',
    level: 1,
    name: 'Lv.1 カラスのいたずら鳥',
    description: '勝浦川沿いの遊歩道ベンチ付近に空き缶とプラ袋が散乱しています。',
    lat: 33.8886,
    lng: 134.4362,
    districtId: 'dist-fukuhara',
    reporterId: 'user-volunteer-b',
    reporterName: '徳島 健太（移住者・討伐隊）',
    reportedAt: '本日 09:40',
    rewardCoins: 120,
    rewardExp: 45,
    status: 'active',
    mosaicApplied: true,
  },
  {
    id: 'sos-init-2',
    level: 2,
    name: 'Lv.2 ヘドロ・カラス群',
    description: '樫原の棚田入口の側溝に飛ばされたマルチシートとペットボトルを発見！',
    lat: 33.8842,
    lng: 134.4125,
    districtId: 'dist-kashihara',
    reporterId: 'user-resident-a',
    reporterName: '上勝 花子（住民・通報者）',
    reportedAt: '本日 11:15',
    rewardCoins: 260,
    rewardExp: 90,
    status: 'active',
    mosaicApplied: true,
  },
  {
    id: 'sos-init-3',
    level: 3,
    name: 'Lv.3 藪の漂着ゴーレム',
    description: '正木地区の橋のたもとに増水で流れてきた漂着ごみが溜まっています。',
    lat: 33.8998,
    lng: 134.4472,
    districtId: 'dist-masaki',
    reporterId: 'user-volunteer-b',
    reporterName: '徳島 健太（移住者・討伐隊）',
    reportedAt: '昨日 16:20',
    rewardCoins: 500,
    rewardExp: 180,
    status: 'active',
    mosaicApplied: true,
  },
];
