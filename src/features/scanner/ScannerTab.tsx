import React, { useMemo, useRef, useState } from 'react';
import {
  Camera,
  Search,
  Sparkles,
  Upload,
  CheckCircle,
  Droplets,
  Scissors,
  Sun,
  Minimize2,
  GitBranch,
  MapPin,
  ArrowRight,
} from 'lucide-react';
import { FEED_META, SCAN_SAMPLE_PRESETS, SORTING_RULES_44 } from '../../data/sortingRules44';
import type { ScanSamplePreset, SortingRule44, SortingStep, TabId } from '../../types/domain';
import { useApp } from '../../store/AppContext';

interface ScannerTabProps {
  onNavigate: (tab: TabId) => void;
}

const StepIcon: React.FC<{ icon: SortingStep['icon'] }> = ({ icon }) => {
  switch (icon) {
    case 'wash':
      return <Droplets className="h-4 w-4 text-sky-600" />;
    case 'peel':
      return <Scissors className="h-4 w-4 text-amber-600" />;
    case 'dry':
      return <Sun className="h-4 w-4 text-orange-500" />;
    case 'flatten':
      return <Minimize2 className="h-4 w-4 text-emerald-600" />;
    case 'separate':
      return <GitBranch className="h-4 w-4 text-purple-600" />;
    case 'bring':
      return <MapPin className="h-4 w-4 text-rose-600" />;
  }
};

