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
