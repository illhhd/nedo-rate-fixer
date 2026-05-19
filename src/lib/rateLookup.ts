import { hourlyRates2026, type HourlyRateRow } from "@/data/rates-2026-hourly";
import { monthlyRates2026, type MonthlyRateRow } from "@/data/rates-2026-monthly";
import type { RateBasis, ResearcherKind } from "./types";

const hourlyByGrade = new Map<number, HourlyRateRow>(hourlyRates2026.map((r) => [r.grade, r]));
const monthlyByGrade = new Map<number, MonthlyRateRow>(monthlyRates2026.map((r) => [r.grade, r]));

export type RateUnit = "hour" | "month";

/** 研究員区分から、NEDO への請求単位を返す */
export function unitFor(kind: ResearcherKind): RateUnit {
  switch (kind) {
    case "hourly":
    case "assistant":
    case "student":
      return "hour";
    case "effort":
      return "month";
  }
}

/** 単価ルックアップ。研究員属性から「NEDOが規定する正しい単価」を返す。 */
export function lookupRate(kind: ResearcherKind, basis: RateBasis): number {
  const unit = unitFor(kind);

  if (basis.type === "contract") {
    if (basis.unit !== unit) {
      throw new Error(`contract unit mismatch: expected ${unit}, got ${basis.unit}`);
    }
    return basis.unitRate;
  }

  if (basis.type === "monthlyRange") {
    // 健保等級非適用者は B 区分・法福費加算なしを適用（マニュアル p.79）
    const row = hourlyRates2026.find(
      (r) => basis.monthlySalary >= r.monthlyMin && (r.monthlyMax === null || basis.monthlySalary < r.monthlyMax),
    );
    if (!row) throw new Error(`月給範囲に該当する行が見つかりません: ¥${basis.monthlySalary}`);
    if (unit === "hour") return row.bNoHosei;
    // エフォート専従者の月単価相当（健保等級非適用者は月額そのものを単価とする）
    // 表外仕様：実額をそのまま使用するため、ここでは monthlyRange は時間単価適用者向けと割り切る
    throw new Error("エフォート専従者は monthlyRange を使えません。kenpoGrade か contract を選択してください。");
  }

  // kenpoGrade
  const { grade, addHosei, bonus } = basis;
  if (unit === "hour") {
    const row = hourlyByGrade.get(grade);
    if (!row) throw new Error(`等級 ${grade} が時間単価表に見つかりません`);
    if (bonus === "A") return addHosei ? row.aHosei : row.aNoHosei;
    return addHosei ? row.bHosei : row.bNoHosei;
  }
  const mrow = monthlyByGrade.get(grade);
  if (!mrow) throw new Error(`等級 ${grade} が月額単価表に見つかりません`);
  if (bonus === "A") return addHosei ? mrow.aHosei : mrow.aNoHosei;
  return addHosei ? mrow.bHosei : mrow.bNoHosei;
}