export const ScannerTab: React.FC<ScannerTabProps> = ({ onNavigate }) => {
  const { state, recordScan } = useApp();
  const [subMode, setSubMode] = useState<'scan' | 'dict'>('scan');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [previewPhoto, setPreviewPhoto] = useState<string | null>(null);
  const [resultRule, setResultRule] = useState<SortingRule44 | null>(null);
  const [resultMeta, setResultMeta] = useState<{ confidence: number; aiTip: string; label: string } | null>(null);
  const [claimed, setClaimed] = useState(false);

  // 44分別辞書検索用
  const [query, setQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState<string>('すべて');

  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const runMockAnalysis = (preset: ScanSamplePreset, photoUrl?: string) => {
    setPreviewPhoto(photoUrl ?? null);
    setIsAnalyzing(true);
    setResultRule(null);
    setClaimed(false);

    window.setTimeout(() => {
      const rule = SORTING_RULES_44.find((r) => r.id === preset.ruleId) ?? SORTING_RULES_44[0];
      setResultRule(rule);
      setResultMeta({
        confidence: preset.confidence,
        aiTip: preset.aiTip,
        label: preset.label,
      });
      setIsAnalyzing(false);
    }, 850);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      // アップロードファイル名から近いプリセットを推定（デモ用）
      const lower = file.name.toLowerCase();
      let picked = SCAN_SAMPLE_PRESETS[0];
      if (lower.includes('can') || lower.includes('缶')) picked = SCAN_SAMPLE_PRESETS[3];
      else if (lower.includes('milk') || lower.includes('紙')) picked = SCAN_SAMPLE_PRESETS[2];
      else if (lower.includes('ink')) picked = SCAN_SAMPLE_PRESETS[1];
      runMockAnalysis(picked, String(reader.result));
    };
    reader.readAsDataURL(file);
  };

  const handleClaimFeed = () => {
    if (!resultRule || claimed) return;
    const res = recordScan(resultRule);
    if (res.ok) {
      setClaimed(true);
    }
  };

  const categories = ['すべて', 'プラスチック類', '紙類', '金属・びん類', '布・木・危険物', '生ごみ・リユース・その他'];

  const filteredRules = useMemo(() => {
    return SORTING_RULES_44.filter((r) => {
      const matchCat = categoryFilter === 'すべて' || r.majorCategory === categoryFilter;
      const q = query.trim().toLowerCase();
      const matchQ =
        !q ||
        r.name.toLowerCase().includes(q) ||
        r.description.toLowerCase().includes(q) ||
        r.keywords.some((k) => k.toLowerCase().includes(q)) ||
        String(r.id) === q;
      return matchCat && matchQ;
    });
  }, [query, categoryFilter]);

  return (
    <div className="space-y-4 p-4">
      {/* 上部モード切替 */}
      <div className="flex rounded-2xl bg-emerald-100/80 p-1">
        <button
          onClick={() => setSubMode('scan')}
          className={`flex-1 rounded-xl py-2 text-xs font-bold transition ${
            subMode === 'scan' ? 'bg-[#1b4332] text-white shadow-sm' : 'text-emerald-900'
          }`}
        >
          AI 44分別スキャナー
        </button>
        <button
          onClick={() => setSubMode('dict')}
          className={`flex-1 rounded-xl py-2 text-xs font-bold transition ${
            subMode === 'dict' ? 'bg-[#1b4332] text-white shadow-sm' : 'text-emerald-900'
          }`}
        >
          上勝44分別辞書（全44品目）
        </button>
      </div>

      {subMode === 'scan' ? (
        <>
          {/* スキャン回数上限ステータス */}
          <div className="flex items-center justify-between rounded-2xl border border-emerald-200 bg-white px-3.5 py-2 text-[11px]">
            <span className="font-bold text-emerald-900">Gemini マルチモーダル × 44分別JSON（モック）</span>
            <span className="rounded-full bg-emerald-100 px-2 py-0.5 font-extrabold text-emerald-800">
              本日 {state.dailyScanCount} / {state.dailyScanLimit} 回
            </span>
          </div>

          {/* カメラビューファインダー風エリア */}
          <div className="relative overflow-hidden rounded-3xl border-2 border-[#2d6a4f] bg-[#102a1f] p-4 text-white shadow-md">
            <div className="relative flex min-h-[168px] flex-col items-center justify-center rounded-2xl border border-dashed border-emerald-400/50 bg-black/25 p-4 text-center">
              {previewPhoto ? (
                <img
                  src={previewPhoto}
                  alt="撮影プレビュー"
                  className="max-h-40 rounded-xl object-contain"
                />
              ) : (
                <>
                  <div className="mb-2 flex h-12 w-12 items-center justify-center rounded-full bg-emerald-500/20 text-emerald-300">
                    <Camera className="h-6 w-6" />
                  </div>
                  <p className="text-xs font-bold text-emerald-100">
                    迷うごみをカメラで撮影、または下のデモ品目をタップ！
                  </p>
                  <p className="mt-1 text-[10px] text-emerald-300/80">
                    洗い方・ラベル剥がし・インクカートリッジ等の細かな手順まで即回答
                  </p>
                </>
              )}

              {isAnalyzing && (
                <div className="absolute inset-0 flex flex-col items-center justify-center rounded-2xl bg-[#102a1f]/90 backdrop-blur-xs">
                  <Sparkles className="mb-2 h-8 w-8 animate-spin text-amber-300" />
                  <p className="text-xs font-extrabold text-white">AIが上勝町44分別ルールと照合中...</p>
                </div>
              )}
            </div>

            <div className="mt-3 flex gap-2">
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                capture="environment"
                className="hidden"
                onChange={handleFileChange}
              />
              <button
                onClick={() => fileInputRef.current?.click()}
                className="flex flex-1 items-center justify-center gap-1.5 rounded-2xl bg-amber-500 py-2.5 text-xs font-extrabold text-white shadow transition hover:bg-amber-600 active:scale-95"
              >
                <Upload className="h-4 w-4" />
                カメラ起動 / 写真を選択
              </button>
            </div>
          </div>

          {/* プレゼン・デモ用ワンタップサンプル */}
          <section className="rounded-3xl border border-emerald-200 bg-white p-3.5 shadow-sm">
            <h3 className="mb-2 text-xs font-extrabold text-emerald-950">
              ワンタップ撮影デモ（迷いやすい代表品目）
            </h3>
            <div className="grid grid-cols-2 gap-2">
              {SCAN_SAMPLE_PRESETS.map((preset) => (
                <button
                  key={preset.id}
                  onClick={() => runMockAnalysis(preset)}
                  className="flex items-center gap-2 rounded-2xl border border-emerald-100 bg-emerald-50/50 p-2.5 text-left transition hover:border-emerald-400 hover:bg-emerald-50 active:scale-[0.98]"
                >
                  <span
                    className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl text-xs font-black text-white"
                    style={{ backgroundColor: preset.color }}
                  >
                    #{preset.ruleId}
                  </span>
                  <div className="min-w-0">
                    <div className="truncate text-[11px] font-extrabold text-emerald-950">{preset.label}</div>
                    <div className="truncate text-[9px] text-emerald-700">{preset.subtitle}</div>
                  </div>
                </button>
              ))}
            </div>
          </section>

          {/* AI判定結果カード */}
          {resultRule && resultMeta && (
            <section className="rounded-3xl border-2 border-emerald-500 bg-white p-4 shadow-md">
              <div className="mb-2 flex items-center justify-between">
                <span className="rounded-full bg-emerald-100 px-2.5 py-0.5 text-[10px] font-extrabold text-emerald-900">
                  44分別 No.{resultRule.id} ｜ {resultRule.majorCategory}
                </span>
                <span className="text-[11px] font-bold text-emerald-700">
                  AI信頼度 {resultMeta.confidence}%
                </span>
              </div>

              <h3 className="text-base font-black text-emerald-950">{resultRule.name}</h3>
              <p className="mt-1 rounded-2xl bg-amber-50 p-2.5 text-xs font-semibold text-amber-950">
                💡 {resultMeta.aiTip}
              </p>

              {/* 分別手順ステップ */}
              <div className="mt-3 space-y-1.5">
                <div className="text-[11px] font-extrabold text-emerald-900">出し方・前処理ステップ</div>
                {resultRule.steps.map((step, i) => (
                  <div
                    key={i}
                    className="flex items-center gap-2.5 rounded-xl border border-emerald-100 bg-emerald-50/40 px-3 py-2 text-xs font-medium text-emerald-950"
                  >
                    <StepIcon icon={step.icon} />
                    <span>{step.text}</span>
                  </div>
                ))}
              </div>

              {/* リボーン先プレビュー */}
              <div className="mt-3 rounded-xl bg-slate-50 px-3 py-2 text-[11px] text-slate-700">
                <span className="font-bold text-emerald-900">♻️ 資源の行く末：</span>
                {resultRule.rebornRoute}
              </div>

              {/* 餌獲得アクション */}
              <div className="mt-4 flex flex-col gap-2">
                <button
                  onClick={handleClaimFeed}
                  disabled={claimed}
                  className={`flex w-full items-center justify-center gap-1.5 rounded-2xl py-3 text-xs font-extrabold text-white shadow transition active:scale-[0.98] ${
                    claimed ? 'bg-emerald-400' : 'bg-[#2d6a4f] hover:bg-[#1b4332]'
                  }`}
                >
                  <CheckCircle className="h-4 w-4" />
                  {claimed
                    ? `「${FEED_META[resultRule.feedType].name}」を獲得済み！`
                    : `分別完了！「${FEED_META[resultRule.feedType].name}」＆待機EXP(+15)を獲得`}
                </button>
                {claimed && (
                  <button
                    onClick={() => onNavigate('home')}
                    className="flex w-full items-center justify-center gap-1 rounded-2xl border border-emerald-300 bg-emerald-50 py-2 text-xs font-bold text-emerald-900 hover:bg-emerald-100"
                  >
                    ホームでMyペットに餌をあげる
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                )}
              </div>
            </section>
          )}
        </>
      ) : (
        /* 44分別辞書モード */
        <div className="space-y-3">
          <div className="relative">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="品目名やキーワードで検索（例: インク、びん、電池）"
              className="w-full rounded-2xl border border-emerald-200 bg-white py-2.5 pl-10 pr-4 text-xs focus:border-emerald-500 focus:outline-none"
            />
          </div>

          <div className="no-scrollbar flex gap-1.5 overflow-x-auto pb-1">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setCategoryFilter(cat)}
                className={`shrink-0 rounded-full px-3 py-1 text-[11px] font-bold transition ${
                  categoryFilter === cat
                    ? 'bg-[#1b4332] text-white'
                    : 'border border-emerald-200 bg-white text-emerald-900'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="space-y-2">
            {filteredRules.map((rule) => (
              <div
                key={rule.id}
                className="rounded-2xl border border-emerald-100 bg-white p-3 shadow-xs"
              >
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <span className="mr-1.5 inline-block rounded-md bg-emerald-100 px-1.5 py-0.5 text-[10px] font-black text-emerald-900">
                      #{rule.id}
                    </span>
                    <span className="text-xs font-extrabold text-emerald-950">{rule.name}</span>
                  </div>
                  <span
                    className="shrink-0 rounded-full px-2 py-0.5 text-[9px] font-bold text-white"
                    style={{ backgroundColor: FEED_META[rule.feedType].color }}
                  >
                    {rule.feedName}
                  </span>
                </div>
                <p className="mt-1 text-[11px] text-slate-600">{rule.description}</p>
                <div className="mt-2 flex flex-wrap gap-1">
                  {rule.steps.map((s, idx) => (
                    <span
                      key={idx}
                      className="rounded-lg bg-emerald-50 px-2 py-0.5 text-[10px] font-medium text-emerald-900"
                    >
                      ・{s.text}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
