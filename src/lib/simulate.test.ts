import { describe, expect, it } from "vitest";
import type { Simulation } from "./types";
import { absorbInRole, simulate } from "./simulate";

const baseSim: Simulation = {
  budget: 10_000_000,
  companyKind: "sme", // 20%
  indirectRateOverride: null,
  otherDirectExpenses: 1_000_000,
  roles: [
    {
      id: "r1",
      label: "シニア",
      kind: "hourly",
      basis: { type: "kenpoGrade", grade: 30, addHosei: true, bonus: "B" }, // 4,780円/hr
      allocation: 800,
    },
    {
      id: "r2",
      label: "ジュニア",
      kind: "hourly",
      basis: { type: "kenpoGrade", grade: 20, addHosei: true, bonus: "B" }, // 2,470円/hr
      allocation: 600,
    },
  ],
};

describe("simulate", () => {
  it("合計 = (労務費 + その他) × (1 + 間接率)", () => {
    const r = simulate(baseSim);
    // シニア: 4780 × 800 = 3,824,000
    // ジュニア: 2470 × 600 = 1,482,000
    expect(r.roles[0]!.rate).toBe(4780);
    expect(r.roles[1]!.rate).toBe(2470);
    expect(r.laborTotal).toBe(3_824_000 + 1_482_000);
    expect(r.directTotal).toBe(3_824_000 + 1_482_000 + 1_000_000);
    expect(r.indirectRate).toBe(0.20);
    expect(r.indirectTotal).toBe(Math.floor(r.directTotal * 0.20));
    expect(r.grandTotal).toBe(r.directTotal + r.indirectTotal);
  });

  it("企業種別変更で間接率が切り替わる", () => {
    const big = simulate({ ...baseSim, companyKind: "other" });
    expect(big.indirectRate).toBe(0.10);
    const aca = simulate({ ...baseSim, companyKind: "academic" });
    expect(aca.indirectRate).toBe(0.30);
  });

  it("override が既定より優先される", () => {
    const r = simulate({ ...baseSim, indirectRateOverride: 0.15 });
    expect(r.indirectRate).toBe(0.15);
  });
});

describe("absorbInRole", () => {
  it("残額をシニアに充当すると合計が発注額にほぼ一致する", () => {
    const before = simulate(baseSim);
    expect(before.remainder).not.toBe(0);
    const after = simulate(absorbInRole(baseSim, "r1"));
    // 配分が小数2桁で丸めるため ±数十円の誤差を許容
    expect(Math.abs(after.remainder)).toBeLessThan(100);
  });

  it("超過分のマイナス残額もシニアから減らす形で吸収できる", () => {
    const tight = { ...baseSim, budget: 6_000_000 };
    const before = simulate(tight);
    expect(before.remainder).toBeLessThan(0);
    const after = simulate(absorbInRole(tight, "r1"));
    expect(Math.abs(after.remainder)).toBeLessThan(100);
  });
});
