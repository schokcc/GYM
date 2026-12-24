// FitLogic Pro v10.0 — Engine: Analytics, Presets, Recovery & Biomechanics
'use strict';


// =========================================================================
// FITLOGIC PRO 7.0 MASTER ENGINE (ZERO DEMO DATA · ZERO RIR · ZERO EMOJI)
//  - 3 Independent Switchable UI Themes: Studio / Titanium / Editorial
//  - Double Progression Coach (Weight × Target Rep Range, No RIR friction)
//  - 18-Zone Muscle Recovery Readiness Heatmap (Front & Back SVG)
//  - Bodyweight Tracker + BW Total-Load 1RM + Relative Strength Standards
//  - 4-Pair Push/Pull & Antagonist Balance Ratio Diagnostics
//  - Weekly Split Scheduler (4 Presets + Custom Mon–Sun Planner)
//  - Persistent Exercise Memory Cue Notes + Multi-Gym Photo Manager
//  - Standard CSV Export + Hevy CSV Import + FL7 Smart-Merge Sync Code
// =========================================================================
const EQUIPMENT = [
  { id: 'all', name: '全部器材', en: 'all', color: '#475569' },
  { id: 'dumbbell', name: '啞鈴', en: 'dumbbell db', color: '#e11d48' },
  { id: 'barbell', name: '槓鈴', en: 'barbell bb', color: '#0284c7' },
  { id: 'bodyweight', name: '徒手', en: 'bodyweight bw', color: '#059669' },
  { id: 'cable', name: '滑輪纜繩', en: 'cable pulley', color: '#d97706' },
  { id: 'machine', name: '固定機械', en: 'machine', color: '#4f46e5' },
  { id: 'kettlebell', name: '壺鈴', en: 'kettlebell kb', color: '#db2777' },
  { id: 'band', name: '彈力帶', en: 'band resistance', color: '#0d9488' },
  { id: 'pullup_bar', name: '引體桿 / 雙槓', en: 'pullup bar dip', color: '#ea580c' },
  { id: 'cardio_eq', name: '體能 / 有氧器材', en: 'cardio plyo sled erg bike rope medball', color: '#0891b2' }
];

const MUSCLES = [
  { id: 'all', name: '全部部位', color: '#475569', weeklyTarget: 0 },
  { id: 'chest', name: '胸部', color: '#e11d48', weeklyTarget: 12 },
  { id: 'back', name: '背部', color: '#0284c7', weeklyTarget: 14 },
  { id: 'shoulders', name: '肩部', color: '#d97706', weeklyTarget: 10 },
  { id: 'arms', name: '手臂', color: '#4f46e5', weeklyTarget: 10 },
  { id: 'legs', name: '腿與臀', color: '#059669', weeklyTarget: 14 },
  { id: 'core', name: '核心', color: '#db2777', weeklyTarget: 8 },
  { id: 'power', name: '爆發力', color: '#f97316', weeklyTarget: 6 },
  { id: 'cardio', name: '心肺體能', color: '#06b6d4', weeklyTarget: 150 }
];

const APP_VERSION = '13.7.1';

function applyFontScale(scale) {
  const valid = scale === 'large' ? 'large' : 'normal';
  try {
    if (typeof document !== 'undefined' && document.documentElement) {
      document.documentElement.setAttribute('data-font-scale', valid);
    }
  } catch (e) {}
  return valid;
}

const EX_SEARCH_ALIAS_MAP = {
  '卧推': ['臥推', 'bench'],
  '哑铃': ['啞鈴', 'db', 'dumbbell'],
  '杠铃': ['槓鈴', 'bb', 'barbell'],
  '绳索': ['滑輪', '纜繩', 'cable'],
  '龙门架': ['滑輪', 'cable'],
  '引体': ['引體', 'pullup', 'chinup'],
  '划船': ['划船', 'row'],
  '飞鸟': ['夾胸', '飛鳥', 'fly'],
  '弯举': ['彎舉', 'curl'],
  '侧平举': ['側平舉', 'lateral raise'],
  '推举': ['推舉', '肩推', 'press', 'ohp'],
  '臂屈伸': ['三頭', 'tricep', 'dip', 'extension'],
  '深蹲': ['深蹲', 'squat'],
  '硬拉': ['硬舉', 'deadlift', 'rdl'],
  '卷腹': ['捲腹', 'crunch'],
  '平板支撑': ['棒式', 'plank'],
  '臀推': ['臀推', 'hip thrust'],
  '高位下拉': ['滑輪下拉', 'lat pulldown'],
  'rdl': ['羅馬尼亞', 'romanian'],
  'ohp': ['肩推', 'overhead press', 'shoulder press'],
  'bb': ['槓鈴', 'barbell'],
  'db': ['啞鈴', 'dumbbell'],
  'kb': ['壺鈴', 'kettlebell'],
  'bw': ['徒手', 'bodyweight'],
  'lat': ['背闊', '下拉', 'pulldown', 'pullover'],
  'tri': ['三頭', 'tricep'],
  'bi': ['二頭', 'bicep'],
  'abs': ['腹', '核心', 'core', 'crunch', 'plank'],
  'glute': ['臀', 'hip thrust', 'glute'],
  'ham': ['腿後', '膕繩', 'hamstring', 'leg curl', 'rdl'],
  'quad': ['股四頭', '深蹲', 'squat', 'leg press', 'leg extension'],
  'calf': ['小腿', '提踵', 'calf'],
  'pullup': ['引體向上', 'pull-up', 'pullup'],
  'chinup': ['反手引體', 'chin-up', 'chinup'],
  'pushdown': ['三頭下壓', 'pushdown'],
  'pulldown': ['下拉', 'pulldown'],
  'facepull': ['臉拉', 'face pull'],
  'hipthrust': ['臀推', 'hip thrust']
};

function matchesExerciseQuery(ex, rawQuery) {
  const q = String(rawQuery || '').trim().toLowerCase();
  if (!q) return true;
  const hay = `${ex.name || ''} ${ex.en || ''} ${ex.id || ''} ${(ex.primaryMuscles || []).join(' ')} ${(ex.secondaryMuscles || []).join(' ')}`.toLowerCase();
  const tokens = q.split(/\s+/).filter(Boolean);
  return tokens.every(tok => {
    if (hay.includes(tok)) return true;
    const alts = EX_SEARCH_ALIAS_MAP[tok];
    if (alts && alts.some(a => hay.includes(a.toLowerCase()))) return true;
    return false;
  });
}

function getExerciseTempo(ex) {
  if (!ex || isCardioEx(ex)) return null;
  if (ex.tempo) return { code: ex.tempo, desc: '動作節奏建議' };
  if (ex.unit === '秒' || (Array.isArray(ex.tags) && ex.tags.includes('isometric')) || /hold|plank|wall_sit|l_sit|dead_hang/i.test(ex.id || '')) {
    return { code: '等長靜態', desc: '全程穩定收縮停留，保持均勻呼吸不憋氣' };
  }
  if (ex.muscle === 'power' || ex.type === 'power' || (Array.isArray(ex.tags) && ex.tags.some(t => /power|plyo|olympic|explosive/i.test(t)))) {
    return { code: 'X-0-X-0', desc: '快速爆發發力，受控落地緩衝' };
  }
  if (ex.type === 'isolation') {
    return { code: '3-0-1-1', desc: '離心慢放 3 秒 · 底部不停 · 發力 1 秒 · 頂峰停頓 1 秒' };
  }
  return { code: '3-1-1-0', desc: '離心控制 3 秒 · 底部停頓 1 秒 · 有力推拉 1 秒 · 頂端微停' };
}

function formatCardioPace(mins, km) {
  const m = Number(mins) || 0;
  const d = Number(km) || 0;
  if (m <= 0 || d <= 0) return '';
  const secPerKm = Math.round((m * 60) / d);
  if (!isFinite(secPerKm) || secPerKm < 90 || secPerKm > 1800) return '';
  const pm = Math.floor(secPerKm / 60);
  const ps = secPerKm % 60;
  return `${pm}'${String(ps).padStart(2, '0')}"/km`;
}
const DEFAULT_CUSTOM_GOAL = { name: '自訂目標', repMin: 8, repMax: 12, restSec: 90, setsMult: 1.0, weeklyScale: 1.0, cardioBias: 1.0 };
const TRAINING_GOALS = [
  { id: 'hypertrophy', name: '肌肥大', short: '增肌', repRange: [8, 12], restSec: 90, setsMult: 1.15, weeklyScale: 1.15, color: '#2563eb', desc: '目標 8–12 下 · 休 90 秒 · 高容量組數 · 達上限自動升重', volumeBias: 1.15, cardioBias: 0.6 },
  { id: 'cut', name: '減脂塑形', short: '減脂', repRange: [12, 18], restSec: 45, setsMult: 0.9, weeklyScale: 0.9, color: '#dc2626', desc: '目標 12–18 下 · 休 45 秒 · 高密度代謝 · 提高有氧比重', volumeBias: 0.9, cardioBias: 1.4 },
  { id: 'recomp', name: '體態重組', short: '重組', repRange: [8, 15], restSec: 60, setsMult: 1.0, weeklyScale: 1.0, color: '#7c3aed', desc: '目標 8–15 下 · 休 60 秒 · 均衡組數兼顧增肌與減脂', volumeBias: 1.0, cardioBias: 1.0 },
  { id: 'strength', name: '最大肌力', short: '肌力', repRange: [3, 6], restSec: 150, setsMult: 1.0, weeklyScale: 0.85, color: '#e11d48', desc: '目標 3–6 下 · 休 150 秒 · 大重量神經招募 · 精簡總組數', volumeBias: 0.85, cardioBias: 0.4 },
  { id: 'health', name: '健康維持', short: '健康', repRange: [10, 15], restSec: 75, setsMult: 0.75, weeklyScale: 0.7, color: '#059669', desc: '目標 10–15 下 · 休 75 秒 · 精簡 2–3 組 · 強調持久與有氧', volumeBias: 0.75, cardioBias: 1.2 },
  { id: 'endurance', name: '肌耐力', short: '耐力', repRange: [15, 25], restSec: 35, setsMult: 0.9, weeklyScale: 1.0, color: '#0891b2', desc: '目標 15–25 下 · 休 35 秒 · 短休強化乳酸耐受與續航', volumeBias: 1.0, cardioBias: 1.3 },
  { id: 'power', name: '爆發力', short: '爆發', repRange: [3, 5], restSec: 120, setsMult: 0.85, weeklyScale: 0.75, color: '#f97316', desc: '目標 3–5 下高速非力竭 · 休 120 秒 · 重向心速度與恢復', volumeBias: 0.75, cardioBias: 0.5 },
  { id: 'custom', name: '自訂目標', short: '自訂', repRange: [8, 12], restSec: 90, setsMult: 1.0, weeklyScale: 1.0, color: '#64748b', desc: '點擊自訂下數範圍、休息秒數、組數與週容量', volumeBias: 1.0, cardioBias: 1.0, isCustom: true }
];
const GOAL_MAP = Object.fromEntries(TRAINING_GOALS.map(g => [g.id, g]));

function getActiveGoalMeta(goalId) {
  const id = goalId || (typeof state !== 'undefined' && state.trainingGoal) || 'hypertrophy';
  const base = GOAL_MAP[id] || TRAINING_GOALS[0];
  if (id !== 'custom') return base;
  const cg = (typeof state !== 'undefined' && state.customGoal) ? state.customGoal : DEFAULT_CUSTOM_GOAL;
  const rMin = Math.max(1, Math.min(40, Math.round(Number(cg.repMin) || 8)));
  const rMax = Math.max(rMin, Math.min(60, Math.round(Number(cg.repMax) || 12)));
  const rest = Math.max(15, Math.min(300, Math.round(Number(cg.restSec) || 90)));
  const sMult = Math.max(0.5, Math.min(1.5, Number(cg.setsMult) || 1.0));
  const wScale = Math.max(0.5, Math.min(1.5, Number(cg.weeklyScale) || 1.0));
  const cBias = Math.max(0.4, Math.min(1.8, Number(cg.cardioBias) || 1.0));
  const cName = String(cg.name || '自訂目標').trim() || '自訂目標';
  return {
    ...base,
    name: cName,
    repRange: [rMin, rMax],
    restSec: rest,
    setsMult: sMult,
    weeklyScale: wScale,
    volumeBias: wScale,
    cardioBias: cBias,
    desc: `目標 ${rMin}–${rMax} 下 · 休 ${rest} 秒 · 組數 ${Math.round(sMult * 100)}% · 週量 ${Math.round(wScale * 100)}%`
  };
}

const CARDIO_ZONES = [
  { zone: 1, name: 'Zone 1 動態恢復', short: 'Z1 恢復', hrr: [0.50, 0.60], color: '#64748b', equivMult: 0.5, talkTest: '完全輕鬆聊天、毫無喘感', energy: '促進血液循環與乳酸代謝', recMin: '20–45 分' },
  { zone: 2, name: 'Zone 2 粒線體有氧', short: 'Z2 燃脂', hrr: [0.60, 0.70], color: '#059669', equivMult: 1.0, talkTest: '可說完整句子但略微喘氣（鼻吸口吐）', energy: '脂肪氧化 ＋ 粒線體密度與心輸出量', recMin: '30–60 分' },
  { zone: 3, name: 'Zone 3 有氧節奏', short: 'Z3 節奏', hrr: [0.70, 0.80], color: '#0284c7', equivMult: 1.3, talkTest: '僅能講短句，微感吃力', energy: '有氧耐力與糖原/脂肪混合供能', recMin: '20–35 分' },
  { zone: 4, name: 'Zone 4 乳酸閾值', short: 'Z4 閾值', hrr: [0.80, 0.90], color: '#d97706', equivMult: 2.0, talkTest: '只能說 2–3 個字，呼吸深促', energy: '提升無氧閾值與高強度續航', recMin: '12–25 分' },
  { zone: 5, name: 'Zone 5 VO2max 極限', short: 'Z5 HIIT', hrr: [0.90, 1.00], color: '#e11d48', equivMult: 2.0, talkTest: '無法說話，全力衝刺間歇', energy: '最大攝氧量與無氧爆發極限', recMin: '4–16 分間歇' }
];
const CARDIO_ZONE_MAP = Object.fromEntries(CARDIO_ZONES.map(z => [z.zone, z]));

const THEMES = [
  { id: 'growlab', name: 'GrowLab', short: 'GrowLab', desc: '深炭黑底色＋3 核心語意色旗艦主題（琥珀金 · 翠綠 · 珊瑚紅）', metaColor: '#141416', statusBar: 'black', accent: '#ffb300', preview: ['#141416', '#ffb300', '#10b981'] },
  { id: 'growlab-day', name: 'GrowLab Day', short: 'Lab日', desc: '暖白日間高對比＋GrowLab 3 核心語意色，戶外與明亮場館首選', metaColor: '#ffffff', statusBar: 'default', accent: '#d97706', preview: ['#f5f4f0', '#d97706', '#059669'] },
  { id: 'studio', name: 'Metro', short: 'Metro', desc: '都會霧灰淺色底搭配深石墨重點卡片，經典清晰高層次', metaColor: '#ffffff', statusBar: 'default', accent: '#2563eb', preview: ['#eef2f7', '#0f172a', '#2563eb'] }
];
const THEME_MAP = Object.fromEntries(THEMES.map(t => [t.id, t]));

function getMuscleBadgeColor(muscleOrId) {
  const m = typeof muscleOrId === 'string' ? (MUSCLE_MAP[muscleOrId] || { id: muscleOrId, color: '#475569' }) : (muscleOrId || { id: 'all', color: '#475569' });
  const th = typeof state !== 'undefined' ? state.theme : 'growlab';
  if (th === 'growlab') {
    if (m.id === 'cardio' || m.id === 'legs') return '#10b981';
    if (m.id === 'power' || m.id === 'core') return '#f43f5e';
    if (m.id === 'all') return '#64748b';
    return '#ffb300';
  }
  if (th === 'growlab-day') {
    if (m.id === 'cardio' || m.id === 'legs') return '#059669';
    if (m.id === 'power' || m.id === 'core') return '#e11d48';
    if (m.id === 'all') return '#64748b';
    return '#d97706';
  }
  return m.color || '#475569';
}

const TAB_COLORS = { train: 'var(--accent)', plan: 'var(--accent)', stretch: 'var(--volt)', coach: 'var(--accent)', summary: 'var(--accent)', studio: 'var(--muted-foreground)' };

const CARDIO_PRIORITY_ORDER = [
  'cardio_zone2_run', 'cardio_treadmill_run', 'cardio_jump_rope',
  'cardio_jumping_jacks', 'cardio_hiking', 'cardio_high_knees',
  'cardio_spin_bike', 'cardio_outdoor_bike', 'cardio_rowing_erg', 'cardio_elliptical',
  'cardio_stair_climber', 'cardio_swimming_free', 'cardio_swimming_breast',
  'cardio_assault_bike', 'cardio_battle_ropes',
  'cardio_burpee', 'cardio_shadow_box', 'cardio_sled_drag', 'cardio_shuttle_run'
];
const _rawBaseExercises = [
  ...EXERCISES_PART1,
  ...EXERCISES_PART2,
  ...(typeof EXERCISES_PART3_HYBRID !== 'undefined' ? EXERCISES_PART3_HYBRID : []),
  ...(typeof EXERCISES_PART4_EVERYDAY !== 'undefined' ? EXERCISES_PART4_EVERYDAY : []),
  ...(typeof EXERCISES_PART5_ADVANCED !== 'undefined' ? EXERCISES_PART5_ADVANCED : []),
  ...(typeof EXERCISES_PART6_ESSENTIALS !== 'undefined' ? EXERCISES_PART6_ESSENTIALS : [])
];
const BASE_EXERCISES = [
  ..._rawBaseExercises.filter(e => e.muscle !== 'cardio'),
  ..._rawBaseExercises.filter(e => e.muscle === 'cardio').sort((a, b) => {
    const ia = CARDIO_PRIORITY_ORDER.indexOf(a.id);
    const ib = CARDIO_PRIORITY_ORDER.indexOf(b.id);
    return (ia < 0 ? 999 : ia) - (ib < 0 ? 999 : ib);
  })
];
let EXERCISES = [...BASE_EXERCISES];
const MUSCLE_MAP = Object.fromEntries(MUSCLES.map(m => [m.id, m]));
const EQUIP_MAP = Object.fromEntries(EQUIPMENT.map(e => [e.id, e]));
const STRETCH_PART_MAP = Object.fromEntries(STRETCH_PARTS.map(p => [p.id, p]));
let EX_MAP = Object.fromEntries(EXERCISES.map(e => [e.id, e]));
const STRETCH_MAP = Object.fromEntries(STRETCHES.map(s => [s.id, s]));

function isCardioEx(ex) { return Boolean(ex) && (ex.mode === 'cardio' || ex.muscle === 'cardio' || ex.type === 'cardio'); }
function isPowerEx(ex) { return Boolean(ex) && (ex.muscle === 'power' || ex.type === 'power' || hasTag(ex, 'plyometric') || hasTag(ex, 'powerCompound')); }

function syncExerciseRegistry() {
  const customs = (typeof state !== 'undefined' && Array.isArray(state.customExercises)) ? state.customExercises : [];
  EXERCISES = [...BASE_EXERCISES, ...customs];
  EX_MAP = Object.fromEntries(EXERCISES.map(e => [e.id, e]));
}

function applyTheme(themeId) {
  const valid = THEME_MAP[themeId] ? themeId : 'growlab';
  if (typeof document !== 'undefined') {
    document.documentElement.setAttribute('data-theme', valid);
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', THEME_MAP[valid].metaColor);
    const sb = document.querySelector('meta[name="apple-mobile-web-app-status-bar-style"]');
    if (sb) sb.setAttribute('content', THEME_MAP[valid].statusBar);
  }
  return valid;
}

// --- UNIT CONVERSION, BODYWEIGHT LOAD & WORKING SET UTILITIES ---
const KG_TO_LBS = 2.20462;
function fmtUnitLabel(u) {
  return u === 'pin' ? '格' : (u || 'kg');
}
function fmtWeight(kgVal, unit = 'kg') {
  const n = Number(kgVal) || 0;
  if (n === 0) return 0;
  if (unit === 'pin') return Math.round(n * 2) / 2;
  return unit === 'lbs' ? Math.round(n * KG_TO_LBS * 2) / 2 : Math.round(n * 2) / 2;
}
function inputToKg(displayVal, unit = 'kg', allowNegative = false) {
  let n = Number(displayVal) || 0;
  if (!allowNegative) n = Math.max(0, n);
  if (unit === 'pin') return Math.round(n * 2) / 2;
  return unit === 'lbs' ? Math.round((n / KG_TO_LBS) * 100) / 100 : Math.round(n * 100) / 100;
}
function fmtVolume(kgVol, unit = state.volumeUnit) {
  const val = unit === 'lbs' ? kgVol * KG_TO_LBS : kgVol;
  return val >= 10000 ? (val / 1000).toFixed(1) + 'k' : Math.round(val).toLocaleString();
}
function calcEpley1RM(weightKg, reps) {
  if (!weightKg || weightKg <= 0 || !reps || reps <= 0) return 0;
  if (reps === 1) return Math.round(weightKg * 10) / 10;
  // Standard Epley up to 12 reps; above 12 reps taper slope empirically to avoid >10% high-rep overestimation
  const factor = reps <= 12 ? (1 + reps / 30) : (1 + 12 / 30 + (Math.min(reps, 18) - 12) * 0.02);
  return Math.round(weightKg * factor * 10) / 10;
}

function isBodyweightLoadEx(ex) {
  if (!ex) return false;
  if (isCardioEx(ex) || ex.unit === '秒' || ex.unit === '分' || ex.muscle === 'core' || ex.muscle === 'power') return false;
  return ex.equipment === 'bodyweight' || (ex.equipment === 'pullup_bar' && (ex.defaultWeight || 0) === 0);
}

function getLatestBodyweightKg() {
  if (!state.bodyweightLogs || !state.bodyweightLogs.length) return 0;
  const sorted = [...state.bodyweightLogs].sort((a, b) => b.date.localeCompare(a.date));
  return Number(sorted[0].weightKg) || 0;
}

function getBodyweightKgForDate(dateISO) {
  if (!dateISO || typeof state === 'undefined' || !Array.isArray(state.bodyweightLogs) || state.bodyweightLogs.length === 0) {
    return getLatestBodyweightKg();
  }
  const onOrBefore = state.bodyweightLogs
    .filter(b => b && b.date && b.date <= dateISO && Number(b.weightKg) > 0)
    .sort((a, b) => b.date.localeCompare(a.date));
  if (onOrBefore.length > 0) return Number(onOrBefore[0].weightKg) || 0;
  return getLatestBodyweightKg();
}

function getEffectiveSetLoadKg(ex, setObj, weightUnit = null, bwDateISO = null) {
  if (isCardioEx(ex)) return 0;
  const effUnit = weightUnit || setObj?.weightUnit || null;
  if (effUnit === 'pin') return 0; // Pin-stack slots (格) are machine-specific and never pollute kg tonnage / 1RM
  const w = Number(setObj?.weight) || 0;
  if (setObj?.unit === '秒' || setObj?.unit === '分' || ex?.unit === '秒' || ex?.unit === '分') return 0;
  if (isBodyweightLoadEx(ex)) {
    const bw = bwDateISO ? getBodyweightKgForDate(bwDateISO) : getLatestBodyweightKg();
    if (bw > 0) {
      const bwFactor = ['bw_prone_ytw'].includes(ex.id) ? 0.15
        : ['bw_tibialis_raise'].includes(ex.id) ? 0.25
        : ['bw_superman', 'bw_glute_bridge'].includes(ex.id) ? 0.40
        : ['bw_knee_pushup', 'bw_incline_pushup'].includes(ex.id) ? 0.42
        : ['bw_back_extension', 'bw_inverted_row'].includes(ex.id) ? 0.55
        : ['bw_scapular_pushup'].includes(ex.id) ? 0.60
        : ['bw_pushup', 'bw_decline_pushup', 'bw_diamond_pushup'].includes(ex.id) ? 0.65
        : ['bw_pike_pushup'].includes(ex.id) ? 0.72
        : ['bw_bench_dip'].includes(ex.id) ? 0.75
        : ['bw_pistol_squat', 'bw_sissy_squat'].includes(ex.id) ? 0.85
        : ['bw_handstand_pushup'].includes(ex.id) ? 0.95
        : ['bw_pullup', 'bw_chinup', 'dip_chest', 'dip_tricep', 'bw_muscle_up'].includes(ex.id) ? 1.0 : 0.7;
      return Math.max(5, Math.round((bw * bwFactor + w) * 10) / 10);
    }
    return w > 0 ? w : 0;
  }
  const mult = (typeof state !== 'undefined' && ex?.id && state.unilateralModeByEx?.[ex.id] === 'per_side') ? 2 : 1;
  return Math.max(0, w * mult);
}

