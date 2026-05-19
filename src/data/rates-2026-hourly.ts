// NEDO 委託業務事務処理マニュアル p.73「労務費単価一覧表（時間単価用）」2026年度改定版
// 単位: 円/hr（A・B列）、円（月給額範囲）
// PDF から手入力で転記。検査前に再委託先と原典で必ず照合すること。
// A: 賞与なし or 年4回以上 / B: 賞与1〜3回 / hoshiKa = 法定福利費を加算、hoshiNoKa = 加算しない

export type HourlyRateRow = {
  grade: number;
  /** A・賞与なし or 年4回以上、法定福利費 加算 */
  aHosei: number;
  /** A・賞与なし or 年4回以上、法定福利費 加算しない */
  aNoHosei: number;
  /** B・賞与1〜3回、法定福利費 加算 */
  bHosei: number;
  /** B・賞与1〜3回、法定福利費 加算しない */
  bNoHosei: number;
  /** 月給額範囲（健保等級非適用者用ルックアップ）以上 */
  monthlyMin: number;
  /** 月給額範囲 未満（null は上限なし） */
  monthlyMax: number | null;
};

export const hourlyRates2026: HourlyRateRow[] = [
  { grade: 1,  aHosei: 430,   aNoHosei: 360,   bHosei: 560,    bNoHosei: 470,    monthlyMin: 0,         monthlyMax: 83790 },
  { grade: 2,  aHosei: 490,   aNoHosei: 420,   bHosei: 650,    bNoHosei: 560,    monthlyMin: 83790,     monthlyMax: 97090 },
  { grade: 3,  aHosei: 560,   aNoHosei: 480,   bHosei: 740,    bNoHosei: 640,    monthlyMin: 97090,     monthlyMax: 110390 },
  { grade: 4,  aHosei: 620,   aNoHosei: 540,   bHosei: 820,    bNoHosei: 720,    monthlyMin: 110390,    monthlyMax: 123690 },
  { grade: 5,  aHosei: 690,   aNoHosei: 600,   bHosei: 920,    bNoHosei: 810,    monthlyMin: 123690,    monthlyMax: 134330 },
  { grade: 6,  aHosei: 740,   aNoHosei: 640,   bHosei: 980,    bNoHosei: 850,    monthlyMin: 134330,    monthlyMax: 142310 },
  { grade: 7,  aHosei: 780,   aNoHosei: 680,   bHosei: 1040,   bNoHosei: 900,    monthlyMin: 142310,    monthlyMax: 151620 },
  { grade: 8,  aHosei: 840,   aNoHosei: 730,   bHosei: 1120,   bNoHosei: 970,    monthlyMin: 151620,    monthlyMax: 162260 },
  { grade: 9,  aHosei: 900,   aNoHosei: 780,   bHosei: 1190,   bNoHosei: 1040,   monthlyMin: 162260,    monthlyMax: 172900 },
  { grade: 10, aHosei: 960,   aNoHosei: 830,   bHosei: 1270,   bNoHosei: 1100,   monthlyMin: 172900,    monthlyMax: 183540 },
  { grade: 11, aHosei: 1020,  aNoHosei: 880,   bHosei: 1350,   bNoHosei: 1170,   monthlyMin: 183540,    monthlyMax: 194180 },
  { grade: 12, aHosei: 1070,  aNoHosei: 930,   bHosei: 1420,   bNoHosei: 1230,   monthlyMin: 194180,    monthlyMax: 206150 },
  { grade: 13, aHosei: 1140,  aNoHosei: 990,   bHosei: 1520,   bNoHosei: 1320,   monthlyMin: 206150,    monthlyMax: 219450 },
  { grade: 14, aHosei: 1210,  aNoHosei: 1050,  bHosei: 1610,   bNoHosei: 1400,   monthlyMin: 219450,    monthlyMax: 232750 },
  { grade: 15, aHosei: 1280,  aNoHosei: 1110,  bHosei: 1700,   bNoHosei: 1480,   monthlyMin: 232750,    monthlyMax: 246050 },
  { grade: 16, aHosei: 1360,  aNoHosei: 1180,  bHosei: 1810,   bNoHosei: 1570,   monthlyMin: 246050,    monthlyMax: 259350 },
  { grade: 17, aHosei: 1430,  aNoHosei: 1240,  bHosei: 1900,   bNoHosei: 1650,   monthlyMin: 259350,    monthlyMax: 279300 },
  { grade: 18, aHosei: 1570,  aNoHosei: 1360,  bHosei: 2090,   bNoHosei: 1810,   monthlyMin: 279300,    monthlyMax: 305900 },
  { grade: 19, aHosei: 1720,  aNoHosei: 1490,  bHosei: 2290,   bNoHosei: 1980,   monthlyMin: 305900,    monthlyMax: 332500 },
  { grade: 20, aHosei: 1860,  aNoHosei: 1610,  bHosei: 2470,   bNoHosei: 2140,   monthlyMin: 332500,    monthlyMax: 359100 },
  { grade: 21, aHosei: 2010,  aNoHosei: 1740,  bHosei: 2670,   bNoHosei: 2310,   monthlyMin: 359100,    monthlyMax: 385700 },
  { grade: 22, aHosei: 2160,  aNoHosei: 1860,  bHosei: 2870,   bNoHosei: 2470,   monthlyMin: 385700,    monthlyMax: 412300 },
  { grade: 23, aHosei: 2300,  aNoHosei: 1980,  bHosei: 3060,   bNoHosei: 2640,   monthlyMin: 412300,    monthlyMax: 438900 },
  { grade: 24, aHosei: 2440,  aNoHosei: 2110,  bHosei: 3240,   bNoHosei: 2810,   monthlyMin: 438900,    monthlyMax: 465500 },
  { grade: 25, aHosei: 2590,  aNoHosei: 2230,  bHosei: 3440,   bNoHosei: 2970,   monthlyMin: 465500,    monthlyMax: 492100 },
  { grade: 26, aHosei: 2730,  aNoHosei: 2360,  bHosei: 3630,   bNoHosei: 3140,   monthlyMin: 492100,    monthlyMax: 525350 },
  { grade: 27, aHosei: 2950,  aNoHosei: 2540,  bHosei: 3920,   bNoHosei: 3380,   monthlyMin: 525350,    monthlyMax: 565250 },
  { grade: 28, aHosei: 3160,  aNoHosei: 2730,  bHosei: 4200,   bNoHosei: 3630,   monthlyMin: 565250,    monthlyMax: 605150 },
  { grade: 29, aHosei: 3380,  aNoHosei: 2920,  bHosei: 4490,   bNoHosei: 3880,   monthlyMin: 605150,    monthlyMax: 645050 },
  { grade: 30, aHosei: 3600,  aNoHosei: 3100,  bHosei: 4780,   bNoHosei: 4130,   monthlyMin: 645050,    monthlyMax: 684950 },
  { grade: 31, aHosei: 3810,  aNoHosei: 3290,  bHosei: 5060,   bNoHosei: 4380,   monthlyMin: 684950,    monthlyMax: 724850 },
  { grade: 32, aHosei: 4030,  aNoHosei: 3480,  bHosei: 5360,   bNoHosei: 4620,   monthlyMin: 724850,    monthlyMax: 764750 },
  { grade: 33, aHosei: 4240,  aNoHosei: 3660,  bHosei: 5640,   bNoHosei: 4870,   monthlyMin: 764750,    monthlyMax: 804650 },
  { grade: 34, aHosei: 4460,  aNoHosei: 3850,  bHosei: 5930,   bNoHosei: 5120,   monthlyMin: 804650,    monthlyMax: 844550 },
  { grade: 35, aHosei: 4680,  aNoHosei: 4030,  bHosei: 6220,   bNoHosei: 5370,   monthlyMin: 844550,    monthlyMax: 884450 },
  { grade: 36, aHosei: 4880,  aNoHosei: 4220,  bHosei: 6490,   bNoHosei: 5620,   monthlyMin: 884450,    monthlyMax: 924350 },
  { grade: 37, aHosei: 5070,  aNoHosei: 4410,  bHosei: 6750,   bNoHosei: 5860,   monthlyMin: 924350,    monthlyMax: 970900 },
  { grade: 38, aHosei: 5340,  aNoHosei: 4660,  bHosei: 7120,   bNoHosei: 6190,   monthlyMin: 970900,    monthlyMax: 1024100 },
  { grade: 39, aHosei: 5600,  aNoHosei: 4900,  bHosei: 7470,   bNoHosei: 6530,   monthlyMin: 1024100,   monthlyMax: 1077300 },
  { grade: 40, aHosei: 5870,  aNoHosei: 5150,  bHosei: 7820,   bNoHosei: 6860,   monthlyMin: 1077300,   monthlyMax: 1137150 },
  { grade: 41, aHosei: 6200,  aNoHosei: 5460,  bHosei: 8260,   bNoHosei: 7270,   monthlyMin: 1137150,   monthlyMax: 1203650 },
  { grade: 42, aHosei: 6530,  aNoHosei: 5770,  bHosei: 8700,   bNoHosei: 7680,   monthlyMin: 1203650,   monthlyMax: 1270150 },
  { grade: 43, aHosei: 6860,  aNoHosei: 6090,  bHosei: 9140,   bNoHosei: 8100,   monthlyMin: 1270150,   monthlyMax: 1336650 },
  { grade: 44, aHosei: 7190,  aNoHosei: 6400,  bHosei: 9580,   bNoHosei: 8510,   monthlyMin: 1336650,   monthlyMax: 1403150 },
  { grade: 45, aHosei: 7590,  aNoHosei: 6770,  bHosei: 10110,  bNoHosei: 9000,   monthlyMin: 1403150,   monthlyMax: 1482950 },
  { grade: 46, aHosei: 7980,  aNoHosei: 7140,  bHosei: 10630,  bNoHosei: 9500,   monthlyMin: 1482950,   monthlyMax: 1562750 },
  { grade: 47, aHosei: 8380,  aNoHosei: 7520,  bHosei: 11160,  bNoHosei: 10000,  monthlyMin: 1562750,   monthlyMax: 1642550 },
  { grade: 48, aHosei: 8780,  aNoHosei: 7890,  bHosei: 11690,  bNoHosei: 10490,  monthlyMin: 1642550,   monthlyMax: 1722350 },
  { grade: 49, aHosei: 9170,  aNoHosei: 8260,  bHosei: 12210,  bNoHosei: 10990,  monthlyMin: 1722350,   monthlyMax: 1802150 },
  { grade: 50, aHosei: 9570,  aNoHosei: 8630,  bHosei: 12750,  bNoHosei: 11480,  monthlyMin: 1802150,   monthlyMax: null },
];
