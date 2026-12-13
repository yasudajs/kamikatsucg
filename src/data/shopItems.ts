import type { DailyMission, ShopItem } from '../types/domain';

export const SHOP_ITEMS: ShopItem[] = [
  {
    id: 'hat-straw',
    name: '棚田麦わら帽子',
    category: 'wear',
    slot: 'hat',
    price: 80,
    description: '樫原の棚田の陽射しにぴったり！Myペットにかぶせてお出かけしよう。',
    badgeText: 'ペット着せ替え',
  },
  {
    id: 'hat-awaodori',
    name: '阿波おどり編み笠',
    category: 'wear',
    slot: 'hat',
    price: 150,
    description: '徳島伝統の編み笠。お祭り気分で44分別がもっと楽しくなる！',
    badgeText: 'ご当地限定',
  },
  {
    id: 'neck-sudachi',
    name: 'すだちリーフマフラー',
    category: 'wear',
    slot: 'neck',
    price: 100,
    description: '爽やかなすだち色のマフラー。冬の上勝の山風もあったか。',
    badgeText: 'ペット着せ替え',
  },
  {
    id: 'aura-firefly',
    name: '勝浦川ホタルの光オーラ',
    category: 'wear',
    slot: 'aura',
    price: 200,
    description: 'きれいな川辺にだけ舞うホタルの光がペットの周りを包み込む！',
    badgeText: 'レア演出',
  },
  {
    id: 'flag-why',
    name: 'ゼロ・ウェイスト黄金フラッグ',
    category: 'flag',
    price: 120,
    description: '街マップ上のWHY拠点ピンに黄金の応援フラッグを飾ります。',
    badgeText: 'マップ装飾',
  },
  {
    id: 'charm-streak',
    name: '連続記録まもり（上勝杉製）',
    category: 'charm',
    price: 90,
    description: 'うっかり記録を忘れても1回だけ連続記録を守ってくれるお守り。',
    badgeText: '便利アイテム',
  },
];

export const INITIAL_MISSIONS: DailyMission[] = [
  {
    id: 'mission-bottle',
    title: 'マイボトル持参（リデュース）',
    subtitle: 'ペットボトルを買わずに給水！特別餌＋15コイン',
    feedType: 'reduce',
    rewardCoins: 15,
    completed: false,
  },
  {
    id: 'mission-kiero',
    title: '生ごみ堆肥化（キエーロ・コンポスト）',
    subtitle: '水切りした生ごみを土へ循環！堆肥の恵み＋20コイン',
    feedType: 'organic',
    rewardCoins: 20,
    completed: false,
  },
  {
    id: 'mission-kurukuru',
    title: 'くるくるショップでリユース体験',
    subtitle: '不要品を次の持ち主へつなぐ！特別餌＋25コイン',
    feedType: 'reduce',
    rewardCoins: 25,
    completed: false,
  },
];

export const PERSONAL_RANKING_SEED = [
  { name: '山川 澄子', district: '福原・WHYエリア', score: 2480, title: '44分別レジェンド' },
  { name: '上勝 太郎', district: '樫原の棚田エリア', score: 2150, title: '棚田クリーン隊長' },
  { name: '徳島 健太', district: '樫原の棚田エリア', score: 1890, title: 'SOSモンスターハンター' },
  { name: '佐藤 美咲', district: '正木・役場エリア', score: 1620, title: 'くるくる達人' },
];