function getExercisesByAnatomyZone(zoneId) {
  if (!zoneId || typeof mapMuscleNamesToZones !== 'function') return { primary: [], secondary: [] };
  const primary = [], secondary = [];
  (EXERCISES || []).forEach(ex => {
    const pZones = mapMuscleNamesToZones(ex.primaryMuscles || []);
    if (pZones.includes(zoneId)) { primary.push(ex); return; }
    const sZones = mapMuscleNamesToZones(ex.secondaryMuscles || []);
    if (sZones.includes(zoneId)) secondary.push(ex);
  });
  return { primary, secondary };
}

function getComparableExercises(exId) {
  const ex = EX_MAP[exId];
  if (!ex) return [];
  const seen = new Set([exId]);
  const out = [];
  const push = (id) => {
    if (!id || seen.has(id) || !EX_MAP[id]) return;
    seen.add(id);
    out.push(EX_MAP[id]);
  };
  (ex.concepts?.multiAngle || []).forEach(push);
  (EXERCISES || []).filter(c => c.id !== exId && c.muscle === ex.muscle && c.type === ex.type && c.equipment !== ex.equipment).forEach(c => push(c.id));
  (EXERCISES || []).filter(c => c.id !== exId && c.muscle === ex.muscle).forEach(c => push(c.id));
  return out.slice(0, 14);
}

// Effective working sets: every non-warmup set (N / D / F) — simple, intuitive, zero RIR friction!
function isEffectiveSet(s) {
  return Boolean(s) && s.type !== 'W';
}
function countEffectiveSets(setsArr) {
  return (setsArr || []).filter(isEffectiveSet).length;
}

function playBeep(freq = 660, durationMs = 180) {
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const osc = ctx.createOscillator(), gain = ctx.createGain();
    osc.type = 'sine'; osc.frequency.value = freq;
    gain.gain.setValueAtTime(0.08, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + durationMs / 1000);
    osc.connect(gain); gain.connect(ctx.destination);
    osc.start(); osc.stop(ctx.currentTime + durationMs / 1000);
  } catch (e) {}
}

function playCountdownBeep(isFinal = false) {
  if (isFinal) {
    playBeep(880, 160);
    setTimeout(() => playBeep(1174, 180), 150);
    setTimeout(() => playBeep(1568, 260), 320);
    try { if (typeof navigator !== 'undefined' && navigator.vibrate) navigator.vibrate([120, 70, 160]); } catch (_) {}
  } else {
    playBeep(620, 90);
  }
}

let _wakeLockSentinel = null;
async function requestWakeLock() {
  try {
    if (typeof state !== 'undefined' && state.wakeLockEnabled === false) return;
    if (typeof navigator !== 'undefined' && navigator.wakeLock && !_wakeLockSentinel) {
      _wakeLockSentinel = await navigator.wakeLock.request('screen');
      _wakeLockSentinel.addEventListener?.('release', () => { _wakeLockSentinel = null; });
    }
  } catch (e) {}
}
function releaseWakeLock() {
  try {
    if (_wakeLockSentinel) {
      const s = _wakeLockSentinel;
      _wakeLockSentinel = null;
      s.release?.().catch(() => {});
    }
  } catch (e) {}
}

function sendRestNotification(msg) {
  if (!state.notifyRestEnd || typeof Notification === 'undefined') return;
  try {
    if (Notification.permission === 'granted') new Notification('GrowLab', { body: msg });
  } catch (e) {}
}

function compressImageToDataURL(file, maxDim = 260) {
  return new Promise((resolve, reject) => {
    const rd = new FileReader();
    rd.onerror = reject;
    rd.onload = () => {
      const img = new Image();
      img.onerror = reject;
      img.onload = () => {
        const scale = Math.min(1, maxDim / Math.max(img.width, img.height));
        const w = Math.max(1, Math.round(img.width * scale));
        const h = Math.max(1, Math.round(img.height * scale));
        const canvas = document.createElement('canvas');
        canvas.width = w; canvas.height = h;
        const ctx = canvas.getContext('2d');
        ctx.drawImage(img, 0, 0, w, h);
        resolve(canvas.toDataURL('image/jpeg', 0.72));
      };
      img.src = rd.result;
    };
    rd.readAsDataURL(file);
  });
}

// =========================================================================
// 1. MULTI-GYM / BUILT-IN BRANCH PRESETS (24/7 FITNESS) & MACHINE PROFILES
// =========================================================================
const GYM_PRESETS = [
  {
    id: '247_wanchai',
    name: '24/7 Fitness 灣仔分店',
    shortName: '24/7 灣仔',
    chain: '24/7 Fitness',
    region: '香港島 · 灣仔',
    notes: '涵蓋 Hammer Strength 分動／MTS 插片系列、TechnoGym Selection／Pure Strength、Booty Builder 臀腿專區、Life Fitness、Cybex V系列有氧及 Concept2 划船機。',
    availableEquipTypes: ['barbell', 'dumbbell', 'bodyweight', 'cable', 'pullup_bar'],
    unavailableExerciseIds: [
      'machine_assisted_pullup', 'machine_tricep_dip', 'machine_hip_adduction',
      'cardio_assault_bike', 'cardio_battle_ropes', 'cardio_sled_drag', 'sled_power_push',
      'plyo_box_jump', 'medball_slam', 'medball_rot_throw', 'medball_chest_pass'
    ],
    substitutes: {
      machine_assisted_pullup: 'machine_lat_pulldown',
      machine_tricep_dip: 'dip_tricep',
      machine_hip_adduction: 'machine_hip_abduction',
      cardio_assault_bike: 'cardio_spin_bike',
      cardio_battle_ropes: 'cardio_rowing_erg',
      cardio_sled_drag: 'cardio_stair_climber',
      sled_power_push: 'cardio_stair_climber',
      plyo_box_jump: 'bw_jump_squat',
      medball_slam: 'cable_crunch',
      medball_rot_throw: 'machine_torso_rotation',
      medball_chest_pass: 'plyo_clap_pushup',
      bb_hip_thrust: 'machine_hip_thrust'
    },
    machines: [
      // 胸肌
      { id: 'wc_hs_mts_chest', brand: 'HAMMER STRENGTH', name: '分動插片配重式推胸訓練器', cat: '胸肌', exIds: ['machine_chest_press'], unit: 'kg' },
      { id: 'wc_hs_mts_incline', brand: 'HAMMER STRENGTH', name: '分動插片配重式上斜推胸訓練器', cat: '胸肌', exIds: ['machine_incline_press'], unit: 'kg' },
      { id: 'wc_hs_mts_decline', brand: 'HAMMER STRENGTH', name: '分動插片配重式下斜推胸訓練器', cat: '胸肌', exIds: ['machine_decline_press'], unit: 'kg' },
      { id: 'wc_hs_pec_fly', brand: 'HAMMER STRENGTH', name: '蝴蝶式胸肌訓練器', cat: '胸肌', exIds: ['pec_deck_fly', 'reverse_pec_deck'], unit: 'kg' },
      { id: 'wc_tg_chest', brand: 'TechnoGym', name: '推胸機', cat: '胸肌', exIds: ['machine_chest_press'], unit: 'kg' },
      { id: 'wc_xm_bench_rack', brand: 'XMASTER', name: '多角度臥推架', cat: '胸肌', exIds: ['bb_bench_press', 'bb_incline_press', 'bb_decline_press'], unit: 'kg' },
      // 背肌
      { id: 'wc_hs_pl_high_row', brand: 'HAMMER STRENGTH', name: '分動式划艇高拉背訓練器', cat: '背肌', exIds: ['machine_lat_pulldown', 'machine_row'], unit: 'kg' },
      { id: 'wc_hs_mts_high_row', brand: 'HAMMER STRENGTH', name: '分動插片配重式划艇高拉背訓練器', cat: '背肌', exIds: ['machine_lat_pulldown', 'machine_row'], unit: 'kg' },
      { id: 'wc_hs_pl_wide_pull', brand: 'HAMMER STRENGTH', name: '分動式闊角度高拉背訓練器', cat: '背肌', exIds: ['machine_lat_pulldown'], unit: 'kg' },
      { id: 'wc_hs_mts_front_pull', brand: 'HAMMER STRENGTH', name: '分動插片配重式前高拉背訓練器', cat: '背肌', exIds: ['machine_lat_pulldown'], unit: 'kg' },
      { id: 'wc_hs_pl_row', brand: 'HAMMER STRENGTH', name: '分動式划艇拉背訓練器', cat: '背肌', exIds: ['machine_row'], unit: 'kg' },
      { id: 'wc_hs_dy_row', brand: 'HAMMER STRENGTH', name: '分動式 DY 划艇拉背訓練器', cat: '背肌', exIds: ['machine_row'], unit: 'kg' },
      { id: 'wc_hs_mts_row', brand: 'HAMMER STRENGTH', name: 'MTS Row', cat: '背肌', exIds: ['machine_row'], unit: 'kg' },
      { id: 'wc_hs_tbar', brand: 'HAMMER STRENGTH', name: 'T型杆划船器', cat: '背肌', exIds: ['machine_tbar_row'], unit: 'kg' },
      { id: 'wc_tg_pulldown', brand: 'TechnoGym', name: '坐式下拉練習器', cat: '背肌', exIds: ['machine_lat_pulldown', 'cable_lat_pulldown'], unit: 'kg' },
      { id: 'wc_tg_seated_row', brand: 'TechnoGym', name: '坐式划船練習器', cat: '背肌', exIds: ['machine_row', 'cable_seated_row'], unit: 'kg' },
      { id: 'wc_lf_roman_chair', brand: 'Life Fitness', name: '羅馬椅', cat: '背肌', exIds: ['bw_back_extension'], unit: 'kg' },
      // 肩部
      { id: 'wc_hs_mts_shoulder', brand: 'HAMMER STRENGTH', name: '分動插片配重式推肩訓練器', cat: '肩部', exIds: ['machine_shoulder_press'], unit: 'kg' },
      { id: 'wc_hs_pl_shoulder', brand: 'HAMMER STRENGTH', name: '分動式推肩訓練器', cat: '肩部', exIds: ['machine_shoulder_press'], unit: 'kg' },
      { id: 'wc_tg_shoulder', brand: 'TechnoGym', name: '坐式肩上推舉練習器', cat: '肩部', exIds: ['machine_shoulder_press'], unit: 'kg' },
      { id: 'wc_tg_rear_delt', brand: 'TechnoGym', name: '坐式肩後展練習器', cat: '肩部', exIds: ['reverse_pec_deck'], unit: 'kg' },
      // 手臂
      { id: 'wc_hs_mts_bicep', brand: 'HAMMER STRENGTH', name: '分動插片配重式二頭肌訓練器', cat: '手臂', exIds: ['machine_preacher_curl'], unit: 'kg' },
      { id: 'wc_lf_preacher', brand: 'Life Fitness', name: 'Life系列二頭彎舉機', cat: '手臂', exIds: ['machine_preacher_curl'], unit: 'kg' },
      // 腿部
      { id: 'wc_tg_hack', brand: 'TechnoGym', name: '哈克深蹲練習器', cat: '腿部', exIds: ['machine_hack_squat'], unit: 'kg' },
      { id: 'wc_bb_hack', brand: 'BOOTY BUILDER', name: '哈克深蹲機', cat: '腿部', exIds: ['machine_hack_squat'], unit: 'kg' },
      { id: 'wc_hs_belt_squat', brand: 'HAMMER STRENGTH', name: '雙槓把手皮帶式下蹲訓練器', cat: '腿部', exIds: ['machine_belt_squat'], unit: 'kg' },
      { id: 'wc_hs_v_squat', brand: 'HAMMER STRENGTH', name: 'V字下蹲訓練器', cat: '腿部', exIds: ['machine_v_squat'], unit: 'kg' },
      { id: 'wc_hs_45_legpress', brand: 'HAMMER STRENGTH', name: '45度角坐式大腿訓練器', cat: '腿部', exIds: ['machine_leg_press'], unit: 'kg' },
      { id: 'wc_hs_iso_legpress', brand: 'HAMMER STRENGTH', name: '分動式蹬腿訓練器', cat: '腿部', exIds: ['machine_leg_press'], unit: 'kg' },
      { id: 'wc_tg_legpress', brand: 'TechnoGym', name: '調節式蹬腿練習器', cat: '腿部', exIds: ['machine_leg_press'], unit: 'kg' },
      { id: 'wc_tg_leg_ext', brand: 'TechnoGym', name: '坐式大腿伸展練習器', cat: '腿部', exIds: ['machine_leg_ext'], unit: 'kg' },
      { id: 'wc_hs_iso_leg_ext', brand: 'HAMMER STRENGTH', name: '分動式腿部伸展訓練器', cat: '腿部', exIds: ['machine_leg_ext'], unit: 'kg' },
      { id: 'wc_tg_prone_curl', brand: 'TechnoGym', name: '俯臥坐式大腿屈伸練習器', cat: '腿部', exIds: ['machine_leg_curl', 'machine_seated_leg_curl'], unit: 'kg' },
      { id: 'wc_tg_stand_curl', brand: 'TechnoGym', name: '站姿腿部彎舉練習器', cat: '腿部', exIds: ['machine_leg_curl'], unit: 'kg' },
      { id: 'wc_hs_iso_stand_leg', brand: 'HAMMER STRENGTH', name: '分動式直立式大腿肌訓練器', cat: '腿部', exIds: ['machine_leg_curl'], unit: 'kg' },
      { id: 'wc_hs_seated_calf', brand: 'HAMMER STRENGTH', name: '坐式提小腿訓練器', cat: '腿部', exIds: ['machine_seated_calf'], unit: 'kg' },
      // 臀肌
      { id: 'wc_tg_glute_thrust', brand: 'TechnoGym', name: '臀大肌練習器', cat: '臀肌', exIds: ['machine_hip_thrust'], unit: 'kg' },
      { id: 'wc_bb_hip_thrust', brand: 'BOOTY BUILDER', name: '臥姿臀推器', cat: '臀肌', exIds: ['machine_hip_thrust'], unit: 'kg' },
      { id: 'wc_bb_stand_thrust', brand: 'BOOTY BUILDER', name: '站姿臀推器', cat: '臀肌', exIds: ['machine_hip_thrust'], unit: 'kg' },
      { id: 'wc_lf_glute_bridge', brand: 'Life Fitness', name: '臀橋訓練器', cat: '臀肌', exIds: ['machine_hip_thrust'], unit: 'kg' },
      { id: 'wc_bb_back_glute', brand: 'BOOTY BUILDER', name: '下背肌/臀上肌訓練器', cat: '臀肌', exIds: ['bw_back_extension', 'machine_hip_thrust'], unit: 'kg' },
      { id: 'wc_tg_abductor', brand: 'TechnoGym', name: '外展肌', cat: '臀肌', exIds: ['machine_hip_abduction'], unit: 'kg' },
      { id: 'wc_tg_stand_abductor', brand: 'TechnoGym', name: '站姿外展練習器', cat: '臀肌', exIds: ['machine_hip_abduction'], unit: 'kg' },
      { id: 'wc_tg_kickback', brand: 'TechnoGym', name: '俯臥腿後踢練習器', cat: '臀肌', exIds: ['machine_glute_kickback'], unit: 'kg' },
      { id: 'wc_lf_glute_kick', brand: 'Life Fitness', name: '臀部訓練器', cat: '臀肌', exIds: ['machine_glute_kickback'], unit: 'kg' },
      { id: 'wc_hs_hip_rotator', brand: 'HAMMER STRENGTH', name: '臀部轉體訓練器', cat: '臀肌', exIds: ['machine_glute_kickback', 'machine_hip_abduction'], unit: 'kg' },
      // 腹肌
      { id: 'wc_hs_oblique_crunch', brand: 'HAMMER STRENGTH', name: '斜腹肌捲曲訓練器', cat: '腹肌', exIds: ['machine_ab_crunch'], unit: 'kg' },
      { id: 'wc_tg_torso_rot', brand: 'TechnoGym', name: '軀幹旋轉訓練機(Selection 900)', cat: '腹肌', exIds: ['machine_torso_rotation'], unit: 'kg' },
      { id: 'wc_lf_vkr_dip', brand: 'Life Fitness', name: '抬腿訓練器', cat: '腹肌', exIds: ['pullup_hanging_leg_raise', 'pullup_hanging_knee_raise', 'dip_chest', 'dip_tricep'], unit: 'kg' },
      // 有氧器械
      { id: 'wc_lf_stair', brand: 'Life Fitness', name: '樓梯機', cat: '有氧器械', exIds: ['cardio_stair_climber'], unit: 'kg' },
      { id: 'wc_cy_treadmill', brand: 'CYBEX', name: '跑步機(V系列 LED屏)', cat: '有氧器械', exIds: ['cardio_treadmill_run'], unit: 'kg' },
      { id: 'wc_cy_upright_bike', brand: 'CYBEX', name: '立式健身車(V系列 LED屏)', cat: '有氧器械', exIds: ['cardio_spin_bike'], unit: 'kg' },
      { id: 'wc_cy_recumbent_bike', brand: 'CYBEX', name: '臥式健身車(V系列 LED屏)', cat: '有氧器械', exIds: ['cardio_spin_bike'], unit: 'kg' },
      { id: 'wc_cy_elliptical', brand: 'CYBEX', name: '交叉訓練機(V系列 LED屏)', cat: '有氧器械', exIds: ['cardio_elliptical'], unit: 'kg' },
      { id: 'wc_c2_row', brand: 'Concept 2', name: '划船機', cat: '有氧器械', exIds: ['cardio_rowing_erg'], unit: 'kg' },
      // 多功能 / 訓練架 / 史密斯 / 訓練凳
      { id: 'wc_hs_power_rack', brand: 'HAMMER STRENGTH', name: '訓練架', cat: '多功能', exIds: ['bb_back_squat', 'bb_front_squat', 'bb_deadlift', 'bb_sumo_deadlift', 'bb_rdl', 'bb_trap_bar_deadlift', 'bb_good_morning', 'bb_hip_thrust', 'bb_ohp', 'bb_push_press', 'bb_bent_row', 'bb_pendlay_row', 'bb_power_clean', 'bw_pullup', 'bw_chinup'], unit: 'kg' },
      { id: 'wc_hs_smith_red', brand: 'HAMMER STRENGTH', name: '史密斯訓練架（紅架）', cat: '多功能', exIds: ['smith_incline_press', 'smith_squat'], unit: 'kg' },
      { id: 'wc_hs_smith_black', brand: 'HAMMER STRENGTH', name: '史密斯訓練架（黑架）', cat: '多功能', exIds: ['smith_incline_press', 'smith_squat'], unit: 'kg' },
      { id: 'wc_lf_cable_dap', brand: 'Life Fitness', name: '小飛鳥（多功能滑輪架）', cat: '多功能', exIds: ['cable_fly_high', 'cable_fly_low', 'cable_fly_mid', 'cable_lat_pulldown', 'cable_close_pulldown', 'cable_straight_arm_pulldown', 'cable_seated_row', 'cable_single_arm_row', 'cable_lat_raise', 'cable_face_pull', 'cable_rear_cross', 'cable_bicep_curl', 'cable_hammer_curl', 'cable_tricep_pushdown', 'cable_overhead_tricep', 'cable_crunch', 'cable_woodchop', 'cable_pallof_press', 'cable_glute_kickback'], unit: 'kg' },
      { id: 'wc_hs_adj_bench', brand: 'HAMMER STRENGTH', name: '多角度可調訓練凳 / 75度上斜椅 / 練習椅', cat: '多功能', exIds: ['db_bench_press', 'db_incline_press', 'db_decline_press', 'db_fly', 'db_incline_fly', 'db_ohp', 'db_arnold_press', 'db_lat_raise', 'db_rear_fly', 'db_incline_curl', 'db_bicep_curl', 'db_hammer_curl', 'db_skullcrusher', 'db_tricep_ext', 'db_one_arm_row', 'db_chest_supported_row', 'db_rdl', 'db_single_leg_rdl', 'db_bulgarian_split', 'db_goblet_squat', 'db_walking_lunge', 'db_step_up'], unit: 'kg' },
      { id: 'wc_lf_stretch', brand: 'Life Fitness', name: '柔韌性訓練器', cat: '多功能', exIds: [], unit: 'kg' }
    ]
  }
];

function getGymPreset(gymName) {
  if (!gymName) return null;
  return GYM_PRESETS.find(g => g.name === gymName || g.shortName === gymName || g.id === gymName) || null;
}
function getGymMachinesForExercise(exId, gymName = state.activeGym) {
  const preset = getGymPreset(gymName);
  if (!preset) return [];
  return (preset.machines || []).filter(m => (m.exIds || []).includes(exId));
}
function isExerciseAvailableAtGym(ex, gymName = state.activeGym) {
  if (!gymName || !ex) return true;
  const preset = getGymPreset(gymName);
  if (preset) {
    if ((preset.unavailableExerciseIds || []).includes(ex.id)) return false;
    if (getGymMachinesForExercise(ex.id, gymName).length > 0) return true;
    if ((preset.availableEquipTypes || []).includes(ex.equipment)) return true;
    return false;
  }
  // Custom user gym: if user has saved machines for this gym, free weights + saved machine exercises are available
  const savedForGym = Object.entries(state.machineProfiles || {})
    .filter(([, arr]) => (arr || []).some(v => v.gym === gymName)).map(([id]) => id);
  if (savedForGym.length === 0) return true;
  if (savedForGym.includes(ex.id)) return true;
  return ['barbell', 'dumbbell', 'bodyweight', 'cable', 'pullup_bar'].includes(ex.equipment);
}
function findGymSubstitute(exId, gymName = state.activeGym, usedIds = new Set()) {
  const ex = EX_MAP[exId];
  if (!ex || !gymName) return exId;
  if (isExerciseAvailableAtGym(ex, gymName)) return exId;
  const preset = getGymPreset(gymName);
  const directSub = preset?.substitutes?.[exId];
  if (directSub && EX_MAP[directSub] && !usedIds.has(directSub) && isExerciseAvailableAtGym(EX_MAP[directSub], gymName) && !checkInjuryConflict(EX_MAP[directSub])) {
    return directSub;
  }
  const cand = EXERCISES.filter(e =>
    e.id !== exId && !usedIds.has(e.id) && e.muscle === ex.muscle &&
    isExerciseAvailableAtGym(e, gymName) && !checkInjuryConflict(e)
  ).map(e => {
    let sc = (e.type === ex.type ? 4 : 0) + (getGymMachinesForExercise(e.id, gymName).length > 0 ? 3 : 0);
    sc += (e.tags || []).filter(t => (ex.tags || []).includes(t)).length * 2;
    return { e, sc };
  }).sort((a, b) => b.sc - a.sc)[0];
  return cand ? cand.e.id : null;
}
function adaptTemplateForGym(tpl, gymName = state.activeGym) {
  const rawIds = (tpl?.ids || []).filter(id => EX_MAP[id]);
  if (!gymName) return { ids: rawIds, adaptedCount: 0, replacements: [], compatPct: 100 };
  const preset = getGymPreset(gymName);
  const used = new Set();
  const out = [];
  const replacements = [];
  let nativeHit = 0;
  rawIds.forEach(id => {
    const ex = EX_MAP[id];
    if (!ex) return;
    // Special upgrade: at Wan Chai, prefer dedicated machine_hip_thrust when template has bb_hip_thrust? Keep bb_hip_thrust available too, or substitute only unavailable exercises unless preferred!
    if (isExerciseAvailableAtGym(ex, gymName)) {
      nativeHit++;
      if (!used.has(id)) { used.add(id); out.push(id); }
    } else {
      const subId = findGymSubstitute(id, gymName, used);
      if (subId && !used.has(subId)) {
        used.add(subId); out.push(subId);
        replacements.push({ from: ex.name, to: EX_MAP[subId]?.name || subId });
      }
    }
  });
  const compatPct = rawIds.length ? Math.round((nativeHit / rawIds.length) * 100) : 100;
  return { ids: out, adaptedCount: replacements.length, replacements, compatPct, gymShort: preset?.shortName || gymName };
}
function seedGymPresetProfiles(gymName, silent = true) {
  const preset = getGymPreset(gymName);
  if (!preset) return 0;
  if (!state.machineProfiles) state.machineProfiles = {};
  let added = 0;
  (preset.machines || []).forEach(m => {
    (m.exIds || []).forEach(exId => {
      const ex = EX_MAP[exId];
      if (!ex) return;
      if (!state.machineProfiles[exId]) state.machineProfiles[exId] = [];
      const brandLabel = `${m.brand} ${m.name}`;
      const exists = state.machineProfiles[exId].some(v => v.gym === preset.name && (v.presetMachineId === m.id || v.brand === brandLabel));
      if (!exists) {
        state.machineProfiles[exId].push({
          id: `mp_${m.id}_${exId}`,
          presetMachineId: m.id,
          gym: preset.name,
          brand: brandLabel,
          unit: m.unit || 'kg',
          sticker: '', seat: '', back: '', pulley: '', grip: '',
          note: `${preset.shortName} · ${m.cat}`,
          photo: ''
        });
        added++;
      }
    });
  });
  if (added > 0) savePersisted();
  if (!silent && added > 0) showToast(`已載入「${preset.name}」${added} 項分店器械檔案`, 'success');
  return added;
}

