import { describe, expect, it } from "vitest";
import type { EntryRow, Researcher } from "./types";
import { recalcResearcher } from "./recalc";
import { lookupRate } from "./rateLookup";

const hourly32: Researcher = {
  id: "r1",
  name: "根戸太郎",
  kind: "hourly",
  // 等級32・B区分（賞与1〜3回）・法福費加算なし → p.78 例示: 5,360円/hr ではなく
  // 実際は B加算しない=4,620円/hr。ただし p.78 例は「加算あり=5,360」
  basis: { type: "kenpoGrade", grade: 32, addHosei: true, bonus: "B" },
};

const sample: EntryRow[] = [
  { id: "e1", researcherId: "r1", month: "2026-04", origRate: 5000, origQty: 100, origAmount: 500_000 },
  { id: "e2", researcherId: "r1", month: "2026-05", origRate: 5000, origQty: 120, origAmount: 600_000 },
  { id: "e3", researcherId: "r1", month: "2026-06", origRate: 5000, origQty: 80, origAmount: 400_000 },
];

describe("lookupRate", () => {
  it("等級32・B・加算ありは 5,360 円/hr", () => {
    expect(lookupRate("hourly", { type: "kenpoGrade", grade: 32, addHosei: true, bonus: "B" })).toBe(5360);
  });
  it("等級32・B・加算なしは 4,620 円/hr", () => {
    expect(lookupRate("hourly", { type: "kenpoGrade", grade: 32, addHosei: false, bonus: "B" })).toBe(4620);
  });
  it("月給範囲 560,000 円は等級27〜28相当（525,350〜605,150）の B加算なし", () => {
    // 560,000 は 525,350以上 565,250未満 → 等級27 → bNoHosei=3,380
    expect(lookupRate("hourly", { type: "monthlyRange", monthlySalary: 560000 })).toBe(3380);
  });
});

describe("recalcResearcher", () => {
  it("absorbInLast は総額を厳密に保つ", () => {
    const result = recalcResearcher(hourly32, sample, "absorbInLast");
    expect(result.rate).toBe(5360);
    expect(result.origTotal).toBe(1_500_000);
    expect(result.fixedTotal).toBe(1_500_000);
    expect(result.totalDelta).toBe(0);
  });
  it("perRowRound は丸め誤差が出うる", () => {
    const result = recalcResearcher(hourly32, sample, "perRowRound");
    // 500000/5360 = 93.28358... → 93.28
    expect(result.rows[0]!.fixedQty).toBe(93.28);
    expect(result.rows[0]!.fixedAmount).toBe(Math.floor(93.28 * 5360));
  });
  it("proRata は最終行で残差吸収して総額一致", () => {
    const result = recalcResearcher(hourly32, sample, "proRata");
    expect(result.fixedTotal).toBe(1_500_000);
  });
});
