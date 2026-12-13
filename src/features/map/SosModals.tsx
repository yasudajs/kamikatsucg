import React, { useEffect, useState } from 'react';
import {
  AlertTriangle,
  Camera,
  CheckCircle2,
  QrCode,
  ShieldAlert,
  ShieldCheck,
  Sparkles,
  X,
} from 'lucide-react';
import type { KamikatsuLocation, MonsterLevel, SosMonster } from '../../types/domain';
import { MONSTER_TEMPLATES } from '../../data/monsters';
import { MonsterSvg } from '../../components/svg/MonsterSvg';
import { useApp } from '../../store/AppContext';

// デモ用：Canvasで現場写真＋顔・車のナンバー自動モザイクプレビューを描画
function generateDemoMosaicPhoto(level: MonsterLevel): string {
  const canvas = document.createElement('canvas');
  canvas.width = 320;
  canvas.height = 180;
  const ctx = canvas.getContext('2d');
  if (!ctx) return '';

  // 背景（上勝の山道風）
  ctx.fillStyle = '#d8e2dc';
  ctx.fillRect(0, 0, 320, 180);
  ctx.fillStyle = '#74c69d';
  ctx.fillRect(0, 0, 320, 75);
  ctx.fillStyle = '#94a3b8';
  ctx.fillRect(0, 110, 320, 70);

  // 散乱ごみの表現
  const trashColors = ['#ef4444', '#3b82f6', '#f59e0b', '#ffffff'];
  const count = level * 6;
  for (let i = 0; i < count; i++) {
    ctx.fillStyle = trashColors[i % trashColors.length];
    ctx.beginPath();
    ctx.arc(40 + ((i * 39) % 240), 125 + ((i * 17) % 42), 7, 0, Math.PI * 2);
    ctx.fill();
  }

  // 通行人の顔・車のナンバーに相当するエリアをモザイク描画
  const drawMosaicBlock = (x: number, y: number, w: number, h: number, label: string) => {
    const cell = 6;
    for (let px = x; px < x + w; px += cell) {
      for (let py = y; py < y + h; py += cell) {
        const shade = 140 + (((px + py) * 7) % 80);
        ctx.fillStyle = `rgb(${shade},${shade},${shade})`;
        ctx.fillRect(px, py, cell, cell);
      }
    }
    ctx.strokeStyle = '#10b981';
    ctx.lineWidth = 2;
    ctx.strokeRect(x, y, w, h);
    ctx.fillStyle = '#065f46';
    ctx.fillRect(x, y - 14, w + 18, 14);
    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 9px sans-serif';
    ctx.fillText(label, x + 3, y - 4);
  };

  drawMosaicBlock(28, 42, 42, 42, '顔モザイク済');
  drawMosaicBlock(218, 86, 66, 24, 'ナンバー保護');

  return canvas.toDataURL('image/png');
}

interface QrCheckInModalProps {
  location: KamikatsuLocation | null;
  onClose: () => void;
}

export const QrCheckInModal: React.FC<QrCheckInModalProps> = ({ location, onClose }) => {
  const { state, checkInLocation } = useApp();
  const [scanning, setScanning] = useState(false);

  if (!location) return null;

  const handleScanQr = () => {
    setScanning(true);
    window.setTimeout(() => {
      checkInLocation(location);
      setScanning(false);
      onClose();
    }, 650);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/50 backdrop-blur-[2px] sm:items-center">
      <div className="w-full max-w-[410px] rounded-t-3xl bg-white p-5 shadow-2xl sm:rounded-3xl">
        <div className="mb-3 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <QrCode className="h-5 w-5 text-emerald-700" />
            <h3 className="text-sm font-black text-emerald-950">GPS＋QR 二段階チェックイン</h3>
          </div>
          <button onClick={onClose} className="rounded-full p-1 text-slate-400 hover:bg-slate-100">
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="mb-3 rounded-2xl bg-emerald-50 p-3 text-xs text-emerald-950">
          <div className="font-extrabold">{location.name}</div>
          <div className="mt-1 flex items-center gap-2 text-[11px] text-emerald-800">
            <span className="inline-flex items-center gap-0.5 rounded-full bg-emerald-200 px-2 py-0.5 font-bold">
              <CheckCircle2 className="h-3 w-3" /> GPS半径50m認証OK
            </span>
            <span>報酬: +{location.rewardCoins}コイン</span>
          </div>
        </div>

        {/* 耐候性QRプレート読取ビュー風 */}
        <div className="relative mb-4 flex flex-col items-center justify-center rounded-2xl border-2 border-dashed border-emerald-400 bg-slate-900 p-6 text-white">
          <div className="flex h-28 w-28 items-center justify-center rounded-2xl border-4 border-emerald-400 bg-white/10">
            <QrCode className={`h-16 w-16 text-emerald-300 ${scanning ? 'animate-pulse' : ''}`} />
          </div>
          <p className="mt-3 text-[11px] font-bold text-emerald-200">
            拠点の耐候性QRプレート（{location.qrCode}）にカメラを向けてください
          </p>
          {state.isOffline && (
            <p className="mt-1 rounded-full bg-amber-500/90 px-2.5 py-0.5 text-[10px] font-bold text-white">
              現在オフライン：ローカル一時保存されます
            </p>
          )}
        </div>

        <button
          onClick={handleScanQr}
          disabled={scanning}
          className="w-full rounded-2xl bg-[#2d6a4f] py-3 text-xs font-extrabold text-white shadow transition hover:bg-[#1b4332] active:scale-[0.98]"
        >
          {scanning
            ? 'QRコードを照合中...'
            : state.isOffline
              ? 'QRを読み取って一時保存する（オフライン対応）'
              : `QRを読み取ってチェックイン（+${location.rewardCoins}コイン）`}
        </button>
      </div>
    </div>
  );
};

