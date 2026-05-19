export const jpy = (n: number) => `¥${Math.round(n).toLocaleString("ja-JP")}`;
export const qty = (n: number, unit: "hour" | "month") =>
  unit === "hour" ? `${n.toFixed(2)} h` : `${n.toFixed(2)} 月`;
