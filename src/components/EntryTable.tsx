"use client";

import type { EntryRow } from "@/lib/types";
import type { FixResult } from "@/lib/recalc";
import { jpy, qty } from "@/lib/format";

type Props = {
  entries: EntryRow[];
  result: FixResult | null;
  onChange: (entries: EntryRow[]) => void;
};

export function EntryTable({ entries, result, onChange }: Props) {
  const update = (i: number, patch: Partial<EntryRow>) =>
    onChange(entries.map((e, idx) => (idx === i ? { ...e, ...patch } : e)));

  const add = () =>
    onChange([
      ...entries,
      {
        id: `e-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
        researcherId: entries[0]?.researcherId ?? "",
        month: "",
        origRate: 0,
        origQty: 0,
        origAmount: 0,
      },
    ]);

  const remove = (i: number) => onChange(entries.filter((_, idx) => idx !== i));

  const unit = result?.unit ?? "hour";

  return (
    <div className="overflow-x-auto">
      <table className="w-full text-sm">
        <thead className="bg-stone-100 text-stone-600">
          <tr>
            <th className="text-left px-2 py-1.5 font-normal">月</th>
            <th className="text-right px-2 py-1.5 font-normal">元単価</th>
            <th className="text-right px-2 py-1.5 font-normal">元数量</th>
            <th className="text-right px-2 py-1.5 font-normal">元総額</th>
            <th className="text-right px-2 py-1.5 font-normal bg-emerald-50">正単価</th>
            <th className="text-right px-2 py-1.5 font-normal bg-emerald-50">修正後数量</th>
            <th className="text-right px-2 py-1.5 font-normal bg-emerald-50">修正後総額</th>
            <th className="px-2 py-1.5"></th>
          </tr>
        </thead>
        <tbody>
          {entries.map((e, i) => {
            const fix = result?.rows[i];
            return (
              <tr key={e.id} className="border-t border-stone-200">
                <td className="px-2 py-1">
                  <input
                    type="month"
                    value={e.month}
                    onChange={(ev) => update(i, { month: ev.target.value })}
                    className="w-32 px-1 py-0.5 border border-stone-300 rounded text-xs"
                  />
                </td>
                <td className="px-2 py-1 text-right">
                  <input
                    type="number"
                    value={e.origRate || ""}
                    onChange={(ev) => update(i, { origRate: Number(ev.target.value) })}
                    className="w-24 px-1 py-0.5 border border-stone-300 rounded text-right text-xs"
                  />
                </td>
                <td className="px-2 py-1 text-right">
                  <input
                    type="number"
                    step={0.01}
                    value={e.origQty || ""}
                    onChange={(ev) =>
                      update(i, { origQty: Number(ev.target.value), origAmount: Math.round(Number(ev.target.value) * e.origRate) })
                    }
                    className="w-20 px-1 py-0.5 border border-stone-300 rounded text-right text-xs"
                  />
                </td>
                <td className="px-2 py-1 text-right">
                  <input
                    type="number"
                    value={e.origAmount || ""}
                    onChange={(ev) => update(i, { origAmount: Number(ev.target.value) })}
                    className="w-28 px-1 py-0.5 border border-stone-300 rounded text-right text-xs"
                  />
                </td>
                <td className="px-2 py-1 text-right bg-emerald-50/60 text-emerald-900 tabular-nums">
                  {fix ? jpy(fix.fixedRate) : "—"}
                </td>
                <td className="px-2 py-1 text-right bg-emerald-50/60 text-emerald-900 tabular-nums">
                  {fix ? qty(fix.fixedQty, unit) : "—"}
                </td>
                <td className="px-2 py-1 text-right bg-emerald-50/60 text-emerald-900 tabular-nums">
                  {fix ? jpy(fix.fixedAmount) : "—"}
                </td>
                <td className="px-2 py-1 text-right">
                  <button
                    onClick={() => remove(i)}
                    className="text-xs text-stone-400 hover:text-red-500"
                    aria-label="行を削除"
                  >
                    ×
                  </button>
                </td>
              </tr>
            );
          })}
          {result && (
            <tr className="border-t-2 border-stone-300 bg-stone-50 font-medium">
              <td colSpan={3} className="px-2 py-1.5 text-right text-stone-500">
                合計
              </td>
              <td className="px-2 py-1.5 text-right tabular-nums">{jpy(result.origTotal)}</td>
              <td className="px-2 py-1.5 text-right bg-emerald-50/60"></td>
              <td className="px-2 py-1.5 text-right bg-emerald-50/60"></td>
              <td className="px-2 py-1.5 text-right bg-emerald-50/60 tabular-nums">{jpy(result.fixedTotal)}</td>
              <td></td>
            </tr>
          )}
        </tbody>
      </table>
      <div className="mt-2 flex items-center justify-between">
        <button onClick={add} className="text-xs text-stone-600 border border-stone-300 rounded px-2 py-1 hover:bg-stone-100">
          ＋ 行を追加
        </button>
        {result && result.totalDelta !== 0 && (
          <div className="text-xs text-amber-700">
            合計差分: {jpy(result.totalDelta)}（perRowRoundでは丸めにより発生しえます）
          </div>
        )}
      </div>
    </div>
  );
}