interface SosReportModalProps {
  open: boolean;
  onClose: () => void;
}

export const SosReportModal: React.FC<SosReportModalProps> = ({ open, onClose }) => {
  const { state, reportSosMonster } = useApp();
  const [level, setLevel] = useState<MonsterLevel>(1);
  const [description, setDescription] = useState('');
  const [districtId, setDistrictId] = useState(state.districts[0]?.id ?? 'dist-fukuhara');
  const [mosaicPhoto, setMosaicPhoto] = useState<string>('');

  useEffect(() => {
    if (open) {
      setMosaicPhoto(generateDemoMosaicPhoto(level));
    }
  }, [open, level]);

  if (!open) return null;

  const handleSubmit = () => {
    // 選択地区または現在地付近に出現させる
    const offsetLat = (Math.random() - 0.5) * 0.004;
    const offsetLng = (Math.random() - 0.5) * 0.004;
    reportSosMonster({
      level,
      description: description.trim() || MONSTER_TEMPLATES[level].desc,
      lat: state.userPosition.lat + offsetLat,
      lng: state.userPosition.lng + offsetLng,
      districtId,
      photoDataUrl: mosaicPhoto,
    });
    setDescription('');
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/50 backdrop-blur-[2px] sm:items-center">
      <div className="max-h-[90vh] w-full max-w-[410px] overflow-y-auto rounded-t-3xl bg-white p-5 shadow-2xl sm:rounded-3xl">
        <div className="mb-3 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <AlertTriangle className="h-5 w-5 text-rose-600" />
            <h3 className="text-sm font-black text-emerald-950">汚れSOS発信（通報者 +20コイン）</h3>
          </div>
          <button onClick={onClose} className="rounded-full p-1 text-slate-400 hover:bg-slate-100">
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* 汚れ規模選択 */}
        <div className="mb-3">
          <label className="mb-1.5 block text-[11px] font-bold text-emerald-900">汚れの規模（出現モンスター）</label>
          <div className="grid grid-cols-3 gap-1.5">
            {([1, 2, 3] as MonsterLevel[]).map((lv) => (
              <button
                key={lv}
                onClick={() => setLevel(lv)}
                className={`flex flex-col items-center rounded-2xl border p-2 text-center transition ${
                  level === lv
                    ? 'border-rose-500 bg-rose-50 ring-1 ring-rose-400'
                    : 'border-slate-200 bg-white hover:bg-slate-50'
                }`}
              >
                <MonsterSvg level={lv} size={46} />
                <span className="mt-1 text-[10px] font-extrabold text-slate-900">Lv.{lv}</span>
                <span className="text-[9px] text-rose-700">討伐+{MONSTER_TEMPLATES[lv].rewardCoins}枚</span>
              </button>
            ))}
          </div>
        </div>

        {/* 地区選択 */}
        <div className="mb-3">
          <label className="mb-1 block text-[11px] font-bold text-emerald-900">発見した地区</label>
          <select
            value={districtId}
            onChange={(e) => setDistrictId(e.target.value)}
            className="w-full rounded-xl border border-emerald-200 bg-white px-3 py-2 text-xs font-semibold text-emerald-950"
          >
            {state.districts.map((d) => (
              <option key={d.id} value={d.id}>
                {d.name}
              </option>
            ))}
          </select>
        </div>

        {/* プライバシー保護モザイクプレビュー */}
        <div className="mb-3 rounded-2xl border border-emerald-200 bg-emerald-50/60 p-2.5">
          <div className="mb-1.5 flex items-center justify-between text-[10px] font-bold text-emerald-900">
            <span className="flex items-center gap-1">
              <ShieldCheck className="h-3.5 w-3.5 text-emerald-600" />
              顔・車ナンバー自動モザイク適用済み
            </span>
            <span>プライバシー保護ON</span>
          </div>
          {mosaicPhoto && (
            <img
              src={mosaicPhoto}
              alt="モザイク処理済み現場写真"
              className="w-full rounded-xl border border-emerald-200"
            />
          )}
        </div>

        <div className="mb-4">
          <label className="mb-1 block text-[11px] font-bold text-emerald-900">状況メモ（任意）</label>
          <input
            type="text"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="例：川辺のベンチ下に空き缶とプラ袋が散乱しています"
            className="w-full rounded-xl border border-emerald-200 px-3 py-2 text-xs"
          />
        </div>

        <button
          onClick={handleSubmit}
          className="w-full rounded-2xl bg-rose-600 py-3 text-xs font-extrabold text-white shadow transition hover:bg-rose-700 active:scale-[0.98]"
        >
          SOSを発信して地図にモンスターを出現させる（+20コイン）
        </button>
      </div>
    </div>
  );
};