function getVariantsForExercise(exId) { return state.machineProfiles[exId] || []; }
function ensurePresetMachineVariant(gymName, machineId, exId) {
  const preset = getGymPreset(gymName);
  const ex = EX_MAP[exId];
  if (!preset || !ex) return null;
  const m = (preset.machines || []).find(x => x.id === machineId);
  if (!m || !(m.exIds || []).includes(exId)) return null;
  if (!state.machineProfiles) state.machineProfiles = {};
  if (!state.machineProfiles[exId]) state.machineProfiles[exId] = [];
  const brandLabel = `${m.brand} ${m.name}`;
  let v = state.machineProfiles[exId].find(x => x.gym === preset.name && (x.presetMachineId === m.id || x.brand === brandLabel));
  if (!v) {
    v = {
      id: `mp_${m.id}_${exId}`,
      presetMachineId: m.id,
      gym: preset.name,
      brand: brandLabel,
      unit: m.unit || 'kg',
      sticker: '', seat: '', back: '', pulley: '', grip: '',
      note: `${preset.shortName} · ${m.cat}`,
      photo: ''
    };
    state.machineProfiles[exId].push(v);
    savePersisted();
  }
  return v;
}
function getVariantObj(exId, variantId) { return variantId ? (getVariantsForExercise(exId).find(v => v.id === variantId) || null) : null; }
function getAllGyms() {
  const set = new Set();
  GYM_PRESETS.forEach(g => set.add(g.name));
  Object.values(state.machineProfiles || {}).forEach(arr => (arr || []).forEach(v => { if (v.gym) set.add(v.gym); }));
  return Array.from(set);
}
function findVariantByGym(exId, gymName) { return gymName ? (getVariantsForExercise(exId).find(v => v.gym === gymName) || null) : null; }
function getPreferredUnit(exId, variantId = null) {
  const v = getVariantObj(exId, variantId);
  if (v && (v.unit === 'kg' || v.unit === 'lbs')) return v.unit;
  if (state.exerciseUnits[exId]) return state.exerciseUnits[exId];
  return 'kg';
}
function formatVariantSpecs(v) {
  if (!v) return '';
  const parts = [];
  if (v.seat) parts.push(`椅高 ${v.seat}`);
  if (v.back) parts.push(`靠背/墊 ${v.back}`);
  if (v.pulley) parts.push(`滑輪/腳位 ${v.pulley}`);
  if (v.grip) parts.push(v.grip);
  if (v.sticker) parts.push(`編號 ${v.sticker}`);
  return parts.join(' · ');
}
function getExerciseNote(exId) { return (state.exerciseNotes && state.exerciseNotes[exId]) ? String(state.exerciseNotes[exId]) : ''; }
function setExerciseNote(exId, text) {
  if (!state.exerciseNotes) state.exerciseNotes = {};
  const clean = String(text || '').trim();
  if (clean) state.exerciseNotes[exId] = clean;
  else delete state.exerciseNotes[exId];
  savePersisted();
}

// =========================================================================
// 2. LAST SESSION (1-TO-1), PR LOOKUP & DOUBLE PROGRESSION COACH (NO RIR)
// =========================================================================
function getTargetRepRange(exId) {
  if (state.repRanges && state.repRanges[exId]) return state.repRanges[exId];
  const ex = EX_MAP[exId];
  if (!ex) return [8, 12];
  if (isCardioEx(ex)) return [Math.max(5, (ex.defaultReps || 20) - 5), (ex.defaultReps || 20) + 10];
  if (ex.unit === '秒') return [Math.max(20, ex.defaultReps - 10), ex.defaultReps + 10];
  if (ex.muscle === 'power' || ex.type === 'power') return [3, 6];
  const goal = getActiveGoalMeta();
  if (goal && state.trainingGoal && state.trainingGoal !== 'hypertrophy') {
    if (state.trainingGoal === 'strength' && ex.type === 'isolation') return [6, 10];
    if (state.trainingGoal === 'power' && ex.type === 'isolation') return [6, 10];
    return [...goal.repRange];
  }
  if (ex.defaultReps <= 6) return [5, 8];
  if (ex.defaultReps <= 10) return [8, 12];
  if (ex.defaultReps <= 14) return [10, 14];
  return [12, 16];
}

function getExerciseHistoryStats(exId, variantId = null) {
  const ex = EX_MAP[exId];
  const matchingLogs = [], allExLogs = [];
  state.history.forEach(log => {
    const matched = (log.items || []).filter(it => it.id === exId && (!variantId || it.variantId === variantId) && Array.isArray(it.sets) && it.sets.length);
    if (matched.length) {
      const mergedItem = matched.length === 1 ? matched[0] : { ...matched[0], sets: matched.flatMap(it => it.sets) };
      matchingLogs.push({ date: log.date, item: mergedItem });
    }
    const matchedAny = (log.items || []).filter(it => it.id === exId && Array.isArray(it.sets) && it.sets.length);
    if (matchedAny.length) {
      const mergedAny = matchedAny.length === 1 ? matchedAny[0] : { ...matchedAny[0], sets: matchedAny.flatMap(it => it.sets) };
      allExLogs.push({ date: log.date, item: mergedAny });
    }
  });

  const pool = matchingLogs.length > 0 ? matchingLogs : (variantId ? [] : allExLogs);
  pool.sort((a, b) => b.date.localeCompare(a.date));

  const last = pool[0] || null;
  let bestSet = null, best1RM = 0, bestDate = null, bestRepsOnly = null;
  pool.forEach(({ date, item }) => {
    (item.sets || []).forEach(s => {
      if (s.type === 'W') return;
      const loadKg = getEffectiveSetLoadKg(ex, s, item.weightUnit, date);
      if (loadKg > 0 && s.unit !== '秒' && s.unit !== '分') {
        const e1 = calcEpley1RM(loadKg, s.reps);
        if (e1 > best1RM) { best1RM = e1; bestSet = { ...s, effectiveLoadKg: loadKg }; bestDate = date; }
      } else if ((s.reps || 0) > (bestRepsOnly?.reps || 0)) {
        bestRepsOnly = { ...s, date };
      }
    });
  });

  return {
    lastSets: last ? last.item.sets : [],
    lastDate: last ? last.date : null,
    lastUnit: last ? (last.item.weightUnit || getPreferredUnit(exId, variantId)) : getPreferredUnit(exId, variantId),
    bestSet, best1RM, bestDate, bestRepsOnly,
    sessionCount: pool.length,
    scopedByVariant: Boolean(variantId)
  };
}

// Pure Double Progression Coach (Weight × Target Rep Range — clean, zero RIR guesswork!)
function getProgressionRecommendation(exId, variantId = null) {
  const ex = EX_MAP[exId];
  if (!ex) return null;
  const stats = getExerciseHistoryStats(exId, variantId);
  const unit = getPreferredUnit(exId, variantId);
  const [minRep, maxRep] = getTargetRepRange(exId);
  const meso = getMesocyclePhase();

  if (isCardioEx(ex)) {
    const defZone = ex.defaultZone || 2;
    const zInfo = CARDIO_ZONE_MAP[defZone] || CARDIO_ZONE_MAP[2];
    if (!stats.lastSets.length) {
      return {
        status: 'baseline', color: zInfo.color, repRange: [minRep, maxRep],
        badge: `建議 ${zInfo.short} · ${ex.defaultSets > 1 ? `${ex.defaultSets} 段 × ${ex.defaultReps} 分` : `${ex.defaultReps} 分鐘`}`,
        detail: `${ex.energySystem || zInfo.energy}（體感：${zInfo.talkTest}）。`,
        suggestedWeightKg: null, suggestedReps: null
      };
    }
    const lastTotMin = stats.lastSets.reduce((sum, s) => sum + (Number(s.reps) || 0), 0);
    const lastZone = Number(stats.lastSets[0]?.zone || defZone);
    const goal = getActiveGoalMeta();
    const bias = goal.cardioBias || 1.0;
    const nextMin = lastZone <= 3 ? Math.round(lastTotMin + 5 * bias) : Math.round(lastTotMin + 1 * bias);
    return {
      status: 'add_reps', color: '#06b6d4', repRange: [minRep, maxRep],
      badge: `上次累計 ${lastTotMin} 分 (Z${lastZone}) · 本次可推進至 ${nextMin} 分`,
      detail: lastZone <= 3 ? '有氧耐力優先緩步拉長時長（+10%/週），保持心率穩定不飄高。' : '高強度間歇重視每段輸出品質與組間回氣，避免過度堆疊。',
      suggestedWeightKg: null, suggestedReps: null
    };
  }

  if (!stats.lastSets.length) {
    const goalMeta = getActiveGoalMeta();
    return {
      status: 'baseline', color: ex.muscle === 'power' ? '#f97316' : '#64748b', repRange: [minRep, maxRep],
      badge: ex.muscle === 'power' ? `爆發標準 ${minRep}–${maxRep}${ex.unit}（極速非力竭）` : `${goalMeta.short}目標 ${minRep}–${maxRep}${ex.unit}`,
      detail: ex.muscle === 'power' ? '爆發動作務必排在課表最前、每組組間休息 2 分鐘，速度一旦變慢即結束該組。' : '首次記錄：選擇動作標準可穩定完成的重量建立基準。',
      suggestedWeightKg: null, suggestedReps: null
    };
  }

  const workSets = stats.lastSets.filter(s => s.type !== 'W');
  const pool = workSets.length ? workSets : stats.lastSets;
  const topKg = Math.max(...pool.map(s => Number(s.weight) || 0));
  const minHitReps = Math.min(...pool.map(s => Number(s.reps) || 0));

  if (meso.isDeload) {
    const step = unit === 'lbs' ? 5 : 2.5;
    const deloadKg = topKg > 0 ? inputToKg(Math.max(step, Math.round(fmtWeight(topKg * 0.75, unit) / step) * step), unit) : 0;
    return {
      status: 'deload', color: '#0d9488', repRange: [minRep, maxRep],
      badge: `減量週建議：${deloadKg > 0 ? `${fmtWeight(deloadKg, unit)}${unit} (75%)` : `${Math.max(5, Math.round(minHitReps * 0.8))}${ex.unit}`} · 60%組數`,
      detail: '目前為減量恢復週，降低負荷以消除累積疲勞並促進超補償。',
      suggestedWeightKg: deloadKg,
      suggestedReps: Math.max(minRep, Math.round(minHitReps * 0.85))
    };
  }

  if (ex.unit === '秒') {
    const nextSec = minHitReps + 5;
    return {
      status: 'add_reps', color: '#0284c7', repRange: [minRep, maxRep],
      badge: `建議推進：每組延長至 ${nextSec} 秒`,
      detail: `上次最低支撐 ${minHitReps} 秒，本次微增 +5 秒強化穩定耐力。`,
      suggestedWeightKg: topKg, suggestedReps: nextSec
    };
  }

  const lastLogForEx = (state.history || []).find(l => (l.items || []).some(it => it.id === exId && (!variantId || it.variantId === variantId)));
  const lastFeel = lastLogForEx?.feel || 'moderate';

  if (minHitReps >= maxRep || (lastFeel === 'easy' && minHitReps >= maxRep - 1 && topKg > 0)) {
    if (lastFeel === 'hard' && minHitReps >= maxRep) {
      return {
        status: 'add_reps', color: '#d97706', repRange: [minRep, maxRep],
        badge: `上次高強度 · 建議先穩固 ${fmtWeight(topKg, unit)}${unit} × ${maxRep}下`,
        detail: `上次體感標記為高強度，系統先保守穩固重量 1 次，待體感適中後再自動升重。`,
        suggestedWeightKg: topKg, suggestedReps: maxRep
      };
    }
    if (topKg > 0 || !isBodyweightLoadEx(ex)) {
      const heavyLift = ex.equipment === 'barbell' || ex.equipment === 'machine' || ex.muscle === 'legs';
      const incDisp = unit === 'lbs' ? (heavyLift ? 5 : 2.5) : (heavyLift ? 2.5 : 1.5);
      const nextDisp = Math.round((fmtWeight(topKg, unit) + incDisp) * 2) / 2;
      const nextKg = inputToKg(nextDisp, unit);
      return {
        status: 'upgrade', color: '#059669', repRange: [minRep, maxRep],
        badge: lastFeel === 'easy' && minHitReps < maxRep
          ? `上次體感輕鬆！可提前升重至 ${nextDisp}${unit} × ${minRep}下`
          : `已達標！建議升重至 ${nextDisp}${unit} × ${minRep}下`,
        detail: lastFeel === 'easy'
          ? `上次體感輕鬆且接近上限，系統建議提早微幅升重。`
          : `上次正式組全數完成 ${maxRep} 下，符合雙重漸進升重標準。`,
        suggestedWeightKg: nextKg, suggestedReps: minRep
      };
    }
    return {
      status: 'upgrade', color: '#059669', repRange: [minRep, maxRep],
      badge: `徒手達標！建議附加負重 +2.5${unit} 或推進至 ${minHitReps + 1} 下`,
      detail: `上次每組皆達 ${maxRep} 下，可在負重欄填入 +2.5${unit} 進階。`,
      suggestedWeightKg: inputToKg(2.5, unit), suggestedReps: minRep
    };
  }

  const targetReps = Math.min(maxRep, minHitReps + 1);
  return {
    status: 'add_reps', color: '#2563eb', repRange: [minRep, maxRep],
    badge: topKg > 0 ? `維持 ${fmtWeight(topKg, unit)}${unit} · 挑戰每組 ${targetReps} 下` : `目標推進：最低組突破 ${targetReps} 下`,
    detail: `目標區間 ${minRep}–${maxRep} 下；當全部正式組完成 ${maxRep} 下後自動建議升重。`,
    suggestedWeightKg: topKg, suggestedReps: targetReps
  };
}

// =========================================================================
// 3. 29-ZONE MUSCLE RECOVERY READINESS HEATMAP
// =========================================================================
const ALL_ZONE_IDS = Object.keys(ZONE_META);
const GROUP_TO_ZONES = {
  chest: ['upper_chest', 'mid_chest', 'lower_chest'],
  back: ['lats', 'upper_traps', 'mid_traps', 'lower_traps', 'lower_back'],
  shoulders: ['front_delt', 'side_delt', 'rear_delt'],
  arms: ['biceps', 'triceps_long', 'triceps_lat', 'forearm_flex', 'forearm_ext'],
  legs: ['quad_rectus', 'quad_lat', 'quad_vmo', 'hamstrings', 'glute_max', 'glute_med', 'adductors', 'gastroc', 'soleus', 'tibialis'],
  core: ['upper_abs', 'lower_abs', 'obliques']
};

function computeMuscleRecoveryMap() {
  const nowMs = Date.now();
  const zoneFatigue = {};
  const zoneMetaInfo = {};
  ALL_ZONE_IDS.forEach(z => { zoneFatigue[z] = 0; zoneMetaInfo[z] = { lastHours: null, sets: 0 }; });

  (state.history || []).forEach(log => {
    const logMs = log.completedAt ? Number(log.completedAt) : parseLocalISO(log.date).getTime();
    const diffHrs = (nowMs - logMs) / 3600000;
    if (diffHrs < -0.1 || diffHrs > 120) return;
    const hoursAgo = Math.max(0.5, diffHrs);
    const feelMult = log.feel === 'hard' ? 1.2 : log.feel === 'easy' ? 0.85 : 1.0;

    (log.items || []).forEach(it => {
      const ex = EX_MAP[it.id]; if (!ex) return;
      const workSets = isCardioEx(ex) ? (it.sets?.length || 1) : countEffectiveSets(it.sets);
      if (workSets <= 0) return;

      let recoveryWindowHrs, primaryLoad, secondaryLoad;
      if (isCardioEx(ex)) {
        const totMin = (it.sets || []).reduce((s, x) => s + (Number(x.reps) || 0), 0) || (ex.defaultReps || 20);
        const avgZone = Number(it.sets?.[0]?.zone || ex.defaultZone || 2);
        const isHigh = avgZone >= 4 || hasTag(ex, 'hiit');
        recoveryWindowHrs = isHigh ? 44 : 24;
        primaryLoad = isHigh ? Math.min(62, totMin * 2.8) : Math.min(28, totMin * 0.75);
        secondaryLoad = Math.round(primaryLoad * 0.45);
      } else if (ex.muscle === 'power' || ex.type === 'power') {
        recoveryWindowHrs = ex.impactLevel === 'high' ? 56 : 44;
        primaryLoad = Math.min(72, workSets * 14);
        secondaryLoad = Math.min(36, workSets * 6);
      } else {
        recoveryWindowHrs = ex.type === 'compound' ? (ex.muscle === 'legs' || hasTag(ex, 'spinalLoad') ? 72 : 60) : 42;
        primaryLoad = Math.min(85, workSets * 18);
        secondaryLoad = Math.min(45, workSets * 8);
      }

      recoveryWindowHrs = Math.round(recoveryWindowHrs * feelMult);
      const decay = Math.max(0, 1 - hoursAgo / recoveryWindowHrs);
      if (decay <= 0) return;

      let pZones = mapMuscleNamesToZones(ex.primaryMuscles);
      if (pZones.length === 0 && GROUP_TO_ZONES[ex.muscle]) pZones = [...GROUP_TO_ZONES[ex.muscle]];
      const sZones = mapMuscleNamesToZones(ex.secondaryMuscles).filter(z => !pZones.includes(z));

      pZones.forEach(z => {
        zoneFatigue[z] = Math.min(100, zoneFatigue[z] + primaryLoad * decay);
        zoneMetaInfo[z].sets += workSets;
        if (zoneMetaInfo[z].lastHours === null || hoursAgo < zoneMetaInfo[z].lastHours) zoneMetaInfo[z].lastHours = hoursAgo;
      });
      sZones.forEach(z => {
        zoneFatigue[z] = Math.min(100, zoneFatigue[z] + secondaryLoad * decay);
        if (zoneMetaInfo[z].lastHours === null || hoursAgo < zoneMetaInfo[z].lastHours) zoneMetaInfo[z].lastHours = hoursAgo;
      });
    });
  });

  // High-step day NEAT impact (>= 13,500 steps today or yesterday) mildly adjusts lower-body readiness
  const todayISO = formatDateISO(new Date());
  const yestISO = daysAgoISO(1);
  (state.healthLogs || []).forEach(hl => {
    if ((hl.date === todayISO || hl.date === yestISO) && Number(hl.steps) >= 13500) {
      const mult = hl.date === todayISO ? 1 : 0.6;
      const extra = Math.min(18, Math.round(((Number(hl.steps) - 13500) / 3000 + 8) * mult));
      ['gastroc', 'soleus', 'quad_rectus', 'quad_lat', 'quad_vmo'].forEach(z => {
        if (zoneFatigue[z] !== undefined) zoneFatigue[z] = Math.min(100, zoneFatigue[z] + extra);
      });
    }
  });

  const zoneMap = {};
  const zoneColors = {};
  ALL_ZONE_IDS.forEach(z => {
    const pct = Math.max(5, Math.min(100, Math.round(100 - zoneFatigue[z])));
    const hrs = zoneMetaInfo[z].lastHours;
    let status, label, fill, stroke;
    if (hrs === null && state.history.length === 0) {
      status = 'fresh'; label = '滿血待命'; fill = '#10b981'; stroke = '#047857';
    } else if (pct < 45) {
      status = 'fatigued'; label = '深度修復中'; fill = '#e11d48'; stroke = '#9f1239';
    } else if (pct < 85) {
      status = 'recovering'; label = '恢復中'; fill = '#f59e0b'; stroke = '#b45309';
    } else {
      status = 'ready'; label = '滿血可練'; fill = '#10b981'; stroke = '#047857';
    }
    zoneMap[z] = { id: z, name: ZONE_META[z].name, pct, status, label, color: fill, hoursAgo: hrs !== null ? Math.round(hrs) : null, recentSets: zoneMetaInfo[z].sets };
    zoneColors[z] = { fill, stroke, opacity: status === 'fresh' ? '0.52' : '0.92' };
  });

  const groupRecovery = {};
  Object.entries(GROUP_TO_ZONES).forEach(([grp, zIds]) => {
    const avg = Math.round(zIds.reduce((s, z) => s + (zoneMap[z]?.pct ?? 100), 0) / zIds.length);
    groupRecovery[grp] = avg;
  });

  const readyGroups = Object.entries(groupRecovery).filter(([, p]) => p >= 85).map(([g]) => MUSCLE_MAP[g]?.name).filter(Boolean);
  const fatiguedGroups = Object.entries(groupRecovery).filter(([, p]) => p < 60).map(([g]) => MUSCLE_MAP[g]?.name).filter(Boolean);
  return { zoneMap, zoneColors, groupRecovery, readyGroups, fatiguedGroups };
}

// =========================================================================
// 4. BODYWEIGHT LOGS & RELATIVE STRENGTH STANDARDS
// =========================================================================
const STRENGTH_BENCHMARKS = [
  { id: 'bb_bench_press', altIds: ['db_bench_press'], label: '平板臥推', tiers: [0.5, 0.75, 1.0, 1.25, 1.5], dbDouble: true },
  { id: 'bb_back_squat', altIds: ['machine_hack_squat'], label: '深蹲能力', tiers: [0.75, 1.1, 1.4, 1.75, 2.1] },
  { id: 'bb_deadlift', altIds: ['bb_sumo_deadlift', 'bb_rdl', 'bb_trap_bar_deadlift'], label: '硬舉拉舉', tiers: [1.0, 1.35, 1.75, 2.1, 2.5] },
  { id: 'bb_ohp', altIds: ['db_ohp'], label: '過頭肩推', tiers: [0.35, 0.5, 0.68, 0.85, 1.05], dbDouble: true },
  { id: 'bw_pullup', altIds: ['bw_chinup'], label: '引體上升', tiers: [0.85, 1.05, 1.25, 1.45, 1.65] }
];
const TIER_NAMES = ['入門', '初階', '進階', '高手', '菁英'];

