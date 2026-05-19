"use client";

import { useMemo, useState } from "react";
import type { CompanyKind, RoleSlot, Simulation } from "@/lib/types";
import { companyKindLabels, indirectRateByKind } from "@/lib/types";
import { absorbInRole, simulate } from "@/lib/simulate";
import { RoleSlotRow } from "@/components/RoleSlotRow";
import { jpy } from "@/lib/format";

let idCounter = 0;
const nextId = () => `slot-${++idCounter}`;

const defaultRoles = (): RoleSlot[] => [
  {
    id: nextId(),
    label: "シニア研究員",
    kind: "hourly",
    basis: { type: "kenpoGrade", grade: 30, addHosei: true, bonus: "B" },
    allocation: 800,
  },
  {
    id: nextId(),
    label: "ジュニア研究員",
    kind: "hourly",
    basis: { type: "kenpoGrade", grade: 22, addHosei: true, bonus: "B" },
    allocation: 1000,
  },
  {
    id: nextId(),
    label: "補助員",
    kind: "assistant",
    basis: { type: "kenpoGrade", grade: 12, addHosei: false, bonus: "B" },
    allocation: 600,
  },
];

export default function Page() {
  const [sim, setSim] = useState<Simulation>(() => ({
    budget: 10_000_000,
    companyKind: "sme",
    indirectRateOverride: null,
    otherDirectExpenses: 500_000,
    roles: defaultRoles(),
  }));

  const result = useMemo(() => simulate(sim), [sim]);

  const ratio = sim.budget > 0 ? result.grandTotal / sim.budget : 0;
  const overBudget = result.remainder < 0;

  const setRole = (slot: RoleSlot) =>
    setSim((p) => ({ ...p, roles: p.roles.map((r) => (r.id === slot.id ? slot : r)) }));
  const removeRole = (id: string) =>
    setSim((p) => ({ ...p, roles: p.roles.filter((r) => r.id !== id) }));
  const addRole = () =>
    setSim((p) => ({
      ...p,
      roles: [
        ...p.roles,
        {
          id: nextId(),
          label: "新規ロール",
          kind: "hourly",
          basis: { type: "kenpoGrade", grade: 20, addHosei: true, bonus: "B" },
          allocation: 0,
        },
      ],
    }));

  return (
    <main className="max-w-6xl mx-auto p-6">
      <header className="mb-6">
        <h1 className="text-xl font-semibold tracking-tight">NEDO 体制シミュレーター</h1>
        <p className="text-xs text-stone-500 mt-1">
          発注金額が決まっているときに、ロール（健保等級×賞与×加算）と配分時間の組み合わせで体制を試算する。
          間接経費率は事業者種別から自動適用（マニュアル p.105）。
        </p>
      </header>

      {/* 上段: 予算・企業種別・その他直接費 */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <div className="bg-white border border-stone-200 rounded-lg p-4">
          <label className="text-xs text-stone-500">発注金額（税抜・契約上限）</label>
          <div className="flex items-baseline gap-1 mt-1">
            <span className="text-stone-400 text-lg">¥</span>
            <input
              type="number"
              value={sim.budget}
              onChange={(e) => setSim((p) => ({ ...p, budget: Number(e.target.value) }))}
              className="flex-1 text-xl font-semibold tabular-nums bg-transparent border-b border-stone-300 focus:outline-none focus:border-stone-700"
            />
          </div>
        </div>
        <div className="bg-white border border-stone-200 rounded-lg p-4">
          <label className="text-xs text-stone-500">事業者種別（マニュアル p.105）</label>
          <select
            value={sim.companyKind}
            onChange={(e) =>
              setSim((p) => ({
                ...p,
                companyKind: e.target.value as CompanyKind,
                indirectRateOverride: null,
              }))
            }
            className="mt-1 w-full px-2 py-1.5 border border-stone-300 rounded text-sm bg-white"
          >
            {(Object.entries(companyKindLabels) as [CompanyKind, string][]).map(([k, label]) => (
              <option key={k} value={k}>
                {label}（既定 {(indirectRateByKind[k] * 100).toFixed(0)}%）
              </option>
            ))}
          </select>
          <div className="mt-2 flex items-center gap-2 text-xs">
            <label className="text-stone-500">間接経費率</label>
            <input
              type="number"
              step={0.01}
              value={result.indirectRate}
              onChange={(e) =>
                setSim((p) => ({ ...p, indirectRateOverride: Number(e.target.value) }))
              }
              className="w-20 px-1 py-0.5 border border-stone-300 rounded text-right tabular-nums"
            />
            <span className="text-stone-500">
              ({(result.indirectRate * 100).toFixed(1)}%
              {sim.indirectRateOverride !== null ? " 手動" : ""})
            </span>
            {sim.indirectRateOverride !== null && (
              <button
                onClick={() => setSim((p) => ({ ...p, indirectRateOverride: null }))}
                className="text-xs text-stone-400 hover:text-stone-700 underline"
              >
                既定に戻す
              </button>
            )}
          </div>
        </div>
        <div className="bg-white border border-stone-200 rounded-lg p-4">
          <label className="text-xs text-stone-500">その他直接経費（物品費・旅費・外注費 等）</label>
          <div className="flex items-baseline gap-1 mt-1">
            <span className="text-stone-400 text-lg">¥</span>
            <input
              type="number"
              value={sim.otherDirectExpenses}
              onChange={(e) =>
                setSim((p) => ({ ...p, otherDirectExpenses: Number(e.target.value) }))
              }
              className="flex-1 text-xl font-semibold tabular-nums bg-transparent border-b border-stone-300 focus:outline-none focus:border-stone-700"
            />
          </div>
          <div className="text-xs text-stone-400 mt-1">大項目Ⅰ・Ⅲ等を合算した手入力値</div>
        </div>
      </section>

      {/* ロール表 */}
      <section className="bg-white border border-stone-200 rounded-lg overflow-hidden mb-6">
        <table className="w-full text-sm">
          <thead className="bg-stone-100 text-stone-600 text-xs">
            <tr>
              <th className="text-left px-2 py-2 font-normal w-44">ロール名</th>
              <th className="text-left px-2 py-2 font-normal w-28">区分</th>
              <th className="text-left px-2 py-2 font-normal w-28">単価算定</th>
              <th className="text-left px-2 py-2 font-normal">等級 / 賞与 / 加算</th>
              <th className="text-right px-2 py-2 font-normal w-24">単価</th>
              <th className="text-right px-2 py-2 font-normal w-32">配分</th>
              <th className="text-right px-2 py-2 font-normal w-32">小計</th>
              <th className="text-right px-2 py-2 font-normal w-28"></th>
            </tr>
          </thead>
          <tbody>
            {sim.roles.map((slot, i) => (
              <RoleSlotRow
                key={slot.id}
                slot={slot}
                compute={result.roles[i]!}
                onChange={setRole}
                onDelete={() => removeRole(slot.id)}
                onAbsorb={() => setSim((p) => absorbInRole(p, slot.id))}
                canAbsorb={Math.abs(result.remainder) > 0 && (result.roles[i]?.rate ?? 0) > 0}
              />
            ))}
          </tbody>
        </table>
        <div className="px-4 py-2 border-t border-stone-200 bg-stone-50">
          <button
            onClick={addRole}
            className="text-xs text-stone-600 border border-stone-300 rounded px-3 py-1 bg-white hover:bg-stone-100"
          >
            ＋ ロールを追加
          </button>
        </div>
      </section>

      {/* サマリー */}
      <section className="bg-white border border-stone-200 rounded-lg p-5">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
          <div>
            <div className="text-xs text-stone-500">労務費合計</div>
            <div className="text-lg font-semibold tabular-nums mt-1">{jpy(result.laborTotal)}</div>
          </div>
          <div>
            <div className="text-xs text-stone-500">直接経費（Ⅰ〜Ⅲ）</div>
            <div className="text-lg font-semibold tabular-nums mt-1">{jpy(result.directTotal)}</div>
            <div className="text-[10px] text-stone-400 mt-0.5">労務費 + その他</div>
          </div>
          <div>
            <div className="text-xs text-stone-500">
              間接経費（{(result.indirectRate * 100).toFixed(0)}%）
            </div>
            <div className="text-lg font-semibold tabular-nums mt-1">{jpy(result.indirectTotal)}</div>
          </div>
          <div>
            <div className="text-xs text-stone-500">合計</div>
            <div className="text-lg font-semibold tabular-nums mt-1">{jpy(result.grandTotal)}</div>
            <div className={`text-[10px] mt-0.5 ${overBudget ? "text-red-600" : "text-stone-400"}`}>
              発注額の {(ratio * 100).toFixed(1)}%
            </div>
          </div>
        </div>

        <div className="mt-5 pt-4 border-t border-stone-200 flex flex-wrap items-center justify-between gap-3">
          <div>
            <div className="text-xs text-stone-500">残額（発注金額 − 合計）</div>
            <div
              className={`text-2xl font-bold tabular-nums mt-1 ${
                overBudget ? "text-red-600" : result.remainder === 0 ? "text-stone-500" : "text-emerald-700"
              }`}
            >
              {jpy(result.remainder)}
            </div>
          </div>
          <div className="text-xs text-stone-500 max-w-md">
            行末の <span className="border border-emerald-300 text-emerald-700 rounded px-1.5">⇩ 充当</span>{" "}
            ボタンで、そのロールの配分に残額を吸収して合計を発注金額に揃えられます。
            {overBudget && <span className="block text-red-600 mt-1">超過しています。配分を減らすか、その他直接経費を見直してください。</span>}
          </div>
        </div>
      </section>

      <footer className="mt-10 pt-6 border-t border-stone-200 text-xs text-stone-500 space-y-1">
        <p>
          単価表: NEDO 委託業務事務処理マニュアル p.73（時間単価用）/ p.74（エフォート専従者用）2026年度改定版。
        </p>
        <p>
          間接経費率: マニュアル p.105 ⌜事業者の種別⌝（その他10% / 中小企業20% / 大学・国研等30% / 技術研究組合等10〜30%）。
        </p>
      </footer>
    </main>
  );
}
