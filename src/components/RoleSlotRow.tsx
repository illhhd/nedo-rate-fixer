"use client";

import type { RateBasis, ResearcherKind, RoleSlot } from "@/lib/types";
import { unitFor } from "@/lib/rateLookup";
import type { RoleCompute } from "@/lib/simulate";
import { jpy } from "@/lib/format";

type Props = {
  slot: RoleSlot;
  compute: RoleCompute;
  onChange: (slot: RoleSlot) => void;
  onDelete: () => void;
  onAbsorb: () => void;
  canAbsorb: boolean;
};

const kindLabels: Record<ResearcherKind, string> = {
  hourly: "□ 時間単価",
  effort: "◆ エフォート",
  assistant: "補助員",
  student: "d 学生",
};

export function RoleSlotRow({ slot, compute, onChange, onDelete, onAbsorb, canAbsorb }: Props) {
  const unit = unitFor(slot.kind);
  const setKind = (kind: ResearcherKind) => {
    const nextBasis: RateBasis = { type: "kenpoGrade", grade: 20, addHosei: true, bonus: "B" };
    onChange({ ...slot, kind, basis: nextBasis });
  };

  const basis = slot.basis;

  return (
    <tr className="border-t border-stone-200 hover:bg-stone-50/60">
      <td className="px-2 py-2">
        <input
          value={slot.label}
          onChange={(e) => onChange({ ...slot, label: e.target.value })}
          placeholder="ロール名"
          className="w-full px-2 py-1 border border-stone-300 rounded text-sm"
        />
      </td>
      <td className="px-2 py-2">
        <select
          value={slot.kind}
          onChange={(e) => setKind(e.target.value as ResearcherKind)}
          className="w-full px-1 py-1 border border-stone-300 rounded text-xs"
        >
          {Object.entries(kindLabels).map(([k, label]) => (
            <option key={k} value={k}>
              {label}
            </option>
          ))}
        </select>
      </td>
      <td className="px-2 py-2">
        <select
          value={basis.type}
          onChange={(e) => {
            const t = e.target.value as RateBasis["type"];
            const next: RateBasis =
              t === "kenpoGrade"
                ? { type: "kenpoGrade", grade: 20, addHosei: true, bonus: "B" }
                : t === "monthlyRange"
                  ? { type: "monthlyRange", monthlySalary: 300000 }
                  : { type: "contract", unitRate: 0, unit };
            onChange({ ...slot, basis: next });
          }}
          className="w-full px-1 py-1 border border-stone-300 rounded text-xs"
        >
          <option value="kenpoGrade">健保等級</option>
          <option value="monthlyRange">月給範囲</option>
          <option value="contract">契約単価</option>
        </select>
      </td>
      <td className="px-2 py-2">
        {basis.type === "kenpoGrade" && (
          <div className="flex items-center gap-1">
            <input
              type="number"
              min={1}
              max={50}
              value={basis.grade}
              onChange={(e) => onChange({ ...slot, basis: { ...basis, grade: Number(e.target.value) } })}
              className="w-14 px-1 py-1 border border-stone-300 rounded text-sm text-center"
            />
            <select
              value={basis.bonus}
              onChange={(e) =>
                onChange({ ...slot, basis: { ...basis, bonus: e.target.value as "A" | "B" } })
              }
              className="px-1 py-1 border border-stone-300 rounded text-xs"
              title="A: 賞与なし or 年4回以上 / B: 1〜3回"
            >
              <option value="A">A</option>
              <option value="B">B</option>
            </select>
            <label className="flex items-center gap-1 text-xs text-stone-600" title="法定福利費 加算">
              <input
                type="checkbox"
                checked={basis.addHosei}
                onChange={(e) =>
                  onChange({ ...slot, basis: { ...basis, addHosei: e.target.checked } })
                }
              />
              法福
            </label>
          </div>
        )}
        {basis.type === "monthlyRange" && (
          <input
            type="number"
            value={basis.monthlySalary}
            onChange={(e) =>
              onChange({ ...slot, basis: { ...basis, monthlySalary: Number(e.target.value) } })
            }
            className="w-32 px-1 py-1 border border-stone-300 rounded text-sm text-right"
            title="月給額（円）"
          />
        )}
        {basis.type === "contract" && (
          <input
            type="number"
            value={basis.unitRate}
            onChange={(e) =>
              onChange({ ...slot, basis: { ...basis, unitRate: Number(e.target.value) } })
            }
            className="w-28 px-1 py-1 border border-stone-300 rounded text-sm text-right"
            title="契約単価"
          />
        )}
      </td>
      <td className="px-2 py-2 text-right tabular-nums text-sm">
        {compute.error ? <span className="text-red-600 text-xs">{compute.error}</span> : jpy(compute.rate)}
      </td>
      <td className="px-2 py-2">
        <div className="flex items-center justify-end gap-1">
          <input
            type="number"
            step={0.01}
            min={0}
            value={slot.allocation}
            onChange={(e) => onChange({ ...slot, allocation: Number(e.target.value) })}
            className="w-24 px-1 py-1 border border-stone-300 rounded text-sm text-right tabular-nums"
          />
          <span className="text-xs text-stone-500 w-4">{unit === "hour" ? "h" : "月"}</span>
        </div>
      </td>
      <td className="px-2 py-2 text-right tabular-nums font-medium text-sm">{jpy(compute.subtotal)}</td>
      <td className="px-2 py-2 text-right">
        <button
          onClick={onAbsorb}
          disabled={!canAbsorb}
          className="text-xs px-2 py-1 rounded border border-emerald-300 text-emerald-700 hover:bg-emerald-50 disabled:opacity-30 disabled:cursor-not-allowed"
          title="残額をこのロールの配分に吸収して、合計を発注額に揃える"
        >
          ⇩ 充当
        </button>
        <button
          onClick={onDelete}
          className="ml-1 text-xs text-stone-400 hover:text-red-500 px-1"
          aria-label="削除"
        >
          ×
        </button>
      </td>
    </tr>
  );
}