function addBodyweightLog(displayVal, unit = state.volumeUnit, dateISO = formatDateISO(new Date()), extra = {}) {
  const kg = inputToKg(displayVal, unit, false);
  if (kg < 25 || kg > 260) return false;
  if (!Array.isArray(state.bodyweightLogs)) state.bodyweightLogs = [];
  const bf = extra.bodyFatPct !== undefined && extra.bodyFatPct !== '' && !isNaN(Number(extra.bodyFatPct))
    ? Math.max(3, Math.min(60, Math.round(Number(extra.bodyFatPct) * 10) / 10)) : null;
  const waist = extra.waistCm !== undefined && extra.waistCm !== '' && !isNaN(Number(extra.waistCm))
    ? Math.max(45, Math.min(180, Math.round(Number(extra.waistCm) * 10) / 10)) : null;
  const existing = state.bodyweightLogs.find(b => b.date === dateISO);
  if (existing) {
    existing.weightKg = kg;
    if (bf !== null) existing.bodyFatPct = bf;
    if (waist !== null) existing.waistCm = waist;
  } else {
    const rec = { id: 'bw_' + Date.now(), date: dateISO, weightKg: kg };
    if (bf !== null) rec.bodyFatPct = bf;
    if (waist !== null) rec.waistCm = waist;
    state.bodyweightLogs.push(rec);
  }
  state.bodyweightLogs.sort((a, b) => a.date.localeCompare(b.date));
  // Sync with Personal Profile & bodyMeasurements so both views stay unified
  if (!state.userProfile) state.userProfile = { age: state.hrProfile?.age || 30, gender: 'unspecified' };
  state.userProfile.weightKg = kg;
  if (bf !== null) state.userProfile.bodyFat = bf;
  if (bf !== null || waist !== null) {
    if (!Array.isArray(state.bodyMeasurements)) state.bodyMeasurements = [];
    const exBm = state.bodyMeasurements.find(m => m.date === dateISO);
    if (exBm) {
      exBm.weightKg = kg;
      if (bf !== null) exBm.bodyFat = bf;
      if (waist !== null) exBm.waist = waist;
    } else {
      state.bodyMeasurements.unshift({
        id: 'bm_' + Date.now(), date: dateISO,
        heightCm: Number(state.userProfile.heightCm) || null,
        weightKg: kg, bodyFat: bf, waist
      });
    }
  }
  savePersisted();
  return true;
}

function computeBodyMetricsTrend() {
  const sorted = [...(state.bodyweightLogs || [])].sort((a, b) => a.date.localeCompare(b.date));
  if (!sorted.length) return { hasData: false, entries: [], latest: null, ma7Kg: 0, delta7Kg: 0, leanMassKg: 0 };
  const entries = sorted.slice(-14).map((e) => {
    const win = sorted.filter(x => {
      const d = daysBetween(x.date, e.date);
      return d >= 0 && d <= 6;
    });
    const ma7 = Math.round(((win.length ? win : [e]).reduce((s, x) => s + x.weightKg, 0) / (win.length || 1)) * 10) / 10;
    return { ...e, ma7 };
  });
  const latest = entries[entries.length - 1];
  const prev = entries.length >= 2 ? entries[0] : latest;
  const delta7Kg = Math.round((latest.ma7 - prev.ma7) * 10) / 10;
  const latestBf = [...sorted].reverse().find(x => typeof x.bodyFatPct === 'number')?.bodyFatPct ?? null;
  const latestWaist = [...sorted].reverse().find(x => typeof x.waistCm === 'number')?.waistCm ?? null;
  const leanMassKg = latestBf !== null ? Math.round(latest.weightKg * (1 - latestBf / 100) * 10) / 10 : 0;
  return { hasData: true, entries, latest, ma7Kg: latest.ma7, delta7Kg, latestBf, latestWaist, leanMassKg };
}

function deleteBodyweightLog(dateISO) {
  if (!Array.isArray(state.bodyweightLogs)) return false;
  const before = state.bodyweightLogs.length;
  state.bodyweightLogs = state.bodyweightLogs.filter(b => b.date !== dateISO);
  if (state.bodyweightLogs.length !== before) { savePersisted(); return true; }
  return false;
}

function renderBodyMetricsChartSVG(entries, unit = 'kg') {
  if (!entries || entries.length < 2) return '';
  const w = 320, h = 92, pl = 30, pr = 12, pt = 10, pb = 18;
  const weights = entries.map(e => Number(fmtWeight(e.weightKg, unit)));
  const leanPts = entries.map((e, i) => typeof e.bodyFatPct === 'number'
    ? { i, v: Number(fmtWeight(e.weightKg * (1 - e.bodyFatPct / 100), unit)) } : null).filter(Boolean);
  const allVals = [...weights, ...leanPts.map(p => p.v)];
  let minV = Math.min(...allVals), maxV = Math.max(...allVals);
  if (maxV - minV < 1) { minV -= 0.5; maxV += 0.5; }
  const xOf = i => pl + (i / Math.max(1, entries.length - 1)) * (w - pl - pr);
  const yOf = v => pt + (1 - (v - minV) / (maxV - minV)) * (h - pt - pb);
  const wPath = weights.map((v, i) => `${i === 0 ? 'M' : 'L'}${xOf(i).toFixed(1)},${yOf(v).toFixed(1)}`).join(' ');
  const lPath = leanPts.length >= 2 ? leanPts.map((p, k) => `${k === 0 ? 'M' : 'L'}${xOf(p.i).toFixed(1)},${yOf(p.v).toFixed(1)}`).join(' ') : '';
  const firstD = entries[0].date.slice(5), lastD = entries[entries.length - 1].date.slice(5);
  return `
    <div class="rounded-xl bg-[var(--background)] border border-[var(--border)] p-2">
      <div class="flex items-center justify-between text-[11px] px-1 mb-1">
        <span class="font-semibold text-[var(--muted-foreground)]">近 ${entries.length} 次體態趨勢 (${unit})</span>
        <div class="flex items-center gap-2.5">
          <span class="flex items-center gap-1 font-medium"><span class="w-2.5 h-0.5 bg-[#d97706] inline-block"></span>體重</span>
          ${lPath ? `<span class="flex items-center gap-1 font-medium"><span class="w-2.5 h-0.5 bg-[#059669] inline-block"></span>瘦體重</span>` : ''}
        </div>
      </div>
      <svg viewBox="0 0 ${w} ${h}" class="w-full h-24 select-none" role="img" aria-label="體重與瘦體重趨勢圖">
        <line x1="${pl}" y1="${pt}" x2="${w - pr}" y2="${pt}" stroke="var(--border)" stroke-dasharray="2 2" stroke-width="0.8" />
        <line x1="${pl}" y1="${h - pb}" x2="${w - pr}" y2="${h - pb}" stroke="var(--border)" stroke-width="0.9" />
        <text x="${pl - 4}" y="${pt + 4}" text-anchor="end" font-size="8.5" fill="var(--muted-foreground)" font-family="monospace">${maxV.toFixed(1)}</text>
        <text x="${pl - 4}" y="${h - pb + 3}" text-anchor="end" font-size="8.5" fill="var(--muted-foreground)" font-family="monospace">${minV.toFixed(1)}</text>
        <text x="${pl}" y="${h - 4}" text-anchor="start" font-size="8.5" fill="var(--muted-foreground)" font-family="monospace">${firstD}</text>
        <text x="${w - pr}" y="${h - 4}" text-anchor="end" font-size="8.5" fill="var(--muted-foreground)" font-family="monospace">${lastD}</text>
        ${lPath ? `<path d="${lPath}" fill="none" stroke="#059669" stroke-width="1.8" stroke-dasharray="4 3" stroke-linecap="round" />` : ''}
        <path d="${wPath}" fill="none" stroke="#d97706" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" />
        ${weights.map((v, i) => `<circle cx="${xOf(i).toFixed(1)}" cy="${yOf(v).toFixed(1)}" r="2.6" fill="#d97706" stroke="var(--card)" stroke-width="1" />`).join('')}
      </svg>
    </div>
  `;
}

function computeRelativeStrengthStandards() {
  const bwKg = getLatestBodyweightKg();
  if (!bwKg || bwKg <= 0) return { hasBodyweight: false, bwKg: 0, items: [] };
  const allPRs = Object.values(computeAllPRs());

  const items = STRENGTH_BENCHMARKS.map(bm => {
    const candidates = [bm.id, ...(bm.altIds || [])];
    let best = null, isAltDb = false;
    candidates.forEach((cid, idx) => {
      allPRs.filter(p => p.id === cid).forEach(p => {
        const alreadyDoubled = typeof state !== 'undefined' && state.unilateralModeByEx?.[cid] === 'per_side';
        const needDbDouble = bm.dbDouble && idx > 0 && EX_MAP[cid]?.equipment === 'dumbbell' && !alreadyDoubled;
        let adj1RM = needDbDouble ? p.est1RM * 2 : p.est1RM;
        // 45° sled angle + zero axial stabilization correction when comparing Hack Squat to free Barbell Back Squat
        if (bm.id === 'bb_back_squat' && cid === 'machine_hack_squat') adj1RM = Math.round(adj1RM * 0.78 * 10) / 10;
        if (!best || adj1RM > best.adj1RM) { best = { ...p, adj1RM }; isAltDb = needDbDouble; }
      });
    });
    if (!best) return { label: bm.label, hasData: false, ratio: 0, tierIdx: -1, tierName: '尚無紀錄', nextTarget: bm.tiers[0], pctToNext: 0 };
    const ratio = Math.round((best.adj1RM / bwKg) * 100) / 100;
    let tierIdx = 0;
    for (let i = 0; i < bm.tiers.length; i++) { if (ratio >= bm.tiers[i]) tierIdx = i; }
    const nextTier = bm.tiers[Math.min(bm.tiers.length - 1, tierIdx + 1)];
    const prevTier = tierIdx === 0 ? 0 : bm.tiers[tierIdx];
    const pctToNext = ratio >= bm.tiers[bm.tiers.length - 1] ? 100 : Math.max(8, Math.min(100, Math.round(((ratio - prevTier) / Math.max(0.05, nextTier - prevTier)) * 100)));
    return {
      label: bm.label, sourceName: EX_MAP[best.id]?.name || bm.label, isAltDb,
      hasData: true, est1RMKg: best.adj1RM, ratio, tierIdx, tierName: TIER_NAMES[tierIdx],
      nextTarget: nextTier, pctToNext
    };
  });
  return { hasBodyweight: true, bwKg, items };
}

// =========================================================================
// =========================================================================
// 5. DATE RANGE BOUNDS & PUSH / PULL BALANCE RATIO (MULTI-PERIOD)
// =========================================================================
function getDateRangeBounds(periodKey = '7d', customStart = '', customEnd = '') {
  const now = new Date(); now.setHours(12, 0, 0, 0);
  const todayISO = formatDateISO(now);
  const shiftDays = (n) => {
    const d = new Date(now);
    d.setDate(d.getDate() - n);
    return formatDateISO(d);
  };
  if (periodKey === 'custom' && customStart && customEnd) {
    const s = customStart <= customEnd ? customStart : customEnd;
    const e = customStart <= customEnd ? customEnd : customStart;
    const days = Math.max(1, daysBetween(s, e) + 1);
    return { startISO: s, endISO: e, days, weeks: Math.max(1 / 7, days / 7), label: `${s.slice(5)} ~ ${e.slice(5)}（${days}天）` };
  }
  const map = {
    '7d': { days: 7, label: '近 7 日' },
    '1m': { days: 30, label: '近 1 個月（30天）' },
    '3m': { days: 90, label: '近 3 個月（90天）' },
    '1y': { days: 365, label: '近 1 年（365天）' }
  };
  const cfg = map[periodKey] || map['7d'];
  return {
    startISO: shiftDays(cfg.days - 1),
    endISO: todayISO,
    days: cfg.days,
    weeks: cfg.days / 7,
    label: cfg.label
  };
}

