import { lookupRate, unitFor } from "./rateLookup";
import { indirectRateByKind, type RoleSlot, type Simulation } from "./types";

export type RoleCompute = {
  slot: RoleSlot;
  unit: "hour" | "month";
  rate: number;
  subtotal: number;
  error?: string;
};

export type SimulationResult = {
  roles: RoleCompute[];
  laborTotal: number;
  directTotal: number; // 労務費 + その他直接経費（= 大項目Ⅰ〜Ⅲ相当）
  indirectRate: number;
  indirectTotal: number; // 間接経費
  grandTotal: number;
  remainder: number; // budget − grandTotal（プラスなら余裕、マイナスなら超過）
};

const yenFloor = (n: number) => Math.floor(n);

export function computeRole(slot: RoleSlot): RoleCompute {
  try {
    const rate = lookupRate(slot.kind, slot.basis);
    const unit = unitFor(slot.kind);
    const subtotal = yenFloor(rate * slot.allocation);
    return { slot, unit, rate, subtotal };
  } catch (e) {
    return {
      slot,
      unit: unitFor(slot.kind),
      rate: 0,
      subtotal: 0,
      error: e instanceof Error ? e.message : String(e),
    };
  }
}

export function getIndirectRate(sim: Simulation): number {
  return sim.indirectRateOverride ?? indirectRateByKind[sim.companyKind];
}

export function simulate(sim: Simulation): SimulationResult {
  const roles = sim.roles.map(computeRole);
  const laborTotal = roles.reduce((s, r) => s + r.subtotal, 0);
  const directTotal = laborTotal + sim.otherDirectExpenses;
  const indirectRate = getIndirectRate(sim);
  const indirectTotal = Math.floor(directTotal * indirectRate);
  const grandTotal = directTotal + indirectTotal;
  const remainder = sim.budget - grandTotal;
  return { roles, laborTotal, directTotal, indirectRate, indirectTotal, grandTotal, remainder };
}

/**
 * 残額を指定ロールの配分に吸収する。
 *
 * 合計 = (労務費 + その他) × (1 + r)  なので、
 * 労務費を Δ 増やすと 合計は Δ × (1 + r) 増える。
 * よって 配分追加 = (remainder / (1 + r)) / rate。
 * 結果として grand_total が budget と一致するように丸める。
 */
export function absorbInRole(sim: Simulation, roleId: string): Simulation {
  const result = simulate(sim);
  const idx = sim.roles.findIndex((r) => r.id === roleId);
  if (idx < 0) return sim;
  const role = result.roles[idx];
  if (!role || role.rate <= 0) return sim;

  const r = result.indirectRate;
  const laborAdjustment = result.remainder / (1 + r);
  // この役の subtotal を laborAdjustment ぶん増減 → 合計を発注額に揃える
  const newSubtotal = Math.max(0, role.subtotal + laborAdjustment);
  const newAllocation = Math.max(0, Math.round((newSubtotal / role.rate) * 100) / 100);

  const newRoles = sim.roles.map((rs, i) => (i === idx ? { ...rs, allocation: newAllocation } : rs));
  return { ...sim, roles: newRoles };
}
