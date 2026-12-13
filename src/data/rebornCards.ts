import type { RebornCard, RebornReport, RebornTrackingItem } from '../types/domain';

export const REBORN_CARDS: RebornCard[] = [
  {
    id: 'card-fleece',
    title: '再生フリース・エコベンチ',
    categoryLabel: 'ペットボトル・プラスチック類',
    sourceItems: 'ペットボトル・キャップ・プラ容器包装',
    processRoute: 'WHYで選別・圧縮 → 再商品化事業者へ引き渡し → 繊維や再生樹脂原料へ',
    impactFact: '500mlペットボトル約15本でフリース1着分の再生繊維が生まれます！',
    themeColor: '#0284c7',
    iconKey: 'fleece',
  },
  {
    id: 'card-can',
    title: 'ピカピカ再生アルミ缶',
    categoryLabel: 'アルミ缶・スチール缶・金属類',
    sourceItems: 'アルミ缶・スチール缶・小型家電',
    processRoute: '素材別に細かく選別・溶解 → 新たな飲料缶や自動車部品へ再生',
    impactFact: 'アルミ缶リサイクルは新規製造に比べ約97%もの電力を節約できます！',
    themeColor: '#d97706',
    iconKey: 'can',
  },
  {
    id: 'card-paper',
    title: '循環トイレットロール',
    categoryLabel: '紙パック・段ボール・古紙類',
    sourceItems: '牛乳パック・段ボール・新聞・雑がみ',
    processRoute: '汚れ除去・用途別選別 → トイレットペーパーや段ボール原紙へ',
    impactFact: '1L牛乳パック6枚で、トイレットペーパー約1ロール分に生まれ変わります！',
    themeColor: '#15803d',
    iconKey: 'paper',
  },
  {
    id: 'card-compost',
    title: '里山ふかふか堆肥',
    categoryLabel: '生ごみ（堆肥化）・木くず',
    sourceItems: '家庭の生ごみ（キエーロ・コンポスト）・廃食用油',
    processRoute: '各家庭でのコンポスト堆肥化 → 畑や棚田の栄養豊かな土へ',
    impactFact: '生ごみを燃やさず堆肥化することで、CO2削減と焼却コスト削減を同時達成！',
    themeColor: '#65a30d',
    iconKey: 'compost',
  },
  {
    id: 'card-glass',
    title: 'きらめき再生びん',
    categoryLabel: 'ガラスびん・リターナブルびん',
    sourceItems: '透明びん・茶色びん・色付きびん・一升びん',
    processRoute: '色別カレット化・洗浄 → 新しい飲料びんやグラスウール断熱材へ',
    impactFact: '一升びんなどのリターナブルびんは洗って何度も使える循環の王様です！',
    themeColor: '#0f766e',
    iconKey: 'glass',
  },
  {
    id: 'card-kurukuru',
    title: 'くるくるの宝物',
    categoryLabel: 'リユース品・古着',
    sourceItems: '食器・衣類・雑貨・本（くるくるショップ）',
    processRoute: 'くるくるショップに陳列 → 町民や来訪者の新しいお気に入りへ',
    impactFact: 'エネルギーを使って作り直す前に、そのまま誰かの宝物にする最高のリユース！',
    themeColor: '#c2410c',
    iconKey: 'kurukuru',
  },
];

export const INITIAL_TRACKING_ITEMS: RebornTrackingItem[] = [
  {
    id: 'track-1',
    itemName: 'ペットボトル（本体）',
    locationName: '上勝町ゼロ・ウェイストセンター「WHY」',
    checkedInAt: '3日前',
    stage: 'reborn',
    rebornCardId: 'card-fleece',
    reportId: 'rep-init-1',
  },
  {
    id: 'track-2',
    itemName: '牛乳紙パック（5枚）',
    locationName: '上勝町ゼロ・ウェイストセンター「WHY」',
    checkedInAt: '昨日',
    stage: 'processing',
    rebornCardId: 'card-paper',
  },
];

export const INITIAL_REPORTS: RebornReport[] = [
  {
    id: 'rep-init-1',
    title: '【感謝の手紙】ペットボトルが再生フリースへ！',
    message:
      'あなたがWHYに持ち込んで丁寧にラベルを剥がしてくれたペットボトルが、再商品化工場を経てふわふわの再生フリース繊維に生まれ変わりました！',
    rebornCardId: 'card-fleece',
    arrivedAt: '本日 08:30',
    opened: false,
    rewardCoins: 20,
  },
];
