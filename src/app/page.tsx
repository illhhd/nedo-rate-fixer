"use client";

import { useMemo, useState } from "react";
import type { EntryRow, FixStrategy, Researcher } from "@/lib/types";
import { recalcResearcher, type FixResult } from "@/lib/recalc";
import { ResearcherEditor } from "@/components/ResearcherEditor";
import { EntryTable } from "@/components/EntryTable";
import { jpy } from "@/lib/format";

// SSG/CSRでハイドレーションが揃うよう、初期データは決定的なIDを使う
let idCounter = 0;
const nextId = () => `id-${++idCounter}`;

const newResearcher = (): Researcher => ({
  id: nextId(),
  name: "新規研究員",
  kind: "hourly",
  basis: { type: "kenpoGrade", grade: 20, addHosei: true, bonus: "B" },
});

const seedEntries = (rid: string): EntryRow[] => [
  { id: nextId(), researcherId: rid, month: "2026-04", origRate: 5000, origQty: 100, origAmount: 500_000 },
  { id: nextId(), researcherId: rid, month: "2026-05", origRate: 5000, origQty: 120, origAmount: 600_000 },
  { id: nextId(), researcherId: rid, month: "2026-06", origRate: 5000, origQty: 80, origAmount: 400_000 },
];

type ResearcherState = { researcher: Researcher; entries: EntryRow[] };

export default function Page() {
  const [strategy, setStrategy] = useState<FixStrategy>("absorbInLast");
  const [vendorName, setVendorName] = useState("再委託先サンプル");
  const [items, setItems] = useState<ResearcherState[]>(() => {
    const r = newResearcher();
    r.name = "根戸太郎";
    r.basis = { type: "kenpoGrade", grade: 32, addHosei: true, bonus: "B" };
    return [{ researcher: r, entries: seedEntries(r.id) }];
  });

  const results: (FixResult | null)[] = useMemo(
    () =>
      items.map((it) => {
        try {
          return recalcResearcher(it.researcher, it.entries, strategy);
        } catch {
          return null;
        }
      }),
    [items, strategy],
  );

  const grandTotal = useMemo(() => results.reduce((s, r) => s + (r?.fixedTotal ?? 0), 0), [results]);

  return (
    <main className="max-w-5xl mx-auto p-6">
      <header className="mb-6">
        <h1 className="text-xl font-semibold tracking-tight">NEDO 労務費単価フィクサー</h1>
        <p className="text-xs text-stone-500 mt-1">
          NEDO事務処理マニュアル p.73 / p.74（2026年度改定版）に従い、再委託先の労務費明細を <strong>総額固定</strong> で正単価に揃え、稼働時間/エフォートを逆算します。
        </p>
      </header>

      <div className="bg-white border border-stone-200 rounded-lg p-4 mb-6 flex flex-wrap items-center gap-4">
        <label className="text-sm flex items-center gap-2">
          <span className="text-stone-600">再委託先</span>
          <input
            value={vendorName}
            onChange={(e) => setVendorName(e.target.value)}
            className="px-2 py-1 border border-stone-300 rounded text-sm w-56"
          />
        </label>
        <label className="text-sm flex items-center gap-2">
          <span className="text-stone-600">端数吸収方式</span>
          <select
            value={strategy}
            onChange={(e) => setStrategy(e.target.value as FixStrategy)}
            className="px-2 py-1 border border-stone-300 rounded text-sm"
          >
            <option value="absorbInLast">最終行で吸収（推奨・総額厳密一致）</option>
            <option value="perRowRound">各行で四捨五入（誤差出る可能性）</option>
            <option value="proRata">按分＋最終行で残差吸収</option>
          </select>
        </label>
        <div className="ml-auto text-sm">
          <span className="text-stone-500">修正後合計（全研究員）</span>{" "}
          <span className="font-semibold tabular-nums">{jpy(grandTotal)}</span>
        </div>
      </div>

      <div className="space-y-6">
        {items.map((it, i) => {
          const result = results[i] ?? null;
          return (
            <section key={it.researcher.id} className="space-y-3">
              <ResearcherEditor
                researcher={it.researcher}
                onChange={(r) =>
                  setItems((prev) => prev.map((p, idx) => (idx === i ? { ...p, researcher: r } : p)))
                }
                onDelete={() => setItems((prev) => prev.filter((_, idx) => idx !== i))}
              />
              <EntryTable
                entries={it.entries}
                result={result}
                onChange={(entries) =>
                  setItems((prev) => prev.map((p, idx) => (idx === i ? { ...p, entries } : p)))
                }
              />
              {result && (
                <div className="text-xs text-stone-500">
                  正単価: <strong className="tabular-nums">{jpy(result.rate)}</strong> /{" "}
                  {result.unit === "hour" ? "時間" : "月"} ・ 元合計{" "}
                  <span className="tabular-nums">{jpy(result.origTotal)}</span> ・ 修正後合計{" "}
                  <span className="tabular-nums">{jpy(result.fixedTotal)}</span>
                  {result.totalDelta !== 0 && (
                    <span className="text-amber-700"> ・ 差分 {jpy(result.totalDelta)}</span>
                  )}
                </div>
              )}
            </section>
          );
        })}
      </div>

      <div className="mt-6">
        <button
          onClick={() => {
            const r = newResearcher();
            setItems((prev) => [...prev, { researcher: r, entries: [] }]);
          }}
          className="text-sm px-3 py-1.5 bg-stone-900 text-white rounded hover:bg-stone-700"
        >
          ＋ 研究員を追加
        </button>
      </div>

      <footer className="mt-12 pt-6 border-t border-stone-200 text-xs text-stone-500 space-y-1">
        <p>
          単価表データは NEDO 委託業務事務処理マニュアル p.73（時間単価用）/ p.74（エフォート専従者用）の 2026年度改定版から転記。
          検査前に必ず原典と照合してください。
        </p>
        <p>
          今後の追加機能: Excel入出力 / 規定テンプレ配布 / 項目別明細表(FMT)書き出し / 単価決定YES-NOウィザード。
        </p>
      </footer>
    </main>
  );
}
