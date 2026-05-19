"use client";

import type { RateBasis, Researcher, ResearcherKind } from "@/lib/types";
import { unitFor } from "@/lib/rateLookup";

type Props = {
  researcher: Researcher;
  onChange: (r: Researcher) => void;
  onDelete: () => void;
};

const kindLabels: Record<ResearcherKind, string> = {
  hourly: "時間単価適用者（□）",
  effort: "エフォート専従者（◆）",
  assistant: "補助員",
  student: "学生研究員（d）",
};

export function ResearcherEditor({ researcher, onChange, onDelete }: Props) {
  const unit = unitFor(researcher.kind);
  const basis = researcher.basis;

  const setKind = (kind: ResearcherKind) => {
    // 区分変更時は basis を妥当な初期値に戻す
    const nextBasis: RateBasis =
      kind === "effort"
        ? { type: "kenpoGrade", grade: 20, addHosei: true, bonus: "B" }
        : { type: "kenpoGrade", grade: 20, addHosei: true, bonus: "B" };
    onChange({ ...researcher, kind, basis: nextBasis });
  };

  return (
    <div className="border border-stone-200 rounded-lg p-4 bg-white space-y-3">
      <div className="flex items-center gap-2">
        <input
          type="text"
          value={researcher.name}
          onChange={(e) => onChange({ ...researcher, name: e.target.value })}
          placeholder="研究員名"
          className="flex-1 px-3 py-1.5 border border-stone-300 rounded text-sm"
        />
        <select
          value={researcher.kind}
          onChange={(e) => setKind(e.target.value as ResearcherKind)}
          className="px-2 py-1.5 border border-stone-300 rounded text-sm"
        >
          {Object.entries(kindLabels).map(([k, label]) => (
            <option key={k} value={k}>
              {label}
            </option>
          ))}
        </select>
        <button
          onClick={onDelete}
          className="text-xs text-stone-500 hover:text-red-600 px-2 py-1"
          aria-label="研究員を削除"
        >
          削除
        </button>
      </div>

      <div className="flex items-center gap-2 text-sm">
        <label className="text-stone-600">単価算定方式</label>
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
            onChange({ ...researcher, basis: next });
          }}
          className="px-2 py-1 border border-stone-300 rounded"
        >
          <option value="kenpoGrade">健保等級</option>
          <option value="monthlyRange">月給範囲（健保等級非適用）</option>
          <option value="contract">契約単価（出向・派遣）</option>
        </select>
      </div>

      {basis.type === "kenpoGrade" && (
        <div className="grid grid-cols-3 gap-2 text-sm">
          <label className="flex items-center gap-2">
            <span className="text-stone-600 w-12">等級</span>
            <input
              type="number"
              min={1}
              max={50}
              value={basis.grade}
              onChange={(e) => onChange({ ...researcher, basis: { ...basis, grade: Number(e.target.value) } })}
              className="w-full px-2 py-1 border border-stone-300 rounded"
            />
          </label>
          <label className="flex items-center gap-2">
            <span className="text-stone-600 w-12">賞与</span>
            <select
              value={basis.bonus}
              onChange={(e) => onChange({ ...researcher, basis: { ...basis, bonus: e.target.value as "A" | "B" } })}
              className="w-full px-2 py-1 border border-stone-300 rounded"
            >
              <option value="A">A: なし/年4回以上</option>
              <option value="B">B: 1〜3回</option>
            </select>
          </label>
          <label className="flex items-center gap-2">
            <input
              type="checkbox"
              checked={basis.addHosei}
              onChange={(e) => onChange({ ...researcher, basis: { ...basis, addHosei: e.target.checked } })}
            />
            <span className="text-stone-600">法定福利費 加算</span>
          </label>
        </div>
      )}

      {basis.type === "monthlyRange" && (
        <label className="flex items-center gap-2 text-sm">
          <span className="text-stone-600 w-24">月給額</span>
          <input
            type="number"
            value={basis.monthlySalary}
            onChange={(e) =>
              onChange({ ...researcher, basis: { ...basis, monthlySalary: Number(e.target.value) } })
            }
            className="w-40 px-2 py-1 border border-stone-300 rounded"
          />
          <span className="text-stone-500 text-xs">円（B区分・法福費加算なしを自動適用 / p.79）</span>
        </label>
      )}

      {basis.type === "contract" && (
        <div className="grid grid-cols-2 gap-2 text-sm">
          <label className="flex items-center gap-2">
            <span className="text-stone-600 w-20">契約単価</span>
            <input
              type="number"
              value={basis.unitRate}
              onChange={(e) =>
                onChange({ ...researcher, basis: { ...basis, unitRate: Number(e.target.value) } })
              }
              className="flex-1 px-2 py-1 border border-stone-300 rounded"
            />
          </label>
          <label className="flex items-center gap-2">
            <span className="text-stone-600 w-12">単位</span>
            <select
              value={basis.unit}
              onChange={(e) =>
                onChange({ ...researcher, basis: { ...basis, unit: e.target.value as "hour" | "month" } })
              }
              className="flex-1 px-2 py-1 border border-stone-300 rounded"
            >
              <option value="hour">時間単価</option>
              <option value="month">月単価</option>
            </select>
          </label>
        </div>
      )}

      {researcher.kind === "effort" && (
        <label className="flex items-center gap-2 text-sm">
          <span className="text-stone-600 w-24">専従月数</span>
          <input
            type="number"
            min={0}
            max={24}
            step={1}
            value={researcher.effortMonths ?? 12}
            onChange={(e) => onChange({ ...researcher, effortMonths: Number(e.target.value) })}
            className="w-24 px-2 py-1 border border-stone-300 rounded"
          />
          <span className="text-stone-500 text-xs">月</span>
        </label>
      )}
    </div>
  );
}