function computeBalanceRatios(startISO = null, endISO = null) {
  const todayISO = formatDateISO(new Date());
  const logsWin = (startISO && endISO)
    ? state.history.filter(h => h.date >= startISO && h.date <= endISO)
    : state.history.filter(h => { const d = daysBetween(h.date, todayISO); return d >= 0 && d <= 27; });
  const c = { hPush: 0, hPull: 0, vPush: 0, vPull: 0, quad: 0, postChain: 0, bi: 0, tri: 0 };

  logsWin.forEach(log => {
    (log.items || []).forEach(it => {
      const ex = EX_MAP[it.id]; if (!ex) return;
      const ws = countEffectiveSets(it.sets) || (it.sets?.length || 0);
      if (ws <= 0) return;

      if (ex.muscle === 'chest') c.hPush += ws;
      if (ex.muscle === 'back') {
        if (hasTag(ex, 'verticalPull') || /pulldown|pullup|chinup|pullover/.test(ex.id)) c.vPull += ws;
        else c.hPull += ws;
      }
      if (ex.muscle === 'shoulders' && (hasTag(ex, 'overheadPress') || hasTag(ex, 'anteriorDelt') || /ohp|shoulder_press|arnold/.test(ex.id))) c.vPush += ws;
      if (ex.muscle === 'shoulders' && hasTag(ex, 'rearDelt')) c.hPull += Math.round(ws * 0.6);

      if (ex.muscle === 'legs') {
        if (hasTag(ex, 'hinge') || hasTag(ex, 'hamstringIsolation') || hasTag(ex, 'glute')) c.postChain += ws;
        else if (!hasTag(ex, 'calfIsolation')) c.quad += ws;
      }
      if (hasTag(ex, 'bicepsIsolation')) c.bi += ws;
      if (ex.id === 'bw_chinup') c.bi += Math.round(ws * 0.5);
      if (hasTag(ex, 'tricepsIsolation') || hasTag(ex, 'tricepsCompound')) c.tri += ws;
    });
  });

  const makePair = (id, leftLabel, rightLabel, a, b, idealMin, idealMax, tipHighA, tipHighB) => {
    const shortOf = (s) => String(s).replace(/\s*[（(].*$/, '');
    const shortL = shortOf(leftLabel), shortR = shortOf(rightLabel);
    const bandLeft = Math.round((idealMin / (idealMin + 1)) * 1000) / 10;
    const bandRight = Math.round((idealMax / (idealMax + 1)) * 1000) / 10;
    const idealText = `${idealMin.toFixed(2)}–${idealMax.toFixed(2)}`;
    const tot = a + b;
    const base = {
      id, leftLabel, rightLabel, shortL, shortR, a, b,
      idealText, bandLeft, bandWidth: Math.max(0, Math.round((bandRight - bandLeft) * 10) / 10)
    };
    if (tot === 0) {
      return { ...base, leftPct: 50, ratioText: '—', status: 'empty', badge: '等待紀錄', color: '#64748b', rel: 0, tip: '此期間尚無相關部位正式組紀錄；完成訓練後將自動對照各列理想比例區間（不是 1:1）。' };
    }
    const ratio = b > 0 ? a / b : 99;
    const leftPct = Math.round((a / tot) * 100);
    const ratioText = b > 0 ? `${ratio.toFixed(2)} : 1` : `${a} : 0`;
    let side = 'ok', rel = 0;
    if (b === 0 && a > 0) { side = 'a'; rel = 1; }
    else if (ratio > idealMax) { side = 'a'; rel = (ratio - idealMax) / idealMax; }
    else if (ratio < idealMin) { side = 'b'; rel = (idealMin - ratio) / idealMin; }
    let status = 'balanced', badge = '在理想區間', color = '#059669';
    let tip = `${shortL}：${shortR}＝${ratioText}，落在理想 ${idealText}。`;
    if (side !== 'ok') {
      const severe = rel >= 0.18;
      const who = side === 'a' ? shortL : shortR;
      status = side === 'a' ? 'skew_a' : 'skew_b';
      badge = severe ? `${who}明顯偏高` : `${who}略高`;
      color = severe ? '#e11d48' : '#d97706';
      const deg = severe ? '偏離理想區間較多' : '只是稍微超出理想區間';
      tip = `${deg}（現況 ${ratioText}，理想 ${idealText}）。${side === 'a' ? tipHighA : tipHighB}`;
    }
    return { ...base, leftPct, ratioText, status, badge, color, rel, tip };
  };

  return [
    makePair('horiz', '水平推 (胸)', '水平拉 (划船/後束)', c.hPush, c.hPull, 0.7, 1.25,
      '胸推組數多於水平划船，建議增加坐姿划船、臉拉，減輕圓肩與肩前緊繃。',
      '水平拉組數高於胸推，對體態友善，可適度補回推胸組數維持肌力均衡。'),
    makePair('vert', '垂直推 (肩推)', '垂直拉 (引體/下拉)', c.vPush, c.vPull, 0.55, 1.15,
      '過頭推舉比例高於垂直拉，建議多安排滑輪下拉或引體平衡肩關節下壓肌群。',
      '垂直拉比例充裕，可適度安排機械或啞鈴肩推補齊上肢推舉力量。'),
    makePair('legs', '股四頭 (深蹲/腿推)', '後側鏈 (臀/腿後)', c.quad, c.postChain, 0.75, 1.35,
      '腿前側主導偏高，建議增加羅馬尼亞硬舉、臀推或腿後勾保護前十字韌帶。',
      '後側鏈訓練量高於股四頭，可補回深蹲、哈克機或保加利亞分腿蹲平衡。'),
    makePair('arms', '二頭肌 (屈肘)', '三頭肌 (伸肘)', c.bi, c.tri, 0.7, 1.3,
      '二頭訓練組數高於三頭，建議補強繩索下壓或過頭臂屈伸平衡肘關節張力。',
      '三頭組數高於二頭，可適度增加錘式或斜板啞鈴彎舉維持上臂對稱。')
  ];
}

// =========================================================================
// 5B. HYBRID PERFORMANCE ANALYTICS: KARVONEN HR ZONES, WHO CARDIO & 5-AXIS RADAR
// =========================================================================
function computeHRZones(age = 30, restHR = 60) {
  const safeAge = Math.max(14, Math.min(85, Number(age) || 30));
  const safeRest = Math.max(38, Math.min(110, Number(restHR) || 60));
  const maxHR = Math.round(208 - 0.7 * safeAge); // Tanaka formula
  const hrr = Math.max(40, maxHR - safeRest);
  const zones = CARDIO_ZONES.map(z => ({
    ...z,
    minBpm: Math.round(safeRest + hrr * z.hrr[0]),
    maxBpm: Math.round(safeRest + hrr * z.hrr[1])
  }));
  return { age: safeAge, restHR: safeRest, maxHR, hrr, zones };
}

function computeWeeklyCardioStats(windowDays = 7) {
  const todayISO = formatDateISO(new Date());
  const logs = (state.history || []).filter(h => {
    const d = daysBetween(h.date, todayISO);
    return d >= 0 && d < windowDays;
  });
  let zone1Min = 0, zone23Min = 0, hiitMin = 0, rawMin = 0, equivMin = 0, totalKm = 0, kmMins = 0, sessions = 0;
  logs.forEach(log => {
    let logHasCardio = false;
    (log.items || []).forEach(it => {
      const ex = EX_MAP[it.id];
      if (!isCardioEx(ex)) return;
      logHasCardio = true;
      (it.sets || []).forEach(s => {
        const mins = Math.max(0, Number(s.reps) || 0);
        const km = Math.max(0, Number(s.distanceKm) || 0);
        const z = Number(s.zone || ex.defaultZone || 2);
        const zMeta = CARDIO_ZONE_MAP[z] || CARDIO_ZONE_MAP[2];
        rawMin += mins;
        equivMin += mins * zMeta.equivMult;
        if (km > 0) { totalKm += km; kmMins += mins; }
        if (z <= 1) zone1Min += mins;
        else if (z <= 3) zone23Min += mins;
        else hiitMin += mins;
      });
    });
    if (logHasCardio) sessions++;
  });
  const goal = getActiveGoalMeta();
  const bias = goal.cardioBias || 1.0;
  const target = Math.round(150 * (windowDays / 7) * bias);
  const equivRounded = Math.round(equivMin);
  const pct = Math.min(100, Math.round((equivRounded / Math.max(1, target)) * 100));
  const roundedKm = Math.round(totalKm * 100) / 100;
  const avgPace = formatCardioPace(kmMins, roundedKm);
  return { zone1Min: Math.round(zone1Min), zone23Min: Math.round(zone23Min), hiitMin: Math.round(hiitMin), rawMin: Math.round(rawMin), equivMin: equivRounded, totalKm: roundedKm, avgPace, target, pct, sessions, goalBias: bias, goalName: goal.short };
}

function computeFiveAxisFitness() {
  const todayISO = formatDateISO(new Date());
  const logs28 = (state.history || []).filter(h => { const d = daysBetween(h.date, todayISO); return d >= 0 && d <= 27; });
  let strengthPts = 0, hyperPts = 0, endurPts = 0, powerPts = 0;
  const strengthPatterns = new Set(); // push, pull, lower coverage
  logs28.forEach(log => {
    (log.items || []).forEach(it => {
      const ex = EX_MAP[it.id]; if (!ex) return;
      if (isCardioEx(ex)) {
        const totMin = (it.sets || []).reduce((s, x) => s + (Number(x.reps) || 0), 0);
        if (['cardio_sled_drag', 'cardio_battle_ropes', 'cardio_stair_climber', 'cardio_rowing_erg'].includes(ex.id)) endurPts += Math.min(8, totMin * 0.35);
        return;
      }
      const workSets = (it.sets || []).filter(isEffectiveSet);
      workSets.forEach(s => {
        const r = Number(s.reps) || 0;
        const load = getEffectiveSetLoadKg(ex, s, it.weightUnit, log.date);
        if (isPowerEx(ex)) {
          powerPts += 4.5;
          if (r <= 5 && load > 0) strengthPts += 1.2;
        } else if (s.unit === '秒' || ex.unit === '秒') {
          endurPts += r >= 25 ? 3.5 : 2;
        } else if (r <= 6 && load > 0) {
          strengthPts += ex.type === 'compound' ? 3.6 : 2.2;
          hyperPts += 1.2;
          if (['chest', 'shoulders'].includes(ex.muscle)) strengthPatterns.add('push');
          else if (ex.muscle === 'back') strengthPatterns.add('pull');
          else if (ex.muscle === 'legs') strengthPatterns.add('lower');
        } else if (r >= 15) {
          endurPts += 3.6;
          hyperPts += 1.6;
        } else {
          hyperPts += ex.type === 'compound' ? 2.4 : 1.9;
          if (ex.type === 'compound' && load > 0) {
            strengthPts += 0.9;
            if (['chest', 'shoulders'].includes(ex.muscle)) strengthPatterns.add('push');
            else if (ex.muscle === 'back') strengthPatterns.add('pull');
            else if (ex.muscle === 'legs') strengthPatterns.add('lower');
          }
        }
      });
    });
  });

  // 1) Strength score with push/pull/lower pattern balance + relative strength bonus
  const patternFactor = strengthPts > 0 ? (0.72 + (strengthPatterns.size / 3) * 0.28) : 1;
  const relStd = computeRelativeStrengthStandards();
  const relBonus = relStd.hasBodyweight
    ? Math.min(10, relStd.items.filter(it => it.hasData && it.tierIdx >= 2).length * 2.5) : 0;
  const strengthScore = strengthPts > 0 ? Math.min(100, Math.round((strengthPts / 65) * 100 * patternFactor + relBonus)) : 0;

  // 2) Cardio score with 80/20 polarized aerobic + HIIT balance bonus
  const cardio28 = computeWeeklyCardioStats(28);
  const hasPolarized = cardio28.zone23Min >= 30 && cardio28.hiitMin >= 10;
  const cardioRaw = cardio28.pct;
  const cardioScore = cardioRaw === 0 ? 0
    : hasPolarized ? Math.min(100, cardioRaw + 12)
    : (cardio28.equivMin >= cardio28.target * 1.15 ? 100 : Math.min(92, cardioRaw));

  // 6th Axis: Mobility & Recovery (warmup +8, full stretch/post-workout stretch +12, target 120 pts/28d)
  const stretchedWorkouts28 = logs28.filter(l => l.stretched).length;
  const recentMobLogs = (state.stretchLogs || []).filter(s => { const d = daysBetween(s.date, todayISO); return d >= 0 && d <= 27; });
  const warmupCnt28 = recentMobLogs.filter(s => s.type === 'warmup').length;
  const stretchCnt28 = recentMobLogs.length - warmupCnt28;
  const mobilityPts = stretchedWorkouts28 * 12 + stretchCnt28 * 12 + warmupCnt28 * 8;
  const mobilityScore = Math.min(100, Math.round((mobilityPts / 120) * 100));

  const axes = [
    { id: 'strength', label: '最大肌力', score: strengthScore, color: '#e11d48', hint: `涵蓋 ${strengthPatterns.size}/3 大動作模式${relBonus > 0 ? ' · 含相對肌力加權' : ''}` },
    { id: 'hypertrophy', label: '肌肥大', score: Math.min(100, Math.round((hyperPts / 120) * 100)), color: '#2563eb', hint: '各部位 7–14 下有效組' },
    { id: 'endurance', label: '肌耐力', score: Math.min(100, Math.round((endurPts / 55) * 100)), color: '#059669', hint: '15+ 下高次數／等長支撐' },
    { id: 'power', label: '爆發力', score: Math.min(100, Math.round((powerPts / 48) * 100)), color: '#f97316', hint: '跳躍／藥球／奧舉高速輸出' },
    { id: 'cardio', label: '心肺有氧', score: cardioScore, color: '#06b6d4', hint: `Z2–3 ${cardio28.zone23Min}分 · HIIT ${cardio28.hiitMin}分${hasPolarized ? '（極化加分）' : ''}` },
    { id: 'mobility', label: '活動恢復', score: mobilityScore, color: '#8b5cf6', hint: `暖身 ${warmupCnt28} 次 · 伸展 ${stretchedWorkouts28 + stretchCnt28} 次` }
  ];
  const hasAny = axes.some(a => a.score > 0);
  const sorted = [...axes].sort((a, b) => a.score - b.score);
  const topAxis = sorted[sorted.length - 1];
  const lowAxis = sorted[0];
  const avgScore = Math.round(axes.reduce((s, a) => s + a.score, 0) / axes.length);
  const zeroCount = axes.filter(a => a.score === 0).length;
  const diagnosis = !hasAny
    ? '尚無近 28 天訓練紀錄；完成肌力、爆發、心肺或動態暖身拉筋後，六軸全能體能雷達圖將自動成形。'
    : (avgScore < 45 || zeroCount >= 2)
      ? `目前處於基礎累積期（平均 ${avgScore} 分${zeroCount ? `，尚有 ${zeroCount} 項未紀錄` : ''}）；建議優先補強「${lowAxis.label}」，點擊下方按鈕即可快速切入。`
      : lowAxis.score < 35 && topAxis.score >= 45
        ? (lowAxis.id === 'mobility'
          ? `目前「${topAxis.label}」最突出（${topAxis.score} 分），「活動恢復」偏低（${lowAxis.score} 分）；點擊下方按鈕立即啟動動態暖身或練後伸展。`
          : `目前「${topAxis.label}」最突出（${topAxis.score} 分），「${lowAxis.label}」偏低（${lowAxis.score} 分）；可直接點擊雷達圖任一軸線一鍵切入補強課表。`)
        : `六軸全能體能分布均衡（平均 ${avgScore} 分），點擊雷達圖任一軸線可快速補強該項能力。`;
  return { axes, hasAny, diagnosis, cardio28, weakestAxisId: lowAxis.id, weakestAxisLabel: lowAxis.label };
}

function renderSixAxisRadarSVG(axes) {
  const n = axes.length || 6;
  const cx = 148, cy = 114, R = 72;
  const pt = (idx, frac) => {
    const ang = -Math.PI / 2 + (idx * 2 * Math.PI) / n;
    return [cx + Math.cos(ang) * R * frac, cy + Math.sin(ang) * R * frac];
  };
  const ringPolys = [0.25, 0.5, 0.75, 1].map(f => {
    const pts = axes.map((_, i) => pt(i, f).map(v => v.toFixed(1)).join(',')).join(' ');
    return `<polygon points="${pts}" fill="none" stroke="var(--border)" stroke-width="${f === 1 ? 1.4 : 0.9}" stroke-dasharray="${f === 1 ? '' : '3 3'}" />`;
  }).join('');
  const spokes = axes.map((_, i) => {
    const [x, y] = pt(i, 1);
    return `<line x1="${cx}" y1="${cy}" x2="${x.toFixed(1)}" y2="${y.toFixed(1)}" stroke="var(--border)" stroke-width="0.9" />`;
  }).join('');
  const dataPts = axes.map((a, i) => pt(i, Math.max(0.08, a.score / 100)).map(v => v.toFixed(1)).join(',')).join(' ');
  const dotsAndLabels = axes.map((a, i) => {
    const [dx, dy] = pt(i, Math.max(0.08, a.score / 100));
    const [lx, ly] = pt(i, 1.25);
    const anchor = Math.abs(lx - cx) < 12 ? 'middle' : (lx > cx ? 'start' : 'end');
    const rectX = anchor === 'middle' ? lx - 26 : (anchor === 'start' ? lx - 4 : lx - 48);
    return `
      <g data-radar-axis="${a.id}" class="cursor-pointer">
        <title>${escapeHtml(a.label)}（${a.score}分）· ${escapeHtml(a.hint || '')} · 點擊立即補強</title>
        <rect x="${rectX.toFixed(1)}" y="${(ly - 13).toFixed(1)}" width="52" height="28" rx="6" fill="transparent" />
        <circle cx="${dx.toFixed(1)}" cy="${dy.toFixed(1)}" r="5" fill="${a.color}" stroke="var(--card)" stroke-width="1.8" />
        <text x="${lx.toFixed(1)}" y="${(ly - 2).toFixed(1)}" text-anchor="${anchor}" fill="var(--foreground)" font-size="10.2" font-weight="700">${a.label}</text>
        <text x="${lx.toFixed(1)}" y="${(ly + 10).toFixed(1)}" text-anchor="${anchor}" fill="${a.color}" font-size="9.8" font-weight="700" font-family="monospace">${a.score}分</text>
      </g>
    `;
  }).join('');
  return `
    <svg viewBox="0 0 296 230" class="w-full max-w-[306px] mx-auto select-none" role="img" aria-label="六軸全能體能雷達圖">
      ${ringPolys}
      ${spokes}
      <polygon points="${dataPts}" fill="var(--accent)" fill-opacity="0.22" stroke="var(--accent)" stroke-width="2.2" stroke-linejoin="round" />
      ${dotsAndLabels}
    </svg>
  `;
}
const renderFiveAxisRadarSVG = renderSixAxisRadarSVG;

// =========================================================================
// 6. WEEKLY SPLIT SCHEDULER (6 PRESETS + CUSTOM MON–SUN HYBRID PLANNER)
// =========================================================================
const SPLIT_DAY_OPTIONS = [
  { id: 'rest', label: '休息日', short: '休息', doneShort: '休', color: '#64748b', muscles: [], tplId: null },
  { id: 'stretch', label: '拉筋／主動恢復日', short: '拉筋', doneShort: '拉筋', color: '#14b8a6', muscles: [], tplId: null },
  { id: 'push', label: '胸推日 (胸/肩/三頭)', short: '胸推', doneShort: '推', color: '#e11d48', muscles: ['chest', 'shoulders', 'arms'], tplId: 'tpl_push' },
  { id: 'pull', label: '背拉日 (背/後束/二頭)', short: '背拉', doneShort: '拉', color: '#0284c7', muscles: ['back', 'arms'], tplId: 'tpl_pull' },
  { id: 'legs', label: '腿臀與核心日', short: '腿臀', doneShort: '腿', color: '#059669', muscles: ['legs', 'core'], tplId: 'tpl_legs' },
  { id: 'upper', label: '上肢推拉日', short: '上肢', doneShort: '上', color: '#4f46e5', muscles: ['chest', 'back', 'shoulders'], tplId: 'tpl_upper' },
  { id: 'lower', label: '下肢力量日', short: '下肢', doneShort: '下', color: '#0d9488', muscles: ['legs', 'core'], tplId: 'tpl_legs' },
  { id: 'shoulders_arms', label: '肩部與手臂雕塑', short: '肩臂', doneShort: '肩臂', color: '#d97706', muscles: ['shoulders', 'arms'], tplId: 'tpl_shoulders_arms' },
  { id: 'full_body', label: '全身高效訓練', short: '全身', doneShort: '全', color: '#db2777', muscles: ['legs', 'chest', 'back'], tplId: 'tpl_fullbody_gym' },
  { id: 'power_strength', label: '爆發與力量強化日', short: '爆發', doneShort: '爆', color: '#f97316', muscles: ['power', 'legs'], tplId: 'tpl_power_lower' },
  { id: 'zone2', label: '跑步／Zone 2 有氧日', short: '跑步', doneShort: '跑', color: '#06b6d4', muscles: ['cardio'], tplId: 'tpl_cardio_z2_45' },
  { id: 'hiit', label: 'HIIT / VO2max 體能日', short: 'HIIT', doneShort: 'HIIT', color: '#dc2626', muscles: ['cardio', 'core'], tplId: 'tpl_cardio_norwegian_4x4' },
  { id: 'endurance', label: '肌耐力代謝循環日', short: '耐力', doneShort: '耐', color: '#10b981', muscles: ['legs', 'core'], tplId: 'tpl_endurance_full' }
];
const SPLIT_DAY_MAP = Object.fromEntries(SPLIT_DAY_OPTIONS.map(o => [o.id, o]));
const WEEKDAY_LABELS = ['週一', '週二', '週三', '週四', '週五', '週六', '週日'];

function getDefaultSmartScheduleConfig() {
  return {
    includeStrength: true,
    strengthDays: 3,
    includeRun: true,
    runDays: 1,
    includeStretch: true,
    strengthStyle: 'auto', // 'auto' | 'ppl' | 'upper_lower' | 'full_body'
    compressPriority: 'strength_first' // 'strength_first' | 'keep_run'
  };
}

const WEEKLY_SPLIT_PRESETS = [
  { id: 'smart_dynamic', name: '⚡ 智能動態排程（預設）', days: ['push', 'stretch', 'legs', 'stretch', 'pull', 'zone2', 'stretch'] },
  { id: 'freeform', name: '自由混合（不綁固定課表）', days: ['full_body', 'rest', 'full_body', 'rest', 'full_body', 'rest', 'rest'] },
  { id: 'ppl', name: '推拉腿 3 日循環 (PPL)', days: ['push', 'rest', 'pull', 'rest', 'legs', 'rest', 'rest'] },
  { id: 'upper_lower', name: '上下肢 4 日分化 (U/L)', days: ['upper', 'lower', 'rest', 'upper', 'lower', 'rest', 'rest'] },
  { id: 'hybrid_5', name: '混合體能 5 日 (重訓+爆發+心肺)', days: ['push', 'pull', 'zone2', 'power_strength', 'hiit', 'rest', 'rest'] },
  { id: 'strength_z2', name: '重訓 3 日 ＋ Zone 2 有氧 2 日', days: ['full_body', 'zone2', 'full_body', 'zone2', 'full_body', 'rest', 'rest'] },
  { id: 'bro_4', name: '推拉腿肩臂 4 日分化', days: ['push', 'pull', 'rest', 'legs', 'shoulders_arms', 'rest', 'rest'] }
];

function getDefaultWeeklySplit() {
  return {
    presetId: 'smart_dynamic',
    days: ['push', 'stretch', 'legs', 'stretch', 'pull', 'zone2', 'stretch'],
    smartConfig: getDefaultSmartScheduleConfig(),
    lockedDays: {}
  };
}

function getTodaySplitInfo() {
  const split = state.weeklySplit || getDefaultWeeklySplit();
  const jsDay = new Date().getDay(); // 0=Sun, 1=Mon..6=Sat
  const idx = jsDay === 0 ? 6 : jsDay - 1;
  let dayCode = split.days?.[idx] || 'rest';
  if (typeof computeSmartWeekSchedule === 'function') {
    const sw = computeSmartWeekSchedule();
    const td = sw?.days?.[idx];
    if (td && td.smartCode) dayCode = td.smartCode;
  }
  const meta = SPLIT_DAY_MAP[dayCode] || SPLIT_DAY_MAP.rest;
  const todayISO = formatDateISO(new Date());
  const doneToday = state.history.some(h => h.date === todayISO);
  return { idx, weekdayLabel: WEEKDAY_LABELS[idx], dayCode, meta, doneToday };
}

// =========================================================================
// 7. INJURY & PAIN SHIELD (5 CLINICAL JOINT FILTERS + REHAB REDIRECT)
// =========================================================================
const INJURY_SHIELDS = [
  { id: 'low_back', name: '下背減壓', color: '#e11d48',
    desc: '鎖定高脊椎軸向／剪力負重與負重屈曲動作（深蹲、硬舉、傑佛遜捲背、高翻、龍旗）',
    rehabStretches: ['st_knee_to_chest', 'st_cat_cow', 'st_child_pose', 'st_figure4', 'st_block_supported_bridge'],
    match: ex => hasTag(ex, 'spinalLoad') || hasTag(ex, 'lowerBack') || ['kb_swing', 'kb_windmill', 'bw_superman', 'bw_v_up', 'medball_slam', 'bb_power_clean', 'bb_jefferson_curl', 'bb_zercher_squat', 'bb_clean_and_jerk', 'bw_dragon_flag', 'bw_l_sit', 'db_single_leg_rdl'].includes(ex.id) },
  { id: 'shoulder', name: '肩峰保護', color: '#d97706',
    desc: '鎖定過頭推舉、抓舉、直立划船、雙槓撐體、倒立撐與雙力臂等高肩峰負荷',
    rehabStretches: ['st_door_chest', 'st_open_book', 'st_wall_angel', 'st_cross_shoulder'],
    match: ex => hasTag(ex, 'overheadPress') || hasTag(ex, 'impingementRisk') || ['dip_chest', 'dip_tricep', 'bw_bench_dip', 'machine_tricep_dip', 'db_front_raise', 'db_pullover', 'bb_bench_press', 'bb_incline_press', 'smith_bench_press', 'smith_incline_press', 'plyo_clap_pushup', 'kb_snatch', 'bw_handstand_pushup', 'bw_muscle_up', 'bb_landmine_press', 'kb_turkish_getup'].includes(ex.id) },
  { id: 'knee', name: '膝蓋減壓', color: '#059669',
    desc: '鎖定爆發跳躍、西斯深蹲、手槍深蹲、跑步衝刺與大屈膝深蹲類，保留飛輪、划船、倒退雪橇與游泳',
    rehabStretches: ['st_figure4', 'st_supine_hamstring', 'st_hip_flexor_lunge', 'st_soleus_bent_calf'],
    match: ex => hasTag(ex, 'plyometric') || hasTag(ex, 'quadIsolation') || hasTag(ex, 'legCompound') || hasTag(ex, 'runningImpact') || ['bw_sissy_squat', 'bw_pistol_squat', 'bb_zercher_squat', 'bw_wall_sit', 'bw_cossack_squat', 'db_heel_elevated_goblet', 'db_reverse_lunge'].includes(ex.id) },
  { id: 'elbow', name: '手肘護腱', color: '#4f46e5',
    desc: '鎖定高肘關節孤立彎舉、仰臥臂屈伸、反手腕伸展與極重拉扯動作',
    rehabStretches: ['st_wrist_flexor', 'st_wrist_extensor', 'st_wall_bicep', 'st_overhead_tricep'],
    match: ex => hasTag(ex, 'tricepsIsolation') || hasTag(ex, 'tricepsCompound') || hasTag(ex, 'bicepsIsolation') || ['bw_pullup', 'bw_chinup', 'dip_tricep', 'bw_muscle_up', 'iso_flexed_arm_hang', 'db_spider_curl', 'db_zottman_curl', 'bb_reverse_curl', 'db_reverse_wrist_curl'].includes(ex.id) },
  { id: 'wrist', name: '手腕減壓', color: '#0284c7',
    desc: '鎖定高伸腕撐地、波比跳、倒立撐、翻舉與直槓旋後扭力動作',
    rehabStretches: ['st_wrist_flexor', 'st_wrist_extensor'],
    match: ex => ['bb_front_squat', 'bw_pushup', 'bw_decline_pushup', 'bw_diamond_pushup', 'bw_scapular_pushup', 'bb_bicep_curl', 'bb_reverse_curl', 'db_reverse_wrist_curl', 'bb_close_bench', 'bw_bench_dip', 'dip_chest', 'dip_tricep', 'bw_ab_wheel', 'bw_l_sit', 'bw_handstand_pushup', 'bw_muscle_up', 'bw_plank_shoulder_tap', 'bw_bear_crawl', 'kb_windmill', 'plyo_clap_pushup', 'cardio_burpee', 'bb_power_clean', 'bb_clean_and_jerk'].includes(ex.id) }
];
const INJURY_MAP = Object.fromEntries(INJURY_SHIELDS.map(s => [s.id, s]));

function checkInjuryConflict(candidateEx) {
  if (!candidateEx || !state.injuryShields || !state.injuryShields.length) return null;
  for (const sid of state.injuryShields) {
    const sh = INJURY_MAP[sid];
    if (sh && sh.match(candidateEx)) {
      return {
        scope: 'injury', code: 'INJURY_SHIELD_' + sid.toUpperCase(),
        title: `傷痛保護鎖定：${sh.name}`,
        reason: `已開啟「${sh.name}」模式，系統自動暫時鎖定「${candidateEx.name}」以避免加重不適；建議使用安全替代動作或於「放鬆拉筋」進行復健伸展。`
      };
    }
  }
  return null;
}

function getActiveRehabStretches() {
  const ids = new Set();
  (state.injuryShields || []).forEach(sid => (INJURY_MAP[sid]?.rehabStretches || []).forEach(id => ids.add(id)));
  return Array.from(ids).map(id => STRETCH_MAP[id]).filter(Boolean);
}

// =========================================================================
// 8. MESOCYCLE & DELOAD PLANNER + 1RM & BODYWEIGHT SVG CHARTS
// =========================================================================
function getMesocyclePhase() {
  const m = state.mesocycle || { enabled: true, name: '5 週漸進週期', totalWeeks: 5, currentWeek: 1, forceDeload: false };
  const isDeload = Boolean(m.forceDeload) || (m.currentWeek >= m.totalWeeks);
  const volumeScale = isDeload ? 0.6 : (1 + (m.currentWeek - 1) * 0.1);
  const phaseLabel = isDeload
    ? '主動減量週 (Deload · 60% 組數 / 75% 負重)'
    : m.currentWeek === 1 ? '基準適應週 (建立穩定技術與基準重量)'
    : m.currentWeek >= m.totalWeeks - 1 ? '頂峰超負荷週 (衝刺目標次數上限)'
    : `漸進累積週 (穩定推進負重與容量)`;
  return { ...m, isDeload, volumeScale, phaseLabel };
}

function getExerciseProgressionSeries(exId, variantId = null) {
  const ex = EX_MAP[exId];
  const pts = [];
  state.history.forEach(log => {
    const found = (log.items || []).find(it => it.id === exId && (!variantId || it.variantId === variantId));
    if (!found || !found.sets?.length) return;
    let best1RM = 0, topW = 0, topR = 0, vol = 0;
    found.sets.forEach(s => {
      const loadKg = getEffectiveSetLoadKg(ex, s, found.weightUnit), r = Number(s.reps) || 0;
      if (loadKg > 0 && s.unit !== '秒') {
        const e1 = calcEpley1RM(loadKg, r);
        if (e1 > best1RM) { best1RM = e1; topW = loadKg; topR = r; }
        vol += loadKg * r;
      } else if (r > topR) {
        topR = r;
      }
    });
    pts.push({ date: log.date, est1RM: best1RM, topWeight: topW, topReps: topR, volume: Math.round(vol), unit: found.weightUnit || getPreferredUnit(exId, variantId) });
  });
  return pts.sort((a, b) => a.date.localeCompare(b.date));
}

function getFourWeekMuscleTrends() {
  const today = new Date(); today.setHours(12, 0, 0, 0);
  const todayISO = formatDateISO(today);
  const thisMon = getStartOfWeek(today);
  const weeks = [];
  const fmtMD = (iso) => iso.slice(5).replace('-', '/');
  for (let w = 3; w >= 0; w--) {
    const start = new Date(thisMon); start.setDate(start.getDate() - w * 7);
    const end = new Date(start); end.setDate(end.getDate() + 6);
    const sISO = formatDateISO(start), eISO = formatDateISO(end);
    const wLogs = state.history.filter(h => h.date >= sISO && h.date <= eISO);
    const { effectiveSets } = computeMuscleSets(wLogs);
    // Sum actual workout effective sets (not secondary-inflated muscle sums) so it matches Summary KPI cards 1:1
    const totalEff = wLogs.reduce((s, h) => s + (Number(h.effectiveSets ?? h.totalSets) || 0), 0);
    const totalVol = wLogs.reduce((s, h) => s + (Number(h.totalVolume) || 0), 0);
    const cardioMins = wLogs.reduce((s, h) => s + (Number(h.cardioMins) || 0), 0);
    weeks.push({
      label: w === 0 ? '本週' : `${w}週前`,
      range: `${fmtMD(sISO)}–${fmtMD(eISO)}`,
      incomplete: w === 0 && todayISO < eISO,
      effectiveSets,
      totalEff: Math.round(totalEff),
      totalVol: Math.round(totalVol),
      cardioMins: Math.round(cardioMins),
      workouts: wLogs.length
    });
  }
  return weeks;
}

function renderLineChartSVG(points, unit = 'kg', color = '#2563eb', valueKey = 'est1RM', emptyMsg = '完成訓練後將自動繪製成長曲線') {
  if (!points || points.length === 0) {
    return `<div class="h-40 flex items-center justify-center text-xs text-[var(--muted-foreground)]">${escapeHtml(emptyMsg)}</div>`;
  }
  const isWeighted = valueKey === 'weightKg' || points.some(p => (p[valueKey] || 0) > 0);
  const vals = points.map(p => isWeighted ? fmtWeight(p[valueKey] || 0, unit) : (p.topReps || 0));
  const minV = Math.min(...vals), maxV = Math.max(...vals);
  const span = Math.max(isWeighted ? 4 : 2, maxV - minV);
  const padMin = Math.max(0, minV - span * 0.22), padMax = maxV + span * 0.22;
  const W = 420, H = 158, PL = 42, PR = 20, PT = 22, PB = 26;
  const plotW = W - PL - PR, plotH = H - PT - PB;

  const coords = points.map((p, i) => {
    const x = points.length === 1 ? PL + plotW / 2 : PL + (i / (points.length - 1)) * plotW;
    const y = PT + plotH - ((vals[i] - padMin) / Math.max(0.01, padMax - padMin)) * plotH;
    return { x, y, val: vals[i], p };
  });
  const linePath = coords.map((c, i) => `${i === 0 ? 'M' : 'L'}${c.x.toFixed(1)},${c.y.toFixed(1)}`).join(' ');
  const areaPath = coords.length > 1
    ? `${linePath} L${coords[coords.length - 1].x.toFixed(1)},${PT + plotH} L${coords[0].x.toFixed(1)},${PT + plotH} Z`
    : '';
  const uid = 'lc_' + Math.floor(Math.random() * 99999);
  const unitTxt = isWeighted ? unit : '下';

  return `
    <svg viewBox="0 0 ${W} ${H}" class="w-full h-44 select-none" role="img" aria-label="數據趨勢折線圖">
      <defs>
        <linearGradient id="${uid}" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="${color}" stop-opacity="0.30" />
          <stop offset="100%" stop-color="${color}" stop-opacity="0.02" />
        </linearGradient>
      </defs>
      ${[0, 0.5, 1].map(f => {
        const gy = PT + plotH * (1 - f);
        const gv = Math.round((padMin + (padMax - padMin) * f) * 10) / 10;
        return `<line x1="${PL}" y1="${gy.toFixed(1)}" x2="${W - PR}" y2="${gy.toFixed(1)}" stroke="var(--border)" stroke-dasharray="3 3" stroke-width="1" />
                <text x="${PL - 6}" y="${(gy + 4).toFixed(1)}" text-anchor="end" fill="var(--muted-foreground)" font-size="10" font-family="monospace">${gv}</text>`;
      }).join('')}
      ${areaPath ? `<path d="${areaPath}" fill="url(#${uid})" />` : ''}
      ${coords.length > 1 ? `<path d="${linePath}" fill="none" stroke="${color}" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" />` : ''}
      ${coords.map(c => `
        <circle cx="${c.x.toFixed(1)}" cy="${c.y.toFixed(1)}" r="4.5" fill="var(--card)" stroke="${color}" stroke-width="2.5">
          <title>${c.p.date} · ${c.val}${unitTxt}</title>
        </circle>
        <text x="${c.x.toFixed(1)}" y="${(c.y - 9).toFixed(1)}" text-anchor="middle" fill="${color}" font-size="10.5" font-weight="700" font-family="monospace">${c.val}${unitTxt}</text>
        <text x="${c.x.toFixed(1)}" y="${H - 6}" text-anchor="middle" fill="var(--muted-foreground)" font-size="10" font-family="monospace">${c.p.date.slice(5)}</text>
      `).join('')}
    </svg>
  `;
}

// =========================================================================
// 9. WHOLE-SESSION BIOMECHANICS, 5-JOINT FATIGUE, 2-TIER CAUTION & UTILITIES
// =========================================================================
function hasTag(ex, tag) { return ex && Array.isArray(ex.tags) && ex.tags.includes(tag); }

const MAXIMAL_AXIAL_LIFTS = new Set([
  'bb_back_squat', 'bb_front_squat', 'bb_zercher_squat',
  'bb_deadlift', 'bb_sumo_deadlift', 'bb_trap_bar_deadlift',
  'bb_good_morning', 'bb_power_clean', 'bb_clean_and_jerk'
]);

function checkForbiddenNext(prevEx, candidateEx) {
  if (!prevEx || !candidateEx || prevEx.id === candidateEx.id) return null;
  if (MAXIMAL_AXIAL_LIFTS.has(prevEx.id) && MAXIMAL_AXIAL_LIFTS.has(candidateEx.id)) {
    return { scope: 'immediate', code: 'SPINAL_OVERLOAD', title: '脊椎剪力／軸向負荷過載',
      reason: `「${prevEx.name}」已讓豎脊肌與脊椎承受最大重量軸向負荷，緊接「${candidateEx.name}」極易腰椎代償或受傷；建議改接 RDL／臀推，或先穿插孤立／機械動作。` };
  }
  if (hasTag(prevEx, 'coreFatigue') && hasTag(candidateEx, 'spinalLoad')) {
    return { scope: 'immediate', code: 'CORE_FATIGUE_SPINE', title: '核心力竭禁止接脊椎負重',
      reason: `「${prevEx.name}」已消耗腹內壓穩定力，此時進行「${candidateEx.name}」有閃腰風險。` };
  }
  if (hasTag(prevEx, 'tricepsIsolation') && (hasTag(candidateEx, 'heavyPress') || hasTag(candidateEx, 'overheadPress'))) {
    return { scope: 'immediate', code: 'TRICEPS_PRE_EXHAUST', title: '三頭肌提前力竭風險',
      reason: `三頭肌已在「${prevEx.name}」孤立耗盡，緊接「${candidateEx.name}」無法穩定鎖肘、增肩肘壓傷風險。` };
  }
  if (hasTag(prevEx, 'bicepsIsolation') && hasTag(candidateEx, 'backCompound')) {
    return { scope: 'immediate', code: 'BICEPS_PRE_EXHAUST', title: '二頭肌力竭削弱背部發力',
      reason: `「${prevEx.name}」已讓屈肘肌提早疲勞，緊接「${candidateEx.name}」易斜方肌與下背借力。` };
  }
  if (hasTag(prevEx, 'chestIsolation') && (['bb_bench_press', 'bb_incline_press', 'bb_decline_press', 'dip_chest'].includes(candidateEx.id) || hasTag(candidateEx, 'overheadPress'))) {
    return { scope: 'immediate', code: 'ISOLATION_BEFORE_HEAVY', title: '違反「先複合、後孤立」原則',
      reason: `胸肌已在「${prevEx.name}」預疲勞，後接大重量自由推舉「${candidateEx.name}」穩定度下降有壓槓風險。` };
  }
  if (hasTag(prevEx, 'overheadPress') && hasTag(candidateEx, 'heavyPress') && candidateEx.muscle === 'chest' && candidateEx.equipment !== 'machine') {
    return { scope: 'immediate', code: 'OHP_BEFORE_BENCH', title: '過頭推後禁接大重量自由臥推',
      reason: `肩袖與三頭已在「${prevEx.name}」耗損，緊接「${candidateEx.name}」降低臥推穩定度並增肩前側拉傷風險；若要補胸建議改用固定機械推胸。` };
  }
  if (hasTag(prevEx, 'hamstringIsolation') && hasTag(candidateEx, 'hinge') && hasTag(candidateEx, 'spinalLoad')) {
    return { scope: 'immediate', code: 'HAMSTRING_PRE_EXHAUST', title: '腿後肌力竭禁接負重髖鉸鏈',
      reason: `腿後側已在「${prevEx.name}」孤立疲勞，緊接「${candidateEx.name}」會削弱骨盆後側穩定力並增腰椎拉傷風險。` };
  }
  if (hasTag(prevEx, 'quadIsolation') && ['bb_back_squat', 'bb_front_squat'].includes(candidateEx.id)) {
    return { scope: 'immediate', code: 'QUAD_PRE_EXHAUST', title: '股四頭力竭禁接自由深蹲',
      reason: `股四頭已在「${prevEx.name}」預疲勞，緊接大重量自由槓深蹲「${candidateEx.name}」易膝關節失穩。` };
  }
  if (hasTag(prevEx, 'hiit') && (hasTag(candidateEx, 'heavyCompound') || hasTag(candidateEx, 'spinalLoad'))) {
    return { scope: 'immediate', code: 'HIIT_INTERFERENCE_STRENGTH', title: '干擾效應：HIIT 後禁接大重量複合',
      reason: `高強度間歇「${prevEx.name}」已大量消耗肌糖原與心肺耐力，緊接大重量「${candidateEx.name}」將削弱肌力表現並增代償風險；建議先重訓、後有氧收尾。` };
  }
  if (hasTag(prevEx, 'plyometric') && hasTag(candidateEx, 'heavyCompound') && (hasTag(candidateEx, 'legCompound') || hasTag(candidateEx, 'hinge'))) {
    return { scope: 'immediate', code: 'CNS_KNEE_RISK', title: '高量爆發後禁接極限大重量腿部',
      reason: `「${prevEx.name}」已消耗神經與膝踝穩定肌，若已累積疲勞緊接大重量「${candidateEx.name}」易膝內扣失衡。` };
  }
  if ((hasTag(prevEx, 'heavyCompound') || hasTag(prevEx, 'legCompound') || hasTag(prevEx, 'spinalLoad')) && hasTag(candidateEx, 'plyometric') && candidateEx.muscle === 'power') {
    return { scope: 'immediate', code: 'POWER_AFTER_HEAVY_FATIGUE', title: '爆發跳躍禁止排在大重量重訓之後',
      reason: `「${prevEx.name}」已使神經與下肢肌肉高度疲勞，後續做「${candidateEx.name}」會大幅增加落地扭傷與阿基里斯腱負荷；爆發力應排在課表最前。` };
  }
  return null;
}

const DEFAULT_JOINT_CAPS = {
  spine: { name: '脊椎承重', cap: 7, min: 3, max: 14, color: '#e11d48', sciNote: '單次軸向承重 ≤7 組可避免豎脊肌與椎間盤剪切疲勞（McGill 脊柱力學建議）' },
  shoulderFront: { name: '肩前側／肩袖', cap: 8, min: 4, max: 16, color: '#d97706', sciNote: '單次推舉＋前束負荷 6–10 組（默認 8）可降低肩峰下夾擠與前囊疲勞風險' },
  elbow: { name: '肘關節肌腱', cap: 10, min: 5, max: 18, color: '#4f46e5', sciNote: '肘屈伸肌腱單次耐受約 8–12 組（默認 10），高量易誘發網球肘／高爾夫球肘' },
  grip: { name: '前臂握力', cap: 8, min: 4, max: 16, color: '#0284c7', sciNote: '重拉與屈腕累計 8 組內可維持握力輸出，避免神經疲勞限制背部募集' },
  knee: { name: '膝關節負荷', cap: 15, min: 6, max: 24, color: '#059669', sciNote: '髕股肌腱單次有效組 12–16 組（默認 15）為肌肥大與軟骨恢復之平衡區間' }
};
const JOINT_CAPS = DEFAULT_JOINT_CAPS;
const MUSCLE_SESSION_CAP = 16;
const CALF_SESSION_CAP = 6;

function getEffectiveJointCaps() {
  const custom = (typeof state !== 'undefined' && state.customJointCaps && typeof state.customJointCaps === 'object') ? state.customJointCaps : {};
  const out = {};
  Object.keys(DEFAULT_JOINT_CAPS).forEach(k => {
    const def = DEFAULT_JOINT_CAPS[k];
    const v = Number(custom[k]);
    const cap = (Number.isFinite(v) && v >= def.min && v <= def.max) ? Math.round(v) : def.cap;
    out[k] = { ...def, cap };
  });
  return out;
}

function computeBodyProfileMetrics(profile = {}, bwLogs = [], bmLogs = []) {
  const sortedBw = [...(bwLogs || [])].sort((a, b) => String(b.date).localeCompare(String(a.date)));
  const sortedBm = [...(bmLogs || [])].sort((a, b) => String(b.date).localeCompare(String(a.date)));
  const latestBm = sortedBm[0] || {};
  const prevBm = sortedBm[1] || null;
  const latestBw = sortedBw[0] || null;
  const prevBw = sortedBw[1] || null;

  const latestBwWeight = Number(latestBw?.weightKg ?? latestBw?.kg) || 0;
  const prevBwWeight = Number(prevBw?.weightKg ?? prevBw?.kg) || 0;
  const latestBwBf = sortedBw.find(x => Number(x.bodyFatPct) > 0)?.bodyFatPct || 0;
  const latestBwWaist = sortedBw.find(x => Number(x.waistCm) > 0)?.waistCm || 0;

  const heightCm = Number(profile.heightCm) || Number(latestBm.heightCm) || 0;
  const weightKg = latestBwWeight || Number(latestBm.weightKg) || Number(profile.weightKg) || 0;
  const bodyFat = Number(latestBm.bodyFat) || Number(latestBwBf) || Number(profile.bodyFat) || 0;
  const waistCm = Number(latestBm.waist) || Number(latestBwWaist) || 0;
  const hipCm = Number(latestBm.hip) || 0;
  const age = Number(profile.age) || Number(state?.hrProfile?.age) || 30;
  const gender = profile.gender || 'unspecified';

  const heightM = heightCm > 0 ? heightCm / 100 : 0;
  const bmi = (heightM > 0 && weightKg > 0) ? Math.round((weightKg / (heightM * heightM)) * 10) / 10 : null;
  let bmiLabel = '未輸入身高／體重', bmiColor = '#64748b';
  if (bmi !== null) {
    if (bmi < 18.5) { bmiLabel = '偏輕'; bmiColor = '#0284c7'; }
    else if (bmi < 24) { bmiLabel = '理想健康區間'; bmiColor = '#059669'; }
    else if (bmi < 27) { bmiLabel = '略重（需配合體脂看肌肉量）'; bmiColor = '#d97706'; }
    else { bmiLabel = '偏高（建議結合腰圍與體脂評估）'; bmiColor = '#e11d48'; }
  }

  const leanMassKg = (weightKg > 0 && bodyFat > 0 && bodyFat < 65) ? Math.round(weightKg * (1 - bodyFat / 100) * 10) / 10 : null;
  const fatMassKg = (weightKg > 0 && leanMassKg !== null) ? Math.round((weightKg - leanMassKg) * 10) / 10 : null;
  const ffmi = (leanMassKg !== null && heightM > 0) ? Math.round((leanMassKg / (heightM * heightM) + 6.1 * (1.8 - heightM)) * 10) / 10 : null;
  let ffmiLabel = '需填寫身高、體重與體脂', ffmiColor = '#64748b';
  if (ffmi !== null) {
    if (gender === 'female') {
      if (ffmi < 14) { ffmiLabel = '基礎肌肉量'; ffmiColor = '#0284c7'; }
      else if (ffmi < 16.5) { ffmiLabel = '健康運動水平'; ffmiColor = '#059669'; }
      else if (ffmi < 19) { ffmiLabel = '進階訓練者'; ffmiColor = '#4f46e5'; }
      else { ffmiLabel = '菁英級肌肉量'; ffmiColor = '#d97706'; }
    } else {
      if (ffmi < 18) { ffmiLabel = '基礎肌肉量'; ffmiColor = '#0284c7'; }
      else if (ffmi < 20.5) { ffmiLabel = '健康運動水平'; ffmiColor = '#059669'; }
      else if (ffmi < 23) { ffmiLabel = '進階訓練者'; ffmiColor = '#4f46e5'; }
      else { ffmiLabel = '菁英級肌肉量'; ffmiColor = '#d97706'; }
    }
  }

  const whtr = (waistCm > 0 && heightCm > 0) ? Math.round((waistCm / heightCm) * 100) / 100 : null;
  const whr = (waistCm > 0 && hipCm > 0) ? Math.round((waistCm / hipCm) * 100) / 100 : null;
  let whtrLabel = '需填寫身高與腰圍', whtrColor = '#64748b';
  if (whtr !== null) {
    if (whtr < 0.43) { whtrLabel = '偏纖細'; whtrColor = '#0284c7'; }
    else if (whtr < 0.5) { whtrLabel = '低內臟脂肪風險（理想）'; whtrColor = '#059669'; }
    else if (whtr < 0.58) { whtrLabel = '中度注意（建議控腰圍）'; whtrColor = '#d97706'; }
    else { whtrLabel = '高代謝風險區間'; whtrColor = '#e11d48'; }
  }

  const bwDelta = (latestBwWeight > 0 && prevBwWeight > 0) ? Math.round((latestBwWeight - prevBwWeight) * 10) / 10 : null;
  const bfDelta = (latestBm.bodyFat && prevBm?.bodyFat) ? Math.round((latestBm.bodyFat - prevBm.bodyFat) * 10) / 10 : null;
  const waistDelta = (latestBm.waist && prevBm?.waist) ? Math.round((latestBm.waist - prevBm.waist) * 10) / 10 : null;

  return {
    age, gender, heightCm, weightKg, bodyFat, waistCm, hipCm,
    bmi, bmiLabel, bmiColor,
    leanMassKg, fatMassKg, ffmi, ffmiLabel, ffmiColor,
    whtr, whr, whtrLabel, whtrColor,
    bwDelta, bfDelta, waistDelta,
    latestBm, bmCount: sortedBm.length, bwCount: sortedBw.length
  };
}

// Equipment stability weighting: fixed machines demand less stabilizer / rotator-cuff / axial control than free weights
function getEquipmentJointWeight(ex) {
  if (!ex) return 1;
  if (ex.equipment === 'machine') return 0.7;
  if (ex.equipment === 'cable' || ex.equipment === 'band') return 0.85;
  return 1;
}

function roundJointSets(v) {
  return Math.round((Number(v) || 0) * 10) / 10;
}

function computeSessionProfile(queue) {
  const muscleSets = { chest: 0, back: 0, shoulders: 0, arms: 0, legs: 0, core: 0, power: 0, cardio: 0 };
  const exercises = [];
  let spinalSets = 0, shoulderFrontSets = 0, elbowSets = 0, gripSets = 0, kneeSets = 0, calfSets = 0, totalEffectiveSets = 0;
  let spinalHeavyNames = [], coreFatigueNames = [], triIsoNames = [], biIsoNames = [], hamIsoNames = [], quadIsoNames = [], hiitNames = [], heavyLegNames = [];
  const jContrib = { spine: [], shoulderFront: [], elbow: [], grip: [], knee: [] };
  const pushContrib = (jid, ex, workSets, eqW, mult = 1) => {
    const load = roundJointSets(workSets * eqW * mult);
    if (load > 0) jContrib[jid].push({ id: ex.id, name: ex.name, sets: workSets, eqW, mult, load });
  };

  (queue || []).forEach(q => {
    const ex = EX_MAP[q.id];
    if (!ex) return;
    exercises.push(ex);
    const workSets = Array.isArray(q.sets) ? (countEffectiveSets(q.sets) || q.sets.length) : (ex.defaultSets || 3);
    const eqW = getEquipmentJointWeight(ex);
    totalEffectiveSets += workSets;
    if (hasTag(ex, 'calfIsolation')) calfSets += workSets;
    else if (muscleSets[ex.muscle] !== undefined) muscleSets[ex.muscle] += workSets;

    if (hasTag(ex, 'spinalLoad')) { spinalSets += workSets * eqW; spinalHeavyNames.push(ex.name); pushContrib('spine', ex, workSets, eqW, 1); }
    if (hasTag(ex, 'heavyPress') || hasTag(ex, 'overheadPress') || hasTag(ex, 'anteriorDelt')) { shoulderFrontSets += workSets * eqW; pushContrib('shoulderFront', ex, workSets, eqW, 1); }
    if (hasTag(ex, 'tricepsIsolation') || hasTag(ex, 'bicepsIsolation')) { elbowSets += workSets * eqW; pushContrib('elbow', ex, workSets, eqW, 1); }
    else if (hasTag(ex, 'heavyPress') || hasTag(ex, 'backCompound')) { elbowSets += workSets * 0.5 * eqW; pushContrib('elbow', ex, workSets, eqW, 0.5); }
    if (hasTag(ex, 'gripHeavy')) { gripSets += workSets * eqW; pushContrib('grip', ex, workSets, eqW, 1); }
    if (hasTag(ex, 'legCompound') || hasTag(ex, 'plyometric') || hasTag(ex, 'quadIsolation') || hasTag(ex, 'runningImpact')) { kneeSets += workSets * eqW; pushContrib('knee', ex, workSets, eqW, 1); }

    if (hasTag(ex, 'coreFatigue')) coreFatigueNames.push(ex.name);
    if (hasTag(ex, 'tricepsIsolation')) triIsoNames.push(ex.name);
    if (hasTag(ex, 'bicepsIsolation')) biIsoNames.push(ex.name);
    if (hasTag(ex, 'hamstringIsolation')) hamIsoNames.push(ex.name);
    if (hasTag(ex, 'quadIsolation')) quadIsoNames.push(ex.name);
    if (hasTag(ex, 'hiit')) hiitNames.push(ex.name);
    if (hasTag(ex, 'legCompound') || (hasTag(ex, 'heavyCompound') && ex.muscle === 'legs')) heavyLegNames.push(ex.name);
  });

  const meso = getMesocyclePhase();
  const capMult = meso.isDeload ? 0.7 : 1;
  const effJointCaps = getEffectiveJointCaps();
  const joints = [
    { id: 'spine', ...effJointCaps.spine, sets: roundJointSets(spinalSets), contributors: jContrib.spine },
    { id: 'shoulderFront', ...effJointCaps.shoulderFront, sets: roundJointSets(shoulderFrontSets), contributors: jContrib.shoulderFront },
    { id: 'elbow', ...effJointCaps.elbow, sets: roundJointSets(elbowSets), contributors: jContrib.elbow },
    { id: 'grip', ...effJointCaps.grip, sets: roundJointSets(gripSets), contributors: jContrib.grip },
    { id: 'knee', ...effJointCaps.knee, sets: roundJointSets(kneeSets), contributors: jContrib.knee }
  ].map(j => {
    const effCap = Math.max(2, Math.round(j.cap * capMult));
    const hardCap = Math.max(effCap + 2, Math.ceil(effCap * 1.3));
    const rawPct = Math.round((j.sets / effCap) * 100);
    return {
      ...j,
      cap: effCap,
      hardCap,
      rawPct,
      pct: Math.min(100, rawPct),
      softOverloaded: j.sets >= effCap && j.sets < hardCap,
      overloaded: j.sets >= hardCap
    };
  });

  const pushSets = muscleSets.chest + muscleSets.shoulders;
  const pullSets = muscleSets.back;
  const totalSets = Object.values(muscleSets).reduce((a, b) => a + b, 0) + calfSets;

  return {
    exercises, muscleSets, calfSets, totalSets, totalEffectiveSets, pushSets, pullSets,
    joints, jointMap: Object.fromEntries(joints.map(j => [j.id, j])),
    spinalHeavyNames, coreFatigueNames, triIsoNames, biIsoNames, hamIsoNames, quadIsoNames, hiitNames, heavyLegNames
  };
}

function checkWholeSessionConflict(queue, candidateEx, fallbackAnchor = null) {
  if (!candidateEx) return null;
  const injBlock = checkInjuryConflict(candidateEx);
  if (injBlock) return injBlock;

  if (!queue || queue.length === 0) {
    return fallbackAnchor && fallbackAnchor.id !== candidateEx.id ? checkForbiddenNext(fallbackAnchor, candidateEx) : null;
  }
  if (queue.some(q => q.id === candidateEx.id)) return null;

  const lastEx = EX_MAP[queue[queue.length - 1].id];
  const immediate = checkForbiddenNext(lastEx, candidateEx);
  if (immediate) return immediate;

  const prof = computeSessionProfile(queue);
  const jm = prof.jointMap;

  // Hard red-lock only at extreme overload (>=130% hardCap); 100-129% triggers yellow soft-warning + auto-cap sets!
  if (jm.spine.overloaded && hasTag(candidateEx, 'spinalLoad')) {
    return { scope: 'overload', code: 'SESSION_SPINAL_CAP', title: `脊椎負荷極限超載（${jm.spine.sets}/${jm.spine.cap}組 · ${jm.spine.rawPct}%）`,
      reason: `整套課表脊椎承重已達極限上限（含 ${prof.spinalHeavyNames[0]}），禁止再加練「${candidateEx.name}」以免腰椎過勞受傷。` };
  }
  if (jm.shoulderFront.overloaded && (hasTag(candidateEx, 'overheadPress') || (hasTag(candidateEx, 'heavyPress') && candidateEx.muscle === 'chest') || hasTag(candidateEx, 'anteriorDelt'))) {
    return { scope: 'overload', code: 'SESSION_FRONT_DELT_CAP', title: `肩前側／肩袖極限超載（${jm.shoulderFront.sets}/${jm.shoulderFront.cap}組 · ${jm.shoulderFront.rawPct}%）`,
      reason: `整套課表前束三角與肩袖推舉負荷已超過 130% 極限，禁止再加練「${candidateEx.name}」；建議轉練側平舉、後束臉拉或拮抗背部。` };
  }
  if (jm.elbow.overloaded && (hasTag(candidateEx, 'tricepsIsolation') || hasTag(candidateEx, 'bicepsIsolation'))) {
    return { scope: 'overload', code: 'SESSION_ELBOW_CAP', title: `肘關節肌腱極限超載（${jm.elbow.sets}/${jm.elbow.cap}組 · ${jm.elbow.rawPct}%）`,
      reason: `整套課表肘關節屈伸負荷已超過極限，禁止再疊加孤立手臂動作「${candidateEx.name}」以預防肌腱發炎。` };
  }
  if (jm.grip.overloaded && hasTag(candidateEx, 'gripHeavy')) {
    return { scope: 'overload', code: 'SESSION_GRIP_CAP', title: `前臂握力極限超載（${jm.grip.sets}/${jm.grip.cap}組 · ${jm.grip.rawPct}%）`,
      reason: `整套課表握力負荷已達極限，禁止再加練高握力動作「${candidateEx.name}」，易導致滑槓與前臂代償。` };
  }
  if (jm.knee.overloaded && (hasTag(candidateEx, 'legCompound') || hasTag(candidateEx, 'plyometric') || hasTag(candidateEx, 'runningImpact'))) {
    return { scope: 'overload', code: 'SESSION_KNEE_CAP', title: `膝關節負荷極限超載（${jm.knee.sets}/${jm.knee.cap}組 · ${jm.knee.rawPct}%）`,
      reason: `整套課表膝主導／高衝擊負荷已超過極限（${jm.knee.sets}/${jm.knee.cap} 組），禁止再加練「${candidateEx.name}」；建議改選低衝擊飛輪、划船機或小腿收尾。` };
  }
  if (prof.heavyLegNames.length > 0 && hasTag(candidateEx, 'plyometric') && candidateEx.muscle === 'power') {
    return { scope: 'session', code: 'SESSION_POWER_ORDER', title: '順序倒置：下肢重訓後禁接高衝擊跳躍',
      reason: `課表稍早已做「${prof.heavyLegNames[0]}」，下肢肌力疲勞下進行「${candidateEx.name}」易落地失穩；可使用「一鍵最佳化排序」將爆發動作移至最前。` };
  }
  if (prof.hiitNames.length > 0 && (hasTag(candidateEx, 'heavyCompound') || hasTag(candidateEx, 'spinalLoad'))) {
    return { scope: 'session', code: 'SESSION_HIIT_INTERFERENCE', title: '干擾效應：HIIT 後禁接大重量主項',
      reason: `課表稍早已安排高強度心肺「${prof.hiitNames[0]}」，禁止後續再排大重量「${candidateEx.name}」；請先重訓再心肺收尾。` };
  }
  if (prof.coreFatigueNames.length > 0 && hasTag(candidateEx, 'spinalLoad')) {
    return { scope: 'session', code: 'SESSION_CORE_EXHAUSTED', title: '整套課表核心已先疲勞',
      reason: `課表稍早已做「${prof.coreFatigueNames[0]}」，核心穩定力下降，禁止後續再排脊椎承重「${candidateEx.name}」。` };
  }
  if (prof.triIsoNames.length > 0 && (hasTag(candidateEx, 'heavyPress') || hasTag(candidateEx, 'overheadPress'))) {
    return { scope: 'session', code: 'SESSION_TRI_EXHAUSTED', title: '順序倒置：三頭肌已先孤立',
      reason: `課表稍早已孤立訓練「${prof.triIsoNames[0]}」，禁止後續再排複合推舉「${candidateEx.name}」。` };
  }
  if (prof.biIsoNames.length > 0 && hasTag(candidateEx, 'backCompound')) {
    return { scope: 'session', code: 'SESSION_BI_EXHAUSTED', title: '順序倒置：二頭肌已先孤立',
      reason: `課表稍早已孤立訓練「${prof.biIsoNames[0]}」，禁止後續再排背部複合拉「${candidateEx.name}」。` };
  }
  if (prof.hamIsoNames.length > 0 && hasTag(candidateEx, 'hinge') && hasTag(candidateEx, 'spinalLoad')) {
    return { scope: 'session', code: 'SESSION_HAM_EXHAUSTED', title: '順序倒置：腿後肌已先孤立',
      reason: `課表稍早已做「${prof.hamIsoNames[0]}」，禁止後續再接負重髖鉸鏈「${candidateEx.name}」。` };
  }
  if (prof.quadIsoNames.length > 0 && ['bb_back_squat', 'bb_front_squat'].includes(candidateEx.id)) {
    return { scope: 'session', code: 'SESSION_QUAD_EXHAUSTED', title: '順序倒置：股四頭已先孤立',
      reason: `課表稍早已做「${prof.quadIsoNames[0]}」，禁止後續再接大重量自由深蹲「${candidateEx.name}」。` };
  }
  if (hasTag(candidateEx, 'calfIsolation')) {
    if (prof.calfSets >= CALF_SESSION_CAP) {
      return { scope: 'overload', code: 'SESSION_CALF_CAP', title: `小腿已達單次上限（${prof.calfSets}/${CALF_SESSION_CAP}組）`,
        reason: `單次小腿孤立訓練已達 ${CALF_SESSION_CAP} 組上限，過量易造成阿基里斯腱發炎。` };
    }
    return null;
  }
  if (isCardioEx(candidateEx)) return null; // Cardio tracks minutes/zones, not hypertrophy set cap
  const meso = getMesocyclePhase();
  const mCap = meso.isDeload ? 8 : MUSCLE_SESSION_CAP;
  if ((prof.muscleSets[candidateEx.muscle] || 0) >= mCap) {
    return { scope: 'overload', code: 'SESSION_JUNK_VOLUME', title: `「${MUSCLE_MAP[candidateEx.muscle].name}」已達單次上限（${prof.muscleSets[candidateEx.muscle]}/${mCap}組）`,
      reason: `${meso.isDeload ? '減量恢復週' : '單次訓練'}同一肌群超過 ${mCap} 組易淪為無效組數並拉長恢復期，系統已禁止再加練「${candidateEx.name}」。` };
  }
  return null;
}

function getCandidateJointBudget(queue, candidateEx) {
  if (!queue || queue.length === 0 || !candidateEx || isCardioEx(candidateEx)) return null;
  if (queue.some(q => q.id === candidateEx.id)) return null;
  const prof = computeSessionProfile(queue);
  const jm = prof.jointMap;
  const goal = typeof getActiveGoalMeta === 'function' ? getActiveGoalMeta() : { setsMult: 1 };
  const rawDef = Math.max(1, Number(candidateEx.defaultSets) || 3);
  const candSets = Math.max(1, Math.min(6, Math.round(rawDef * (goal.setsMult || 1))));
  const eqW = getEquipmentJointWeight(candidateEx);

  const checks = [];
  if (hasTag(candidateEx, 'spinalLoad')) checks.push({ joint: jm.spine, mult: eqW });
  if (hasTag(candidateEx, 'heavyPress') || hasTag(candidateEx, 'overheadPress') || hasTag(candidateEx, 'anteriorDelt')) checks.push({ joint: jm.shoulderFront, mult: eqW });
  if (hasTag(candidateEx, 'tricepsIsolation') || hasTag(candidateEx, 'bicepsIsolation')) checks.push({ joint: jm.elbow, mult: eqW });
  else if (hasTag(candidateEx, 'heavyPress') || hasTag(candidateEx, 'backCompound')) checks.push({ joint: jm.elbow, mult: 0.5 * eqW });
  if (hasTag(candidateEx, 'gripHeavy')) checks.push({ joint: jm.grip, mult: eqW });
  if (hasTag(candidateEx, 'legCompound') || hasTag(candidateEx, 'plyometric') || hasTag(candidateEx, 'quadIsolation') || hasTag(candidateEx, 'runningImpact')) checks.push({ joint: jm.knee, mult: eqW });

  let tightest = null;
  for (const c of checks) {
    if (!c.joint || c.joint.overloaded) continue;
    const addLoad = roundJointSets(candSets * c.mult);
    const projected = roundJointSets(c.joint.sets + addLoad);
    if (projected > c.joint.cap) {
      // Soft-warning zone (>=100%): allow 1-2 controlled sets up to hardCap; otherwise trim cleanly to cap
      const remToCap = c.joint.cap - c.joint.sets;
      const safeSets = remToCap > 0.2
        ? Math.max(1, Math.min(candSets - 1, Math.floor((remToCap + 0.05) / c.mult)))
        : Math.max(1, Math.min(2, Math.floor(((c.joint.hardCap - c.joint.sets) + 0.05) / c.mult)));
      if (!tightest || safeSets < tightest.safeSets) {
        tightest = { joint: c.joint, currentSets: c.joint.sets, cap: c.joint.cap, candSets, projected, safeSets, eqW, softZone: c.joint.softOverloaded };
      }
    }
  }
  return tightest;
}

function checkSessionCaution(queue, candidateEx) {
  if (!queue || queue.length === 0 || !candidateEx) return null;
  if (queue.some(q => q.id === candidateEx.id)) return null;
  const prof = computeSessionProfile(queue);
  const jm = prof.jointMap;
  const budget = getCandidateJointBudget(queue, candidateEx);
  if (budget) {
    const eqTag = budget.eqW < 1 ? `（器材權重 ×${budget.eqW}）` : '';
    if (budget.softZone) {
      return `${budget.joint.name}高負荷黃燈（${budget.currentSets}/${budget.cap} 組）${eqTag}：加入將自動縮減為 ${budget.safeSets} 組，建議改練拮抗或穩定肌群`;
    }
    return `${budget.joint.name}預警${eqTag}：目前 ${budget.currentSets}/${budget.cap} 組，再加 ${budget.candSets} 組將達 ${budget.projected}/${budget.cap}，加入時將自動縮減為 ${budget.safeSets} 組`;
  }
  if (prof.heavyLegNames.length > 0 && hasTag(candidateEx, 'hiit') && hasTag(candidateEx, 'runningImpact')) return '干擾效應提示：重訓腿日後改採低衝擊 Zone 2 斜坡走或飛輪，可減少肌肉分解與膝蓋衝擊';
  if (hasTag(candidateEx, 'impingementRisk') && jm.shoulderFront.sets >= 3) return '肩峰夾擠注意：推舉後做直立划船請採寬握且僅提至胸下緣';
  if (jm.spine.sets >= 3 && !jm.spine.overloaded && hasTag(candidateEx, 'spinalLoad')) return `脊椎承重已累積 ${jm.spine.sets}/${jm.spine.cap} 組，建議收緊核心與控制離心重量`;
  if (jm.shoulderFront.pct >= 75 && !jm.shoulderFront.overloaded && (hasTag(candidateEx, 'heavyPress') || hasTag(candidateEx, 'anteriorDelt') || hasTag(candidateEx, 'overheadPress'))) return `肩前側負荷達 ${jm.shoulderFront.rawPct}%，建議控制組數避免過度疲勞`;
  if (jm.elbow.pct >= 75 && !jm.elbow.overloaded && (hasTag(candidateEx, 'tricepsIsolation') || hasTag(candidateEx, 'bicepsIsolation'))) return `肘肌腱負荷達 ${jm.elbow.rawPct}%，建議採穩定控制避免甩動`;
  if (jm.grip.pct >= 75 && !jm.grip.overloaded && hasTag(candidateEx, 'gripHeavy')) return `握力負荷達 ${jm.grip.rawPct}%，建議搭配拉力帶減少前臂代償`;
  if (jm.knee.pct >= 75 && !jm.knee.overloaded && (hasTag(candidateEx, 'legCompound') || hasTag(candidateEx, 'quadIsolation'))) return `膝關節負荷達 ${jm.knee.rawPct}%，建議控制離心速度避免急停`;
  const lastEx = queue && queue.length ? EX_MAP[queue[queue.length - 1].id] : null;
  if (lastEx && hasTag(lastEx, 'heavyPress') && lastEx.muscle === 'chest' && hasTag(candidateEx, 'overheadPress')) {
    return '推日銜接提示：前束三角已於胸推啟動，接續過頭推舉建議略降重量或先穿插側平舉';
  }
  if (lastEx && MAXIMAL_AXIAL_LIFTS.has(lastEx.id) && hasTag(candidateEx, 'spinalLoad') && !MAXIMAL_AXIAL_LIFTS.has(candidateEx.id)) {
    return `脊椎承重銜接提示：「${lastEx.name}」後緊接「${candidateEx.name}」建議降重 15–20% 並鎖緊腹內壓`;
  }
  if (lastEx && hasTag(lastEx, 'gripHeavy') && hasTag(candidateEx, 'gripHeavy')) {
    return '握力連續負荷提示：前臂已有累積疲勞，建議搭配拉力帶（Straps）減少前臂代償';
  }
  if (prof.exercises.some(e => hasTag(e, 'chestIsolation')) && candidateEx.equipment === 'machine' && hasTag(candidateEx, 'chestCompound')) return '胸肌已先預疲勞，固定機械雖安全但推舉重量建議略降 10%';
  return null;
}

function getBiomechPriority(ex) {
  if (!ex) return 99;
  if (ex.muscle === 'power' || (hasTag(ex, 'plyometric') && !isCardioEx(ex))) return 0;
  if (hasTag(ex, 'spinalLoad') && hasTag(ex, 'heavyCompound')) return 1;
  if (hasTag(ex, 'heavyPress') || hasTag(ex, 'overheadPress')) return 2;
  if (hasTag(ex, 'spinalLoad') || hasTag(ex, 'legCompound')) return 3;
  if (ex.type === 'compound' && !hasTag(ex, 'coreFatigue')) return 4;
  if (hasTag(ex, 'chestIsolation') || hasTag(ex, 'rearDelt') || hasTag(ex, 'lateralDelt') || hasTag(ex, 'glute')) return 5;
  if (hasTag(ex, 'quadIsolation') || hasTag(ex, 'hamstringIsolation')) return 6;
  if (hasTag(ex, 'bicepsIsolation') || hasTag(ex, 'tricepsIsolation')) return 7;
  if (hasTag(ex, 'calfIsolation')) return 8;
  if (isCardioEx(ex)) return 11;
  return 9;
}
function optimizeQueueOrder(queue) {
  return [...queue].sort((a, b) => getBiomechPriority(EX_MAP[a.id]) - getBiomechPriority(EX_MAP[b.id]));
}

function getSwapAlternatives(queue, qIdx) {
  const curItem = queue[qIdx]; if (!curItem) return [];
  const curEx = EX_MAP[curItem.id]; if (!curEx) return [];
  const queueIds = new Set(queue.map(q => q.id));
  const earlier = queue.slice(0, qIdx);
  const gymName = state.activeGym || '';
  const all = EXERCISES.filter(ex => {
    if (ex.id === curEx.id || queueIds.has(ex.id) || ex.muscle !== curEx.muscle) return false;
    if (checkWholeSessionConflict(earlier, ex)) return false;
    return true;
  });
  const gymFiltered = gymName ? all.filter(ex => isExerciseAvailableAtGym(ex, gymName)) : all;
  const pool = gymFiltered.length >= 2 ? gymFiltered : all;
  return pool.map(ex => {
    const inGym = gymName ? isExerciseAvailableAtGym(ex, gymName) : true;
    const gymMachines = gymName ? getGymMachinesForExercise(ex.id, gymName) : [];
    let score = (ex.type === curEx.type ? 3 : 0) + (ex.equipment !== curEx.equipment ? 2 : 0) + (inGym ? 5 : 0) + (gymMachines.length > 0 ? 2.5 : 0);
    const sharedPrimary = (ex.primaryMuscles || []).filter(pm => (curEx.primaryMuscles || []).some(cm => pm.slice(0, 3) === cm.slice(0, 3))).length;
    score += sharedPrimary * 2 + (ex.tags || []).filter(t => (curEx.tags || []).includes(t)).length;
    const gymMachineLabel = gymMachines.length ? `${gymMachines[0].brand} ${gymMachines[0].name}` : '';
    return { ex, score, diffEquip: ex.equipment !== curEx.equipment, inGym, gymMachineLabel };
  }).sort((a, b) => b.score - a.score).slice(0, 6);
}

function calcBarbellPlates(totalDisplayWeight, unit = 'kg') {
  const bar = unit === 'lbs' ? 45 : 20;
  const plates = unit === 'lbs' ? [45, 35, 25, 10, 5, 2.5] : [25, 20, 15, 10, 5, 2.5, 1.25];
  const total = Number(totalDisplayWeight) || 0;
  if (total <= bar) return { bar, perSide: [], remainder: 0, achieved: bar, underBar: total < bar };
  let rem = (total - bar) / 2;
  const perSide = [];
  plates.forEach(p => {
    const cnt = Math.floor((rem + 0.001) / p);
    if (cnt > 0) { perSide.push({ weight: p, count: cnt }); rem -= cnt * p; }
  });
  const achieved = bar + perSide.reduce((s, x) => s + x.weight * x.count * 2, 0);
  return { bar, perSide, remainder: Math.round(rem * 100) / 100, achieved: Math.round(achieved * 10) / 10, underBar: false };
}

function buildWarmupSets(workingKg, unit = 'kg') {
  if (!workingKg || workingKg <= 0) return [];
  const step = unit === 'lbs' ? 5 : 2.5;
  const snap = (kg) => {
    const disp = fmtWeight(kg, unit);
    const snapped = Math.max(unit === 'lbs' ? 10 : 5, Math.round(disp / step) * step);
    return inputToKg(snapped, unit);
  };
  return [
    { weight: snap(workingKg * 0.5), reps: 8, type: 'W', done: false },
    { weight: snap(workingKg * 0.72), reps: 5, type: 'W', done: false },
    { weight: snap(workingKg * 0.86), reps: 3, type: 'W', done: false }
  ];
}

function getWholeSessionSuggestions(queue, fallbackAnchor, activeEquip) {
  const queueIds = (queue || []).map(q => q.id);
  const anchorEx = queue.length > 0 ? EX_MAP[queue[queue.length - 1].id] : fallbackAnchor;
  const prof = computeSessionProfile(queue);
  const gymName = state.activeGym || '';

  const forbidden = [];
  EXERCISES.forEach(ex => {
    if (queueIds.includes(ex.id) || (anchorEx && ex.id === anchorEx.id && !checkInjuryConflict(ex))) return;
    const block = checkWholeSessionConflict(queue, ex, fallbackAnchor);
    if (block) forbidden.push({ ex, ...block });
  });

  if (!anchorEx) return { profile: prof, antagonist: [], surrounding: [], multiAngle: [], forbidden, sessionAdvice: null };

  const sourceExercises = queue.length > 0 ? prof.exercises : [anchorEx];
  const zoneCache = new Map();
  const getZones = (ex) => {
    if (!ex) return [];
    if (!zoneCache.has(ex.id)) zoneCache.set(ex.id, typeof mapMuscleNamesToZones === 'function' ? mapMuscleNamesToZones(ex.primaryMuscles || []) : []);
    return zoneCache.get(ex.id);
  };
  const hasAnyZone = (zones, list) => list.some(z => zones.includes(z));

  const isRuleAntagonist = (src, ex) => {
    if (isCardioEx(src) || isCardioEx(ex)) return false;
    const sz = getZones(src), ez = getZones(ex);
    if (src.muscle === 'chest' && ex.muscle === 'back') return true;
    if (src.muscle === 'back' && (ex.muscle === 'chest' || (ex.muscle === 'shoulders' && hasTag(ex, 'overheadPress')))) return true;
    if (src.muscle === 'shoulders' && ex.muscle === 'back') return true;
    if (src.muscle === 'legs' && ex.muscle === 'legs') {
      const srcQuad = hasAnyZone(sz, ['quad_rectus', 'quad_lat', 'quad_vmo']);
      const srcPost = hasAnyZone(sz, ['hamstrings', 'glute_max']);
      const exQuad = hasAnyZone(ez, ['quad_rectus', 'quad_lat', 'quad_vmo']);
      const exPost = hasAnyZone(ez, ['hamstrings', 'glute_max']);
      if (srcQuad && !srcPost && exPost && !exQuad) return true;
      if (srcPost && !srcQuad && exQuad && !exPost) return true;
    }
    if (src.muscle === 'arms' && ex.muscle === 'arms') {
      const srcBi = hasAnyZone(sz, ['biceps']), srcTri = hasAnyZone(sz, ['triceps_long', 'triceps_lat']);
      const exBi = hasAnyZone(ez, ['biceps']), exTri = hasAnyZone(ez, ['triceps_long', 'triceps_lat']);
      if ((srcBi && exTri) || (srcTri && exBi)) return true;
    }
    return false;
  };

  const getAngleBucket = (ex) => {
    const s = `${ex.id || ''} ${ex.name || ''} ${(ex.primaryMuscles || []).join(' ')}`;
    if (/incline|上斜|上胸|鎖骨/i.test(s)) return 'incline';
    if (/decline|dip_chest|下斜|下胸|雙槓/i.test(s)) return 'decline';
    if (/pulldown|pullup|chinup|ohp|overhead|下拉|引體|過頭|肩推/i.test(s)) return 'vertical';
    if (/row|划船/i.test(s)) return 'horizontal';
    return 'mid';
  };

  const isRuleMultiAngle = (src, ex) => {
    if (isCardioEx(src) || isCardioEx(ex) || src.muscle !== ex.muscle) return false;
    const sa = getAngleBucket(src), ea = getAngleBucket(ex);
    if (sa !== ea && (sa !== 'mid' || ea !== 'mid')) return true;
    const sz = getZones(src), ez = getZones(ex);
    const hitsNewZone = ez.some(z => !sz.includes(z));
    if (hitsNewZone) return true;
    // Compound followed by isolation for the same muscle is classic multi-angle / tension-curve completion
    if (src.type === 'compound' && ex.type === 'isolation') return true;
    return false;
  };

  const isRuleSurrounding = (src, ex) => {
    if (isCardioEx(src) || isCardioEx(ex)) return false;
    if ((src.muscle === 'chest' || src.muscle === 'shoulders') && (hasTag(ex, 'rearDelt') || /face_pull|pull_apart|external_rot|wall_angel|rear_fly|reverse_pec/i.test(ex.id))) return true;
    if (src.muscle === 'back' && (hasTag(ex, 'rearDelt') || /pallof|dead_bug|plank|bird_dog/i.test(ex.id))) return true;
    if (src.muscle === 'legs' && (/hip_abduct|glute_bridge|clamshell|plank|side_plank|dead_bug|copenhagen/i.test(ex.id))) return true;
    return false;
  };

  const collectHybrid = (key, ruleFn, labelFn, maxOut = 14) => {
    const map = new Map();
    const curatedSet = new Set();
    sourceExercises.forEach((src, idx) => {
      const weight = idx === sourceExercises.length - 1 ? 2 : 1;
      (src.concepts?.[key] || []).forEach(cid => {
        let targetId = cid;
        let ex = EX_MAP[targetId];
        if (!ex) return;
        if (gymName && !isExerciseAvailableAtGym(ex, gymName)) {
          const subId = findGymSubstitute(targetId, gymName, new Set([...queueIds, anchorEx.id]));
          if (subId && EX_MAP[subId]) { targetId = subId; ex = EX_MAP[subId]; }
          else return;
        }
        if (queueIds.includes(ex.id) || ex.id === anchorEx.id) return;
        if (checkWholeSessionConflict(queue, ex, fallbackAnchor)) return;
        curatedSet.add(ex.id);
        const eqBonus = (activeEquip !== 'all' && ex.equipment === activeEquip) ? 1.5 : 0;
        const gymBonus = (gymName && getGymMachinesForExercise(ex.id, gymName).length > 0) ? 1.5 : 0;
        const prev = map.get(ex.id);
        map.set(ex.id, { ex, score: (prev ? prev.score : 0) + weight + 3 + eqBonus + gymBonus, reason: labelFn(src, ex) });
      });
    });

    // Dynamic rule-based expansion across ALL equipment
    // For antagonist: evaluate WHOLE-SESSION imbalances (not just last anchor!), so adding core at the end won't hide a 10-set chest vs 0-set back deficit!
    const evalSources = key === 'antagonist' ? sourceExercises : [anchorEx];
    const deficitMap = { back: 0, chest: 0, quad: 0, postChain: 0, bi: 0, tri: 0 };
    if (key === 'antagonist' && queue.length > 0) {
      let cPush = 0, cPull = 0, cQuad = 0, cPost = 0, cBi = 0, cTri = 0;
      (queue || []).forEach(q => {
        const qex = EX_MAP[q.id]; if (!qex || isCardioEx(qex)) return;
        const ws = Array.isArray(q.sets) ? (countEffectiveSets(q.sets) || q.sets.length) : (qex.defaultSets || 3);
        const qz = getZones(qex);
        if (qex.muscle === 'chest' || (qex.muscle === 'shoulders' && hasTag(qex, 'overheadPress'))) cPush += ws;
        if (qex.muscle === 'back') cPull += ws;
        if (hasAnyZone(qz, ['quad_rectus', 'quad_lat', 'quad_vmo'])) cQuad += ws;
        if (hasAnyZone(qz, ['hamstrings', 'glute_max'])) cPost += ws;
        if (hasAnyZone(qz, ['biceps'])) cBi += ws;
        if (hasAnyZone(qz, ['triceps_long', 'triceps_lat'])) cTri += ws;
      });
      if (cPush > cPull) deficitMap.back = cPush - cPull;
      if (cPull > cPush) deficitMap.chest = cPull - cPush;
      if (cQuad > cPost) deficitMap.postChain = cQuad - cPost;
      if (cPost > cQuad) deficitMap.quad = cPost - cQuad;
      if (cBi > cTri) deficitMap.tri = cBi - cTri;
      if (cTri > cBi) deficitMap.bi = cTri - cBi;
    }

    EXERCISES.forEach(ex => {
      if (curatedSet.has(ex.id) || queueIds.includes(ex.id) || ex.id === anchorEx.id) return;
      if (gymName && !isExerciseAvailableAtGym(ex, gymName)) return;
      if (checkWholeSessionConflict(queue, ex, fallbackAnchor)) return;
      const matchedSrc = evalSources.find(s => ruleFn(s, ex));
      if (!matchedSrc) return;
      const eqBonus = (activeEquip !== 'all' && ex.equipment === activeEquip) ? 2 : 0;
      const gymBonus = (gymName && getGymMachinesForExercise(ex.id, gymName).length > 0) ? 1.5 : 0;
      const typeBonus = (key === 'multiAngle' && ex.type === 'compound') ? 0.6 : 0;
      let deficitBonus = 0, deficitReason = null;
      if (key === 'antagonist' && queue.length > 0) {
        const ez = getZones(ex);
        if (ex.muscle === 'back' && deficitMap.back > 0) { deficitBonus = Math.min(4, deficitMap.back * 0.5); deficitReason = `整套拮抗平衡：推舉領先 ${deficitMap.back} 組，優先補拉背維持張力平衡`; }
        else if (ex.muscle === 'chest' && deficitMap.chest > 0) { deficitBonus = Math.min(4, deficitMap.chest * 0.5); deficitReason = `整套拮抗平衡：拉背領先 ${deficitMap.chest} 組，優先補胸推維持前後平衡`; }
        else if (hasAnyZone(ez, ['hamstrings', 'glute_max']) && deficitMap.postChain > 0) { deficitBonus = Math.min(4, deficitMap.postChain * 0.5); deficitReason = `整套拮抗平衡：股四頭領先 ${deficitMap.postChain} 組，優先補後側鏈護膝`; }
        else if (hasAnyZone(ez, ['quad_rectus', 'quad_lat', 'quad_vmo']) && deficitMap.quad > 0) { deficitBonus = Math.min(4, deficitMap.quad * 0.5); deficitReason = `整套拮抗平衡：後側鏈領先 ${deficitMap.quad} 組，優先補股四頭平衡`; }
        else if (hasAnyZone(ez, ['triceps_long', 'triceps_lat']) && deficitMap.tri > 0) { deficitBonus = Math.min(3, deficitMap.tri * 0.4); deficitReason = `整套拮抗平衡：屈肘二頭領先 ${deficitMap.tri} 組，優先補伸肘三頭`; }
        else if (hasAnyZone(ez, ['biceps']) && deficitMap.bi > 0) { deficitBonus = Math.min(3, deficitMap.bi * 0.4); deficitReason = `整套拮抗平衡：伸肘三頭領先 ${deficitMap.bi} 組，優先補屈肘二頭`; }
      }
      map.set(ex.id, { ex, score: 2 + eqBonus + gymBonus + typeBonus + deficitBonus, reason: deficitReason || labelFn(matchedSrc, ex) });
    });

    return Array.from(map.values()).sort((a, b) => b.score - a.score).slice(0, maxOut);
  };

  const antagonist = collectHybrid('antagonist', isRuleAntagonist, (src, ex) => `拮抗平衡：與「${src.name}」交互抑制加速恢復`, 24);
  const surrounding = collectHybrid('surrounding', isRuleSurrounding, (src, ex) => `穩定護關節：補強「${src.name}」周圍肌群（${ex.primaryMuscles[0]}）`, 14);
  const multiAngle = collectHybrid('multiAngle', isRuleMultiAngle, (src, ex) => `角度補齊：接續「${src.name}」刺激 ${ex.primaryMuscles[0]}`, 24);

  const overloadedJoints = prof.joints.filter(j => j.overloaded);
  const softOverloadedJoints = prof.joints.filter(j => j.softOverloaded);
  const nearCapJoints = prof.joints.filter(j => !j.overloaded && !j.softOverloaded && j.pct >= 75);
  let sessionAdvice = '';
  if (queue.length > 0) {
    if (overloadedJoints.length > 0) {
      sessionAdvice = `偵測到 ${overloadedJoints.map(j => `${j.name} (${j.rawPct}%)`).join('、')} 已達極限紅線（≥130%），系統已鎖定相關高風險動作，建議改練拮抗或周圍穩定肌群。`;
    } else if (softOverloadedJoints.length > 0) {
      sessionAdvice = `${softOverloadedJoints.map(j => `${j.name} (${j.sets}/${j.cap}組)`).join('、')} 已達建議上限（黃燈區），仍可加練但系統將自動控管為 1–2 組以護關節。`;
    } else if (nearCapJoints.length > 0) {
      sessionAdvice = `${nearCapJoints.map(j => `${j.name} (${j.pct}%)`).join('、')} 接近建議上限，後續加練相關動作將自動控管組數避免超載。`;
    } else if (prof.pushSets >= 6 && prof.pullSets === 0) {
      sessionAdvice = `整套課表目前偏重推舉（${prof.pushSets} 正式組），建議穿插「周圍穩定」護肩或「拮抗肌」背部拉力維持張力平衡。`;
    } else {
      sessionAdvice = `整套課表共 ${prof.totalEffectiveSets} 正式組，各關節負荷均在安全區間（已依器材加權計算）。`;
    }
  }
  return { profile: prof, antagonist, surrounding, multiAngle, forbidden, sessionAdvice };
}

function generatePostWorkoutStretches(workoutItems) {
  const scoreMap = new Map(), reasonMap = new Map(), trainedMuscles = new Set();
  const addSt = (id, pts, label) => {
    if (!STRETCH_MAP[id]) return;
    scoreMap.set(id, (scoreMap.get(id) || 0) + pts);
    if (!reasonMap.has(id)) reasonMap.set(id, new Set());
    if (label) reasonMap.get(id).add(label);
  };
  (state.injuryShields || []).forEach(sid => {
    const sh = INJURY_MAP[sid];
    if (sh) (sh.rehabStretches || []).forEach((stId, i) => addSt(stId, 16 - i * 2, `傷痛復健（${sh.name}）`));
  });
  workoutItems.forEach(item => {
    const ex = EX_MAP[item.id]; if (!ex) return;
    trainedMuscles.add(ex.muscle);
    (ex.secondary || []).forEach(m => trainedMuscles.add(m));
    (ex.stretches || []).forEach((stId, idx) => addSt(stId, 10 - idx * 2, ex.name));
  });
  STRETCHES.forEach(st => {
    const ov = st.muscles.filter(m => trainedMuscles.has(m)).length;
    if (ov > 0 && !scoreMap.has(st.id)) addSt(st.id, ov * 3, null);
  });
  if (!scoreMap.has('st_child_pose')) addSt('st_child_pose', 2, null);

  return Array.from(scoreMap.entries()).sort((a, b) => b[1] - a[1]).slice(0, 7).map(([id]) => {
    const st = STRETCH_MAP[id];
    const sources = Array.from(reasonMap.get(id) || []);
    return {
      stretch: st, sec: st.sides ? st.duration * 2 : st.duration,
      reason: sources.length ? `對應：${sources.slice(0, 2).join('、')}` : `放鬆本次參與之${st.muscles.map(m => MUSCLE_MAP[m]?.name).filter(Boolean).join('／')}肌群`
    };
  });
}

// =========================================================================
// v10.1 ENGINE EXTENSIONS: PLATE CALCULATOR, VOLUME LANDMARKS & STREAK HEATMAP
// =========================================================================
const PLATE_SPECS = {
  kg: [
    { w: 25, color: '#dc2626', h: 52 },
    { w: 20, color: '#2563eb', h: 50 },
    { w: 15, color: '#eab308', h: 46 },
    { w: 10, color: '#16a34a', h: 40 },
    { w: 5,  color: '#475569', h: 32 },
    { w: 2.5, color: '#0f172a', h: 26 },
    { w: 1.25, color: '#94a3b8', h: 22 }
  ],
  lbs: [
    { w: 45, color: '#2563eb', h: 52 },
    { w: 35, color: '#eab308', h: 48 },
    { w: 25, color: '#16a34a', h: 44 },
    { w: 10, color: '#475569', h: 36 },
    { w: 5,  color: '#0f172a', h: 28 },
    { w: 2.5, color: '#94a3b8', h: 22 }
  ]
};

function calcPlateBreakdown(targetWeight, barWeight = 20, unit = 'kg') {
  const specs = PLATE_SPECS[unit === 'lbs' ? 'lbs' : 'kg'];
  const target = Math.max(0, Number(targetWeight) || 0);
  const bar = Math.max(0, Number(barWeight) || 0);
  const perSideRaw = Math.max(0, (target - bar) / 2);
  let rem = Math.round(perSideRaw * 100) / 100;
  const plates = [];
  for (const p of specs) {
    while (rem + 0.001 >= p.w) {
      plates.push(p);
      rem = Math.round((rem - p.w) * 100) / 100;
    }
  }
  const loadedPerSide = plates.reduce((s, p) => s + p.w, 0);
  const achieved = Math.round((bar + loadedPerSide * 2) * 100) / 100;
  return {
    target, bar, unit: unit === 'lbs' ? 'lbs' : 'kg',
    plates,
    loadedPerSide: Math.round(loadedPerSide * 100) / 100,
    achieved,
    remainderTotal: Math.round((target - achieved) * 100) / 100
  };
}

function computeWeeklyMuscleSets(history) {
  const now = new Date();
  const day = now.getDay(); // 0=Sun..6=Sat
  const diffToMon = (day === 0 ? -6 : 1 - day);
  const mon = new Date(now.getFullYear(), now.getMonth(), now.getDate() + diffToMon);
  const monISO = formatDateISO(mon);
  const counts = { chest: 0, back: 0, shoulders: 0, legs: 0, arms: 0, core: 0 };
  (history || []).forEach(log => {
    if (!log.date || log.date < monISO) return;
    (log.items || []).forEach(it => {
      const ex = EX_MAP[it.id];
      if (!ex || isCardioEx(ex)) return;
      const eff = (it.sets || []).filter(isEffectiveSet).length;
      if (!eff) return;
      if (counts[ex.muscle] != null) counts[ex.muscle] += eff;
      if (!(typeof state !== 'undefined' && state.directSetsOnly)) {
        (ex.secondary || []).forEach(secM => {
          if (counts[secM] != null) counts[secM] += eff * 0.35;
        });
      }
    });
  });
  Object.keys(counts).forEach(k => { counts[k] = Math.round(counts[k] * 10) / 10; });
  return { monISO, counts };
}

function renderWeeklyVolumeLandmarksHTML(history, goalId) {
  const g = getActiveGoalMeta(goalId);
  const scale = g.id === 'hypertrophy' ? 1.0 : g.id === 'strength' || g.id === 'power' ? 0.85 : g.id === 'endurance' ? 0.9 : 0.75;
  const targets = [
    { id: 'chest',     name: '胸部',   color: '#e11d48', mev: Math.round(10 * scale), mav: Math.round(16 * scale) },
    { id: 'back',      name: '背部',   color: '#2563eb', mev: Math.round(12 * scale), mav: Math.round(18 * scale) },
    { id: 'legs',      name: '腿與臀', color: '#059669', mev: Math.round(12 * scale), mav: Math.round(18 * scale) },
    { id: 'shoulders', name: '肩部',   color: '#d97706', mev: Math.round(8 * scale),  mav: Math.round(14 * scale) },
    { id: 'arms',      name: '手臂',   color: '#7c3aed', mev: Math.round(6 * scale),  mav: Math.round(12 * scale) },
    { id: 'core',      name: '核心',   color: '#0891b2', mev: Math.round(6 * scale),  mav: Math.round(12 * scale) }
  ];
  const { monISO, counts } = computeWeeklyMuscleSets(history);
  const directOnly = Boolean(typeof state !== 'undefined' && state.directSetsOnly);
  return `
    <div class="surface-card rounded-2xl p-4 space-y-3">
      <div class="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h3 class="text-sm font-bold flex items-center gap-1.5">${ic('layers', 'w-4 h-4 text-[var(--accent)]')}本週各肌群有效組數進度（MEV–MAV）</h3>
          <p class="text-[11px] text-[var(--muted-foreground)] mt-0.5">週一 ${monISO} 起算 · 目標「${escapeHtml(g.short || g.name)}」建議區間（${directOnly ? '僅計直接正式組' : '協同肌以 ×0.35 組計'}）</p>
        </div>
      </div>
      <div class="grid sm:grid-cols-2 gap-2.5">
        ${targets.map(t => {
          const cur = counts[t.id] || 0;
          const pct = Math.min(100, Math.round((cur / Math.max(1, t.mav)) * 100));
          const status = cur === 0 ? { txt: '本週未練', col: 'var(--muted-foreground)' }
            : cur < t.mev ? { txt: `還差 ${Math.ceil(t.mev - cur)} 組達標`, col: '#d97706' }
            : cur <= t.mav ? { txt: '黃金區間', col: '#059669' }
            : { txt: '高容量注意', col: '#e11d48' };
          return `
            <div class="p-2.5 rounded-xl bg-[var(--background)] border border-[var(--border)] space-y-1.5">
              <div class="flex items-center justify-between text-xs">
                <span class="font-bold flex items-center gap-1.5"><span class="w-2 h-2 rounded-full" style="background:${t.color}"></span>${t.name}</span>
                <span class="font-mono font-bold">${cur} <span class="text-[10px] font-normal text-[var(--muted-foreground)]">/ ${t.mev}–${t.mav} 組</span></span>
              </div>
              <div class="h-2 rounded-full bg-[var(--secondary)] overflow-hidden">
                <div class="h-full rounded-full transition-all" style="width:${pct}%; background:${cur > t.mav ? '#e11d48' : cur >= t.mev ? '#059669' : t.color}"></div>
              </div>
              <div class="flex items-center justify-between text-[10px]">
                <span style="color:${status.col}" class="font-semibold">${status.txt}</span>
                <span class="text-[var(--muted-foreground)] font-mono">${pct}%</span>
              </div>
            </div>
          `;
        }).join('')}
      </div>
    </div>
  `;
}

function renderAnnualHeatmapHTML(history) {
  const WEEKS = 26;
  const today = new Date();
  const todayMid = new Date(today.getFullYear(), today.getMonth(), today.getDate());
  const dayOfWeek = todayMid.getDay(); // 0=Sun..6=Sat
  const offsetToSun = (dayOfWeek === 0 ? 0 : 7 - dayOfWeek);
  const endSun = new Date(todayMid.getTime() + offsetToSun * 86400000);
  const startMon = new Date(endSun.getTime() - (WEEKS * 7 - 1) * 86400000);

  const byDate = {};
  (history || []).forEach(log => {
    if (!log.date) return;
    if (!byDate[log.date]) byDate[log.date] = { sets: 0, count: 0, vol: 0 };
    byDate[log.date].sets += Number(log.effectiveSets ?? log.totalSets ?? 0) || 1;
    byDate[log.date].count += 1;
    byDate[log.date].vol += Number(log.totalVolume || 0);
  });

  // Compute weekly streaks across all history
  const weekSet = new Set();
  const getWeekKey = (iso) => {
    const p = String(iso || '').split('-').map(Number);
    if (p.length !== 3) return '';
    const d = new Date(p[0], p[1] - 1, p[2]);
    const wd = d.getDay();
    const mon = new Date(d.getFullYear(), d.getMonth(), d.getDate() + (wd === 0 ? -6 : 1 - wd));
    return formatDateISO(mon);
  };
  (history || []).forEach(log => { const wk = getWeekKey(log.date); if (wk) weekSet.add(wk); });
  let curStreak = 0;
  let probe = new Date(todayMid.getFullYear(), todayMid.getMonth(), todayMid.getDate() + (dayOfWeek === 0 ? -6 : 1 - dayOfWeek));
  if (!weekSet.has(formatDateISO(probe))) probe = new Date(probe.getTime() - 7 * 86400000);
  while (weekSet.has(formatDateISO(probe))) {
    curStreak++;
    probe = new Date(probe.getTime() - 7 * 86400000);
  }
  const sortedWeeks = Array.from(weekSet).sort();
  let bestStreak = 0, run = 0, prevTs = null;
  sortedWeeks.forEach(wk => {
    const p = wk.split('-').map(Number);
    const ts = new Date(p[0], p[1] - 1, p[2]).getTime();
    if (prevTs !== null && Math.round((ts - prevTs) / 86400000) === 7) run++;
    else run = 1;
    bestStreak = Math.max(bestStreak, run);
    prevTs = ts;
  });

  const isLab = typeof state !== 'undefined' && state.theme === 'growlab';
  const hmPalette = isLab
    ? ['#222328', '#5e4510', '#b87f00', '#ffb300', '#e2ff00']
    : ['var(--secondary)', 'color-mix(in srgb, #10b981 30%, var(--card))', 'color-mix(in srgb, #10b981 55%, var(--card))', '#10b981', '#047857'];
  let activeDays = 0;
  const cols = [];
  for (let w = 0; w < WEEKS; w++) {
    const cells = [];
    for (let d = 0; d < 7; d++) {
      const dt = new Date(startMon.getTime() + (w * 7 + d) * 86400000);
      const iso = formatDateISO(dt);
      const isFuture = dt.getTime() > todayMid.getTime();
      const rec = byDate[iso];
      if (rec) activeDays++;
      const lvl = !rec ? 0 : rec.sets >= 18 ? 4 : rec.sets >= 12 ? 3 : rec.sets >= 6 ? 2 : 1;
      const bg = isFuture ? 'transparent' : hmPalette[lvl];
      const title = isFuture ? '' : rec ? `${iso}：${rec.count} 場 · ${rec.sets} 組` : `${iso}：休息日`;
      cells.push(`<div title="${title}" class="w-3 h-3 rounded-[3px] ${isFuture ? 'opacity-0' : ''}" style="background:${bg}"></div>`);
    }
    cols.push(`<div class="flex flex-col gap-1">${cells.join('')}</div>`);
  }

  return `
    <div class="surface-card rounded-2xl p-4 space-y-3">
      <div class="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h3 class="text-sm font-bold flex items-center gap-1.5">${ic('calendar', isLab ? 'w-4 h-4 text-[#ffb300]' : 'w-4 h-4 text-[#059669]')}近半年訓練熱力方格 & 連續週數</h3>
          <p class="text-[11px] text-[var(--muted-foreground)] mt-0.5">近 26 週共訓練 <strong class="font-mono text-[var(--foreground)]">${activeDays}</strong> 天</p>
        </div>
        <div class="flex items-center gap-2 text-xs">
          <span class="px-2.5 py-1 rounded-xl font-bold" style="background:color-mix(in srgb, ${isLab ? '#ffb300' : '#f97316'} 16%, var(--card)); color:${isLab ? '#ffb300' : '#ea580c'}">連續 ${curStreak} 週</span>
          <span class="px-2.5 py-1 rounded-xl font-semibold bg-[var(--secondary)] text-[var(--muted-foreground)]">最佳 ${bestStreak} 週</span>
        </div>
      </div>
      <div class="overflow-x-auto pb-1">
        <div class="inline-flex gap-1 min-w-max">${cols.join('')}</div>
      </div>
      <div class="flex items-center justify-between text-[10px] text-[var(--muted-foreground)]">
        <span>26 週前</span>
        <div class="flex items-center gap-1">
          <span>少</span>
          ${hmPalette.map(c => `<span class="w-2.5 h-2.5 rounded-[2px]" style="background:${c}"></span>`).join('')}
          <span>多</span>
        </div>
      </div>
    </div>
  `;
}

function isUnilateralLoadEx(ex) {
  if (!ex || isCardioEx(ex)) return false;
  if (ex.equipment === 'dumbbell' || ex.equipment === 'kettlebell') return true;
  return /單手|單臂|單腿|單腳|保加利亞|弓箭步|分腿|單邊/i.test(String(ex.name || ''));
}

function estimateTemplatePreview(ids) {
  const list = (ids || []).map(id => EX_MAP[id]).filter(Boolean);
  if (!list.length) return { estMin: 0, totalSets: 0, summaryText: '' };
  const goal = getActiveGoalMeta(typeof state !== 'undefined' ? state.trainingGoal : 'hypertrophy');
  const setsMult = goal.setsMult || 1;
  const restSec = goal.restSec || 90;
  let totalSets = 0, cardioMin = 0;
  const muscleSets = {};
  list.forEach(ex => {
    if (isCardioEx(ex)) {
      cardioMin += Number(ex.defaultReps) || 20;
      muscleSets.cardio = (muscleSets.cardio || 0) + 1;
    } else {
      const s = Math.max(2, Math.round((ex.defaultSets || 3) * setsMult));
      totalSets += s;
      muscleSets[ex.muscle] = (muscleSets[ex.muscle] || 0) + s;
    }
  });
  const strengthMin = Math.round(totalSets * (0.75 + restSec / 60));
  const estMin = Math.max(10, strengthMin + cardioMin);
  const topMuscles = Object.entries(muscleSets)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 3)
    .map(([m, c]) => m === 'cardio' ? `有氧 ${cardioMin}分` : `${MUSCLE_MAP[m]?.name || m} ${c}組`);
  return {
    estMin,
    totalSets,
    summaryText: `約 ${estMin} 分 · ${topMuscles.join(' / ')}`
  };
}

// =========================================================================
// v10.3 ZERO-FRICTION PROP LINKAGE ENGINE (BLOCK / BAND / BALL / ROLLER)
// =========================================================================
const STRETCH_PROPS = [
  { id: 'roller',  name: '滾筒', short: '滾筒', color: '#0d9488' },
  { id: 'ball',    name: '筋膜球', short: '筋膜球', color: '#7c3aed' },
  { id: 'gun',     name: '按摩槍', short: '按摩槍', color: '#f59e0b' },
  { id: 'scraper', name: '筋膜刀', short: '筋膜刀', color: '#e11d48' },
  { id: 'block',   name: '瑜珈磚', short: '瑜珈磚', color: '#0284c7' },
  { id: 'band',    name: '彈力帶', short: '彈力帶', color: '#ea580c' }
];
const STRETCH_PROP_MAP = Object.fromEntries(STRETCH_PROPS.map(p => [p.id, p]));

function getStretchProp(st) {
  if (!st) return 'none';
  if (st.prop) return st.prop;
  return 'none';
}

function getEffectiveOwnedProps() {
  if (typeof state === 'undefined') return [];
  if (Array.isArray(state.ownedProps) && state.ownedProps.length > 0) return state.ownedProps.slice();
  if (state.ownedPropsTouched) return [];
  // Implicit gym stretch-zone inference: if a built-in gym branch is selected, suggest roller/block/band
  if (state.activeGym && typeof getGymPreset === 'function' && getGymPreset(state.activeGym)) {
    return ['roller', 'block', 'band'];
  }
  return [];
}

function getPropSwapOptions(stretchId) {
  const cur = STRETCH_MAP[stretchId];
  if (!cur) return [];
  const baseId = cur.replaces || cur.id;
  const opts = [];
  if (cur.replaces && STRETCH_MAP[cur.replaces]) {
    opts.push({ targetId: cur.replaces, prop: 'none', label: '改徒手', color: '#475569' });
  }
  STRETCHES.forEach(st => {
    if (st.id !== stretchId && st.replaces === baseId && st.prop) {
      const pm = STRETCH_PROP_MAP[st.prop];
      const verb = st.role === 'assist' ? '輔助' : st.role === 'smr' ? '深壓' : '加強';
      opts.push({ targetId: st.id, prop: st.prop, label: `換${pm?.short || st.prop}${verb}`, color: pm?.color || '#0284c7' });
    }
  });
  return opts;
}

function resolveStretchForProps(stretchId, activeProps) {
  const cur = STRETCH_MAP[stretchId];
  if (!cur) return cur;
  const propSet = new Set(activeProps || []);
  const baseId = cur.replaces || cur.id;
  // If current is already a prop stretch and its prop is still active, keep it
  if (cur.prop && propSet.has(cur.prop)) return cur;
  // Find best prop upgrade matching activeProps
  const candidates = STRETCHES.filter(st => st.replaces === baseId && st.prop && propSet.has(st.prop));
  if (candidates.length) {
    // Prefer band/block/ball in order of activeProps
    candidates.sort((a, b) => (activeProps.indexOf(a.prop) - activeProps.indexOf(b.prop)));
    return candidates[0];
  }
  return STRETCH_MAP[baseId] || cur;
}




