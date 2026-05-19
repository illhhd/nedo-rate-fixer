// NEDO 委託業務事務処理マニュアル p.74「労務費単価一覧表（エフォート専従者用）」2026年度改定版
// 単位: 円/月
// PDF から手入力で転記。検査前に再委託先と原典で必ず照合すること。
// 健保等級適用者以外の者（年俸制・月給制）は、月額（10円未満切捨て）を直接使用するため表外。

export type MonthlyRateRow = {
  grade: number;
  aHosei: number;
  aNoHosei: number;
  bHosei: number;
  bNoHosei: number;
};

export const monthlyRates2026: MonthlyRateRow[] = [
  { grade: 1,  aHosei: 70070,    aNoHosei: 58000,    bHosei: 92250,    bNoHosei: 77140 },
  { grade: 2,  aHosei: 80710,    aNoHosei: 68000,    bHosei: 106720,   bNoHosei: 90440 },
  { grade: 3,  aHosei: 91350,    aNoHosei: 78000,    bHosei: 121180,   bNoHosei: 103740 },
  { grade: 4,  aHosei: 101990,   aNoHosei: 88000,    bHosei: 135640,   bNoHosei: 117040 },
  { grade: 5,  aHosei: 113580,   aNoHosei: 98000,    bHosei: 151060,   bNoHosei: 130340 },
  { grade: 6,  aHosei: 120530,   aNoHosei: 104000,   bHosei: 160310,   bNoHosei: 138320 },
  { grade: 7,  aHosei: 127490,   aNoHosei: 110000,   bHosei: 169560,   bNoHosei: 146300 },
  { grade: 8,  aHosei: 136760,   aNoHosei: 118000,   bHosei: 181890,   bNoHosei: 156940 },
  { grade: 9,  aHosei: 146030,   aNoHosei: 126000,   bHosei: 194220,   bNoHosei: 167580 },
  { grade: 10, aHosei: 155300,   aNoHosei: 134000,   bHosei: 206550,   bNoHosei: 178220 },
  { grade: 11, aHosei: 164570,   aNoHosei: 142000,   bHosei: 218880,   bNoHosei: 188860 },
  { grade: 12, aHosei: 173850,   aNoHosei: 150000,   bHosei: 231220,   bNoHosei: 199500 },
  { grade: 13, aHosei: 185440,   aNoHosei: 160000,   bHosei: 246630,   bNoHosei: 212800 },
  { grade: 14, aHosei: 197030,   aNoHosei: 170000,   bHosei: 262040,   bNoHosei: 226100 },
  { grade: 15, aHosei: 208620,   aNoHosei: 180000,   bHosei: 277460,   bNoHosei: 239400 },
  { grade: 16, aHosei: 220210,   aNoHosei: 190000,   bHosei: 292870,   bNoHosei: 252700 },
  { grade: 17, aHosei: 231800,   aNoHosei: 200000,   bHosei: 308290,   bNoHosei: 266000 },
  { grade: 18, aHosei: 254980,   aNoHosei: 220000,   bHosei: 339120,   bNoHosei: 292600 },
  { grade: 19, aHosei: 278160,   aNoHosei: 240000,   bHosei: 369950,   bNoHosei: 319200 },
  { grade: 20, aHosei: 301340,   aNoHosei: 260000,   bHosei: 400780,   bNoHosei: 345800 },
  { grade: 21, aHosei: 324520,   aNoHosei: 280000,   bHosei: 431610,   bNoHosei: 372400 },
  { grade: 22, aHosei: 347700,   aNoHosei: 300000,   bHosei: 462440,   bNoHosei: 399000 },
  { grade: 23, aHosei: 370880,   aNoHosei: 320000,   bHosei: 493270,   bNoHosei: 425600 },
  { grade: 24, aHosei: 394060,   aNoHosei: 340000,   bHosei: 524090,   bNoHosei: 452200 },
  { grade: 25, aHosei: 417240,   aNoHosei: 360000,   bHosei: 554920,   bNoHosei: 478800 },
  { grade: 26, aHosei: 440420,   aNoHosei: 380000,   bHosei: 585750,   bNoHosei: 505400 },
  { grade: 27, aHosei: 475190,   aNoHosei: 410000,   bHosei: 632050,   bNoHosei: 545300 },
  { grade: 28, aHosei: 509960,   aNoHosei: 440000,   bHosei: 678240,   bNoHosei: 585200 },
  { grade: 29, aHosei: 544730,   aNoHosei: 470000,   bHosei: 724490,   bNoHosei: 625100 },
  { grade: 30, aHosei: 579500,   aNoHosei: 500000,   bHosei: 770730,   bNoHosei: 665000 },
  { grade: 31, aHosei: 614270,   aNoHosei: 530000,   bHosei: 816970,   bNoHosei: 704900 },
  { grade: 32, aHosei: 649040,   aNoHosei: 560000,   bHosei: 863220,   bNoHosei: 744800 },
  { grade: 33, aHosei: 683810,   aNoHosei: 590000,   bHosei: 909460,   bNoHosei: 784700 },
  { grade: 34, aHosei: 718580,   aNoHosei: 620000,   bHosei: 955710,   bNoHosei: 824600 },
  { grade: 35, aHosei: 753350,   aNoHosei: 650000,   bHosei: 1001950,  bNoHosei: 864500 },
  { grade: 36, aHosei: 785260,   aNoHosei: 680000,   bHosei: 1045340,  bNoHosei: 904400 },
  { grade: 37, aHosei: 817180,   aNoHosei: 710000,   bHosei: 1088730,  bNoHosei: 944300 },
  { grade: 38, aHosei: 859740,   aNoHosei: 750000,   bHosei: 1146590,  bNoHosei: 997500 },
  { grade: 39, aHosei: 902290,   aNoHosei: 790000,   bHosei: 1203420,  bNoHosei: 1050700 },
  { grade: 40, aHosei: 944850,   aNoHosei: 830000,   bHosei: 1260020,  bNoHosei: 1103900 },
  { grade: 41, aHosei: 998040,   aNoHosei: 880000,   bHosei: 1330770,  bNoHosei: 1170400 },
  { grade: 42, aHosei: 1051240,  aNoHosei: 930000,   bHosei: 1401520,  bNoHosei: 1236900 },
  { grade: 43, aHosei: 1104430,  aNoHosei: 980000,   bHosei: 1472270,  bNoHosei: 1303400 },
  { grade: 44, aHosei: 1157630,  aNoHosei: 1030000,  bHosei: 1543020,  bNoHosei: 1369900 },
  { grade: 45, aHosei: 1221460,  aNoHosei: 1090000,  bHosei: 1627920,  bNoHosei: 1449700 },
  { grade: 46, aHosei: 1285300,  aNoHosei: 1150000,  bHosei: 1712820,  bNoHosei: 1529500 },
  { grade: 47, aHosei: 1349130,  aNoHosei: 1210000,  bHosei: 1797720,  bNoHosei: 1609300 },
  { grade: 48, aHosei: 1412960,  aNoHosei: 1270000,  bHosei: 1882620,  bNoHosei: 1689100 },
  { grade: 49, aHosei: 1476800,  aNoHosei: 1330000,  bHosei: 1967520,  bNoHosei: 1768900 },
  { grade: 50, aHosei: 1540630,  aNoHosei: 1390000,  bHosei: 2052420,  bNoHosei: 1848700 },
];