interface MonsterBattleModalProps {
  monster: SosMonster | null;
  onClose: () => void;
}

export const MonsterBattleModal: React.FC<MonsterBattleModalProps> = ({ monster, onClose }) => {
  const { state, defeatMonster } = useApp();
  const [verifying, setVerifying] = useState(false);

  if (!monster) return null;

  const isSelfReporter = monster.reporterId === state.currentUser.id;

  const handleCleanAndSubmit = () => {
    if (isSelfReporter) {
      defeatMonster(monster.id);
      return;
    }
    setVerifying(true);
    window.setTimeout(() => {
      defeatMonster(monster.id);
      setVerifying(false);
      onClose();
    }, 950);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/50 backdrop-blur-[2px] sm:items-center">
      <div className="w-full max-w-[410px] rounded-t-3xl bg-white p-5 shadow-2xl sm:rounded-3xl">
        <div className="mb-3 flex items-center justify-between">
          <span className="rounded-full bg-rose-100 px-2.5 py-0.5 text-[10px] font-extrabold text-rose-800">
            協力清掃レイドクエスト
          </span>
          <button onClick={onClose} className="rounded-full p-1 text-slate-400 hover:bg-slate-100">
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="flex items-center gap-3 rounded-2xl bg-rose-50/70 p-3">
          <div className="animate-monster-pulse shrink-0">
            <MonsterSvg level={monster.level} size={74} />
          </div>
          <div className="min-w-0">
            <h3 className="text-sm font-black text-rose-950">{monster.name}</h3>
            <p className="mt-0.5 text-[11px] text-slate-700">{monster.description}</p>
            <div className="mt-1.5 flex flex-wrap gap-1.5 text-[10px] font-bold">
              <span className="rounded-full bg-amber-100 px-2 py-0.5 text-amber-900">
                討伐報酬: +{monster.rewardCoins}コイン
              </span>
              <span className="rounded-full bg-emerald-100 px-2 py-0.5 text-emerald-900">
                +{monster.rewardExp} EXP
              </span>
            </div>
          </div>
        </div>

        <div className="mt-3 rounded-xl bg-slate-50 px-3 py-2 text-[11px] text-slate-600">
          <div>通報者: <span className="font-bold text-slate-800">{monster.reporterName}</span>（{monster.reportedAt}）</div>
          <div>現在の操作ユーザー: <span className="font-bold text-emerald-900">{state.currentUser.name}</span></div>
        </div>

        {isSelfReporter ? (
          <div className="mt-3 rounded-2xl border border-amber-300 bg-amber-50 p-3 text-xs text-amber-950">
            <div className="mb-1 flex items-center gap-1.5 font-extrabold text-amber-900">
              <ShieldAlert className="h-4 w-4 text-amber-600" />
              不正防止（マッチポンプ対策）が作動中
            </div>
            <p className="text-[11px] leading-relaxed">
              SOS通報者本人は討伐報酬を受け取れない安全設計です。画面右上の <strong>「デモ」ボタン → ユーザー切替</strong> で別ユーザー（徳島 健太）に切り替えると討伐を実演できます！
            </p>
          </div>
        ) : (
          <div className="mt-3 rounded-2xl border border-emerald-200 bg-emerald-50/50 p-3 text-[11px] text-emerald-900">
            現地を清掃し「キレイになった写真」を送信すると、AIが清掃前後の写真を比較判定してモンスター討伐が完了します！
          </div>
        )}

        <button
          onClick={handleCleanAndSubmit}
          disabled={verifying || isSelfReporter}
          className={`mt-4 flex w-full items-center justify-center gap-1.5 rounded-2xl py-3 text-xs font-extrabold text-white shadow transition active:scale-[0.98] ${
            isSelfReporter
              ? 'cursor-not-allowed bg-slate-300 text-slate-600'
              : 'bg-[#2d6a4f] hover:bg-[#1b4332]'
          }`}
        >
          {verifying ? (
            <>
              <Sparkles className="h-4 w-4 animate-spin" />
              AIが清掃前後を比較判定中...
            </>
          ) : (
            <>
              <Camera className="h-4 w-4" />
              {isSelfReporter
                ? '通報者本人は討伐できません'
                : `キレイになった写真を送信して討伐（+${monster.rewardCoins}コイン）`}
            </>
          )}
        </button>
      </div>
    </div>
  );
};
