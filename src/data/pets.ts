import type { FeedType, PetStage } from '../types/domain';

export interface PetStageMeta {
  stage: PetStage;
  title: string;
  subtitle: string;
  description: string;
  quotes: string[];
  accentColor: string;
}

export const PET_STAGE_META: Record<PetStage, PetStageMeta> = {
  seed: {
    stage: 'seed',
    title: 'すだちの芽',
    subtitle: 'ゼロ・ウェイスト見習い精霊',
    description: '上勝の豊かな森から生まれた小さな守護ペット。与える餌の種類によって進化先が変わります！',
    quotes: [
      '44分別、おまかせ！カメラでスキャンしてみてね！',
      'ペットボトルのラベルとキャップ、外せたかな？',
      'キエーロで生ごみを堆肥にすると、おいしい餌がもらえるよ！',
    ],
    accentColor: '#52b788',
  },
  tanada: {
    stage: 'tanada',
    title: 'タナダ・ガーディアン',
    subtitle: '樫原の棚田を守る大地の精霊',
    description: '紙・生ごみ堆肥の恵みをたっぷり食べて進化！棚田と里山の循環を見守ります。',
    quotes: [
      'ふかふかの堆肥で、上勝の棚田が元気いっぱいだよ！',
      '紙パックを洗って開いてくれてありがとう！',
      '今日も集落をパトロールしよう！',
    ],
    accentColor: '#65a30d',
  },
  seiryu: {
    stage: 'seiryu',
    title: 'セイリュウ・スピリット',
    subtitle: '勝浦川の清流を守る水の精霊',
    description: 'プラスチック分別を極めて進化！海や川へのプラ流出を防ぐ頼もしい存在です。',
    quotes: [
      '川も海もピカピカ！プラの分別が未来を守るね！',
      'マイボトル持参でリデュースボーナスを狙おう！',
      'WHYへの持ち込みチェックイン、一緒に行こう！',
    ],
    accentColor: '#0284c7',
  },
  sudachi: {
    stage: 'sudachi',
    title: 'スダチ・マイスター',
    subtitle: '徳島の恵みと資源循環の達人',
    description: '金属・びんの分別とリユースを極めて進化！輝くすだちの香りで町を元気にします。',
    quotes: [
      'アルミ缶がまた新しい缶に生まれ変わるってすごいよね！',
      'くるくるショップで素敵な出会いがあるかも！',
      'リボーン図鑑、あと何枚でコンプリートかな？',
    ],
    accentColor: '#d97706',
  },
  legend: {
    stage: 'legend',
    title: 'ゼロ・ウェイスト守護神「カミカツ」',
    subtitle: '伝説の循環ガーディアン',
    description: 'リボーンの結晶と町民の想いが結集した最終進化形態！上勝から世界へ循環文化を発信します。',
    quotes: [
      '君の小さな分別が、上勝と地球の未来を創っているよ！',
      'リサイクルの先にある「リデュース」を一緒に広げよう！',
    ],
    accentColor: '#1b4332',
  },
};

export function determineEvolvedStage(
  feedHistory: Record<FeedType, number>,
  level: number,
  rebornCrystals: number
): PetStage {
  if (level >= 6 && rebornCrystals >= 2) {
    return 'legend';
  }
  if (level < 3) {
    return 'seed';
  }
  const tanadaScore = feedHistory.paper + feedHistory.organic;
  const seiryuScore = feedHistory.plastic + feedHistory.reduce;
  const sudachiScore = feedHistory.metal;

  if (seiryuScore >= tanadaScore && seiryuScore >= sudachiScore) {
    return 'seiryu';
  }
  if (sudachiScore >= tanadaScore && sudachiScore >= seiryuScore) {
    return 'sudachi';
  }
  return 'tanada';
}
