import type { DemoUserProfile, DistrictInfo, KamikatsuLocation } from '../types/domain';

// 徳島県上勝町の実座標をベースにした拠点データ
export const KAMIKATSU_CENTER = {
  lat: 33.8907,
  lng: 134.4328,
};

export const KAMIKATSU_LOCATIONS: KamikatsuLocation[] = [
  {
    id: 'loc-why',
    name: '上勝町ゼロ・ウェイストセンター「WHY」',
    type: 'why',
    districtId: 'dist-fukuhara',
    lat: 33.8907,
    lng: 134.4328,
    description: '44分別ゴミステーションの中核拠点。GPS+QR二段階認証で大量コイン＆追跡登録！',
    qrCode: 'WHY-ZW-STATION-01',
    rewardCoins: 40,
  },
  {
    id: 'loc-kurukuru',
    name: 'くるくるショップ（WHY併設）',
    type: 'kurukuru',
    districtId: 'dist-fukuhara',
    lat: 33.8911,
    lng: 134.4334,
    description: '不要なものを持ち寄り、必要な人が無料で持ち帰れる地域リユース拠点。',
    qrCode: 'WHY-KURUKURU-02',
    rewardCoins: 35,
  },
  {
    id: 'loc-hotel-why',
    name: 'HOTEL WHY（宿泊体験拠点）',
    type: 'hotel',
    districtId: 'dist-fukuhara',
    lat: 33.8901,
    lng: 134.4321,
    description: '宿泊者・視察ツアー客がゼロ・ウェイストを体感できる宿泊施設。',
    qrCode: 'WHY-HOTEL-03',
    rewardCoins: 30,
  },
  {
    id: 'loc-kashihara',
    name: '樫原の棚田・集落堆肥ステーション',
    type: 'compost',
    districtId: 'dist-kashihara',
    lat: 33.8825,
    lng: 134.4068,
    description: '日本の棚田百選「樫原の棚田」地区の共同コンポスト＆資源チェックイン拠点（山間部）。',
    qrCode: 'KASHIHARA-COMPOST-04',
    rewardCoins: 45,
  },
  {
    id: 'loc-tsukigatani',
    name: '月ヶ谷温泉・川辺クリーン拠点',
    type: 'station',
    districtId: 'dist-fukuhara',
    lat: 33.8878,
    lng: 134.4385,
    description: '勝浦川沿いの温泉・観光エリア。河川敷の漂着ごみケアとマイボトル給水に対応。',
    qrCode: 'TSUKIGATANI-05',
    rewardCoins: 35,
  },
  {
    id: 'loc-yakuba',
    name: '上勝町役場・正木モデル集落拠点',
    type: 'station',
    districtId: 'dist-masaki',
    lat: 33.9032,
    lng: 134.4525,
    description: '町役場周辺の地域拠点。高齢者世帯の持ち込み互助サポートの集合ポイント。',
    qrCode: 'MASAKI-YAKUBA-06',
    rewardCoins: 30,
  },
];

export const INITIAL_DISTRICTS: DistrictInfo[] = [
  {
    id: 'dist-fukuhara',
    name: '福原・WHYエリア',
    lat: 33.8907,
    lng: 134.4328,
    radiusMeters: 900,
    cleanliness: 88,
    points: 1420,
  },
  {
    id: 'dist-kashihara',
    name: '樫原の棚田エリア',
    lat: 33.8825,
    lng: 134.4068,
    radiusMeters: 850,
    cleanliness: 79,
    points: 1180,
  },
  {
    id: 'dist-masaki',
    name: '正木・役場エリア',
    lat: 33.9032,
    lng: 134.4525,
    radiusMeters: 900,
    cleanliness: 84,
    points: 1290,
  },
];

export const DEMO_USERS: DemoUserProfile[] = [
  {
    id: 'user-resident-a',
    name: '上勝 花子（住民・通報者）',
    role: '福原地区・44分別マスター',
    districtId: 'dist-fukuhara',
  },
  {
    id: 'user-volunteer-b',
    name: '徳島 健太（移住者・討伐隊）',
    role: 'HOTEL WHY 滞在ボランティア',
    districtId: 'dist-kashihara',
  },
];

// 2点間の距離（メートル）をハバーサイン公式で計算
export function calcDistanceMeters(
  lat1: number,
  lng1: number,
  lat2: number,
  lng2: number
): number {
  const R = 6371000;
  const toRad = (deg: number) => (deg * Math.PI) / 180;
  const dLat = toRad(lat2 - lat1);
  const dLng = toRad(lng2 - lng1);
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(toRad(lat1)) *
      Math.cos(toRad(lat2)) *
      Math.sin(dLng / 2) *
      Math.sin(dLng / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return Math.round(R * c);
}
