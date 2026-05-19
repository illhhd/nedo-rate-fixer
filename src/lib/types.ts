// 研究員区分（マニュアル p.63「研究員の区分」）
export type ResearcherKind =
  | "hourly" // 時間単価適用者（□）
  | "effort" // エフォート専従者（◆）
  | "assistant" // 補助員
  | "student"; // 学生研究員（d）

// 賞与回数（マニュアル p.76）: A=賞与なし or 年4回以上 / B=賞与1〜3回
export type BonusBand = "A" | "B";

// 健保等級非適用者（月給範囲ルックアップ）の場合の月額（円）
// 健保等級適用者は grade を直接指定
export type RateBasis =
  | { type: "kenpoGrade"; grade: number; addHosei: boolean; bonus: BonusBand }
  // 健保等級非適用者: 月額から月給額範囲帯で時間単価をlookup（B区分・法福費加算なしを必ず適用、p.79）
  | { type: "monthlyRange"; monthlySalary: number }
  // 出向・派遣の契約額直接指定（時間単価 or 月単価）
  | { type: "contract"; unitRate: number; unit: "hour" | "month" };

export type Researcher = {
  id: string;
  name: string;
  kind: ResearcherKind;
  basis: RateBasis;
  /** エフォート専従者の専従期間（月数）。月単価×エフォートの逆算で使う */
  effortMonths?: number;
};

export type EntryRow = {
  id: string;
  researcherId: string;
  /** 計上月（YYYY-MM） */
  month: string;
  /** 元の単価（再委託先提出値） */
  origRate: number;
  /** 元の数量（時間単価適用者=時間、エフォート専従者=エフォート×月数の積） */
  origQty: number;
  /** 元の総額（rate × qty を四捨五入したもの。これを固定して再計算） */
  origAmount: number;
};

export type Vendor = {
  id: string;
  name: string;
  researchers: Researcher[];
  entries: EntryRow[];
};

export type FixStrategy =
  | "perRowRound" // 各行で qty を四捨五入。総額がわずかにズレる可能性
  | "absorbInLast" // 最後の行で qty を調整し総額を厳密一致（推奨デフォルト）
  | "proRata"; // 全行で按分・最後の行で残差吸収

// ─── 体制シミュレーター（フォワード型）─────────────────────────
// 発注金額 → 直接経費(労務費+他)＋間接経費 で逆算する

/** 事業者種別と既定の間接経費率（マニュアル p.105）*/
export type CompanyKind = "other" | "sme" | "academic" | "consortium";

export const indirectRateByKind: Record<CompanyKind, number> = {
  other: 0.10, // 一般企業（大企業など）
  sme: 0.20, // 中小企業
  academic: 0.30, // 大学・国研等
  consortium: 0.20, // 技術研究組合等（構成比率で10〜30、既定20）
};

export const companyKindLabels: Record<CompanyKind, string> = {
  other: "その他（一般企業）",
  sme: "中小企業",
  academic: "大学・国研等",
  consortium: "技術研究組合等",
};

/** 体制ロール: 名前付きの研究員枠 + 配分（時間 or 月数）*/
export type RoleSlot = {
  id: string;
  label: string; // "シニア研究員" "PMO" 等
  kind: ResearcherKind;
  basis: RateBasis;
  /** 時間単価系=時間、エフォート専従者=月数 */
  allocation: number;
};

export type Simulation = {
  budget: number;
  companyKind: CompanyKind;
  /** 既定率を上書きしたい場合に使う（consortium 等）。null なら既定 */
  indirectRateOverride: number | null;
  /** その他直接経費（物品費・旅費・その他をまとめて手入力） */
  otherDirectExpenses: number;
  roles: RoleSlot[];
};
