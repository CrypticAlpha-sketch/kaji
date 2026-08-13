const { useState, useEffect, useRef } = React;
const { Hammer, Flame, Snowflake, Wind, Target, Zap, ChevronLeft, RotateCcw, Sparkles, BookOpen, X, Info, Star, Trophy, Award } = window.Icons;
const ITEMS = [
  {
    id: "copperNeedle",
    name: "\u9285\u306E\u3055\u3044\u307B\u3046\u91DD",
    desc: "\u521D\u5FC3\u8005\u5411\u30512\u30DE\u30B9\u5546\u6750\u3002\u57FA\u672C\u306E\u7DF4\u7FD2\u306B\u6700\u9069\u3002",
    level: 8,
    conc: 180,
    masses: [{ zone: [50, 64] }, { zone: [30, 42] }],
    layout: "1col",
    ingotType: "normal",
    tolerance: { great: 3, good: 7, ok: 16 },
    hint: "\u8AA4\u5DEE0\u3067\u306A\u3044\u3068\u5927\u6210\u529F\u306B\u306A\u3089\u306A\u3044\u30B7\u30D3\u30A2\u306A2\u30DE\u30B9\u3002\u4F1A\u5FC3\u306D\u3089\u3044\u6253\u3061\u5FC5\u9808\u3002"
  },
  {
    id: "pigBank",
    name: "\u3076\u305F\u3055\u3093\u306E\u8CAF\u91D1\u7BB1",
    desc: "4\u30DE\u30B9\u5546\u6750\u3002\u96C6\u4E2D\u529B\u306B\u3086\u3068\u308A\u304C\u3042\u308B\u306E\u3067\u7DF4\u7FD2\u5411\u304D\u3002",
    level: 18,
    conc: 220,
    masses: [{ zone: [40, 55] }, { zone: [30, 45] }, { zone: [40, 55] }, { zone: [30, 45] }],
    layout: "2col",
    ingotType: "normal",
    tolerance: { great: 8, good: 16, ok: 32 },
    hint: "\u306E\u3093\u3073\u308A\u53E9\u3051\u308B\u5165\u9580\u5546\u6750\u3002\u6E29\u5EA6\u5225\u306E\u6570\u5024\u611F\u899A\u3092\u8EAB\u306B\u3064\u3051\u3088\u3046\u3002"
  },
  {
    id: "angelLure",
    name: "\u5929\u4F7F\u306E\u30EB\u30A2\u30FC",
    desc: "\u3010\u623B\u308A\u5730\u91D1\u3011200\u2103\u306E\u500D\u6570\u30671\u756A\u9032\u3093\u3067\u3044\u308B\u30DE\u30B9\u304C\u623B\u308B\u3002",
    level: 32,
    conc: 240,
    masses: [{ zone: [55, 75] }, { zone: [40, 56] }, { zone: [55, 75] }],
    layout: "1col",
    ingotType: "return",
    tolerance: { great: 6, good: 14, ok: 28 },
    hint: "200\u2103\u500D\u6570\u3067\u30BE\u30FC\u30F3\u5185\u3082\u542B\u3081\u6700\u9032\u884C\u30DE\u30B9\u304C12\u623B\u308B\u3002\u6E29\u5EA6\u3092200\u500D\u6570\u306B\u3057\u306A\u3044\u30C6\u30AF\u304C\u5FC5\u8981\u3002"
  },
  {
    id: "spikeLure",
    name: "\u30C8\u30B2\u30C8\u30B2\u30EB\u30A2\u30FC",
    desc: "\u3010\u500D\u534A\u5730\u91D1\u3011400\u2103\u500D\u6570\u3067\u5A01\u529B2\u500D\u3001200\u2103\u500D\u6570\u306E\u307F\u3067\u534A\u6E1B\u3002",
    level: 39,
    conc: 250,
    masses: [{ zone: [60, 80] }, { zone: [45, 60] }, { zone: [60, 80] }],
    layout: "1col",
    ingotType: "halfdouble",
    tolerance: { great: 6, good: 14, ok: 28 },
    hint: "\u500D\u30BF\u30FC\u30F3\u3067\u4E00\u6C17\u306B\u9032\u3081\u3066\u3001\u534A\u30BF\u30FC\u30F3\u3067\u5FAE\u8ABF\u6574\u3002\u6E29\u5EA6\u30B3\u30F3\u30C8\u30ED\u30FC\u30EB\u304C\u9375\u3002"
  },
  {
    id: "superPan",
    name: "\u8D85\u30D5\u30E9\u30A4\u30D1\u30F3",
    desc: "\u3010\u96C6\u4E2D\u5909\u5316\u5730\u91D1\u3011200\u2103\u500D\u6570\u3067\u6D88\u8CBB1.5\u500D\uFF0B\u4F1A\u5FC3\u7387UP\u3002",
    level: 47,
    conc: 270,
    masses: [{ zone: [55, 75] }, { zone: [40, 56] }, { zone: [55, 75] }, { zone: [40, 56] }],
    layout: "2col",
    ingotType: "conc",
    tolerance: { great: 8, good: 18, ok: 36 },
    hint: "200\u2103\u500D\u6570\u3067\u6D88\u8CBB1.5\u500D\u3060\u304C\u4F1A\u5FC3\u7387\u3082\u4E0A\u304C\u308B\u3002\u767A\u5149\u30BF\u30FC\u30F3\u306B\u306D\u3089\u3044\u6253\u3061\u3092\u5408\u308F\u305B\u3088\u3046\u3002"
  },
  {
    id: "lightHammer",
    name: "\u5149\u306E\u935B\u51B6\u30CF\u30F3\u30DE\u30FC",
    desc: "\u3010\u5A01\u529B\u4F1A\u5FC3\u5730\u91D1\u3011\u767A\u5149\u30BF\u30FC\u30F3(200\u2103\u500D\u6570)\u3067\u5A01\u529B2\u500D\uFF06\u4F1A\u5FC3\u7387\u6FC0\u5897\u3002",
    level: 47,
    conc: 280,
    masses: [
      { zone: [60, 80] },
      { zone: [45, 60] },
      { zone: [60, 80] },
      { zone: [45, 60] },
      { zone: [60, 80] },
      { zone: [45, 60] }
    ],
    layout: "2col",
    ingotType: "powercrit",
    tolerance: { great: 12, good: 26, ok: 50 },
    hint: "\u71B1\u98A8\u304A\u308D\u3057\u3067200\u2103\u500D\u6570\u3092\u8E0F\u307F\u306B\u884C\u304F\u306E\u304C\u30B3\u30C4\u3002\u767A\u5149\u30BF\u30FC\u30F3\u3067\u7206\u767A\u7684\u306A\u5927\u6210\u529F\u7387\u3002"
  },
  {
    id: "rainbowOrb",
    name: "\u8679\u8272\u306E\u30AA\u30FC\u30D6",
    desc: "\u3010\u623B\u308A\u5730\u91D1\u30116\u30DE\u30B9\u3002\u51FA\u6765\u3067\u3067\u304D\u308B\u500B\u6570\u304C\u5909\u52D5(\u26053=10\u500B)\u3002",
    level: 35,
    conc: 280,
    // A,F=85-95(幅10)、B,D=140-148(幅8)、C,E=115-121(幅6)
    masses: [
      { zone: [85, 95] },
      // A (マス1)
      { zone: [140, 148] },
      // B (マス2)
      { zone: [115, 121] },
      // C (マス3)
      { zone: [140, 148] },
      // D (マス4)
      { zone: [115, 121] },
      // E (マス5)
      { zone: [85, 95] }
      // F (マス6)
    ],
    layout: "2col",
    ingotType: "return",
    tolerance: { great: 12, good: 26, ok: 50 },
    hint: "\u623B\u308A\u5730\u91D1\u3002200\u2103\u500D\u6570\u3067\u30B4\u30FC\u30EB\u67A0\u306B\u4E00\u756A\u8FD1\u3044or\u98DB\u3073\u51FA\u3057\u3066\u4E00\u756A\u9032\u3093\u3067\u308B\u30DE\u30B9\u304C\u623B\u308B\u3002\u96C6\u4E2D\u529B\u4F59\u308B\u306E\u3067\u623B\u308A\u5229\u7528\u3057\u3066\u306D\u3089\u3044\u6253\u3061\u3067\u5FAE\u8ABF\u6574\uFF01"
  },
  {
    id: "choYousei",
    name: "\u8D85\u3088\u3046\u305B\u3044\u306E\u3072\u3060\u306D",
    desc: "\u3010\u5A01\u529B\u4F1A\u5FC3\u5730\u91D1\u3011Lv60\u301C\u306E\u8D85\u7D20\u6750\u3002\u767A\u5149\u30BF\u30FC\u30F3\u3067\u5A01\u529B2\u500D\uFF06\u4F1A\u5FC3UP\u3002",
    level: 60,
    conc: 320,
    masses: [
      { zone: [148, 158] },
      { zone: [115, 125] },
      { zone: [148, 158] },
      { zone: [115, 125] },
      { zone: [148, 158] },
      { zone: [115, 125] }
    ],
    layout: "2col",
    ingotType: "powercrit",
    tolerance: { great: 14, good: 30, ok: 56 },
    hint: "\u5A01\u529B\u4F1A\u5FC3\u5730\u91D1\u30023\u500D\u6253\u3061\u3084\u71B1\u98A8\u304A\u308D\u3057\u3067\u4F1A\u5FC3\u9023\u767A\u3092\u72D9\u3046\u9AD8\u96E3\u6613\u5EA6\u5546\u6750\u3002"
  },
  {
    id: "choAmatsuyu",
    name: "\u8D85\u3042\u307E\u3064\u3086\u306E\u3044\u3068",
    desc: "\u3010\u500D\u534A\u5730\u91D1\u3011Lv60\u301C\u306E\u8D85\u7D20\u6750\u3002\u500D\u30BF\u30FC\u30F3\u3092\u8E0F\u3081\u308B\u304B\u304C\u52DD\u8CA0\u3002",
    level: 60,
    conc: 320,
    masses: [
      { zone: [180, 190] },
      { zone: [245, 251] },
      { zone: [150, 156] },
      { zone: [180, 190] },
      { zone: [180, 190] },
      { zone: [245, 251] }
    ],
    layout: "2col",
    ingotType: "halfdouble",
    tolerance: { great: 14, good: 30, ok: 56 },
    hint: "400\u500D\u6570\u306E\u500D\u30BF\u30FC\u30F3\u3067\u4E00\u6C17\u306B\u7A3C\u304E\u3001\u534A\u30BF\u30FC\u30F3\u306F\u706B\u529B\u4E0A\u3052\u7B49\u3067\u8E0F\u307F\u8D8A\u3048\u3088\u3046\u3002"
  },
  {
    id: "choKagayaki",
    name: "\u8D85\u304B\u304C\u3084\u304D\u306E\u6A39\u6DB2",
    desc: "\u3010\u96C6\u4E2D\u5909\u5316\uFF0B\u4F1A\u5FC3\u534A\u6E1B\u3011\u6700\u9AD8\u96E3\u5EA6\u306E\u8D85\u7D20\u6750\u3002",
    level: 60,
    conc: 320,
    masses: [
      { zone: [155, 161] },
      { zone: [220, 230] },
      { zone: [155, 161] },
      { zone: [220, 230] },
      { zone: [140, 150] },
      { zone: [140, 150] }
    ],
    layout: "2col",
    ingotType: "conchalfcrit",
    tolerance: { great: 14, good: 30, ok: 56 },
    hint: "200\u2103\u500D\u6570\u3067\u6D88\u8CBB1.5\u500D\uFF0B\u4F1A\u5FC3\u7387\u534A\u6E1B\u3002\u767A\u5149\u30BF\u30FC\u30F3\u3092\u5FC5\u305A\u5916\u3057\u3066\u306D\u3089\u3044\u6253\u3061\u3092\u4F7F\u3046\u5FC5\u8981\u3042\u308A\u3002"
  }
];
const SKILLS = {
  tataku: { id: "tataku", name: "\u305F\u305F\u304F", lv: 1, cost: 5, bases: [12, 13, 14, 15, 16, 17, 18], targets: "one", critBonus: 0, desc: "1\u30DE\u30B9\u3092\u53E9\u304F", icon: Hammer },
  jouge: { id: "jouge", name: "\u4E0A\u4E0B\u6253\u3061", lv: 2, cost: 8, bases: [15, 16, 17, 19, 20, 21, 22], targets: "two_vert", critBonus: 0, desc: "\u4E0A\u4E0B2\u30DE\u30B9\u30921.2\u500D", icon: Hammer },
  tekagen: { id: "tekagen", name: "\u3066\u304B\u3052\u3093\u6253\u3061", lv: 3, cost: 10, bases: [6, 7, 8, 9], targets: "one", critBonus: 0, desc: "0.5\u500D\u3067\u63A7\u3048\u3081\u306B", icon: Hammer },
  bai: { id: "bai", name: "2\u500D\u6253\u3061", lv: 5, cost: 8, bases: [24, 26, 28, 30, 32, 34, 36], targets: "one", critBonus: 0, desc: "2\u500D\u306E\u5A01\u529B", icon: Hammer },
  karyoku: { id: "karyoku", name: "\u706B\u529B\u4E0A\u3052", lv: 7, cost: 10, isUtility: true, tempChange: 300, desc: "\u6E29\u5EA6+300\u2103", icon: Flame },
  yon: { id: "yon", name: "4\u9023\u6253\u3061", lv: 11, cost: 12, bases: [15, 16, 17, 19, 20, 21, 22], targets: "four", critBonus: 0, desc: "4\u30DE\u30B9\u30921.2\u500D", icon: Hammer },
  midare: { id: "midare", name: "\u307F\u3060\u308C\u6253\u3061", lv: 13, cost: 7, bases: [10, 11, 12, 13, 14, 15], targets: "four_random", critBonus: 0, desc: "4\u56DE\u30E9\u30F3\u30C0\u30E00.8\u500D", icon: Hammer },
  san: { id: "san", name: "3\u500D\u6253\u3061", lv: 16, cost: 11, bases: [36, 39, 42, 45, 48, 51, 54], targets: "one", critBonus: 0, desc: "3\u500D\u306E\u5A01\u529B", icon: Hammer },
  nerai: { id: "nerai", name: "\u306D\u3089\u3044\u6253\u3061", lv: 23, cost: 16, bases: [12, 13, 14, 15, 16, 17, 18], targets: "one", critBonus: 0.6, desc: "\u9AD8\u78BA\u7387\u3067\u4F1A\u5FC3", icon: Target },
  cho4: { id: "cho4", name: "\u8D854\u9023\u6253\u3061", lv: 27, cost: 18, bases: [24, 26, 28, 30, 32, 34, 36], targets: "four", critBonus: 0, desc: "4\u30DE\u30B9\u30922\u500D", icon: Hammer },
  hiyashi: { id: "hiyashi", name: "\u51B7\u3084\u3057\u8FBC\u307F", lv: 33, cost: 12, isUtility: true, tempChange: -300, desc: "\u6E29\u5EA6-300\u2103", icon: Snowflake },
  naname: { id: "naname", name: "\u306A\u306A\u3081\u6253\u3061", lv: 38, cost: 7, bases: [15, 16, 17, 19, 20, 21, 22], targets: "diag", critBonus: 0, desc: "\u53F3\u4E0A\u3068\u5DE6\u4E0B\u30921.2\u500D", icon: Hammer },
  netsu: { id: "netsu", name: "\u71B1\u98A8\u304A\u308D\u3057", lv: 47, cost: 6, bases: [30, 33, 35, 38, 40, 43, 45], targets: "one", critBonus: 0, desc: "\u53E9\u3044\u305F\u5F8C -150\u2103", icon: Wind, tempAfter: -100 },
  joneraiUchi: { id: "joneraiUchi", name: "\u4E0A\u4E0B\u306D\u3089\u3044\u6253\u3061", lv: 52, cost: 25, bases: [15, 16, 17, 19, 20, 21, 22], targets: "two_vert", critBonus: 0.5, desc: "\u4E0A\u4E0B2\u30DE\u30B91.2\u500D\uFF0B\u4F1A\u5FC3", icon: Target },
  jakunerai: { id: "jakunerai", name: "\u5F31\u306D\u3089\u3044\u6253\u3061", lv: 75, cost: 20, bases: [6, 7, 8, 9], targets: "one", critBonus: 0.6, desc: "0.5\u500D\u306E\u306D\u3089\u3044\u6253\u3061", icon: Target },
  sayuU: { id: "sayuU", name: "\u5DE6\u53F3\u6253\u3061", lv: 80, cost: 8, bases: [15, 16, 17, 19, 20, 21, 22], targets: "two_horiz", critBonus: 0, desc: "\u5DE6\u53F32\u30DE\u30B9\u30921.2\u500D", icon: Hammer }
};
const calcDamage = (base, temp) => {
  const effTemp = Math.min(2e3, temp);
  return Math.max(1, Math.ceil(base * (1e3 + effTemp) / 2e3));
};
const is200Multiple = (temp) => temp > 0 && temp % 200 === 0;
const is400Multiple = (temp) => temp > 0 && temp % 400 === 0;
const isOnly200 = (temp) => is200Multiple(temp) && !is400Multiple(temp);
// ななめ打ち（右上＋左下）の対象ペアを解決する。
// 2col グリッドは奇数が右列・偶数が左列なので、奇数マスは「右上」、偶数マスは
// 「左下」として、そのマスを含む斜め隣接ペアを返す。左上と右下は逆斜めのため対象外(null)。
const diagPair = (item, idx) => {
  if (item.layout !== "2col" || item.masses.length < 4) return null;
  if (typeof idx !== "number" || idx < 0 || idx >= item.masses.length) return null;
  if (idx % 2 === 1) return idx + 1 < item.masses.length ? [idx, idx + 1] : null;
  return idx - 1 >= 0 ? [idx - 1, idx] : null;
};
// 構えた直後の既定ペア（成立する最初の斜め）
const defaultDiagAnchor = (item) => (diagPair(item, 1) ? 1 : null);
const HAMMERS = {
  copper: { name: "\u9285\u306E\u935B\u51B6\u30CF\u30F3\u30DE\u30FC", level: 1, conc: 0, crit: [0.01, 0.011, 0.012, 0.02], color: "text-orange-300" },
  iron: { name: "\u9244\u306E\u935B\u51B6\u30CF\u30F3\u30DE\u30FC", level: 11, conc: 10, crit: [0.015, 0.016, 0.017, 0.025], color: "text-zinc-300" },
  silver: { name: "\u9280\u306E\u935B\u51B6\u30CF\u30F3\u30DE\u30FC", level: 16, conc: 15, crit: [0.02, 0.021, 0.022, 0.03], color: "text-slate-200" },
  platinum: { name: "\u30D7\u30E9\u30C1\u30CA\u935B\u51B6\u30CF\u30F3\u30DE\u30FC", level: 32, conc: 25, crit: [0.025, 0.026, 0.027, 0.035], color: "text-cyan-200" },
  cho: { name: "\u8D85\u935B\u51B6\u30CF\u30F3\u30DE\u30FC", level: 47, conc: 35, crit: [0.03, 0.031, 0.032, 0.04], color: "text-emerald-300" },
  miracle: { name: "\u5947\u8DE1\u306E\u935B\u51B6\u30CF\u30F3\u30DE\u30FC", level: 55, conc: 40, crit: [0.033, 0.034, 0.035, 0.043], color: "text-pink-300", special: "miracle" },
  light: { name: "\u5149\u306E\u935B\u51B6\u30CF\u30F3\u30DE\u30FC", level: 60, conc: 45, crit: [0.036, 0.037, 0.038, 0.046], color: "text-yellow-300", special: "light" }
};
const calcBaseConc = (level) => {
  if (level <= 10) return Math.round(60 + level * 2);
  if (level <= 30) return Math.round(80 + (level - 10) * 2.5);
  if (level <= 50) return Math.round(130 + (level - 30) * 1.75);
  if (level <= 60) return Math.round(165 + (level - 50) * 1.5);
  if (level <= 80) return Math.round(180 + (level - 60) * 1.4);
  return 208;
};
const calcCritBase = (level, hammerKey, stars) => {
  const h = HAMMERS[hammerKey];
  let lvBonus = 0;
  if (level >= 10) lvBonus += 1e-3;
  if (level >= 20) lvBonus += 2e-3;
  if (level >= 30) lvBonus += 3e-3;
  return lvBonus + (h.crit[stars] || h.crit[0]);
};
const ingotLabel = (t) => ({
  normal: "\u901A\u5E38\u5730\u91D1",
  return: "\u623B\u308A\u5730\u91D1",
  halfdouble: "\u500D\u534A\u5730\u91D1",
  conc: "\u96C6\u4E2D\u5909\u5316\u5730\u91D1",
  powercrit: "\u5A01\u529B\u4F1A\u5FC3\u5730\u91D1",
  conchalfcrit: "\u96C6\u4E2D\u5909\u5316\uFF0B\u4F1A\u5FC3\u534A\u6E1B"
})[t] || t;
const ingotColor = (t) => ({
  normal: "text-stone-400",
  return: "text-rose-400",
  halfdouble: "text-violet-400",
  conc: "text-cyan-400",
  powercrit: "text-yellow-300",
  conchalfcrit: "text-fuchsia-400"
})[t] || "text-stone-400";
function DQ10TankanSim() {
  const [screen, setScreen] = useState("title");
  const [selectedItem, setSelectedItem] = useState(null);
  const [helpOpen, setHelpOpen] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [statsOpen, setStatsOpen] = useState(false);
  const [runKey, setRunKey] = useState(0);
  const [player, setPlayer] = useState({ level: 60, hammer: "light", stars: 3 });
  const [stats, setStats] = useState({});
  const recordResult = (itemId, grade, totalError, concUsed) => {
    setStats((prev) => {
      const cur = prev[itemId] || { great: 0, good: 0, ok: 0, fail: 0, runs: 0, bestError: null, totalError: 0, totalConcUsed: 0 };
      const next = {
        ...cur,
        runs: cur.runs + 1,
        [grade]: cur[grade] + 1,
        bestError: cur.bestError === null ? totalError : Math.min(cur.bestError, totalError),
        totalError: cur.totalError + totalError,
        totalConcUsed: cur.totalConcUsed + concUsed
      };
      return { ...prev, [itemId]: next };
    });
  };
  const resetStats = () => setStats({});
  return /* @__PURE__ */ React.createElement("div", { className: "min-h-screen w-full bg-gradient-to-b from-stone-900 via-stone-950 to-black text-amber-50 overflow-x-hidden", style: { fontFamily: '"Hiragino Mincho ProN", "\u6E38\u660E\u671D", "Yu Mincho", serif' } }, /* @__PURE__ */ React.createElement("style", null, `
        @keyframes glow { 0%,100%{box-shadow:0 0 18px rgba(251,191,36,.5)} 50%{box-shadow:0 0 36px rgba(251,191,36,.85)} }
        @keyframes shake { 0%,100%{transform:translateX(0)} 25%{transform:translateX(-2px)} 75%{transform:translateX(2px)} }
        @keyframes float-up { 0%{opacity:1;transform:translateY(0) scale(1)} 30%{opacity:1;transform:translateY(-8px) scale(1.2)} 100%{opacity:0;transform:translateY(-30px) scale(.9)} }
        @keyframes pulse-amber { 0%,100%{box-shadow:0 0 0 0 rgba(251,191,36,.6)} 50%{box-shadow:0 0 0 5px rgba(251,191,36,0)} }
        @keyframes pulse-yellow { 0%,100%{box-shadow:0 0 8px rgba(253,224,71,.5)} 50%{box-shadow:0 0 18px rgba(253,224,71,.95)} }
        @keyframes rise { from{opacity:0;transform:translateY(16px)} to{opacity:1;transform:translateY(0)} }
        @keyframes warn-pulse { 0%,100%{background-color:rgba(252,211,77,.15)} 50%{background-color:rgba(252,211,77,.32)} }
        @keyframes wind-up { 0%{transform:rotate(0) scale(1)} 100%{transform:rotate(-3deg) scale(1.04)} }
        @keyframes hit-impact { 0%{transform:scale(1)} 30%{transform:scale(.94) translateY(2px)} 60%{transform:scale(1.08)} 100%{transform:scale(1)} }
        @keyframes crit-impact { 0%{transform:scale(1) rotate(0)} 20%{transform:scale(.9) translateY(3px)} 40%{transform:scale(1.15) rotate(-1deg)} 70%{transform:scale(1.08) rotate(1deg)} 100%{transform:scale(1) rotate(0)} }
        @keyframes fx-in { from{opacity:0} to{opacity:1} }
        @keyframes fx-fade { 0%{opacity:1} 70%{opacity:.7} 100%{opacity:0} }
        @keyframes fx-pop { 0%{transform:scale(.5) rotate(-3deg);opacity:0} 30%{transform:scale(1.15) rotate(2deg);opacity:1} 60%{transform:scale(.95) rotate(-1deg)} 100%{transform:scale(1) rotate(0);opacity:1} }
        @keyframes flash { 0%{opacity:0} 30%{opacity:1} 100%{opacity:0} }
        .ember-bg { background-image: radial-gradient(circle at 50% 100%, rgba(251,113,36,.13), transparent 60%), radial-gradient(circle at 30% 80%, rgba(220,38,38,.07), transparent 50%); }
        .grain { background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='200' height='200'%3E%3Cfilter id='n'%3E%3CfeTurbulence baseFrequency='.9'/%3E%3C/filter%3E%3Crect width='200' height='200' filter='url(%23n)' opacity='.05'/%3E%3C/svg%3E"); }
        .arming { animation: pulse-amber 1s infinite; }
        .charged { animation: pulse-yellow 1.2s infinite; }
        .no-tap { -webkit-tap-highlight-color: transparent; }
      `), /* @__PURE__ */ React.createElement("div", { className: "ember-bg grain min-h-screen no-tap" }, screen === "title" && /* @__PURE__ */ React.createElement(
    TitleScreen,
    {
      player,
      stats,
      onSelect: (it) => {
        setSelectedItem(it);
        setScreen("forge");
        setRunKey((k) => k + 1);
      },
      onHelp: () => setHelpOpen(true),
      onSettings: () => setSettingsOpen(true),
      onStats: () => setStatsOpen(true)
    }
  ), screen === "forge" && selectedItem && /* @__PURE__ */ React.createElement(
    ForgeScreen,
    {
      key: runKey,
      item: selectedItem,
      player,
      onExit: () => setScreen("title"),
      onHelp: () => setHelpOpen(true),
      onRetry: () => setRunKey((k) => k + 1),
      onRecord: recordResult
    }
  ), helpOpen && /* @__PURE__ */ React.createElement(HelpModal, { onClose: () => setHelpOpen(false) }), settingsOpen && /* @__PURE__ */ React.createElement(SettingsModal, { player, onChange: setPlayer, onClose: () => setSettingsOpen(false) }), statsOpen && /* @__PURE__ */ React.createElement(StatsModal, { stats, onReset: resetStats, onClose: () => setStatsOpen(false) })));
}
function TitleScreen({ player, stats, onSelect, onHelp, onSettings, onStats }) {
  const groups = [
    { title: "\u5165\u9580", ids: ["copperNeedle", "pigBank"] },
    { title: "\u4E2D\u7D1A\u30FB\u5730\u91D1\u7279\u6027\u7DF4\u7FD2", ids: ["angelLure", "spikeLure", "superPan", "lightHammer"] },
    { title: "\u5B9F\u6226\u30FB\u91D1\u7B56", ids: ["rainbowOrb"] },
    { title: "\u8D85\u7D20\u6750 (Lv60\u301C)", ids: ["choYousei", "choAmatsuyu", "choKagayaki"] }
  ];
  const hammer = HAMMERS[player.hammer];
  const playerConc = calcBaseConc(player.level) + hammer.conc;
  const playerCrit = calcCritBase(player.level, player.hammer, player.stars);
  const totalRuns = Object.values(stats).reduce((a, s) => a + (s.runs || 0), 0);
  const totalGreat = Object.values(stats).reduce((a, s) => a + (s.great || 0), 0);
  const greatRate = totalRuns > 0 ? totalGreat / totalRuns * 100 : 0;
  return /* @__PURE__ */ React.createElement("div", { className: "min-h-screen flex flex-col px-3 pt-6 pb-10" }, /* @__PURE__ */ React.createElement("div", { className: "text-center mb-4" }, /* @__PURE__ */ React.createElement("div", { className: "inline-flex items-center gap-2 text-amber-500/80 text-[10px] tracking-[0.4em] uppercase mb-1.5" }, /* @__PURE__ */ React.createElement("span", { className: "h-px w-6 bg-amber-500/40" }), /* @__PURE__ */ React.createElement("span", null, "\u6E2F\u753A\u30EC\u30F3\u30C9\u30A2\u5317"), /* @__PURE__ */ React.createElement("span", { className: "h-px w-6 bg-amber-500/40" })), /* @__PURE__ */ React.createElement("h1", { className: "text-3xl font-bold text-amber-100 tracking-wider mb-0.5", style: { textShadow: "0 0 18px rgba(251,113,36,.55)" } }, "\u9053\u5177\u935B\u51B6"), /* @__PURE__ */ React.createElement("p", { className: "text-amber-200/60 text-xs" }, "\u8077\u4EBA\u7DF4\u7FD2\u5834 \u30B7\u30DF\u30E5\u30EC\u30FC\u30BF\u30FC")), /* @__PURE__ */ React.createElement("button", { onClick: onSettings, className: "mb-3 p-2.5 bg-gradient-to-r from-stone-800/90 via-stone-900/90 to-stone-800/90 border border-amber-600/40 rounded text-left active:scale-[.98] transition" }, /* @__PURE__ */ React.createElement("div", { className: "flex items-center justify-between mb-1.5" }, /* @__PURE__ */ React.createElement("div", { className: "text-[10px] text-amber-400/70 tracking-widest" }, "PROFILE"), /* @__PURE__ */ React.createElement("div", { className: "text-[10px] text-amber-300/70" }, "\u30BF\u30C3\u30D7\u3067\u5909\u66F4")), /* @__PURE__ */ React.createElement("div", { className: "grid grid-cols-3 gap-1.5" }, /* @__PURE__ */ React.createElement("div", { className: "bg-stone-950/60 rounded px-1.5 py-1" }, /* @__PURE__ */ React.createElement("div", { className: "text-[9px] text-amber-400/60" }, "\u8077\u4EBA\u30EC\u30D9\u30EB"), /* @__PURE__ */ React.createElement("div", { className: "text-amber-100 font-bold text-base tabular-nums" }, "Lv.", player.level)), /* @__PURE__ */ React.createElement("div", { className: "bg-stone-950/60 rounded px-1.5 py-1 col-span-2" }, /* @__PURE__ */ React.createElement("div", { className: "text-[9px] text-amber-400/60" }, "\u88C5\u5099\u4E2D\u306E\u935B\u51B6\u30CF\u30F3\u30DE\u30FC"), /* @__PURE__ */ React.createElement("div", { className: `font-bold text-[12px] truncate ${hammer.color}` }, hammer.name, player.stars > 0 ? " " + "\u2605".repeat(player.stars) : ""))), /* @__PURE__ */ React.createElement("div", { className: "grid grid-cols-2 gap-1.5 mt-1.5" }, /* @__PURE__ */ React.createElement("div", { className: "bg-stone-950/60 rounded px-1.5 py-0.5" }, /* @__PURE__ */ React.createElement("div", { className: "text-[9px] text-cyan-400/60" }, "\u57FA\u672C\u96C6\u4E2D\u529B"), /* @__PURE__ */ React.createElement("div", { className: "text-cyan-200 font-bold text-[12px] tabular-nums" }, playerConc)), /* @__PURE__ */ React.createElement("div", { className: "bg-stone-950/60 rounded px-1.5 py-0.5" }, /* @__PURE__ */ React.createElement("div", { className: "text-[9px] text-yellow-400/60" }, "\u57FA\u672C\u4F1A\u5FC3\u7387"), /* @__PURE__ */ React.createElement("div", { className: "text-yellow-200 font-bold text-[12px] tabular-nums" }, (playerCrit * 100).toFixed(1), "%")))), /* @__PURE__ */ React.createElement("div", { className: "grid grid-cols-2 gap-1.5 mb-4" }, /* @__PURE__ */ React.createElement("button", { onClick: onHelp, className: "px-3 py-2 bg-stone-800/80 border border-amber-700/40 rounded text-[12px] text-amber-200 active:scale-[.98] transition flex items-center justify-center gap-1" }, /* @__PURE__ */ React.createElement(BookOpen, { size: 13 }), " \u3042\u305D\u3073\u304B\u305F"), /* @__PURE__ */ React.createElement("button", { onClick: onStats, className: "px-3 py-2 bg-stone-800/80 border border-amber-700/40 rounded text-[12px] text-amber-200 active:scale-[.98] transition flex items-center justify-center gap-1" }, /* @__PURE__ */ React.createElement(Trophy, { size: 13 }), totalRuns > 0 ? `\u6210\u7E3E ${totalRuns}\u56DE / \u26053 ${greatRate.toFixed(1)}%` : "\u6210\u7E3E\u8A18\u9332")), /* @__PURE__ */ React.createElement("div", { className: "space-y-4" }, groups.map((g) => /* @__PURE__ */ React.createElement("div", { key: g.title }, /* @__PURE__ */ React.createElement("div", { className: "text-amber-300/70 text-[11px] mb-1.5 flex items-center gap-2 px-1" }, /* @__PURE__ */ React.createElement("span", { className: "text-amber-500" }, "\u258C"), /* @__PURE__ */ React.createElement("span", { className: "tracking-wider" }, g.title), /* @__PURE__ */ React.createElement("span", { className: "h-px flex-1 bg-amber-700/30" })), /* @__PURE__ */ React.createElement("div", { className: "space-y-1.5" }, g.ids.map((id) => {
    const item = ITEMS.find((i) => i.id === id);
    if (!item) return null;
    const locked = player.level < item.level;
    const s = stats[item.id];
    return /* @__PURE__ */ React.createElement(
      "button",
      {
        key: item.id,
        onClick: () => !locked && onSelect(item),
        disabled: locked,
        className: `w-full text-left p-2.5 bg-gradient-to-r from-stone-800/90 to-stone-900/90 border rounded transition ${locked ? "border-stone-700 opacity-50 cursor-not-allowed" : "border-amber-700/30 active:scale-[.98]"}`
      },
      /* @__PURE__ */ React.createElement("div", { className: "flex items-start justify-between gap-2 mb-0.5" }, /* @__PURE__ */ React.createElement("div", { className: `font-bold text-[15px] leading-tight ${locked ? "text-stone-400" : "text-amber-100"}` }, locked && "\u{1F512} ", item.name), /* @__PURE__ */ React.createElement("div", { className: `text-[10px] px-1.5 py-0.5 border rounded shrink-0 ${locked ? "text-red-400/80 border-red-700/50" : "text-amber-400/70 border-amber-700/40"}` }, "Lv.", item.level)),
      /* @__PURE__ */ React.createElement("div", { className: "text-[11px] text-amber-200/65 leading-snug mb-1" }, item.desc),
      /* @__PURE__ */ React.createElement("div", { className: "flex items-center gap-2 text-[10px]" }, /* @__PURE__ */ React.createElement("span", { className: "text-amber-500/70" }, item.masses.length, "\u30DE\u30B9"), /* @__PURE__ */ React.createElement("span", { className: "text-stone-500" }, "\xB7"), /* @__PURE__ */ React.createElement("span", { className: ingotColor(item.ingotType) }, ingotLabel(item.ingotType)), locked && /* @__PURE__ */ React.createElement("span", { className: "ml-auto text-red-400/80" }, "\u30EC\u30D9\u30EB\u4E0D\u8DB3"), !locked && s && s.runs > 0 && /* @__PURE__ */ React.createElement("span", { className: "ml-auto flex items-center gap-1 text-yellow-300/80" }, /* @__PURE__ */ React.createElement(Star, { size: 9, className: "fill-yellow-300" }), (s.great / s.runs * 100).toFixed(0), "% (", s.runs, "\u56DE)"))
    );
  }))))), /* @__PURE__ */ React.createElement("div", { className: "mt-6 text-center text-[9.5px] text-stone-500 leading-relaxed px-2" }, "\u30C9\u30E9\u30B4\u30F3\u30AF\u30A8\u30B9\u30C8X \u9053\u5177\u935B\u51B6\u30DF\u30CB\u30B2\u30FC\u30E0\u306E\u975E\u516C\u5F0F\u30B7\u30DF\u30E5\u30EC\u30FC\u30BF\u30FC", /* @__PURE__ */ React.createElement("br", null), "\u6E29\u5EA6\u88DC\u6B63\u30FB\u5730\u91D1\u7279\u6027\u30FB\u4F1A\u5FC3\u306E\u7406\u60F3\u5024\u30B9\u30CA\u30C3\u30D7\u30FB\u8AA4\u5DEE\u5224\u5B9A\u3092\u518D\u73FE"));
}
function ForgeScreen({ item, player, onExit, onHelp, onRetry, onRecord }) {
  const hammer = HAMMERS[player.hammer];
  const playerCrit = calcCritBase(player.level, player.hammer, player.stars);
  const baseConc = calcBaseConc(player.level) + hammer.conc;
  const [startConcBonus] = useState(() => hammer.special === "miracle" && Math.random() < 0.2 ? 30 : 0);
  const [hepaCharged, setHepaCharged] = useState(() => hammer.special === "light" && Math.random() < 0.1);
  const [hepaActive, setHepaActive] = useState(false);
  const [ideals] = useState(
    () => item.masses.map((m) => Math.floor(Math.random() * (m.zone[1] - m.zone[0] + 1)) + m.zone[0])
  );
  const [values, setValues] = useState(() => item.masses.map(() => 0));
  const [temp, setTemp] = useState(1e3);
  const initConc = baseConc + startConcBonus;
  const [conc, setConc] = useState(initConc);
  const [maxConc] = useState(initConc);
  const [logs, setLogs] = useState(() => {
    const ls = [];
    if (startConcBonus > 0) ls.push({ msg: "\u5947\u8DE1\u767A\u52D5\uFF01\u96C6\u4E2D\u529B+30\u3067\u30B9\u30BF\u30FC\u30C8", type: "great", ts: Date.now() });
    if (hammer.special === "light" && hepaCharged) ls.push({ msg: "\u5149\u30CF\u30F3\u30DE\u30FC\u304C\u30D8\u30D1\u30A4\u30C8\u30B9\u306E\u708E\u3092\u30C1\u30E3\u30FC\u30B8\uFF01", type: "great", ts: Date.now() + 1 });
    return ls.reverse();
  });
  const [armedSkill, setArmedSkill] = useState(null);
  const [pendingTarget, setPendingTarget] = useState(null);
  const [phase, setPhase] = useState("forge");
  const [result, setResult] = useState(null);
  const [confirmFinish, setConfirmFinish] = useState(false);
  const [showCheat, setShowCheat] = useState(false);
  const [animState, setAnimState] = useState({});
  const [floatTexts, setFloatTexts] = useState([]);
  const [busy, setBusy] = useState(false);
  const [overlay, setOverlay] = useState(null);
  const [totalConcUsed, setTotalConcUsed] = useState(0);
  const animKeyRef = useRef(0);
  const overlayKeyRef = useRef(0);
  const isInitialTurn = totalConcUsed === 0;
  const is200Active = (t) => is200Multiple(t) && !isInitialTurn;
  const is400Active = (t) => is400Multiple(t) && !isInitialTurn;
  const isOnly200Active = (t) => isOnly200(t) && !isInitialTurn;
  const showOverlay = (type, label, dur = 700) => {
    const k = ++overlayKeyRef.current;
    setOverlay({ type, label, key: k });
    setTimeout(() => {
      setOverlay((prev) => (prev == null ? void 0 : prev.key) === k ? null : prev);
    }, dur);
  };
  const wait = (ms) => new Promise((r) => setTimeout(r, ms));
  const allInZone = item.masses.every((m, i) => values[i] >= m.zone[0] && values[i] <= m.zone[1]);
  const addLog = (msg, type = "info") => {
    setLogs((prev) => [{ msg, type, ts: Date.now() + Math.random() }, ...prev].slice(0, 5));
  };
  const triggerAnim = (massIdx, type) => {
    const k = ++animKeyRef.current;
    setAnimState((prev) => ({ ...prev, [massIdx]: { type, key: k } }));
    setTimeout(() => {
      setAnimState((prev) => {
        var _a;
        if (((_a = prev[massIdx]) == null ? void 0 : _a.key) === k) {
          const cp = { ...prev };
          delete cp[massIdx];
          return cp;
        }
        return prev;
      });
    }, 600);
  };
  const triggerFloat = (massIdx, text, color) => {
    const id = Date.now() + Math.random();
    setFloatTexts((prev) => [...prev, { id, massIdx, text, color }]);
    setTimeout(() => setFloatTexts((prev) => prev.filter((f) => f.id !== id)), 900);
  };
  const computeCost = (skill) => {
    let cost = skill.cost;
    if (item.ingotType === "conc" || item.ingotType === "conchalfcrit") {
      if (is400Active(temp)) cost = Math.max(1, Math.floor(cost * 0.5));
      else if (isOnly200Active(temp)) cost = Math.ceil(cost * 1.5);
    }
    return cost;
  };
  const onSkillPress = (skillId) => {
    if (phase !== "forge") return;
    const skill = SKILLS[skillId];
    if (skill.lv && player.level < skill.lv) {
      addLog(`Lv${skill.lv}\u3067\u7FD2\u5F97\u3059\u308B\u7279\u6280\u3067\u3059`, "warn");
      return;
    }
    const cost = computeCost(skill);
    if (cost > conc) {
      addLog("\u96C6\u4E2D\u529B\u304C\u8DB3\u308A\u307E\u305B\u3093", "bad");
      return;
    }
    if (armedSkill === skillId) {
      setArmedSkill(null);
      setPendingTarget(null);
      return;
    }
    if (skill.isUtility) {
      const newTemp = Math.max(0, temp + skill.tempChange);
      setConc((c) => c - cost);
      setTotalConcUsed((t) => t + cost);
      setTemp(newTemp);
      addLog(`${skill.name} \u2192 ${newTemp}\u2103 (\u96C6\u4E2D-${cost})`, "info");
      if (skill.tempChange > 0) showOverlay("flame", `\u{1F525} ${skill.name} +${skill.tempChange}\u2103`, 800);
      else showOverlay("frost", `\u2744 ${skill.name} ${skill.tempChange}\u2103`, 800);
      checkEnd(conc - cost, newTemp);
      setArmedSkill(null);
      setPendingTarget(null);
      return;
    }
    setArmedSkill(skillId);
    if (skill.targets === "four_random") setPendingTarget("random");
    else if (skill.targets === "four" && item.masses.length <= 4) setPendingTarget("all");
    else if (skill.targets === "diag") setPendingTarget(defaultDiagAnchor(item));
    else setPendingTarget(null);
  };
  const onMassTap = (idx) => {
    if (!armedSkill) return;
    const skill = SKILLS[armedSkill];
    if (skill.targets === "four" && item.masses.length > 4) {
      const half = idx < item.masses.length / 2 ? "top" : "bottom";
      setPendingTarget(half);
      return;
    }
    if (skill.targets === "diag") {
      const pair = diagPair(item, idx);
      if (!pair) {
        addLog("そのマスはななめの対象外です", "warn");
        return;
      }
      setPendingTarget(pair[0]);
      return;
    }
    setPendingTarget(idx);
  };
  const onConfirm = () => {
    if (!armedSkill) return;
    const skill = SKILLS[armedSkill];
    const needsTarget = skill.targets === "one" || skill.targets === "two_vert" || skill.targets === "two_horiz" || skill.targets === "four" && item.masses.length > 4;
    if (needsTarget && (pendingTarget === null || pendingTarget === void 0)) {
      addLog("\u30DE\u30B9\u3092\u9078\u629E\u3057\u3066\u304F\u3060\u3055\u3044", "warn");
      return;
    }
    if (skill.targets === "four" && item.masses.length > 4) {
      executeSkill(armedSkill, null, pendingTarget);
    } else if (typeof pendingTarget === "number") {
      executeSkill(armedSkill, pendingTarget);
    } else {
      executeSkill(armedSkill);
    }
  };
  const executeSkill = async (skillId, targetMass = null, halfChoice = null) => {
    if (busy) return;
    const skill = SKILLS[skillId];
    const cost = computeCost(skill);
    if (cost > conc) {
      addLog("\u96C6\u4E2D\u529B\u304C\u8DB3\u308A\u307E\u305B\u3093", "bad");
      setArmedSkill(null);
      setPendingTarget(null);
      return;
    }
    let targets = [];
    if (skill.targets === "one") {
      targets = [targetMass];
    } else if (skill.targets === "two_vert") {
      if (item.layout === "2col") {
        const col = targetMass % 2;
        const colIdx = item.masses.map((_, i) => i).filter((i) => i % 2 === col);
        const pos = colIdx.indexOf(targetMass);
        if (pos < colIdx.length - 1) targets = [targetMass, colIdx[pos + 1]];
        else if (pos > 0) targets = [colIdx[pos - 1], targetMass];
        else targets = [targetMass];
      } else {
        const idx = targetMass;
        const pair = idx + 1 < item.masses.length ? [idx, idx + 1] : [idx - 1, idx];
        targets = pair.filter((x) => x >= 0 && x < item.masses.length);
      }
    } else if (skill.targets === "four") {
      if (item.masses.length > 4) {
        if (halfChoice === "top") targets = [0, 1, 2, 3];
        else if (halfChoice === "bottom") targets = [item.masses.length - 4, item.masses.length - 3, item.masses.length - 2, item.masses.length - 1];
        else targets = [0, 1, 2, 3];
      } else {
        targets = item.masses.map((_, i) => i);
      }
    } else if (skill.targets === "four_random") {
      const all = item.masses.map((_, i) => i);
      for (let i = 0; i < 4; i++) targets.push(all[Math.floor(Math.random() * all.length)]);
    } else if (skill.targets === "diag") {
      const pair = diagPair(item, typeof targetMass === "number" ? targetMass : defaultDiagAnchor(item));
      if (pair) targets = pair;
      else {
        addLog("\u306A\u306A\u3081\u306B\u53E9\u3051\u307E\u305B\u3093", "warn");
        setArmedSkill(null);
        setPendingTarget(null);
        return;
      }
    } else if (skill.targets === "two_horiz") {
      if (item.layout === "2col") {
        const row = Math.floor(targetMass / 2);
        targets = [row * 2, row * 2 + 1];
      } else {
        addLog("\u5DE6\u53F3\u306B\u53E9\u3051\u307E\u305B\u3093", "warn");
        setArmedSkill(null);
        setPendingTarget(null);
        return;
      }
    }
    setBusy(true);
    setArmedSkill(null);
    setPendingTarget(null);
    setConc((c) => c - cost);
    setTotalConcUsed((t) => t + cost);
    addLog(`${skill.name} (\u96C6\u4E2D-${cost})`, "info");
    const hepaThisTurn = hepaActive;
    if (hepaThisTurn) {
      showOverlay("hepa", "\u{1F525} \u5168\u6253\u6483\u304C\u78BA\u5B9A\u4F1A\u5FC3\uFF01", 600);
      await wait(450);
    } else if (targets.length > 1) {
      showOverlay("skill", skill.name, 600);
      await wait(450);
    }
    let acc = [...values];
    for (let n = 0; n < targets.length; n++) {
      const tIdx = targets[n];
      const baseN = skill.bases[Math.floor(Math.random() * skill.bases.length)];
      let mult = 1;
      let halfDoubleNote = null;
      if (item.ingotType === "halfdouble" && is200Active(temp)) {
        // 400の倍数(400/800/1200/1600/2000)は威力2倍、400n+200(200/600/1000…)は半減。
        // ランダムではなく温度で確定するため、倍ターンを踏むよう温度を組み立てられる。
        mult = is400Multiple(temp) ? 2 : 0.5;
        halfDoubleNote = mult;
      }
      let powerCritActive = false;
      if (item.ingotType === "powercrit" && is200Active(temp)) {
        mult *= 2;
        powerCritActive = true;
      }
      const rawDmg = Math.max(1, Math.ceil(calcDamage(baseN, temp) * mult));
      let critRate = playerCrit + (skill.critBonus || 0);
      if (item.ingotType === "conc" && isOnly200Active(temp)) critRate += 0.25;
      if (item.ingotType === "conchalfcrit" && isOnly200Active(temp)) critRate *= 0.5;
      if (powerCritActive) critRate += 0.4;
      const isCrit = hepaThisTurn ? true : Math.random() < critRate;
      const ideal = ideals[tIdx];
      const cur = acc[tIdx];
      let damage = rawDmg;
      let snapped = false;
      let alreadyDone = false;
      if (isCrit) {
        if (cur >= ideal) {
          damage = 0;
          alreadyDone = true;
        } else {
          const dbl = rawDmg * 2;
          if (cur + dbl >= ideal) {
            damage = ideal - cur;
            snapped = true;
          } else damage = dbl;
        }
      }
      acc[tIdx] = cur + damage;
      triggerAnim(tIdx, "wind");
      await wait(180);
      setValues((curr) => {
        const cp = [...curr];
        cp[tIdx] = acc[tIdx];
        return cp;
      });
      if (alreadyDone) {
        triggerFloat(tIdx, "\u898B\u9001\u308A", "text-cyan-300");
        addLog(`\u30DE\u30B9${tIdx + 1}\u306F\u7406\u60F3\u5024\u4EE5\u4E0A\u306E\u305F\u3081\u898B\u9001\u308A`, "info");
      } else {
        triggerAnim(tIdx, isCrit ? "crit" : "hit");
        triggerFloat(tIdx, `+${damage}${isCrit ? "!" : ""}`, isCrit ? snapped ? "text-yellow-300" : "text-amber-300" : "text-amber-100");
        if (isCrit && !hepaThisTurn) {
          if (snapped) showOverlay("crit", `\u2605 \u4F1A\u5FC3\uFF01\u7406\u60F3\u5024\u30B8\u30E3\u30B9\u30C8 +${damage}`, 600);
          else showOverlay("crit", `\u2605 \u4F1A\u5FC3\u306E\u3066\u3054\u305F\u3048\uFF01+${damage}`, 500);
        }
        if (isCrit) {
          addLog(`${hepaThisTurn ? "\u78BA\u5B9A" : ""}\u4F1A\u5FC3\uFF01\u30DE\u30B9${tIdx + 1} +${damage}${snapped ? "(\u7406\u60F3\u5024)" : ""}`, snapped ? "great" : "good");
        }
        if (halfDoubleNote === 2) addLog(`\u500D\u30BF\u30FC\u30F3\uFF01\u30DE\u30B9${tIdx + 1} +${damage}`, "good");
        if (halfDoubleNote === 0.5) addLog(`\u534A\u30BF\u30FC\u30F3 \u30DE\u30B9${tIdx + 1} +${damage}`, "warn");
        if (powerCritActive && n === 0) addLog("\u767A\u5149\u30BF\u30FC\u30F3\uFF01\u5A01\u529B2\u500D\uFF06\u4F1A\u5FC3UP", "great");
      }
      const dur = alreadyDone ? 200 : isCrit ? 380 : 250;
      await wait(dur);
    }
    let newTemp = Math.max(0, temp - 50);
    if (skill.tempAfter) newTemp = Math.max(0, newTemp + skill.tempAfter);
    setTemp(newTemp);
    if (skill.tempAfter) showOverlay("frost", `\u{1F32C} \u71B1\u98A8\u304A\u308D\u3057 -150\u2103`, 600);
    if (hepaThisTurn) {
      setHepaActive(false);
      setHepaCharged(false);
      addLog("\u30D8\u30D1\u30A4\u30C8\u30B9\u306E\u708E\u3092\u4F7F\u3044\u5207\u3063\u305F", "good");
    }
    if (hammer.special === "light" && !hepaCharged && !hepaThisTurn && Math.random() < 0.03) {
      setHepaCharged(true);
      addLog("\u5FC5\u6BBA\u6280\u30D8\u30D1\u30A4\u30C8\u30B9\u306E\u708E\u30C1\u30E3\u30FC\u30B8\uFF01", "great");
      showOverlay("hepa", "\u26A1 \u5FC5\u6BBA\u6280\u30C1\u30E3\u30FC\u30B8\uFF01", 700);
    }
    if (item.ingotType === "return" && newTemp > 0 && newTemp % 200 === 0) {
      await wait(200);
      await applyReturn(newTemp, acc);
    }
    setBusy(false);
    checkEnd(conc - cost, newTemp);
  };
  const applyReturn = async (newTemp, currentVals) => {
    const v = currentVals || values;
    if (item.ingotType === "return") {
      let bestIdx = -1;
      const overshoots = item.masses.map((m, i) => ({ idx: i, over: v[i] - m.zone[1] })).filter((o) => o.over > 0).sort((a, b) => b.over - a.over);
      if (overshoots.length > 0) {
        bestIdx = overshoots[0].idx;
      } else {
        let bestDist = Infinity;
        item.masses.forEach((m, i) => {
          if (v[i] >= m.zone[0]) return;
          if (v[i] === 0) return;
          const dist = m.zone[0] - v[i];
          if (dist < bestDist) {
            bestDist = dist;
            bestIdx = i;
          }
        });
      }
      if (bestIdx < 0) {
        addLog("\u5168\u30DE\u30B9\u6210\u529F\u30BE\u30FC\u30F3\u5185\uFF1A\u623B\u308A\u767A\u52D5\u305B\u305A", "info");
        return;
      }
      const back = Math.min(12, v[bestIdx]);
      showOverlay("return", `\u26A0 \u623B\u308A\u767A\u52D5\uFF01\u30DE\u30B9${bestIdx + 1} -${back}`, 900);
      addLog(`\u623B\u308A\u767A\u52D5\uFF01\u30DE\u30B9${bestIdx + 1}\u304C${back}\u623B\u3063\u305F`, "bad");
      await wait(450);
      const nv = [...v];
      nv[bestIdx] = nv[bestIdx] - back;
      setValues(nv);
      triggerAnim(bestIdx, "return");
      triggerFloat(bestIdx, `-${back}`, "text-rose-400");
      await wait(500);
    }
  };
  const checkEnd = (newConc, newTemp) => {
    if (newConc <= 0) {
      addLog("\u96C6\u4E2D\u529B\u304C\u5C3D\u304D\u305F\u2026", "bad");
      setTimeout(() => finalize(), 400);
    } else if (newTemp <= 0) {
      addLog("\u5730\u91D1\u304C\u51B7\u3048\u5207\u3063\u305F\u2026", "bad");
      setTimeout(() => finalize(), 400);
    }
  };
  const finalize = () => {
    let totalError = 0;
    const detail = item.masses.map((m, i) => {
      const v = values[i];
      const id = ideals[i];
      const inZone = v >= m.zone[0] && v <= m.zone[1];
      const err = Math.abs(v - id);
      totalError += err;
      return { idx: i, value: v, ideal: id, err, inZone };
    });
    let grade;
    if (totalError <= item.tolerance.great) grade = "great";
    else if (totalError <= item.tolerance.good) grade = "good";
    else if (totalError <= item.tolerance.ok) grade = "ok";
    else grade = "fail";
    setResult({ totalError, detail, grade, concUsed: totalConcUsed });
    setPhase("result");
    if (onRecord) onRecord(item.id, grade, totalError, totalConcUsed);
  };
  if (phase === "result" && result) {
    return /* @__PURE__ */ React.createElement(ResultScreen, { item, result, ideals, values, onRetry, onExit });
  }
  const armed = armedSkill ? SKILLS[armedSkill] : null;
  const targetingMode = !!armed;
  return /* @__PURE__ */ React.createElement("div", { className: "min-h-screen flex flex-col px-2.5 pt-2.5 pb-2" }, /* @__PURE__ */ React.createElement("div", { className: "flex items-center justify-between mb-1.5" }, /* @__PURE__ */ React.createElement("button", { onClick: onExit, className: "p-2 -ml-1 text-amber-200/70 active:scale-90" }, /* @__PURE__ */ React.createElement(ChevronLeft, { size: 20 })), /* @__PURE__ */ React.createElement("div", { className: "text-center flex-1 min-w-0 px-1" }, /* @__PURE__ */ React.createElement("div", { className: `text-[9px] tracking-widest ${ingotColor(item.ingotType)}` }, ingotLabel(item.ingotType)), /* @__PURE__ */ React.createElement("div", { className: "font-bold text-amber-100 text-[13px] truncate" }, item.name)), /* @__PURE__ */ React.createElement("button", { onClick: () => setShowCheat((s) => !s), className: `p-2 -mr-1 active:scale-90 ${showCheat ? "text-yellow-300" : "text-amber-200/70"}` }, /* @__PURE__ */ React.createElement(Info, { size: 18 }))), /* @__PURE__ */ React.createElement("div", { className: "bg-gradient-to-r from-stone-900/90 via-stone-800/90 to-stone-900/90 border border-amber-700/40 rounded p-2 mb-1.5" }, /* @__PURE__ */ React.createElement("div", { className: "grid grid-cols-2 gap-2" }, /* @__PURE__ */ React.createElement(StatBar, { label: "\u6E29\u5EA6", icon: Flame, value: `${temp}\u2103${temp > 2e3 ? " (cap)" : ""}`, pct: Math.min(100, temp / 2500 * 100), grad: "from-red-700 via-orange-500 to-yellow-300", labelColor: "text-orange-400/80", valueColor: is200Active(temp) && item.ingotType !== "normal" ? "text-yellow-300" : "text-orange-200", flash: is200Active(temp) && item.ingotType !== "normal" }), /* @__PURE__ */ React.createElement(StatBar, { label: "\u96C6\u4E2D\u529B", icon: Zap, value: `${conc}/${maxConc}`, pct: conc / maxConc * 100, grad: "from-cyan-700 to-cyan-300", labelColor: "text-cyan-400/80", valueColor: "text-cyan-200" })), is200Active(temp) && item.ingotType !== "normal" && /* @__PURE__ */ React.createElement("div", { className: `mt-1.5 text-[10px] text-center py-0.5 px-1 rounded leading-tight ${item.ingotType === "return" ? "bg-rose-950/60 text-rose-300" : item.ingotType === "halfdouble" ? is400Active(temp) ? "bg-violet-950/60 text-violet-300" : "bg-rose-950/60 text-rose-300" : item.ingotType === "conc" ? is400Active(temp) ? "bg-emerald-950/60 text-emerald-300" : "bg-cyan-950/60 text-cyan-300" : item.ingotType === "powercrit" ? "bg-yellow-900/60 text-yellow-200" : item.ingotType === "conchalfcrit" ? is400Active(temp) ? "bg-emerald-950/60 text-emerald-300" : "bg-fuchsia-950/60 text-fuchsia-300" : ""}`, style: { animation: "warn-pulse 1.6s infinite" } }, item.ingotType === "return" && "\u26A0 \u623B\u308A\u30BF\u30FC\u30F3 (\u53E9\u304F\u3068\u6700\u9032\u884C\u30DE\u30B9\u304C\u623B\u308B)", item.ingotType === "halfdouble" && is400Active(temp) && "\u26A1 \u500D\u30BF\u30FC\u30F3 (\u5A01\u529B2\u500D)", item.ingotType === "halfdouble" && isOnly200Active(temp) && "\u26A0 \u534A\u30BF\u30FC\u30F3 (\u5A01\u529B1/2)", item.ingotType === "conc" && is400Active(temp) && "\u2713 \u534A\u6E1B\u30BF\u30FC\u30F3 (\u6D88\u8CBB\u96C6\u4E2D\u529B1/2)", item.ingotType === "conc" && isOnly200Active(temp) && "\u2726 \u30C1\u30E3\u30F3\u30B9\u30BF\u30FC\u30F3 (\u6D88\u8CBB1.5\u500D\uFF0F\u4F1A\u5FC3\u7387UP)", item.ingotType === "powercrit" && "\u2726 \u767A\u5149\u30BF\u30FC\u30F3 (\u5A01\u529B2\u500D\uFF06\u4F1A\u5FC3UP)", item.ingotType === "conchalfcrit" && is400Active(temp) && "\u2713 \u534A\u6E1B\u30BF\u30FC\u30F3 (\u6D88\u8CBB\u96C6\u4E2D\u529B1/2)", item.ingotType === "conchalfcrit" && isOnly200Active(temp) && "\u26A0 \u30C7\u30E1\u30EA\u30C3\u30C8\u30BF\u30FC\u30F3 (\u6D88\u8CBB1.5\u500D\uFF0B\u4F1A\u5FC3\u534A\u6E1B)"), isInitialTurn && item.ingotType !== "normal" && /* @__PURE__ */ React.createElement("div", { className: "mt-1.5 text-[9.5px] text-center py-0.5 px-1 rounded bg-stone-800/60 text-stone-300 leading-tight" }, "\u958B\u59CB\u30BF\u30FC\u30F3\uFF1A1000\u2103\u3067\u3082\u7279\u6B8A\u52B9\u679C\u306F\u767A\u52D5\u3057\u307E\u305B\u3093")), /* @__PURE__ */ React.createElement("div", { className: "bg-stone-950/80 border border-amber-900/50 rounded p-2 mb-1.5" }, /* @__PURE__ */ React.createElement("div", { className: `grid gap-1.5 ${item.layout === "2col" ? "grid-cols-2" : "grid-cols-1"}` }, item.masses.map((m, i) => {
    let isSelected = false;
    if (armedSkill && pendingTarget !== null && pendingTarget !== void 0) {
      const skill = SKILLS[armedSkill];
      if (typeof pendingTarget === "number") {
        if (skill.targets === "one") isSelected = pendingTarget === i;
        else if (skill.targets === "two_vert") {
          if (item.layout === "2col") {
            const col = pendingTarget % 2;
            const colIdx = item.masses.map((_, k) => k).filter((k) => k % 2 === col);
            const pos = colIdx.indexOf(pendingTarget);
            let pair = [];
            if (pos < colIdx.length - 1) pair = [pendingTarget, colIdx[pos + 1]];
            else if (pos > 0) pair = [colIdx[pos - 1], pendingTarget];
            else pair = [pendingTarget];
            isSelected = pair.includes(i);
          } else {
            const idx = pendingTarget;
            const pair = idx + 1 < item.masses.length ? [idx, idx + 1] : [idx - 1, idx];
            isSelected = pair.includes(i);
          }
        } else if (skill.targets === "two_horiz") {
          if (item.layout === "2col") {
            const row = Math.floor(pendingTarget / 2);
            isSelected = i === row * 2 || i === row * 2 + 1;
          } else {
            isSelected = i === pendingTarget;
          }
        } else if (skill.targets === "diag") {
          const pair = diagPair(item, pendingTarget);
          isSelected = !!pair && pair.includes(i);
        }
      } else if (pendingTarget === "top") {
        isSelected = i < 4;
      } else if (pendingTarget === "bottom") {
        isSelected = i >= item.masses.length - 4;
      } else if (pendingTarget === "all" || pendingTarget === "random") {
        isSelected = true;
      }
    }
    return /* @__PURE__ */ React.createElement(
      MassGauge,
      {
        key: i,
        idx: i,
        mass: m,
        value: values[i],
        ideal: ideals[i],
        showCheat,
        anim: animState[i],
        float: floatTexts.find((f) => f.massIdx === i),
        armed: targetingMode && !busy,
        selected: isSelected,
        onTap: () => onMassTap(i),
        mirror: item.layout === "2col" && i % 2 === 0
      }
    );
  }))), hepaCharged && !hepaActive && /* @__PURE__ */ React.createElement(
    "button",
    {
      onClick: async () => {
        if (busy) return;
        setBusy(true);
        const newTemp = Math.max(0, temp - 50);
        setTemp(newTemp);
        setHepaActive(true);
        showOverlay("hepa", "\u{1F525} \u30D8\u30D1\u30A4\u30C8\u30B9\u306E\u708E\u767A\u52D5\uFF01\u6B21\u306E\u6253\u6483\u304C\u78BA\u5B9A\u4F1A\u5FC3", 800);
        addLog(`\u30D8\u30D1\u30A4\u30C8\u30B9\u306E\u708E\u767A\u52D5\uFF01(${newTemp}\u2103)`, "great");
        if (item.ingotType === "return" && newTemp > 0 && newTemp % 200 === 0) {
          await wait(200);
          await applyReturn(newTemp, values);
        }
        await wait(400);
        setBusy(false);
        checkEnd(conc, newTemp);
      },
      disabled: busy,
      className: "mb-1.5 px-2 py-1.5 rounded border-2 flex items-center justify-center gap-1.5 active:scale-95 transition bg-gradient-to-r from-orange-900/60 via-amber-800/60 to-orange-900/60 border-yellow-500 text-yellow-200 disabled:opacity-50"
    },
    /* @__PURE__ */ React.createElement(Sparkles, { size: 14 }),
    /* @__PURE__ */ React.createElement("span", { className: "font-bold text-[12px]" }, "\u5FC5\u6BBA\u6280\uFF1A\u30D8\u30D1\u30A4\u30C8\u30B9\u306E\u708E\uFF08\u767A\u52D5\u3067-50\u2103\uFF09")
  ), hepaActive && /* @__PURE__ */ React.createElement("div", { className: "mb-1.5 px-2 py-1.5 rounded border-2 flex items-center justify-center gap-1.5 bg-gradient-to-r from-orange-500 via-yellow-400 to-orange-500 border-yellow-200 text-stone-900 font-bold charged" }, /* @__PURE__ */ React.createElement(Sparkles, { size: 14 }), /* @__PURE__ */ React.createElement("span", { className: "text-[12px]" }, "\u3010\u767A\u52D5\u4E2D\u3011\u6B21\u306E\u30BF\u30FC\u30F3\u306E\u6253\u6483\u304C\u78BA\u5B9A\u4F1A\u5FC3")), targetingMode && /* @__PURE__ */ React.createElement("div", { className: "bg-amber-950/50 border border-amber-500/60 rounded px-2 py-1.5 mb-1.5", style: { animation: "rise .2s" } }, /* @__PURE__ */ React.createElement("div", { className: "flex items-center gap-1.5 text-[12px] text-amber-100 mb-1.5 min-w-0" }, /* @__PURE__ */ React.createElement(Target, { size: 14, className: "text-amber-300 shrink-0" }), /* @__PURE__ */ React.createElement("span", { className: "truncate" }, /* @__PURE__ */ React.createElement("span", { className: "font-bold" }, armed.name), (() => {
    const skill = SKILLS[armed.id];
    const needsTarget = skill.targets === "one" || skill.targets === "two_vert" || skill.targets === "two_horiz" || skill.targets === "four" && item.masses.length > 4;
    if (!needsTarget) {
      if (skill.targets === "diag") {
        const pair = diagPair(item, pendingTarget);
        return pair ? ` \u2192 \u30DE\u30B9${pair[0] + 1}\uFF0B\u30DE\u30B9${pair[1] + 1}` : " \u2192 \u30DE\u30B9\u3092\u9078\u629E";
      }
      if (pendingTarget === "all") return " \u2192 \u51684\u30DE\u30B9";
      if (pendingTarget === "random") return " \u2192 \u30E9\u30F3\u30C0\u30E04\u56DE";
      return " \u3092\u4F7F\u3046\uFF1F";
    }
    if (pendingTarget === null || pendingTarget === void 0) return " \u2192 \u30DE\u30B9\u3092\u9078\u629E";
    if (typeof pendingTarget === "number") {
      if (skill.targets === "two_horiz" && item.layout === "2col") {
        const row = Math.floor(pendingTarget / 2);
        return ` \u2192 ${row + 1}\u6BB5\u76EE\u5DE6\u53F3`;
      }
      return ` \u2192 \u30DE\u30B9${pendingTarget + 1}`;
    }
    if (pendingTarget === "top") return " \u2192 \u4E0A4\u30DE\u30B9";
    if (pendingTarget === "bottom") return " \u2192 \u4E0B4\u30DE\u30B9";
    return "";
  })())), /* @__PURE__ */ React.createElement("div", { className: "grid grid-cols-2 gap-1.5" }, /* @__PURE__ */ React.createElement(
    "button",
    {
      onClick: () => {
        setArmedSkill(null);
        setPendingTarget(null);
      },
      className: "py-1.5 text-[12px] bg-stone-800 text-amber-200 rounded border border-stone-600 active:scale-95"
    },
    "\u53D6\u6D88"
  ), /* @__PURE__ */ React.createElement(
    "button",
    {
      onClick: onConfirm,
      disabled: (() => {
        const skill = SKILLS[armed.id];
        const needsTarget = skill.targets === "one" || skill.targets === "two_vert" || skill.targets === "two_horiz" || skill.targets === "four" && item.masses.length > 4;
        return needsTarget && (pendingTarget === null || pendingTarget === void 0);
      })(),
      className: "py-1.5 text-[13px] bg-gradient-to-b from-amber-500 to-amber-700 text-stone-900 font-bold rounded border border-amber-300 active:scale-95 disabled:opacity-40 disabled:bg-stone-700 disabled:from-stone-700 disabled:to-stone-800 disabled:text-stone-500 disabled:border-stone-600"
    },
    "\u6C7A\u5B9A"
  ))), /* @__PURE__ */ React.createElement("div", { className: "bg-stone-950/60 border border-stone-800 rounded px-2 py-1 mb-1.5 h-[48px] overflow-hidden" }, logs.slice(0, 3).map((log, i) => /* @__PURE__ */ React.createElement("div", { key: log.ts, className: `text-[10.5px] leading-tight truncate ${log.type === "great" ? "text-yellow-300 font-bold" : log.type === "good" ? "text-emerald-300" : log.type === "bad" ? "text-red-400" : log.type === "warn" ? "text-orange-300" : "text-stone-400"}`, style: { opacity: 1 - i * 0.28 } }, log.msg)), logs.length === 0 && /* @__PURE__ */ React.createElement("div", { className: "text-[10.5px] text-stone-600 italic" }, "\u7279\u6280\u3092\u9078\u3093\u3067\u30DE\u30B9\u3092\u30BF\u30C3\u30D7\u2026")), /* @__PURE__ */ React.createElement("div", { className: `grid grid-cols-4 gap-1 mb-1 ${busy ? "pointer-events-none opacity-60" : ""}` }, /* @__PURE__ */ React.createElement(SkillBtn, { skill: SKILLS.tataku, active: armedSkill === "tataku", onClick: () => onSkillPress("tataku"), item, temp, conc, player, isInitial: isInitialTurn }), /* @__PURE__ */ React.createElement(SkillBtn, { skill: SKILLS.jouge, active: armedSkill === "jouge", onClick: () => onSkillPress("jouge"), item, temp, conc, player, isInitial: isInitialTurn, disabled: item.masses.length < 2 }), /* @__PURE__ */ React.createElement(SkillBtn, { skill: SKILLS.tekagen, active: armedSkill === "tekagen", onClick: () => onSkillPress("tekagen"), item, temp, conc, player, isInitial: isInitialTurn }), /* @__PURE__ */ React.createElement(SkillBtn, { skill: SKILLS.bai, active: armedSkill === "bai", onClick: () => onSkillPress("bai"), item, temp, conc, player, isInitial: isInitialTurn }), /* @__PURE__ */ React.createElement(SkillBtn, { skill: SKILLS.yon, active: armedSkill === "yon", onClick: () => onSkillPress("yon"), item, temp, conc, player, isInitial: isInitialTurn, disabled: item.masses.length < 4 }), /* @__PURE__ */ React.createElement(SkillBtn, { skill: SKILLS.midare, active: armedSkill === "midare", onClick: () => onSkillPress("midare"), item, temp, conc, player, isInitial: isInitialTurn, disabled: item.masses.length < 4 }), /* @__PURE__ */ React.createElement(SkillBtn, { skill: SKILLS.san, active: armedSkill === "san", onClick: () => onSkillPress("san"), item, temp, conc, player, isInitial: isInitialTurn }), /* @__PURE__ */ React.createElement(SkillBtn, { skill: SKILLS.nerai, active: armedSkill === "nerai", onClick: () => onSkillPress("nerai"), item, temp, conc, player, isInitial: isInitialTurn, highlight: true }), /* @__PURE__ */ React.createElement(SkillBtn, { skill: SKILLS.cho4, active: armedSkill === "cho4", onClick: () => onSkillPress("cho4"), item, temp, conc, player, isInitial: isInitialTurn, disabled: item.masses.length < 4 }), /* @__PURE__ */ React.createElement(SkillBtn, { skill: SKILLS.naname, active: armedSkill === "naname", onClick: () => onSkillPress("naname"), item, temp, conc, player, isInitial: isInitialTurn, disabled: item.layout !== "2col" || item.masses.length < 4 }), /* @__PURE__ */ React.createElement(SkillBtn, { skill: SKILLS.netsu, active: armedSkill === "netsu", onClick: () => onSkillPress("netsu"), item, temp, conc, player, isInitial: isInitialTurn }), /* @__PURE__ */ React.createElement(SkillBtn, { skill: SKILLS.joneraiUchi, active: armedSkill === "joneraiUchi", onClick: () => onSkillPress("joneraiUchi"), item, temp, conc, player, isInitial: isInitialTurn, disabled: item.masses.length < 2, highlight: true }), /* @__PURE__ */ React.createElement(SkillBtn, { skill: SKILLS.jakunerai, active: armedSkill === "jakunerai", onClick: () => onSkillPress("jakunerai"), item, temp, conc, player, isInitial: isInitialTurn, highlight: true }), /* @__PURE__ */ React.createElement(SkillBtn, { skill: SKILLS.sayuU, active: armedSkill === "sayuU", onClick: () => onSkillPress("sayuU"), item, temp, conc, player, isInitial: isInitialTurn, disabled: item.layout !== "2col" }), /* @__PURE__ */ React.createElement(SkillBtn, { skill: SKILLS.karyoku, active: armedSkill === "karyoku", onClick: () => onSkillPress("karyoku"), item, temp, conc, player, isInitial: isInitialTurn }), /* @__PURE__ */ React.createElement(SkillBtn, { skill: SKILLS.hiyashi, active: armedSkill === "hiyashi", onClick: () => onSkillPress("hiyashi"), item, temp, conc, player, isInitial: isInitialTurn })), /* @__PURE__ */ React.createElement("div", { className: "grid grid-cols-3 gap-1.5 mt-auto" }, /* @__PURE__ */ React.createElement("button", { onClick: () => finalize(), className: "col-span-1 py-2 text-[11px] rounded bg-stone-800 border border-stone-700 text-amber-200/70 active:scale-95" }, "\u4E2D\u65AD"), /* @__PURE__ */ React.createElement(
    "button",
    {
      onClick: () => setConfirmFinish(true),
      className: "col-span-2 py-2 rounded font-bold text-sm transition flex items-center justify-center gap-1 bg-gradient-to-b from-yellow-500 to-amber-700 text-stone-900 border border-yellow-300 active:scale-95"
    },
    /* @__PURE__ */ React.createElement(Sparkles, { size: 14 }),
    "\u3057\u3042\u3052\u308B",
    !allInZone && /* @__PURE__ */ React.createElement("span", { className: "text-[10px] font-normal text-red-900" }, "\uFF08\u30BE\u30FC\u30F3\u5916\u3042\u308A\uFF09")
  )), confirmFinish && /* @__PURE__ */ React.createElement("div", { className: "fixed inset-0 bg-black/85 flex items-center justify-center p-6 z-50", onClick: () => setConfirmFinish(false) }, /* @__PURE__ */ React.createElement("div", { className: "bg-stone-900 border border-amber-700 rounded p-4 max-w-xs w-full", onClick: (e) => e.stopPropagation() }, /* @__PURE__ */ React.createElement("div", { className: "text-amber-100 font-bold text-center mb-2" }, "\u4ED5\u4E0A\u3052\u307E\u3059\u304B\uFF1F"), /* @__PURE__ */ React.createElement("div", { className: "text-xs text-amber-200/70 text-center mb-3" }, "\u3053\u306E\u5185\u5BB9\u3067\u5B8C\u6210\u3055\u305B\u307E\u3059"), /* @__PURE__ */ React.createElement("div", { className: "flex gap-2" }, /* @__PURE__ */ React.createElement("button", { onClick: () => setConfirmFinish(false), className: "flex-1 py-2 rounded bg-stone-800 text-amber-200/80 text-sm border border-stone-700" }, "\u3084\u3081\u308B"), /* @__PURE__ */ React.createElement("button", { onClick: () => {
    setConfirmFinish(false);
    finalize();
  }, className: "flex-1 py-2 rounded bg-gradient-to-b from-yellow-500 to-amber-700 text-stone-900 font-bold text-sm border border-yellow-300" }, "\u3057\u3042\u3052\u308B")))), overlay && /* @__PURE__ */ React.createElement(FullscreenFx, { fx: overlay }));
}
function FullscreenFx({ fx }) {
  const colors = {
    flame: { bg: "from-orange-600/40 via-red-600/30 to-transparent", text: "text-orange-300", border: "border-orange-500/60" },
    frost: { bg: "from-cyan-500/40 via-blue-600/25 to-transparent", text: "text-cyan-200", border: "border-cyan-400/60" },
    crit: { bg: "from-yellow-300/50 via-amber-500/30 to-transparent", text: "text-yellow-200", border: "border-yellow-300/80" },
    hepa: { bg: "from-orange-400/60 via-yellow-300/40 to-pink-500/30", text: "text-yellow-100", border: "border-yellow-200" },
    skill: { bg: "from-amber-700/30 via-stone-900/0 to-transparent", text: "text-amber-200", border: "border-amber-500/40" },
    return: { bg: "from-rose-600/50 via-red-700/40 to-transparent", text: "text-rose-200", border: "border-rose-400" },
    recover: { bg: "from-pink-500/40 via-fuchsia-600/30 to-transparent", text: "text-pink-200", border: "border-pink-400" }
  };
  const c = colors[fx.type] || colors.skill;
  return /* @__PURE__ */ React.createElement("div", { key: fx.key, className: "fixed inset-0 z-40 pointer-events-none flex items-center justify-center", style: { animation: "fx-in .25s ease-out" } }, /* @__PURE__ */ React.createElement("div", { className: `absolute inset-0 bg-gradient-to-b ${c.bg}`, style: { animation: "fx-fade .7s ease-out forwards" } }), fx.type === "crit" && /* @__PURE__ */ React.createElement("div", { className: "absolute inset-0", style: { animation: "flash .25s ease-out", background: "radial-gradient(circle, rgba(253,224,71,.6) 0%, transparent 60%)" } }), fx.type === "hepa" && /* @__PURE__ */ React.createElement("div", { className: "absolute inset-0", style: { animation: "flash .35s ease-out 2", background: "radial-gradient(circle, rgba(253,224,71,.7) 0%, rgba(244,114,182,.3) 40%, transparent 70%)" } }), fx.type === "return" && /* @__PURE__ */ React.createElement("div", { className: "absolute inset-0", style: { animation: "flash .3s ease-out", background: "radial-gradient(circle, rgba(244,63,94,.5) 0%, transparent 65%)" } }), fx.type === "recover" && /* @__PURE__ */ React.createElement("div", { className: "absolute inset-0", style: { animation: "flash .3s ease-out", background: "radial-gradient(circle, rgba(236,72,153,.5) 0%, transparent 65%)" } }), /* @__PURE__ */ React.createElement("div", { className: `relative px-5 py-2 rounded-lg border-2 ${c.border} bg-stone-950/80 backdrop-blur ${c.text} font-bold text-base shadow-2xl`, style: { animation: "fx-pop .5s ease-out", textShadow: "0 0 12px currentColor" } }, fx.label));
}
function MassGauge({ idx, mass, value, ideal, showCheat, anim, float, armed, selected, onTap, mirror }) {
  const v = value;
  const max = mass.zone[1] * 1.18;
  const pct = Math.min(100, v / max * 100);
  const zoneStart = mass.zone[0] / max * 100;
  const zoneEnd = mass.zone[1] / max * 100;
  const idealPct = ideal / max * 100;
  const isOver = v > mass.zone[1];
  const inZone = v >= mass.zone[0] && v <= mass.zone[1];
  const barStyle = mirror ? { right: "0%", width: `${pct}%` } : { left: "0%", width: `${pct}%` };
  const zoneStyle = mirror ? { right: `${zoneStart}%`, width: `${zoneEnd - zoneStart}%` } : { left: `${zoneStart}%`, width: `${zoneEnd - zoneStart}%` };
  const idealStyle = mirror ? { right: `${idealPct}%`, boxShadow: "0 0 6px rgba(253,224,71,1)" } : { left: `${idealPct}%`, boxShadow: "0 0 6px rgba(253,224,71,1)" };
  return /* @__PURE__ */ React.createElement(
    "button",
    {
      onClick: onTap,
      disabled: !armed,
      className: `relative p-1.5 rounded border-2 transition text-left ${selected ? "border-yellow-300 bg-yellow-950/40" : (anim == null ? void 0 : anim.type) === "crit" ? "border-yellow-400 bg-yellow-950/30" : "border-stone-700 bg-stone-900/50"}`,
      style: (anim == null ? void 0 : anim.type) === "crit" ? { animation: "glow .6s, crit-impact .55s" } : (anim == null ? void 0 : anim.type) === "hit" ? { animation: "hit-impact .35s" } : (anim == null ? void 0 : anim.type) === "wind" ? { animation: "wind-up .15s ease-out" } : (anim == null ? void 0 : anim.type) === "return" ? { animation: "shake .35s" } : selected ? { boxShadow: "0 0 14px rgba(253,224,71,.7)" } : {}
    },
    /* @__PURE__ */ React.createElement("div", { className: `flex items-center mb-0.5 ${mirror ? "flex-row-reverse" : ""} justify-between` }, /* @__PURE__ */ React.createElement("div", { className: "text-[9.5px] text-amber-300/70 tracking-wider font-bold" }, "\u30DE\u30B9", idx + 1), /* @__PURE__ */ React.createElement("div", { className: `text-[13px] font-bold tabular-nums ${isOver ? "text-red-400" : inZone ? "text-emerald-300" : "text-amber-100"}` }, v)),
    /* @__PURE__ */ React.createElement("div", { className: "relative h-2.5 bg-stone-950 rounded-full overflow-hidden border border-stone-700" }, /* @__PURE__ */ React.createElement("div", { className: "absolute top-0 bottom-0 bg-emerald-700/40 border-x border-emerald-600/60", style: zoneStyle }), showCheat && /* @__PURE__ */ React.createElement("div", { className: "absolute top-0 bottom-0 w-0.5 bg-yellow-300 z-10", style: idealStyle }), /* @__PURE__ */ React.createElement("div", { className: `absolute top-0 bottom-0 transition-all duration-300 ${isOver ? "bg-red-500" : inZone ? "bg-emerald-400" : "bg-amber-400"}`, style: barStyle })),
    /* @__PURE__ */ React.createElement("div", { className: `flex text-[8.5px] text-stone-500 mt-0.5 tabular-nums ${mirror ? "flex-row-reverse" : ""} justify-between` }, /* @__PURE__ */ React.createElement("span", null, mass.zone[0]), /* @__PURE__ */ React.createElement("span", null, mass.zone[1])),
    float && /* @__PURE__ */ React.createElement("div", { className: `absolute ${mirror ? "left-2" : "right-2"} top-1/2 -translate-y-1/2 font-bold text-sm pointer-events-none ${float.color}`, style: { animation: "float-up .9s forwards" } }, float.text),
    showCheat && /* @__PURE__ */ React.createElement("div", { className: `text-[8.5px] text-yellow-400/70 mt-0.5 tabular-nums ${mirror ? "text-right" : ""}` }, "\u7406\u60F3:", ideal, " \u8AA4\u5DEE:", Math.abs(v - ideal))
  );
}
function StatBar({ label, icon: Icon, value, pct, grad, labelColor, valueColor, flash }) {
  return /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("div", { className: "flex justify-between items-baseline text-[10px] mb-0.5" }, /* @__PURE__ */ React.createElement("span", { className: `tracking-wider flex items-center gap-1 ${labelColor}` }, /* @__PURE__ */ React.createElement(Icon, { size: 10 }), label), /* @__PURE__ */ React.createElement("span", { className: `font-bold tabular-nums ${valueColor} ${flash ? "animate-pulse" : ""}` }, value)), /* @__PURE__ */ React.createElement("div", { className: "h-1.5 bg-stone-950 rounded-full overflow-hidden border border-stone-700" }, /* @__PURE__ */ React.createElement("div", { className: `h-full bg-gradient-to-r ${grad} transition-all duration-300`, style: { width: `${pct}%` } })));
}
function SkillBtn({ skill, active, onClick, item, temp, conc, player, highlight, disabled, isInitial }) {
  const Icon = skill.icon || Hammer;
  const preview = !skill.isUtility ? skill.bases.map((b) => calcDamage(b, temp)) : null;
  const previewMin = preview ? Math.min(...preview) : null;
  const previewMax = preview ? Math.max(...preview) : null;
  let cost = skill.cost;
  if (item && (item.ingotType === "conc" || item.ingotType === "conchalfcrit") && !isInitial) {
    if (is400Multiple(temp)) cost = Math.max(1, Math.floor(cost * 0.5));
    else if (isOnly200(temp)) cost = Math.ceil(cost * 1.5);
  }
  const noConc = cost > conc;
  const notLearned = player && skill.lv && player.level < skill.lv;
  const isDisabled = disabled || noConc || notLearned;
  return /* @__PURE__ */ React.createElement(
    "button",
    {
      onClick,
      disabled: isDisabled,
      className: `relative p-1.5 rounded border text-left transition min-h-[52px] ${notLearned ? "bg-stone-950 border-stone-800 text-stone-700 opacity-50" : isDisabled ? "bg-stone-900 border-stone-800 text-stone-600 opacity-60" : active ? "bg-amber-700 border-amber-300 text-amber-50" : highlight ? "bg-gradient-to-b from-amber-900/80 to-stone-900 border-amber-600/60 text-amber-100 active:scale-95" : "bg-gradient-to-b from-stone-800 to-stone-900 border-stone-600 text-amber-100 active:scale-95"}`
    },
    /* @__PURE__ */ React.createElement("div", { className: "flex items-center justify-between gap-1" }, /* @__PURE__ */ React.createElement("div", { className: "flex items-center gap-0.5 text-[11px] font-bold leading-tight truncate" }, /* @__PURE__ */ React.createElement(Icon, { size: 10, className: "shrink-0" }), /* @__PURE__ */ React.createElement("span", { className: "truncate" }, skill.name)), notLearned ? /* @__PURE__ */ React.createElement("span", { className: "text-[8.5px] tabular-nums shrink-0 text-red-400/70" }, "Lv", skill.lv) : /* @__PURE__ */ React.createElement("span", { className: `text-[9px] tabular-nums shrink-0 ${noConc ? "text-red-400" : "text-cyan-400/80"}` }, cost)),
    !notLearned && preview && /* @__PURE__ */ React.createElement("div", { className: "text-[9px] text-amber-300/60 tabular-nums leading-tight" }, previewMin, "\u301C", previewMax),
    !notLearned && skill.isUtility && /* @__PURE__ */ React.createElement("div", { className: "text-[9px] text-orange-300/70 leading-tight" }, skill.tempChange > 0 ? `+${skill.tempChange}\u2103` : `${skill.tempChange}\u2103`),
    notLearned && /* @__PURE__ */ React.createElement("div", { className: "text-[8.5px] text-stone-600 leading-tight" }, "\u672A\u7FD2\u5F97")
  );
}
function ResultScreen({ item, result, ideals, values, onRetry, onExit }) {
  const { grade, totalError, detail, concUsed } = result;
  const gradeData = {
    great: { stars: 3, label: "\u5927\u6210\u529F\uFF01", color: "text-yellow-300", bg: "from-yellow-600 to-amber-800", desc: "\u7406\u60F3\u5024\u3074\u3063\u305F\u308A\uFF01\u4F1A\u5FC3\u306E\u51FA\u6765\u6804\u3048" },
    good: { stars: 2, label: "\u6210\u529F", color: "text-emerald-300", bg: "from-emerald-700 to-emerald-900", desc: "\u3088\u3044\u51FA\u6765\u3002\u30D0\u30B6\u30FC\u3067\u58F2\u308C\u308B\u54C1\u8CEA" },
    ok: { stars: 1, label: "\u6210\u529F", color: "text-amber-300", bg: "from-stone-700 to-stone-900", desc: "\u306A\u3093\u3068\u304B\u6210\u529F\u3002\u4E00\u767A\u4ED5\u4E0A\u3052\u5411\u304D" },
    fail: { stars: 0, label: "\u5931\u6557", color: "text-red-400", bg: "from-red-900 to-stone-900", desc: "\u6210\u529F\u30BE\u30FC\u30F3\u5916\u306E\u30DE\u30B9\u304C\u3042\u3063\u305F" }
  };
  const g = gradeData[grade];
  let orbCount = null;
  if (item.id === "rainbowOrb") {
    orbCount = grade === "great" ? 10 : grade === "good" ? 3 : grade === "ok" ? 2 : 1;
  }
  return /* @__PURE__ */ React.createElement("div", { className: "min-h-screen flex flex-col px-4 pt-6 pb-6" }, /* @__PURE__ */ React.createElement("div", { className: "text-center mb-4", style: { animation: "rise .6s" } }, /* @__PURE__ */ React.createElement("div", { className: "text-xs text-amber-400/60 tracking-widest mb-1" }, "RESULT"), /* @__PURE__ */ React.createElement("div", { className: `text-3xl font-bold ${g.color} mb-2`, style: { textShadow: "0 0 18px currentColor" } }, g.label), /* @__PURE__ */ React.createElement("div", { className: "flex justify-center gap-1 mb-2" }, [1, 2, 3].map((i) => /* @__PURE__ */ React.createElement(Star, { key: i, size: 28, className: i <= g.stars ? "fill-yellow-300 text-yellow-300" : "text-stone-700", style: i <= g.stars ? { filter: "drop-shadow(0 0 6px rgba(253,224,71,.8))" } : {} }))), /* @__PURE__ */ React.createElement("div", { className: "text-sm text-amber-200/70" }, g.desc)), /* @__PURE__ */ React.createElement("div", { className: `bg-gradient-to-b ${g.bg} border border-amber-700/50 rounded p-3 mb-3` }, /* @__PURE__ */ React.createElement("div", { className: "text-center text-amber-100 font-bold mb-1" }, item.name), orbCount !== null && /* @__PURE__ */ React.createElement("div", { className: "text-center text-base text-amber-50 font-bold" }, "\u8679\u8272\u306E\u30AA\u30FC\u30D6 \xD7", orbCount, " \u500B \u5B8C\u6210\uFF01"), /* @__PURE__ */ React.createElement("div", { className: "text-center text-xs text-amber-200/70 mt-1" }, "\u7DCF\u8AA4\u5DEE: ", /* @__PURE__ */ React.createElement("span", { className: "font-bold text-amber-100 tabular-nums" }, totalError), /* @__PURE__ */ React.createElement("span", { className: "text-stone-300/70" }, " / \u5927\u6210\u529F:", item.tolerance.great, "\u307E\u3067"), concUsed !== void 0 && /* @__PURE__ */ React.createElement("span", { className: "ml-2 text-cyan-300/80" }, "\u96C6\u4E2D\u529B\u4F7F\u7528: ", /* @__PURE__ */ React.createElement("span", { className: "tabular-nums font-bold" }, concUsed)))), /* @__PURE__ */ React.createElement("div", { className: "bg-stone-900/80 border border-stone-700 rounded p-3 mb-4" }, /* @__PURE__ */ React.createElement("div", { className: "text-xs text-amber-300/80 mb-2 font-bold" }, "\u30DE\u30B9\u5225 \u8AA4\u5DEE"), /* @__PURE__ */ React.createElement("div", { className: "space-y-1" }, detail.map((d) => /* @__PURE__ */ React.createElement("div", { key: d.idx, className: "flex items-center justify-between text-[11px]" }, /* @__PURE__ */ React.createElement("div", { className: "text-amber-200/80" }, "\u30DE\u30B9", d.idx + 1), /* @__PURE__ */ React.createElement("div", { className: "flex items-center gap-1.5 text-stone-300 tabular-nums" }, /* @__PURE__ */ React.createElement("span", null, "\u5024:", d.value), /* @__PURE__ */ React.createElement("span", { className: "text-stone-500" }, "/"), /* @__PURE__ */ React.createElement("span", { className: "text-yellow-400/80" }, "\u7406\u60F3:", d.ideal), !d.inZone && /* @__PURE__ */ React.createElement("span", { className: "text-[9px] text-red-400/80" }, "[\u570F\u5916]"), /* @__PURE__ */ React.createElement("span", { className: `px-1.5 py-0.5 rounded text-[10px] font-bold ${d.err === 0 ? "bg-yellow-700 text-yellow-100" : d.err <= 2 ? "bg-emerald-800 text-emerald-100" : d.err <= 5 ? "bg-stone-700 text-stone-300" : d.err <= 10 ? "bg-orange-900 text-orange-200" : "bg-red-900 text-red-200"}` }, "\u8AA4\u5DEE", d.err)))))), /* @__PURE__ */ React.createElement("div", { className: "space-y-2" }, /* @__PURE__ */ React.createElement("button", { onClick: onRetry, className: "w-full py-3 rounded bg-gradient-to-b from-amber-700 to-amber-900 border border-amber-500 text-amber-50 font-bold text-sm active:scale-95 flex items-center justify-center gap-2" }, /* @__PURE__ */ React.createElement(RotateCcw, { size: 14 }), " \u3082\u3046\u4E00\u5EA6\u53E9\u304F"), /* @__PURE__ */ React.createElement("button", { onClick: onExit, className: "w-full py-2 rounded bg-stone-800 border border-stone-700 text-amber-200/80 text-sm active:scale-95" }, "\u5546\u6750\u9078\u629E\u306B\u623B\u308B")));
}
function HelpModal({ onClose }) {
  return /* @__PURE__ */ React.createElement("div", { className: "fixed inset-0 bg-black/90 z-50 overflow-y-auto", onClick: onClose }, /* @__PURE__ */ React.createElement("div", { className: "min-h-full flex items-start justify-center p-3" }, /* @__PURE__ */ React.createElement("div", { className: "bg-stone-900 border border-amber-700/60 rounded max-w-md w-full p-4", onClick: (e) => e.stopPropagation() }, /* @__PURE__ */ React.createElement("div", { className: "flex items-center justify-between mb-3" }, /* @__PURE__ */ React.createElement("div", { className: "text-amber-100 font-bold" }, "\u9053\u5177\u935B\u51B6 \u3042\u305D\u3073\u304B\u305F"), /* @__PURE__ */ React.createElement("button", { onClick: onClose, className: "p-1 text-amber-200/60" }, /* @__PURE__ */ React.createElement(X, { size: 18 }))), /* @__PURE__ */ React.createElement("div", { className: "space-y-3 text-xs text-amber-100/85 leading-relaxed" }, /* @__PURE__ */ React.createElement(Section, { title: "\u57FA\u672C\u306E\u306A\u304C\u308C" }, "\u5730\u91D1\u3092\u53E9\u3044\u3066\u5404\u30DE\u30B9\u306E\u30B2\u30FC\u30B8\u3092", /* @__PURE__ */ React.createElement("span", { className: "text-emerald-300" }, "\u7DD1\u306E\u6210\u529F\u30BE\u30FC\u30F3"), "\u5185\u306B\u53CE\u3081\u3001\u300C\u3057\u3042\u3052\u308B\u300D\u3067\u5B8C\u6210\u3055\u305B\u307E\u3059\u3002\u5404\u30DE\u30B9\u306B\u306F\u898B\u3048\u306A\u3044", /* @__PURE__ */ React.createElement("span", { className: "text-yellow-300" }, "\u57FA\u6E96\u5024\uFF08\u7406\u60F3\u5024\uFF09"), "\u304C\u3042\u308A\u3001\u3053\u308C\u306B\u8FD1\u3044\u307B\u3069", /* @__PURE__ */ React.createElement("span", { className: "text-yellow-300" }, "\u5927\u6210\u529F(\u26053)"), "\u306B\u306A\u308A\u307E\u3059\u3002"), /* @__PURE__ */ React.createElement(Section, { title: "\u64CD\u4F5C\u306E\u306A\u304C\u308C" }, /* @__PURE__ */ React.createElement("strong", null, "\u4E0B\u306E\u7279\u6280\u30DC\u30BF\u30F3\u3092\u30BF\u30C3\u30D7 \u2192 \u4E0A\u306E\u30DE\u30B9\u3092\u30BF\u30C3\u30D7 \u2192 \u6C7A\u5B9A\u30DC\u30BF\u30F3\u3067\u767A\u52D5"), "\u3002", /* @__PURE__ */ React.createElement("br", null), "\u5BFE\u8C61\u30DE\u30B9\u304C\u8981\u3089\u306A\u3044\u7279\u6280\uFF08\u706B\u529B\u4E0A\u3052\u30FB\u51B7\u3084\u3057\u8FBC\u307F\u30FB\u307F\u3060\u308C\u6253\u3061\u30FB4\u30DE\u30B9\u5546\u6750\u306E4\u9023\u6253\u3061\u7CFB\uFF09\u306F\u30DE\u30B9\u9078\u629E\u4E0D\u8981\u3002", /* @__PURE__ */ React.createElement("br", null), "\u9078\u629E\u4E2D\u306E\u7279\u6280\u3092\u3082\u3046\u4E00\u5EA6\u30BF\u30C3\u30D7\u3001\u307E\u305F\u306F\u300C\u53D6\u6D88\u300D\u3067\u53D6\u6D88\u3002"), /* @__PURE__ */ React.createElement(Section, { title: "\u6E29\u5EA6\u306E\u3057\u304F\u307F" }, "\u6E29\u5EA6\u306F", /* @__PURE__ */ React.createElement("span", { className: "text-orange-300" }, "1000\u2103"), "\u30B9\u30BF\u30FC\u30C8\u30021\u56DE\u306E\u7279\u6280\u306750\u2103\u4E0B\u304C\u308B\u3002", /* @__PURE__ */ React.createElement("br", null), "\u5A01\u529B = \u57FA\u6E96\u5024 \xD7 (1000+\u6E29\u5EA6) \xF7 2000", /* @__PURE__ */ React.createElement("br", null), /* @__PURE__ */ React.createElement("span", { className: "text-yellow-300" }, "2000\u2103\u30671.5\u500D"), "\u3001", /* @__PURE__ */ React.createElement("span", { className: "text-cyan-300" }, "0\u2103\u30670.5\u500D"), "\u30020\u2103\u3067\u5F37\u5236\u7D42\u4E86\u3002", /* @__PURE__ */ React.createElement("br", null), "\u6E29\u5EA6\u306F2000\u2103\u3092\u8D85\u3048\u3066\u3082\u4E0A\u304C\u308B\u304C\u3001\u30C0\u30E1\u30FC\u30B8\u8A08\u7B97\u306F2000\u2103\u3067\u6253\u3061\u6B62\u3081\u3002"), /* @__PURE__ */ React.createElement(Section, { title: "\u4F1A\u5FC3\u306E\u3066\u3054\u305F\u3048" }, "\u53E9\u3044\u305F\u6642\u306B\u307E\u308C\u306B\u767A\u751F\u3057\u3001", /* @__PURE__ */ React.createElement("span", { className: "text-yellow-300" }, "\u5A01\u529B2\u500D"), "\uFF0B\u73FE\u5728\u5024\u304C\u7406\u60F3\u5024\u672A\u6E80\u30672\u500D\u6253\u304C\u7406\u60F3\u5024\u3092\u8D85\u3048\u305D\u3046\u306A\u5834\u5408\u306F", /* @__PURE__ */ React.createElement("span", { className: "text-yellow-300" }, "\u57FA\u6E96\u5024\u3074\u3063\u305F\u308A\u3067\u6B62\u307E\u308B"), "\u3002", /* @__PURE__ */ React.createElement("br", null), "\u73FE\u5728\u5024\u304C\u3059\u3067\u306B\u7406\u60F3\u5024\u4EE5\u4E0A\u306E\u5834\u5408\u3001\u4F1A\u5FC3\u306F", /* @__PURE__ */ React.createElement("span", { className: "text-cyan-300" }, "\u300C\u898B\u9001\u308A\u300D\uFF08\u30C0\u30E1\u30FC\u30B80\uFF09"), "\u306B\u306A\u308A\u3001\u306F\u307F\u51FA\u3055\u306A\u3044\u3002", /* @__PURE__ */ React.createElement("br", null), "\u300C\u306D\u3089\u3044\u6253\u3061\u300D\u300C\u4E0A\u4E0B\u306D\u3089\u3044\u6253\u3061\u300D\u306F\u4F1A\u5FC3\u7387\u304C\u5927\u5E45UP\u3002"), /* @__PURE__ */ React.createElement(Section, { title: "\u5730\u91D1\u7279\u6027 (200\u2103\u306E\u500D\u6570\u3067\u767A\u52D5)" }, /* @__PURE__ */ React.createElement("div", { className: "mt-1 space-y-1.5" }, /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("span", { className: "text-rose-400 font-bold" }, "\u623B\u308A\u5730\u91D1"), "\uFF1A\u6210\u529F\u30BE\u30FC\u30F3\u5916\u306E\u30DE\u30B9\u304C\u3042\u308B\u5834\u5408\u306E\u307F\u767A\u52D5\u3002\u2460\u30BE\u30FC\u30F3\u304B\u3089\u98DB\u3073\u51FA\u3057\u305F\u6700\u9032\u884C\u30DE\u30B9\u3001\u2461\u306A\u3051\u308C\u3070\u30BE\u30FC\u30F3\u306B\u6700\u3082\u8FD1\u3044\u672A\u9054\u30DE\u30B9\u304C12\u623B\u308B\u3002\u5168\u30DE\u30B9\u30BE\u30FC\u30F3\u5185\u306A\u3089\u767A\u52D5\u3057\u306A\u3044\u3002\u8679\u8272\u306E\u30AA\u30FC\u30D6\u3082\u3053\u306E\u7279\u6027\u3002"), /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("span", { className: "text-violet-400 font-bold" }, "\u500D\u534A\u5730\u91D1"), "\uFF1A", React.createElement("span", { className: "text-violet-300" }, "400\u500D\u6570(400/800/1200/1600/2000)\u3067\u5A01\u529B2\u500D"), "\u3001", React.createElement("span", { className: "text-rose-300" }, "200\u500D\u6570\u306E\u307F(200/600/1000\u2026)\u3067\u5A01\u529B1/2"), "\u3002\u30E9\u30F3\u30C0\u30E0\u3067\u306F\u306A\u304F\u6E29\u5EA6\u3067\u78BA\u5B9A\u3059\u308B\u3002"), /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("span", { className: "text-cyan-400 font-bold" }, "\u96C6\u4E2D\u5909\u5316\u5730\u91D1"), "\uFF1A", /* @__PURE__ */ React.createElement("span", { className: "text-emerald-300" }, "400\u500D\u6570(400/800/1200/1600/2000)\u3067\u6D88\u8CBB1/2"), "\u3001", /* @__PURE__ */ React.createElement("span", { className: "text-cyan-300" }, "200\u500D\u6570\u306E\u307F(200/600/1000\u2026)\u3067\u6D88\u8CBB1.5\u500D\uFF0B\u4F1A\u5FC3\u7387UP"), "\u3002\u534A\u6E1B\u30BF\u30FC\u30F3\u3092\u6D3B\u7528\u3057\u3088\u3046\u3002"), /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("span", { className: "text-yellow-300 font-bold" }, "\u5A01\u529B\u4F1A\u5FC3\u5730\u91D1"), "\uFF1A\u5A01\u529B2\u500D\uFF06\u4F1A\u5FC3\u6FC0\u5897\uFF08\u767A\u5149\u30BF\u30FC\u30F3\uFF09\u3002"), /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("span", { className: "text-fuchsia-400 font-bold" }, "\u96C6\u4E2D\u5909\u5316\uFF0B\u4F1A\u5FC3\u534A\u6E1B(\u8D85\u304B\u304C\u3084\u304D)"), "\uFF1A", /* @__PURE__ */ React.createElement("span", { className: "text-emerald-300" }, "400\u500D\u6570\u3067\u6D88\u8CBB1/2(\u30C0\u30E1\u30FC\u30B8\u306F\u901A\u5E38)"), "\u3001", /* @__PURE__ */ React.createElement("span", { className: "text-fuchsia-300" }, "200\u500D\u6570\u306E\u307F\u3067\u6D88\u8CBB1.5\u500D\uFF0B\u4F1A\u5FC3\u7387\u534A\u6E1B"), "\u3002\u30C7\u30E1\u30EA\u30C3\u30C8\u30BF\u30FC\u30F3\u306F\u5FC5\u305A\u5916\u3059\u3002"))), /* @__PURE__ */ React.createElement(Section, { title: "\u8AA4\u5DEE\u5224\u5B9A" }, "\u5404\u30DE\u30B9\u306E\u8AA4\u5DEE = |\u73FE\u5728\u5024 - \u7406\u60F3\u5024|\uFF08\u57FA\u6E96\u5024\u3068\u306E\u5358\u7D14\u306A\u5DEE\uFF09\u3002", /* @__PURE__ */ React.createElement("br", null), /* @__PURE__ */ React.createElement("span", { className: "text-yellow-300" }, "\u5168\u30DE\u30B9\u306E\u8AA4\u5DEE\u5408\u8A08"), "\u306E\u307F\u3067\u5B8C\u6210\u5EA6\u304C\u6C7A\u307E\u308A\u3001\u26053/\u26052/\u26051/\u5931\u6557\u306E\u95BE\u5024\u306F\u5546\u6750\u3054\u3068\u306B\u7570\u306A\u308B\u3002", /* @__PURE__ */ React.createElement("br", null), "\u6210\u529F\u30BE\u30FC\u30F3\u5916\u306E\u30DE\u30B9\u304C\u3042\u3063\u3066\u3082\u3001\u5408\u8A08\u8AA4\u5DEE\u304C\u5C0F\u3055\u3051\u308C\u3070\u26051\u3084\u26052\u3067\u5B8C\u6210\u53EF\u80FD\u3002"), /* @__PURE__ */ React.createElement(Section, { title: "\u7DF4\u7FD2\u7528\u6A5F\u80FD" }, "\u53F3\u4E0A\u306E ", /* @__PURE__ */ React.createElement(Info, { size: 11, className: "inline" }), " \u30DC\u30BF\u30F3\u3067", /* @__PURE__ */ React.createElement("span", { className: "text-yellow-300" }, "\u7406\u60F3\u5024\u3092\u8868\u793A"), "\u3067\u304D\u307E\u3059\u3002\u57FA\u6E96\u5024\u304C\u898B\u3048\u308B\u72B6\u614B\u3067\u6E29\u5EA6\u5225\u306E\u5A01\u529B\u611F\u899A\u3092\u8EAB\u306B\u3064\u3051\u3088\u3046\u3002"), /* @__PURE__ */ React.createElement(Section, { title: "\u30CF\u30F3\u30DE\u30FC\u3068\u5FC5\u6BBA\u6280" }, "\u30BF\u30A4\u30C8\u30EB\u753B\u9762\u306E\u30D7\u30ED\u30D5\u30A3\u30FC\u30EB\u6B04\u304B\u3089", /* @__PURE__ */ React.createElement("span", { className: "text-yellow-300" }, "\u8077\u4EBA\u30EC\u30D9\u30EB(\u6700\u592780)"), "\u3068", /* @__PURE__ */ React.createElement("span", { className: "text-yellow-300" }, "\u935B\u51B6\u30CF\u30F3\u30DE\u30FC"), "\u3092\u5909\u66F4\u3067\u304D\u307E\u3059\u3002", /* @__PURE__ */ React.createElement("br", null), "\u30CF\u30F3\u30DE\u30FC\u3054\u3068\u306B\u96C6\u4E2D\u529B\u30DC\u30FC\u30CA\u30B9\u3068\u4F1A\u5FC3\u7387\u304C\u7570\u306A\u308A\u307E\u3059\u3002", /* @__PURE__ */ React.createElement("br", null), /* @__PURE__ */ React.createElement("span", { className: "text-pink-300" }, "\u5947\u8DE1\u30CF\u30F3\u30DE\u30FC"), "\uFF1A\u958B\u59CB\u664220%\u3067\u96C6\u4E2D+30\u3002", /* @__PURE__ */ React.createElement("br", null), /* @__PURE__ */ React.createElement("span", { className: "text-yellow-300" }, "\u5149\u30CF\u30F3\u30DE\u30FC"), "\uFF1A\u958B\u59CB\u664210% + \u6253\u6483\u6642\u306B\u6642\u3005\u300C\u30D8\u30D1\u30A4\u30C8\u30B9\u306E\u708E\u300D\u3092\u30C1\u30E3\u30FC\u30B8\u3002\u767A\u52D5\u3057\u305F\u6B21\u306E\u6253\u6483\u306F", /* @__PURE__ */ React.createElement("span", { className: "text-yellow-300" }, "\u78BA\u5B9A\u4F1A\u5FC3"), "\u30024\u9023\u6253\u3061\u7CFB\u3068\u7D44\u307F\u5408\u308F\u305B\u308C\u3070\u5168\u30DE\u30B9\u4F1A\u5FC3\u3082\u72D9\u3048\u308B\uFF01"), /* @__PURE__ */ React.createElement(Section, { title: "\u7279\u6280\u7FD2\u5F97\u3068\u30D1\u30C3\u30B7\u30D6" }, "\u7279\u6280\u306F\u8077\u4EBA\u30EC\u30D9\u30EB\u3067\u7FD2\u5F97\uFF1A\u4E0A\u4E0B\u6253\u3061(Lv2)/\u3066\u304B\u3052\u3093\u6253\u3061(Lv3)/2\u500D\u6253\u3061(Lv5)/\u706B\u529B\u4E0A\u3052(Lv7)/4\u9023\u6253\u3061(Lv11)/\u307F\u3060\u308C\u6253\u3061(Lv13)/3\u500D\u6253\u3061(Lv16)/\u306D\u3089\u3044\u6253\u3061(Lv23)/\u8D854\u9023\u6253\u3061(Lv27)/\u51B7\u3084\u3057\u8FBC\u307F(Lv33)/\u306A\u306A\u3081\u6253\u3061(Lv38)/\u71B1\u98A8\u304A\u308D\u3057(Lv47)/\u4E0A\u4E0B\u306D\u3089\u3044\u6253\u3061(Lv52)/\u5F31\u306D\u3089\u3044\u6253\u3061(Lv75)/\u5DE6\u53F3\u6253\u3061(Lv80)\u3002", /* @__PURE__ */ React.createElement("br", null), "\u3055\u3089\u306B", /* @__PURE__ */ React.createElement("span", { className: "text-yellow-300" }, "\u30D1\u30C3\u30B7\u30D6\u4F1A\u5FC3UP"), "\uFF1ALv10\u3067+0.1%\u3001Lv20\u3067+0.2%\u3001Lv30\u3067+0.3%\uFF08\u7D2F\u7A4D\u3067Lv30\u4EE5\u4E0A\u306F+0.6%\uFF09\u3002")), /* @__PURE__ */ React.createElement("button", { onClick: onClose, className: "w-full mt-4 py-2 rounded bg-amber-700 text-amber-50 font-bold text-sm active:scale-95" }, "\u3068\u3058\u308B"))));
}
function Section({ title, children }) {
  return /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("div", { className: "text-amber-300 font-bold text-xs mb-1 tracking-wider" }, "\u258C", title), /* @__PURE__ */ React.createElement("div", null, children));
}
function StatsModal({ stats, onReset, onClose }) {
  const items = ITEMS.filter((item) => {
    var _a;
    return ((_a = stats[item.id]) == null ? void 0 : _a.runs) > 0;
  });
  const total = Object.values(stats).reduce((acc, s) => ({
    runs: acc.runs + (s.runs || 0),
    great: acc.great + (s.great || 0),
    good: acc.good + (s.good || 0),
    ok: acc.ok + (s.ok || 0),
    fail: acc.fail + (s.fail || 0)
  }), { runs: 0, great: 0, good: 0, ok: 0, fail: 0 });
  const rate = (n, d) => d > 0 ? (n / d * 100).toFixed(1) : "0.0";
  return /* @__PURE__ */ React.createElement("div", { className: "fixed inset-0 bg-black/90 z-50 overflow-y-auto", onClick: onClose }, /* @__PURE__ */ React.createElement("div", { className: "min-h-full flex items-start justify-center p-3" }, /* @__PURE__ */ React.createElement("div", { className: "bg-stone-900 border border-amber-700/60 rounded max-w-md w-full p-4", onClick: (e) => e.stopPropagation() }, /* @__PURE__ */ React.createElement("div", { className: "flex items-center justify-between mb-3" }, /* @__PURE__ */ React.createElement("div", { className: "flex items-center gap-2 text-amber-100 font-bold" }, /* @__PURE__ */ React.createElement(Trophy, { size: 16, className: "text-yellow-300" }), " \u6210\u7E3E\u8A18\u9332"), /* @__PURE__ */ React.createElement("button", { onClick: onClose, className: "p-1 text-amber-200/60" }, /* @__PURE__ */ React.createElement(X, { size: 18 }))), total.runs === 0 ? /* @__PURE__ */ React.createElement("div", { className: "py-8 text-center text-stone-400 text-sm" }, "\u307E\u3060\u935B\u51B6\u3057\u3066\u3044\u307E\u305B\u3093\u3002", /* @__PURE__ */ React.createElement("br", null), "\u5546\u6750\u3092\u9078\u3093\u3067\u53E9\u3044\u3066\u307F\u3088\u3046\uFF01") : /* @__PURE__ */ React.createElement(React.Fragment, null, /* @__PURE__ */ React.createElement("div", { className: "bg-gradient-to-b from-amber-950/50 to-stone-900 border border-amber-700/40 rounded p-3 mb-3" }, /* @__PURE__ */ React.createElement("div", { className: "text-[10px] text-amber-400/70 mb-2 tracking-wider text-center" }, "TOTAL \xB7 \u5168\u4F53\u6210\u7E3E"), /* @__PURE__ */ React.createElement("div", { className: "text-center mb-2" }, /* @__PURE__ */ React.createElement("div", { className: "text-3xl font-bold text-yellow-300 tabular-nums", style: { textShadow: "0 0 10px rgba(253,224,71,.6)" } }, rate(total.great, total.runs), /* @__PURE__ */ React.createElement("span", { className: "text-base ml-0.5" }, "%")), /* @__PURE__ */ React.createElement("div", { className: "text-[10px] text-amber-200/70" }, "\u5927\u6210\u529F\u7387\uFF08", total.runs, "\u56DE\u4E2D", total.great, "\u56DE\uFF09")), /* @__PURE__ */ React.createElement("div", { className: "grid grid-cols-4 gap-1 text-[10px] tabular-nums" }, /* @__PURE__ */ React.createElement("div", { className: "bg-yellow-900/40 rounded py-1 text-center" }, /* @__PURE__ */ React.createElement("div", { className: "text-yellow-300 font-bold" }, "\u26053"), /* @__PURE__ */ React.createElement("div", { className: "text-amber-100" }, total.great)), /* @__PURE__ */ React.createElement("div", { className: "bg-emerald-900/40 rounded py-1 text-center" }, /* @__PURE__ */ React.createElement("div", { className: "text-emerald-300 font-bold" }, "\u26052"), /* @__PURE__ */ React.createElement("div", { className: "text-amber-100" }, total.good)), /* @__PURE__ */ React.createElement("div", { className: "bg-stone-800 rounded py-1 text-center" }, /* @__PURE__ */ React.createElement("div", { className: "text-amber-300 font-bold" }, "\u26051"), /* @__PURE__ */ React.createElement("div", { className: "text-amber-100" }, total.ok)), /* @__PURE__ */ React.createElement("div", { className: "bg-red-950/60 rounded py-1 text-center" }, /* @__PURE__ */ React.createElement("div", { className: "text-red-400 font-bold" }, "\u5931\u6557"), /* @__PURE__ */ React.createElement("div", { className: "text-amber-100" }, total.fail)))), /* @__PURE__ */ React.createElement("div", { className: "text-[10px] text-amber-400/70 mb-1.5 tracking-wider" }, "\u258C\u5546\u6750\u5225"), /* @__PURE__ */ React.createElement("div", { className: "space-y-1.5 mb-3" }, items.map((item) => {
    const s = stats[item.id];
    const greatRate = s.great / s.runs * 100;
    const successRate = (s.great + s.good + s.ok) / s.runs * 100;
    return /* @__PURE__ */ React.createElement("div", { key: item.id, className: "bg-stone-950/60 border border-stone-700 rounded p-2" }, /* @__PURE__ */ React.createElement("div", { className: "flex items-center justify-between mb-1" }, /* @__PURE__ */ React.createElement("div", { className: "font-bold text-amber-100 text-[12px] truncate" }, item.name), /* @__PURE__ */ React.createElement("div", { className: "text-[10px] text-stone-400 tabular-nums shrink-0" }, s.runs, "\u56DE")), /* @__PURE__ */ React.createElement("div", { className: "grid grid-cols-4 gap-1 text-[10px] tabular-nums mb-1" }, /* @__PURE__ */ React.createElement("div", { className: "text-center" }, /* @__PURE__ */ React.createElement("span", { className: "text-yellow-300" }, "\u26053"), " ", /* @__PURE__ */ React.createElement("span", { className: "text-amber-100" }, s.great)), /* @__PURE__ */ React.createElement("div", { className: "text-center" }, /* @__PURE__ */ React.createElement("span", { className: "text-emerald-300" }, "\u26052"), " ", /* @__PURE__ */ React.createElement("span", { className: "text-amber-100" }, s.good)), /* @__PURE__ */ React.createElement("div", { className: "text-center" }, /* @__PURE__ */ React.createElement("span", { className: "text-amber-300" }, "\u26051"), " ", /* @__PURE__ */ React.createElement("span", { className: "text-amber-100" }, s.ok)), /* @__PURE__ */ React.createElement("div", { className: "text-center" }, /* @__PURE__ */ React.createElement("span", { className: "text-red-400" }, "\u5931\u6557"), " ", /* @__PURE__ */ React.createElement("span", { className: "text-amber-100" }, s.fail))), /* @__PURE__ */ React.createElement("div", { className: "relative h-1.5 bg-stone-800 rounded-full overflow-hidden mb-1" }, /* @__PURE__ */ React.createElement("div", { className: "absolute inset-y-0 left-0 bg-gradient-to-r from-amber-300 to-yellow-300", style: { width: `${greatRate}%` } }), /* @__PURE__ */ React.createElement("div", { className: "absolute inset-y-0 left-0 bg-gradient-to-r from-emerald-500/0 to-emerald-500/40", style: { width: `${successRate}%`, mixBlendMode: "overlay" } })), /* @__PURE__ */ React.createElement("div", { className: "flex justify-between text-[9px] text-stone-400 tabular-nums" }, /* @__PURE__ */ React.createElement("span", null, "\u5927\u6210\u529F\u7387: ", /* @__PURE__ */ React.createElement("span", { className: "text-yellow-300 font-bold" }, greatRate.toFixed(1), "%")), /* @__PURE__ */ React.createElement("span", null, "\u6210\u529F\u7387: ", /* @__PURE__ */ React.createElement("span", { className: "text-emerald-300 font-bold" }, successRate.toFixed(1), "%")), /* @__PURE__ */ React.createElement("span", null, "\u6700\u5C0F\u8AA4\u5DEE: ", /* @__PURE__ */ React.createElement("span", { className: "text-amber-200" }, s.bestError))));
  })), /* @__PURE__ */ React.createElement("button", { onClick: () => {
    if (window.confirm("\u5168\u3066\u306E\u6210\u7E3E\u8A18\u9332\u3092\u30EA\u30BB\u30C3\u30C8\u3057\u307E\u3059\u304B\uFF1F")) onReset();
  }, className: "w-full py-1.5 rounded bg-stone-800 border border-red-900/50 text-red-300/80 text-[11px] active:scale-95" }, "\u6210\u7E3E\u3092\u30EA\u30BB\u30C3\u30C8")), /* @__PURE__ */ React.createElement("button", { onClick: onClose, className: "w-full mt-3 py-2 rounded bg-amber-700 text-amber-50 font-bold text-sm active:scale-95" }, "\u3068\u3058\u308B"))));
}
function SettingsModal({ player, onChange, onClose }) {
  const [level, setLevel] = useState(player.level);
  const [hammerKey, setHammerKey] = useState(player.hammer);
  const [stars, setStars] = useState(player.stars);
  const hammer = HAMMERS[hammerKey];
  const conc = calcBaseConc(level) + hammer.conc;
  const crit = calcCritBase(level, hammerKey, stars);
  const apply = () => {
    onChange({ level, hammer: hammerKey, stars });
    onClose();
  };
  const presets = [
    { lv: 30, h: "silver", s: 2, label: "Lv30 \u9280\u26052" },
    { lv: 50, h: "platinum", s: 3, label: "Lv50 \u30D7\u30E9\u30C1\u30CA\u26053" },
    { lv: 60, h: "cho", s: 3, label: "Lv60 \u8D85\u26053" },
    { lv: 70, h: "miracle", s: 3, label: "Lv70 \u5947\u8DE1\u26053" },
    { lv: 80, h: "light", s: 3, label: "Lv80 \u5149\u26053" }
  ];
  return /* @__PURE__ */ React.createElement("div", { className: "fixed inset-0 bg-black/90 z-50 overflow-y-auto", onClick: onClose }, /* @__PURE__ */ React.createElement("div", { className: "min-h-full flex items-start justify-center p-3" }, /* @__PURE__ */ React.createElement("div", { className: "bg-stone-900 border border-amber-700/60 rounded max-w-md w-full p-4", onClick: (e) => e.stopPropagation() }, /* @__PURE__ */ React.createElement("div", { className: "flex items-center justify-between mb-3" }, /* @__PURE__ */ React.createElement("div", { className: "text-amber-100 font-bold" }, "\u30D7\u30EC\u30A4\u30E4\u30FC\u8A2D\u5B9A"), /* @__PURE__ */ React.createElement("button", { onClick: onClose, className: "p-1 text-amber-200/60" }, /* @__PURE__ */ React.createElement(X, { size: 18 }))), /* @__PURE__ */ React.createElement("div", { className: "mb-3" }, /* @__PURE__ */ React.createElement("div", { className: "text-[10px] text-amber-400/70 mb-1 tracking-wider" }, "\u258C\u30D7\u30EA\u30BB\u30C3\u30C8"), /* @__PURE__ */ React.createElement("div", { className: "grid grid-cols-2 gap-1" }, presets.map((p) => /* @__PURE__ */ React.createElement(
    "button",
    {
      key: p.label,
      onClick: () => {
        setLevel(p.lv);
        setHammerKey(p.h);
        setStars(p.s);
      },
      className: "text-[10px] py-1 px-2 bg-stone-800 border border-stone-700 rounded text-amber-200/80 active:scale-95"
    },
    p.label
  )))), /* @__PURE__ */ React.createElement("div", { className: "mb-3" }, /* @__PURE__ */ React.createElement("div", { className: "flex items-baseline justify-between mb-1" }, /* @__PURE__ */ React.createElement("div", { className: "text-[11px] text-amber-300 font-bold tracking-wider" }, "\u258C\u8077\u4EBA\u30EC\u30D9\u30EB"), /* @__PURE__ */ React.createElement("div", { className: "text-amber-100 font-bold tabular-nums" }, "Lv.", level)), /* @__PURE__ */ React.createElement(
    "input",
    {
      type: "range",
      min: "1",
      max: "80",
      value: level,
      onChange: (e) => setLevel(parseInt(e.target.value)),
      className: "w-full accent-amber-500"
    }
  ), /* @__PURE__ */ React.createElement("div", { className: "flex justify-between text-[9px] text-stone-500 tabular-nums" }, /* @__PURE__ */ React.createElement("span", null, "1"), /* @__PURE__ */ React.createElement("span", null, "20"), /* @__PURE__ */ React.createElement("span", null, "40"), /* @__PURE__ */ React.createElement("span", null, "60"), /* @__PURE__ */ React.createElement("span", null, "80")), /* @__PURE__ */ React.createElement("div", { className: "grid grid-cols-5 gap-1 mt-1.5" }, [10, 30, 50, 70, 80].map((lv) => /* @__PURE__ */ React.createElement("button", { key: lv, onClick: () => setLevel(lv), className: "text-[10px] py-1 bg-stone-800 border border-stone-700 rounded text-amber-200/70 active:scale-95" }, lv)))), /* @__PURE__ */ React.createElement("div", { className: "mb-3" }, /* @__PURE__ */ React.createElement("div", { className: "text-[11px] text-amber-300 font-bold tracking-wider mb-1" }, "\u258C\u935B\u51B6\u30CF\u30F3\u30DE\u30FC"), /* @__PURE__ */ React.createElement("div", { className: "space-y-1" }, Object.entries(HAMMERS).map(([key, h]) => {
    const locked = level < h.level;
    return /* @__PURE__ */ React.createElement(
      "button",
      {
        key,
        onClick: () => !locked && setHammerKey(key),
        disabled: locked,
        className: `w-full text-left px-2 py-1.5 rounded border transition ${hammerKey === key ? "bg-amber-700/40 border-amber-400" : locked ? "bg-stone-900 border-stone-800 opacity-50" : "bg-stone-800 border-stone-700 active:scale-[.98]"}`
      },
      /* @__PURE__ */ React.createElement("div", { className: "flex items-center justify-between" }, /* @__PURE__ */ React.createElement("div", { className: `font-bold text-[12px] ${h.color}` }, locked && "\u{1F512} ", h.name), /* @__PURE__ */ React.createElement("div", { className: "text-[9px] text-stone-400 tabular-nums" }, "Lv.", h.level, "\u301C")),
      /* @__PURE__ */ React.createElement("div", { className: "flex items-center gap-2 text-[9px] text-stone-400 tabular-nums" }, /* @__PURE__ */ React.createElement("span", null, "\u96C6\u4E2D+", h.conc), /* @__PURE__ */ React.createElement("span", null, "\u4F1A\u5FC3+", (h.crit[0] * 100).toFixed(1), "\u301C", (h.crit[3] * 100).toFixed(1), "%"), h.special === "miracle" && /* @__PURE__ */ React.createElement("span", { className: "text-pink-300" }, "[\u5947\u8DE1]"), h.special === "light" && /* @__PURE__ */ React.createElement("span", { className: "text-yellow-300" }, "[\u30D8\u30D1\u30A4\u30C8\u30B9]"))
    );
  }))), /* @__PURE__ */ React.createElement("div", { className: "mb-3" }, /* @__PURE__ */ React.createElement("div", { className: "flex items-baseline justify-between mb-1" }, /* @__PURE__ */ React.createElement("div", { className: "text-[11px] text-amber-300 font-bold tracking-wider" }, "\u258C\u3067\u304D\u306E\u3088\u3055\uFF08\u661F\uFF09"), /* @__PURE__ */ React.createElement("div", { className: "text-yellow-300 font-bold text-sm" }, stars === 0 ? "\u661F\u306A\u3057" : "\u2605".repeat(stars))), /* @__PURE__ */ React.createElement("div", { className: "grid grid-cols-4 gap-1" }, [0, 1, 2, 3].map((s) => /* @__PURE__ */ React.createElement(
    "button",
    {
      key: s,
      onClick: () => setStars(s),
      className: `py-1.5 rounded border text-sm transition ${stars === s ? "bg-yellow-700/50 border-yellow-400 text-yellow-100" : "bg-stone-800 border-stone-700 text-amber-200/70 active:scale-95"}`
    },
    s === 0 ? "\u7121" : "\u2605".repeat(s)
  )))), /* @__PURE__ */ React.createElement("div", { className: "bg-stone-950/70 border border-amber-800/40 rounded p-2 mb-3" }, /* @__PURE__ */ React.createElement("div", { className: "text-[10px] text-amber-400/70 mb-1 tracking-wider" }, "PREVIEW"), /* @__PURE__ */ React.createElement("div", { className: "grid grid-cols-2 gap-2 text-center" }, /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("div", { className: "text-[9px] text-cyan-400/70" }, "\u57FA\u672C\u96C6\u4E2D\u529B"), /* @__PURE__ */ React.createElement("div", { className: "text-cyan-200 font-bold text-lg tabular-nums" }, conc)), /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("div", { className: "text-[9px] text-yellow-400/70" }, "\u57FA\u672C\u4F1A\u5FC3\u7387"), /* @__PURE__ */ React.createElement("div", { className: "text-yellow-200 font-bold text-lg tabular-nums" }, (crit * 100).toFixed(1), "%")))), /* @__PURE__ */ React.createElement("button", { onClick: apply, className: "w-full py-2 rounded bg-gradient-to-b from-amber-600 to-amber-800 border border-amber-400 text-amber-50 font-bold text-sm active:scale-95" }, "\u9069\u7528"))));
}
const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(React.createElement(DQ10TankanSim));
