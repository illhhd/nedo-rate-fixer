import type { EntryRow, FixStrategy, Researcher } from "./types";
import { lookupRate, unitFor } from "./rateLookup";

export type FixedRow = {
  origin: EntryRow;
  fixedRate: number; // 正しい単価
  fixedQty: number; // 再計算後の数量（時間 or エフォート月）
  fixedAmount: number; // fixedRate × fixedQty の丸め
  delta: number; // origAmount - fixedAmount（残差・最終行吸収の対象）
};

export type FixResult = {
  researcher: Researcher;
  unit: "hour" | "month";
  rate: number;
  rows: FixedRow[];
  origTotal: number;
  fixedTotal: number;
  totalDelta: number; // origTotal - fixedTotal
};

// 数量の小数桁数（時間=2桁、エフォート月=2桁を既定）
const QTY_DECIMALS = 2;

const roundTo = (n: number, d: number) => {
  const f = 10 ** d;
  return Math.round(n * f) / f;
};

const yenFloor = (n: number) => Math.floor(n);

/**
 * 総額固定で「正単価 × 数量」になるように数量を逆算する。
 *
 * - perRowRound: 各行で qty = round(amount / rate, 2)、合計はズレる可能性
 * - absorbInLast: 各行で qty を計算し、最後の行で残差を吸収して総額を厳密一致
 * - proRata: 各行を total に対する比率で按分し、最後の行で残差吸収
 *
 * 金額の丸めは小数切り捨て（円未満切捨て）を採用。NEDO 慣例に合わせる。
 */
export function recalcResearcher(
  researcher: Researcher,
  entries: EntryRow[],
  strategy: FixStrategy = "absorbInLast",
): FixResult {
  const unit = unitFor(researcher.kind);
  const rate = lookupRate(researcher.kind, researcher.basis);

  const origTotal = entries.reduce((s, e) => s + e.origAmount, 0);

  let rows: FixedRow[] = [];

  if (strategy === "perRowRound") {
    rows = entries.map((e) => {
      const qty = roundTo(e.origAmount / rate, QTY_DECIMALS);
      const amount = yenFloor(qty * rate);
      return { origin: e, fixedRate: rate, fixedQty: qty, fixedAmount: amount, delta: e.origAmount - amount };
    });
  } else if (strategy === "absorbInLast") {
    rows = entries.map((e, i) => {
      const isLast = i === entries.length - 1;
      const qty = isLast ? 0 : roundTo(e.origAmount / rate, QTY_DECIMALS);
      const amount = yenFloor(qty * rate);
      return { origin: e, fixedRate: rate, fixedQty: qty, fixedAmount: amount, delta: e.origAmount - amount };
    });
    if (rows.length > 0) {
      const sumExceptLast = rows.slice(0, -1).reduce((s, r) => s + r.fixedAmount, 0);
      const lastTargetAmount = origTotal - sumExceptLast;
      const lastQty = roundTo(lastTargetAmount / rate, QTY_DECIMALS);
      // qty 丸め誤差で金額が完全一致しないケースは fixedAmount に lastTargetAmount を入れる
      const lastIdx = rows.length - 1;
      const last = rows[lastIdx]!;
      rows[lastIdx] = {
        ...last,
        fixedQty: lastQty,
        fixedAmount: lastTargetAmount,
        delta: last.origin.origAmount - lastTargetAmount,
      };
    }
  } else {
    // proRata: origAmount の比率で総時間を按分し、最後の行で残差吸収
    const totalQtyFloat = origTotal / rate;
    let allocatedQty = 0;
    let allocatedAmount = 0;
    rows = entries.map((e, i) => {
      const isLast = i === entries.length - 1;
      if (isLast) {
        const qty = roundTo(totalQtyFloat - allocatedQty, QTY_DECIMALS);
        const amount = origTotal - allocatedAmount;
        return { origin: e, fixedRate: rate, fixedQty: qty, fixedAmount: amount, delta: e.origAmount - amount };
      }
      const ratio = e.origAmount / origTotal;
      const qty = roundTo(totalQtyFloat * ratio, QTY_DECIMALS);
      const amount = yenFloor(qty * rate);
      allocatedQty += qty;
      allocatedAmount += amount;
      return { origin: e, fixedRate: rate, fixedQty: qty, fixedAmount: amount, delta: e.origAmount - amount };
    });
  }

  const fixedTotal = rows.reduce((s, r) => s + r.fixedAmount, 0);

  return {
    researcher,
    unit,
    rate,
    rows,
    origTotal,
    fixedTotal,
    totalDelta: origTotal - fixedTotal,
  };
}
