(function() {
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

const APP_VERSION = '9.5';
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
  { id: 'studio', name: '都會霧灰', short: '霧灰', desc: '霧灰底色搭配深石墨重點卡片，清晰高層次', metaColor: '#ffffff', statusBar: 'default', accent: '#2563eb', preview: ['#eef2f7', '#0f172a', '#2563eb'] },
  { id: 'titanium', name: '鈦黑健身房', short: '鈦黑', desc: '深炭黑金屬質感與電光青藍焦點，暗光健身房首選', metaColor: '#121a2a', statusBar: 'black', accent: '#0ea5e9', preview: ['#090d16', '#162033', '#0ea5e9'] },
  { id: 'editorial', name: '瑞士競賽誌', short: '雜誌', desc: '暖石紙白底色、墨黑框線與競賽橘焦點色', metaColor: '#fcfbf7', statusBar: 'default', accent: '#ea580c', preview: ['#f5f1e8', '#141414', '#ea580c'] }
];
const THEME_MAP = Object.fromEntries(THEMES.map(t => [t.id, t]));

const TAB_COLORS = { train: 'var(--accent)', plan: '#0284c7', stretch: '#059669', coach: '#4f46e5', summary: '#d97706', studio: '#475569' };

const CARDIO_PRIORITY_ORDER = [
  'cardio_zone2_run', 'cardio_treadmill_run', 'cardio_incline_walk', 'cardio_jump_rope',
  'cardio_brisk_walk', 'cardio_jumping_jacks', 'cardio_hiking', 'cardio_high_knees',
  'cardio_spin_bike', 'cardio_outdoor_bike', 'cardio_rowing_erg', 'cardio_elliptical',
  'cardio_stair_climber', 'cardio_swimming_free', 'cardio_swimming_breast',
  'cardio_sprint_intervals', 'cardio_assault_bike', 'cardio_battle_ropes',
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
  const valid = THEME_MAP[themeId] ? themeId : 'studio';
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
function fmtWeight(kgVal, unit = 'kg') {
  const n = Number(kgVal) || 0;
  if (n === 0) return 0;
  return unit === 'lbs' ? Math.round(n * KG_TO_LBS * 2) / 2 : Math.round(n * 2) / 2;
}
function inputToKg(displayVal, unit = 'kg', allowNegative = false) {
  let n = Number(displayVal) || 0;
  if (!allowNegative) n = Math.max(0, n);
  return unit === 'lbs' ? Math.round((n / KG_TO_LBS) * 100) / 100 : Math.round(n * 100) / 100;
}
function fmtVolume(kgVol, unit = state.volumeUnit) {
  const val = unit === 'lbs' ? kgVol * KG_TO_LBS : kgVol;
  return val >= 10000 ? (val / 1000).toFixed(1) + 'k' : Math.round(val).toLocaleString();
}
function calcEpley1RM(weightKg, reps) {
  if (!weightKg || weightKg <= 0 || !reps || reps <= 0) return 0;
  return reps === 1 ? Math.round(weightKg * 10) / 10 : Math.round(weightKg * (1 + Math.min(reps, 20) / 30) * 10) / 10;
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

function getEffectiveSetLoadKg(ex, setObj) {
  if (isCardioEx(ex)) return 0;
  const w = Number(setObj?.weight) || 0;
  if (setObj?.unit === '秒' || setObj?.unit === '分' || ex?.unit === '秒' || ex?.unit === '分') return 0;
  if (isBodyweightLoadEx(ex)) {
    const bw = getLatestBodyweightKg();
    if (bw > 0) {
      const bwFactor = ['bw_knee_pushup'].includes(ex.id) ? 0.45
        : ['bw_back_extension'].includes(ex.id) ? 0.55
        : ['bw_pushup', 'bw_decline_pushup', 'bw_diamond_pushup'].includes(ex.id) ? 0.65
        : ['bw_bench_dip'].includes(ex.id) ? 0.75
        : ['bw_pullup', 'bw_chinup', 'dip_chest', 'dip_tricep'].includes(ex.id) ? 1.0 : 0.7;
      return Math.max(5, Math.round((bw * bwFactor + w) * 10) / 10);
    }
    return w > 0 ? w : 0;
  }
  return Math.max(0, w);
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
    playBeep(880, 180);
    setTimeout(() => playBeep(1174, 240), 170);
  } else {
    playBeep(620, 90);
  }
}

let _wakeLockSentinel = null;
async function requestWakeLock() {
  try {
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
    if (Notification.permission === 'granted') new Notification('FitLogic Pro', { body: msg });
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
      { id: 'wc_cy_treadmill', brand: 'CYBEX', name: '跑步機(V系列 LED屏)', cat: '有氧器械', exIds: ['cardio_treadmill_run', 'cardio_incline_walk', 'cardio_sprint_intervals'], unit: 'kg' },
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
    const found = (log.items || []).find(it => it.id === exId && (!variantId || it.variantId === variantId));
    if (found && Array.isArray(found.sets) && found.sets.length) matchingLogs.push({ date: log.date, item: found });
    const foundAny = (log.items || []).find(it => it.id === exId);
    if (foundAny && Array.isArray(foundAny.sets) && foundAny.sets.length) allExLogs.push({ date: log.date, item: foundAny });
  });

  const pool = matchingLogs.length > 0 ? matchingLogs : (variantId ? [] : allExLogs);
  pool.sort((a, b) => b.date.localeCompare(a.date));

  const last = pool[0] || null;
  let bestSet = null, best1RM = 0, bestDate = null, bestRepsOnly = null;
  pool.forEach(({ date, item }) => {
    (item.sets || []).forEach(s => {
      const loadKg = getEffectiveSetLoadKg(ex, s);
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
// 3. 18-ZONE MUSCLE RECOVERY READINESS HEATMAP
// =========================================================================
const ALL_ZONE_IDS = Object.keys(ZONE_META);
const GROUP_TO_ZONES = {
  chest: ['chest'], back: ['lats', 'mid_back', 'traps', 'lower_back'],
  shoulders: ['front_delt', 'side_delt', 'rear_delt'], arms: ['biceps', 'triceps', 'forearms'],
  legs: ['quads', 'hamstrings', 'glutes', 'adductors', 'calves'], core: ['abs', 'obliques']
};

function computeMuscleRecoveryMap() {
  const nowMs = Date.now();
  const zoneFatigue = {};
  const zoneMetaInfo = {};
  ALL_ZONE_IDS.forEach(z => { zoneFatigue[z] = 0; zoneMetaInfo[z] = { lastHours: null, sets: 0 }; });

  (state.history || []).forEach(log => {
    const logMs = log.completedAt ? Number(log.completedAt) : parseLocalISO(log.date).getTime();
    const hoursAgo = Math.max(0.5, (nowMs - logMs) / 3600000);
    if (hoursAgo > 120) return;
    const feelMult = log.feel === 'hard' ? 1.2 : log.feel === 'easy' ? 0.85 : 1.0;

    (log.items || []).forEach(it => {
      const ex = EX_MAP[it.id]; if (!ex) return;
      const workSets = countEffectiveSets(it.sets) || (it.sets?.length || 3);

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
      ['calves', 'quads'].forEach(z => {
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
  savePersisted();
  return true;
}

function computeBodyMetricsTrend() {
  const sorted = [...(state.bodyweightLogs || [])].sort((a, b) => a.date.localeCompare(b.date));
  if (!sorted.length) return { hasData: false, entries: [], latest: null, ma7Kg: 0, delta7Kg: 0, leanMassKg: 0 };
  const entries = sorted.slice(-14).map((e, idx, arr) => {
    const win = arr.slice(Math.max(0, idx - 6), idx + 1);
    const ma7 = Math.round((win.reduce((s, x) => s + x.weightKg, 0) / win.length) * 10) / 10;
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
        const adj1RM = (bm.dbDouble && idx > 0 && EX_MAP[cid]?.equipment === 'dumbbell') ? p.est1RM * 2 : p.est1RM;
        if (!best || adj1RM > best.adj1RM) { best = { ...p, adj1RM }; isAltDb = (bm.dbDouble && idx > 0 && EX_MAP[cid]?.equipment === 'dumbbell'); }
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
// 5. PUSH / PULL & ANTAGONIST BALANCE RATIO (28-DAY WINDOW)
// =========================================================================
function computeBalanceRatios() {
  const todayISO = formatDateISO(new Date());
  const logs28 = state.history.filter(h => { const d = daysBetween(h.date, todayISO); return d >= 0 && d <= 27; });
  const c = { hPush: 0, hPull: 0, vPush: 0, vPull: 0, quad: 0, postChain: 0, bi: 0, tri: 0 };

  logs28.forEach(log => {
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
      return { ...base, leftPct: 50, ratioText: '—', status: 'empty', badge: '等待紀錄', color: '#64748b', rel: 0, tip: '完成相關部位訓練後，會用近 28 天正式組比較兩側，並對照各列自己的理想區間（不是 1:1）。' };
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
  let zone1Min = 0, zone23Min = 0, hiitMin = 0, rawMin = 0, equivMin = 0, sessions = 0;
  logs.forEach(log => {
    let logHasCardio = false;
    (log.items || []).forEach(it => {
      const ex = EX_MAP[it.id];
      if (!isCardioEx(ex)) return;
      logHasCardio = true;
      (it.sets || []).forEach(s => {
        const mins = Math.max(0, Number(s.reps) || 0);
        const z = Number(s.zone || ex.defaultZone || 2);
        const zMeta = CARDIO_ZONE_MAP[z] || CARDIO_ZONE_MAP[2];
        rawMin += mins;
        equivMin += mins * zMeta.equivMult;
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
  return { zone1Min: Math.round(zone1Min), zone23Min: Math.round(zone23Min), hiitMin: Math.round(hiitMin), rawMin: Math.round(rawMin), equivMin: equivRounded, target, pct, sessions, goalBias: bias, goalName: goal.short };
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
        const load = getEffectiveSetLoadKg(ex, s);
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
  const diagnosis = !hasAny
    ? '尚無近 28 天訓練紀錄；完成肌力、爆發、心肺或動態暖身拉筋後，六軸全能體能雷達圖將自動成形。'
    : lowAxis.score < 35 && topAxis.score >= 45
      ? (lowAxis.id === 'mobility'
        ? `目前「${topAxis.label}」最突出（${topAxis.score} 分），「活動恢復」偏低（${lowAxis.score} 分）；點擊下方按鈕立即啟動 5 分鐘動態暖身或練後伸展。`
        : `目前「${topAxis.label}」最突出（${topAxis.score} 分），「${lowAxis.label}」偏低（${lowAxis.score} 分）；可直接點擊雷達圖任一軸線一鍵切入補強課表。`)
      : `六軸全能體能分布均衡（平均 ${Math.round(axes.reduce((s, a) => s + a.score, 0) / axes.length)} 分），點擊雷達圖任一軸線可快速補強該項能力。`;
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
  { id: 'rest', label: '休息恢復日', short: '休', color: '#64748b', muscles: [], tplId: null },
  { id: 'push', label: '推日 (胸/肩/三頭)', short: '推', color: '#e11d48', muscles: ['chest', 'shoulders', 'arms'], tplId: 'tpl_push' },
  { id: 'pull', label: '拉日 (背/後束/二頭)', short: '拉', color: '#0284c7', muscles: ['back', 'arms'], tplId: 'tpl_pull' },
  { id: 'legs', label: '腿臀與核心日', short: '腿', color: '#059669', muscles: ['legs', 'core'], tplId: 'tpl_legs' },
  { id: 'upper', label: '上肢推拉日', short: '上', color: '#4f46e5', muscles: ['chest', 'back', 'shoulders'], tplId: 'tpl_upper' },
  { id: 'lower', label: '下肢力量日', short: '下', color: '#0d9488', muscles: ['legs', 'core'], tplId: 'tpl_legs' },
  { id: 'shoulders_arms', label: '肩部與手臂雕塑', short: '肩臂', color: '#d97706', muscles: ['shoulders', 'arms'], tplId: 'tpl_shoulders_arms' },
  { id: 'full_body', label: '全身高效訓練', short: '全', color: '#db2777', muscles: ['legs', 'chest', 'back'], tplId: 'tpl_fullbody_gym' },
  { id: 'power_strength', label: '爆發與力量強化日', short: '爆發', color: '#f97316', muscles: ['power', 'legs'], tplId: 'tpl_power_lower' },
  { id: 'zone2', label: 'Zone 2 基礎有氧日', short: 'Z2', color: '#06b6d4', muscles: ['cardio'], tplId: 'tpl_cardio_z2_45' },
  { id: 'hiit', label: 'HIIT / VO2max 體能日', short: 'HIIT', color: '#dc2626', muscles: ['cardio', 'core'], tplId: 'tpl_cardio_norwegian_4x4' },
  { id: 'endurance', label: '肌耐力代謝循環日', short: '耐力', color: '#10b981', muscles: ['legs', 'core'], tplId: 'tpl_endurance_full' }
];
const SPLIT_DAY_MAP = Object.fromEntries(SPLIT_DAY_OPTIONS.map(o => [o.id, o]));
const WEEKDAY_LABELS = ['週一', '週二', '週三', '週四', '週五', '週六', '週日'];

const WEEKLY_SPLIT_PRESETS = [
  { id: 'freeform', name: '自由混合（系統自動動態推薦）', days: ['full_body', 'rest', 'full_body', 'rest', 'full_body', 'rest', 'rest'] },
  { id: 'ppl', name: '推拉腿 3 日循環 (PPL)', days: ['push', 'rest', 'pull', 'rest', 'legs', 'rest', 'rest'] },
  { id: 'upper_lower', name: '上下肢 4 日分化 (U/L)', days: ['upper', 'lower', 'rest', 'upper', 'lower', 'rest', 'rest'] },
  { id: 'hybrid_5', name: '混合體能 5 日 (重訓+爆發+心肺)', days: ['push', 'pull', 'zone2', 'power_strength', 'hiit', 'rest', 'rest'] },
  { id: 'strength_z2', name: '重訓 3 日 ＋ Zone 2 有氧 2 日', days: ['full_body', 'zone2', 'full_body', 'zone2', 'full_body', 'rest', 'rest'] },
  { id: 'bro_4', name: '推拉腿肩臂 4 日分化', days: ['push', 'pull', 'rest', 'legs', 'shoulders_arms', 'rest', 'rest'] }
];

function getDefaultWeeklySplit() {
  return { presetId: 'ppl', days: ['push', 'rest', 'pull', 'rest', 'legs', 'rest', 'rest'] };
}

function getTodaySplitInfo() {
  const split = state.weeklySplit || getDefaultWeeklySplit();
  const jsDay = new Date().getDay(); // 0=Sun, 1=Mon..6=Sat
  const idx = jsDay === 0 ? 6 : jsDay - 1;
  const dayCode = split.days?.[idx] || 'rest';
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
    desc: '鎖定高脊椎軸向／剪力負重動作（深蹲、硬舉、高翻、藥球重砸）',
    rehabStretches: ['st_knee_to_chest', 'st_cat_cow', 'st_child_pose', 'st_figure4', 'st_supine_twist'],
    match: ex => hasTag(ex, 'spinalLoad') || hasTag(ex, 'lowerBack') || ['kb_swing', 'bw_superman', 'bw_v_up', 'medball_slam', 'bb_power_clean'].includes(ex.id) },
  { id: 'shoulder', name: '肩峰保護', color: '#d97706',
    desc: '鎖定過頭推舉、抓舉、直立划船、雙槓撐體與大重量肩前負荷',
    rehabStretches: ['st_door_chest', 'st_open_book', 'st_wall_angel', 'st_sleeper_stretch', 'st_cross_shoulder'],
    match: ex => hasTag(ex, 'overheadPress') || hasTag(ex, 'impingementRisk') || ['dip_chest', 'bw_bench_dip', 'machine_tricep_dip', 'db_front_raise', 'bb_bench_press', 'bb_incline_press', 'smith_incline_press', 'plyo_clap_pushup', 'kb_snatch'].includes(ex.id) },
  { id: 'knee', name: '膝蓋減壓', color: '#059669',
    desc: '鎖定爆發跳躍、跑步衝刺與大屈膝深蹲類，保留低衝擊飛輪、划船、倒退雪橇與游泳',
    rehabStretches: ['st_standing_quad', 'st_hip_flexor_lunge', 'st_soleus_bent_calf', 'st_pigeon'],
    match: ex => hasTag(ex, 'plyometric') || hasTag(ex, 'quadIsolation') || hasTag(ex, 'legCompound') || hasTag(ex, 'runningImpact') },
  { id: 'elbow', name: '手肘護腱', color: '#4f46e5',
    desc: '鎖定高肘關節孤立彎舉、仰臥臂屈伸與極重拉扯動作',
    rehabStretches: ['st_wrist_flexor', 'st_wrist_extensor', 'st_wall_bicep', 'st_overhead_tricep'],
    match: ex => hasTag(ex, 'tricepsIsolation') || hasTag(ex, 'tricepsCompound') || hasTag(ex, 'bicepsIsolation') || ['bw_pullup', 'bw_chinup'].includes(ex.id) },
  { id: 'wrist', name: '手腕減壓', color: '#0284c7',
    desc: '鎖定高伸腕撐地、波比跳、高翻與直槓旋後扭力動作',
    rehabStretches: ['st_wrist_flexor', 'st_wrist_extensor'],
    match: ex => ['bb_front_squat', 'bw_pushup', 'bw_decline_pushup', 'bw_diamond_pushup', 'bb_bicep_curl', 'bw_bench_dip', 'bw_ab_wheel', 'plyo_clap_pushup', 'cardio_burpee', 'bb_power_clean'].includes(ex.id) }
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
      const loadKg = getEffectiveSetLoadKg(ex, s), r = Number(s.reps) || 0;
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

function checkForbiddenNext(prevEx, candidateEx) {
  if (!prevEx || !candidateEx || prevEx.id === candidateEx.id) return null;
  if (hasTag(prevEx, 'spinalLoad') && hasTag(prevEx, 'heavyCompound') && hasTag(candidateEx, 'spinalLoad') && hasTag(candidateEx, 'heavyCompound')) {
    return { scope: 'immediate', code: 'SPINAL_OVERLOAD', title: '脊椎剪力／軸向負荷過載',
      reason: `「${prevEx.name}」已讓豎脊肌與脊椎承受大重量軸向負荷，緊接「${candidateEx.name}」極易腰椎代償或受傷；若要接練建議改為啞鈴 RDL、臀推或先穿插孤立／機械動作。` };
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
  if (hasTag(prevEx, 'heavyPress') && prevEx.muscle === 'chest' && hasTag(candidateEx, 'overheadPress')) {
    return { scope: 'immediate', code: 'ANTERIOR_DELT_IMPINGEMENT', title: '肩峰夾擠與前束過勞警示',
      reason: `「${prevEx.name}」已使前束三角與肩袖高度疲勞，再接過頭推舉「${candidateEx.name}」極易肩峰夾擠。` };
  }
  if (hasTag(prevEx, 'overheadPress') && hasTag(candidateEx, 'heavyPress') && candidateEx.muscle === 'chest') {
    return { scope: 'immediate', code: 'OHP_BEFORE_BENCH', title: '過頭推後禁接大重量臥推',
      reason: `肩袖與三頭已在「${prevEx.name}」耗損，緊接「${candidateEx.name}」降低臥推穩定度並增肩前側拉傷風險。` };
  }
  if (hasTag(prevEx, 'gripHeavy') && ['bb_deadlift', 'bb_sumo_deadlift', 'bb_rdl', 'bw_pullup', 'bw_chinup', 'kb_swing', 'pullup_hanging_leg_raise'].includes(candidateEx.id)) {
    return { scope: 'immediate', code: 'GRIP_SLIP_RISK', title: '前臂握力耗盡滑脫風險',
      reason: `「${prevEx.name}」已高度耗損握力，緊接高握力動作「${candidateEx.name}」有滑槓與腕拉傷風險。` };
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

const JOINT_CAPS = {
  spine: { name: '脊椎承重', cap: 7, color: '#e11d48' },
  shoulderFront: { name: '肩前側／肩袖', cap: 6, color: '#d97706' },
  elbow: { name: '肘關節肌腱', cap: 10, color: '#4f46e5' },
  grip: { name: '前臂握力', cap: 8, color: '#0284c7' },
  knee: { name: '膝關節負荷', cap: 15, color: '#059669' }
};
const MUSCLE_SESSION_CAP = 16;
const CALF_SESSION_CAP = 6;

function computeSessionProfile(queue) {
  const muscleSets = { chest: 0, back: 0, shoulders: 0, arms: 0, legs: 0, core: 0, power: 0, cardio: 0 };
  const exercises = [];
  let spinalSets = 0, shoulderFrontSets = 0, elbowSets = 0, gripSets = 0, kneeSets = 0, calfSets = 0, totalEffectiveSets = 0;
  let spinalHeavyNames = [], coreFatigueNames = [], triIsoNames = [], biIsoNames = [], hamIsoNames = [], quadIsoNames = [], hiitNames = [], heavyLegNames = [];

  (queue || []).forEach(q => {
    const ex = EX_MAP[q.id];
    if (!ex) return;
    exercises.push(ex);
    const workSets = Array.isArray(q.sets) ? (countEffectiveSets(q.sets) || q.sets.length) : (ex.defaultSets || 3);
    totalEffectiveSets += workSets;
    if (hasTag(ex, 'calfIsolation')) calfSets += workSets;
    else if (muscleSets[ex.muscle] !== undefined) muscleSets[ex.muscle] += workSets;

    if (hasTag(ex, 'spinalLoad')) { spinalSets += workSets; spinalHeavyNames.push(ex.name); }
    if (hasTag(ex, 'heavyPress') || hasTag(ex, 'overheadPress') || hasTag(ex, 'anteriorDelt')) shoulderFrontSets += workSets;
    if (hasTag(ex, 'tricepsIsolation') || hasTag(ex, 'bicepsIsolation')) elbowSets += workSets;
    else if (hasTag(ex, 'heavyPress') || hasTag(ex, 'backCompound')) elbowSets += Math.round(workSets * 0.5);
    if (hasTag(ex, 'gripHeavy')) gripSets += workSets;
    if (hasTag(ex, 'legCompound') || hasTag(ex, 'plyometric') || hasTag(ex, 'quadIsolation') || hasTag(ex, 'runningImpact')) kneeSets += workSets;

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
  const joints = [
    { id: 'spine', ...JOINT_CAPS.spine, sets: spinalSets },
    { id: 'shoulderFront', ...JOINT_CAPS.shoulderFront, sets: shoulderFrontSets },
    { id: 'elbow', ...JOINT_CAPS.elbow, sets: elbowSets },
    { id: 'grip', ...JOINT_CAPS.grip, sets: gripSets },
    { id: 'knee', ...JOINT_CAPS.knee, sets: kneeSets }
  ].map(j => {
    const effCap = Math.max(2, Math.round(j.cap * capMult));
    return { ...j, cap: effCap, pct: Math.min(100, Math.round((j.sets / effCap) * 100)), overloaded: j.sets >= effCap };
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

  if (jm.spine.overloaded && hasTag(candidateEx, 'spinalLoad')) {
    return { scope: 'overload', code: 'SESSION_SPINAL_CAP', title: `脊椎負荷過度疲勞（${jm.spine.sets}/${jm.spine.cap}組）`,
      reason: `整套課表脊椎承重已達 100% 上限（含 ${prof.spinalHeavyNames[0]}），禁止再加練「${candidateEx.name}」以免腰椎過勞受傷。` };
  }
  if (jm.shoulderFront.overloaded && (hasTag(candidateEx, 'overheadPress') || (hasTag(candidateEx, 'heavyPress') && candidateEx.muscle === 'chest') || hasTag(candidateEx, 'anteriorDelt'))) {
    return { scope: 'overload', code: 'SESSION_FRONT_DELT_CAP', title: `肩前側／肩袖過度疲勞（${jm.shoulderFront.sets}/${jm.shoulderFront.cap}組）`,
      reason: `整套課表前束三角與肩袖推舉負荷已達 100% 上限，禁止再加練「${candidateEx.name}」；建議轉練側平舉、後束臉拉或拮抗背部。` };
  }
  if (jm.elbow.overloaded && (hasTag(candidateEx, 'tricepsIsolation') || hasTag(candidateEx, 'bicepsIsolation'))) {
    return { scope: 'overload', code: 'SESSION_ELBOW_CAP', title: `肘關節肌腱過度疲勞（${jm.elbow.sets}/${jm.elbow.cap}組）`,
      reason: `整套課表肘關節屈伸負荷已達上限，禁止再疊加孤立手臂動作「${candidateEx.name}」以預防肌腱發炎。` };
  }
  if (jm.grip.overloaded && hasTag(candidateEx, 'gripHeavy')) {
    return { scope: 'overload', code: 'SESSION_GRIP_CAP', title: `前臂握力過度疲勞（${jm.grip.sets}/${jm.grip.cap}組）`,
      reason: `整套課表握力負荷已達上限，禁止再加練高握力動作「${candidateEx.name}」，易導致滑槓與前臂代償。` };
  }
  if (jm.knee.overloaded && (hasTag(candidateEx, 'legCompound') || hasTag(candidateEx, 'plyometric') || hasTag(candidateEx, 'runningImpact'))) {
    return { scope: 'overload', code: 'SESSION_KNEE_CAP', title: `膝關節負荷過度疲勞（${jm.knee.sets}/${jm.knee.cap}組）`,
      reason: `整套課表膝主導／高衝擊負荷已達 ${jm.knee.sets}/${jm.knee.cap} 組上限，禁止再加練「${candidateEx.name}」；建議改選低衝擊飛輪、划船機、倒退雪橇或小腿收尾。` };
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

function checkSessionCaution(queue, candidateEx) {
  if (!queue || queue.length === 0 || !candidateEx) return null;
  if (queue.some(q => q.id === candidateEx.id)) return null;
  const prof = computeSessionProfile(queue);
  const jm = prof.jointMap;
  if (prof.heavyLegNames.length > 0 && hasTag(candidateEx, 'hiit') && hasTag(candidateEx, 'runningImpact')) return '干擾效應提示：重訓腿日後改採低衝擊 Zone 2 斜坡走或飛輪，可減少肌肉分解與膝蓋衝擊';
  if (hasTag(candidateEx, 'impingementRisk') && jm.shoulderFront.sets >= 3) return '肩峰夾擠注意：推舉後做直立划船請採寬握且僅提至胸下緣';
  if (jm.spine.sets >= 3 && !jm.spine.overloaded && hasTag(candidateEx, 'spinalLoad')) return `脊椎承重已累積 ${jm.spine.sets}/${jm.spine.cap} 組，建議收緊核心與控制離心重量`;
  if (jm.shoulderFront.pct >= 75 && !jm.shoulderFront.overloaded && (hasTag(candidateEx, 'heavyPress') || hasTag(candidateEx, 'anteriorDelt') || hasTag(candidateEx, 'overheadPress'))) return `肩前側負荷達 ${jm.shoulderFront.pct}%，建議控制組數避免過度疲勞`;
  if (jm.elbow.pct >= 75 && !jm.elbow.overloaded && (hasTag(candidateEx, 'tricepsIsolation') || hasTag(candidateEx, 'bicepsIsolation'))) return `肘肌腱負荷達 ${jm.elbow.pct}%，建議採穩定控制避免甩動`;
  if (jm.grip.pct >= 75 && !jm.grip.overloaded && hasTag(candidateEx, 'gripHeavy')) return `握力負荷達 ${jm.grip.pct}%，建議搭配拉力帶減少前臂代償`;
  if (jm.knee.pct >= 75 && !jm.knee.overloaded && (hasTag(candidateEx, 'legCompound') || hasTag(candidateEx, 'quadIsolation'))) return `膝關節負荷達 ${jm.knee.pct}%，建議控制離心速度避免急停`;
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
  const collectConcept = (key, labelFn) => {
    const map = new Map();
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
        const eqBonus = (activeEquip !== 'all' && ex.equipment === activeEquip) ? 1.5 : 0;
        const gymBonus = (gymName && getGymMachinesForExercise(ex.id, gymName).length > 0) ? 1.5 : 0;
        const prev = map.get(ex.id);
        map.set(ex.id, { ex, score: (prev ? prev.score : 0) + weight + eqBonus + gymBonus, reason: labelFn(src, ex) });
      });
    });
    return Array.from(map.values()).sort((a, b) => b.score - a.score).slice(0, 5);
  };

  const antagonist = collectConcept('antagonist', (src, ex) => `拮抗平衡：與「${src.name}」交互抑制加速恢復`);
  const surrounding = collectConcept('surrounding', (src, ex) => `穩定護關節：補強「${src.name}」周圍肌群（${ex.primaryMuscles[0]}）`);
  const multiAngle = collectConcept('multiAngle', (src, ex) => `角度補齊：接續「${src.name}」刺激 ${ex.primaryMuscles[0]}`);

  const overloadedJoints = prof.joints.filter(j => j.overloaded);
  const nearCapJoints = prof.joints.filter(j => !j.overloaded && j.pct >= 75);
  let sessionAdvice = '';
  if (queue.length > 0) {
    if (overloadedJoints.length > 0) {
      sessionAdvice = `偵測到 ${overloadedJoints.map(j => j.name).join('、')} 已達負荷上限，系統已自動變灰鎖定相關高風險動作，建議改練拮抗或周圍穩定肌群。`;
    } else if (nearCapJoints.length > 0) {
      sessionAdvice = `${nearCapJoints.map(j => `${j.name} (${j.pct}%)`).join('、')} 接近負荷上限，後續加練相關動作將顯示提醒。`;
    } else if (prof.pushSets >= 6 && prof.pullSets === 0) {
      sessionAdvice = `整套課表目前偏重推舉（${prof.pushSets} 正式組），建議穿插「周圍穩定」護肩或「拮抗肌」背部拉力維持張力平衡。`;
    } else {
      sessionAdvice = `整套課表共 ${prof.totalEffectiveSets} 正式組，各關節負荷均在安全區間。`;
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
// 10. HEVY CSV IMPORT + STANDARD CSV EXPORT + FL7 CROSS-DEVICE SYNC
// =========================================================================
const HEVY_SYNONYMS = {
  // Chest
  'bench press (dumbbell)': 'db_bench_press', 'dumbbell bench press': 'db_bench_press', 'flat bench press (dumbbell)': 'db_bench_press',
  'incline bench press (dumbbell)': 'db_incline_press', 'incline dumbbell press': 'db_incline_press', 'incline chest press (dumbbell)': 'db_incline_press',
  'decline bench press (dumbbell)': 'db_decline_press', 'chest fly (dumbbell)': 'db_fly', 'dumbbell fly': 'db_fly', 'incline chest fly (dumbbell)': 'db_incline_fly',
  'bench press (barbell)': 'bb_bench_press', 'barbell bench press': 'bb_bench_press',
  'incline bench press (barbell)': 'bb_incline_press', 'decline bench press (barbell)': 'bb_decline_press',
  'bench press (smith machine)': 'smith_incline_press', 'incline bench press (smith machine)': 'smith_incline_press',
  'cable fly crossovers': 'cable_fly_mid', 'chest fly (cable)': 'cable_fly_mid', 'cable crossover': 'cable_fly_mid',
  'low to high cable fly': 'cable_fly_low', 'high to low cable fly': 'cable_fly_high',
  'chest press (machine)': 'machine_chest_press', 'incline chest press (machine)': 'machine_incline_press', 'decline chest press (machine)': 'machine_decline_press', 'iso-lateral chest press (machine)': 'machine_chest_press',
  'butterfly (pec deck)': 'pec_deck_fly', 'pec deck': 'pec_deck_fly', 'chest fly (machine)': 'pec_deck_fly',
  'push up': 'bw_pushup', 'push-up': 'bw_pushup', 'push ups': 'bw_pushup', 'incline push up': 'bw_incline_pushup', 'knee push up': 'bw_knee_pushup',
  'chest dip': 'dip_chest', 'chest dip (assisted)': 'dip_chest', 'chest dip (weighted)': 'dip_chest', 'dips': 'dip_chest',
  // Back
  'pull up': 'bw_pullup', 'pull-up': 'bw_pullup', 'pull up (assisted)': 'bw_pullup', 'pull up (weighted)': 'bw_pullup',
  'chin up': 'bw_chinup', 'chin-up': 'bw_chinup', 'chin up (assisted)': 'bw_chinup', 'chin up (weighted)': 'bw_chinup',
  'lat pulldown (cable)': 'cable_lat_pulldown', 'lat pulldown (machine)': 'machine_lat_pulldown', 'lat pulldown - close grip (cable)': 'cable_close_pulldown',
  'lat pulldown - wide grip (cable)': 'cable_lat_pulldown', 'reverse grip lat pulldown (cable)': 'cable_lat_pulldown',
  'seated cable row': 'cable_seated_row', 'seated cable row - v grip (cable)': 'cable_seated_row', 'seated cable row - bar grip': 'cable_seated_row', 'seated row (cable)': 'cable_seated_row',
  'single arm cable row': 'cable_single_arm_row', 'seated cable row - single arm': 'cable_single_arm_row',
  'bent over row (barbell)': 'bb_bent_row', 'barbell row': 'bb_bent_row', 'pendlay row': 'bb_pendlay_row', 'pendlay row (barbell)': 'bb_pendlay_row',
  'dumbbell row': 'db_one_arm_row', 'single arm dumbbell row': 'db_one_arm_row', 'one arm dumbbell row': 'db_one_arm_row',
  'bent over row (dumbbell)': 'db_bent_row', 'chest supported incline row (dumbbell)': 'db_chest_supported_row', 'incline row (dumbbell)': 'db_chest_supported_row',
  'seated row (machine)': 'machine_row', 'iso-lateral row (machine)': 'machine_row', 'iso-lateral high row (machine)': 'machine_row',
  't bar row': 'machine_tbar_row', 'chest supported t bar row': 'machine_tbar_row', 't bar row (machine)': 'machine_tbar_row',
  'straight arm lat pulldown (cable)': 'cable_straight_arm_pulldown', 'pullover (dumbbell)': 'db_pullover', 'pullover (machine)': 'db_pullover',
  'shrug (dumbbell)': 'db_shrug', 'shrug (barbell)': 'db_shrug', 'shrug (smith machine)': 'db_shrug',
  'back extension': 'bw_back_extension', 'back extension (hyperextension)': 'bw_back_extension', 'back extension (weighted hyperextension)': 'bw_back_extension',
  'band pullaparts': 'band_pull_apart', 'superman': 'bw_superman',
  // Shoulders
  'shoulder press (dumbbell)': 'db_ohp', 'seated shoulder press (dumbbell)': 'db_ohp', 'overhead press (dumbbell)': 'db_ohp', 'seated overhead press (dumbbell)': 'db_ohp',
  'arnold press (dumbbell)': 'db_arnold_press', 'overhead press (barbell)': 'bb_ohp', 'military press (barbell)': 'bb_ohp', 'seated overhead press (barbell)': 'bb_ohp',
  'overhead press (smith machine)': 'bb_ohp', 'push press': 'bb_push_press',
  'shoulder press (machine)': 'machine_shoulder_press', 'seated shoulder press (machine)': 'machine_shoulder_press',
  'lateral raise (dumbbell)': 'db_lat_raise', 'lateral raise (cable)': 'cable_lat_raise', 'lateral raise (machine)': 'cable_lat_raise', 'single arm lateral raise (cable)': 'cable_lat_raise',
  'front raise (dumbbell)': 'db_front_raise', 'front raise (cable)': 'db_front_raise', 'front raise (barbell)': 'db_front_raise',
  'rear delt reverse fly (dumbbell)': 'db_rear_fly', 'reverse fly (dumbbell)': 'db_rear_fly',
  'reverse fly single arm (cable)': 'cable_rear_cross', 'rear delt reverse fly (cable)': 'cable_rear_cross',
  'reverse fly (machine)': 'reverse_pec_deck', 'rear delt reverse fly (machine)': 'reverse_pec_deck',
  'face pull': 'cable_face_pull', 'face pull (cable)': 'cable_face_pull', 'upright row (dumbbell)': 'db_upright_row', 'upright row (barbell)': 'db_upright_row',
  // Arms
  'bicep curl (dumbbell)': 'db_bicep_curl', 'seated bicep curl (dumbbell)': 'db_bicep_curl', 'alternating bicep curl (dumbbell)': 'db_bicep_curl',
  'hammer curl (dumbbell)': 'db_hammer_curl', 'incline curl (dumbbell)': 'db_incline_curl', 'seated incline curl (dumbbell)': 'db_incline_curl',
  'concentration curl': 'db_concentration_curl', 'concentration curl (dumbbell)': 'db_concentration_curl',
  'bicep curl (barbell)': 'bb_bicep_curl', 'ez bar biceps curl': 'bb_ez_curl', 'ez bar curl': 'bb_ez_curl',
  'bicep curl (cable)': 'cable_bicep_curl', 'hammer curl (cable)': 'cable_hammer_curl',
  'preacher curl (machine)': 'machine_preacher_curl', 'preacher curl (barbell)': 'machine_preacher_curl', 'preacher curl (dumbbell)': 'machine_preacher_curl', 'bicep curl (machine)': 'machine_preacher_curl',
  'triceps extension (dumbbell)': 'db_tricep_ext', 'overhead triceps extension (dumbbell)': 'db_tricep_ext',
  'skullcrusher (dumbbell)': 'db_skullcrusher', 'skullcrusher (barbell)': 'db_skullcrusher', 'skullcrusher (ez bar)': 'db_skullcrusher',
  'triceps kickback (dumbbell)': 'db_tricep_kickback', 'triceps kickback (cable)': 'db_tricep_kickback',
  'close grip bench press (barbell)': 'bb_close_bench',
  'triceps pushdown': 'cable_tricep_pushdown', 'triceps pushdown (cable)': 'cable_tricep_pushdown', 'triceps rope pushdown': 'cable_tricep_pushdown', 'triceps rope pushdown (cable)': 'cable_tricep_pushdown',
  'triceps extension (cable)': 'cable_overhead_tricep', 'overhead triceps extension (cable)': 'cable_overhead_tricep', 'single arm triceps extension (cable)': 'cable_overhead_tricep',
  'triceps dip': 'dip_tricep', 'triceps dip (assisted)': 'machine_tricep_dip', 'seated dip machine': 'machine_tricep_dip', 'bench dip': 'bw_bench_dip',
  'farmer walk': 'db_farmer_walk', 'farmers walk': 'db_farmer_walk', 'wrist curl (dumbbell)': 'db_wrist_curl',
  // Legs & Glutes
  'squat (barbell)': 'bb_back_squat', 'back squat (barbell)': 'bb_back_squat', 'squat (smith machine)': 'smith_squat',
  'front squat': 'bb_front_squat', 'front squat (barbell)': 'bb_front_squat', 'goblet squat': 'db_goblet_squat', 'goblet squat (dumbbell)': 'db_goblet_squat',
  'squat (bodyweight)': 'bw_air_squat', 'air squat': 'bw_air_squat',
  'deadlift (barbell)': 'bb_deadlift', 'deadlift': 'bb_deadlift', 'deadlift (smith machine)': 'bb_deadlift', 'deadlift (dumbbell)': 'db_rdl', 'deadlift (trap bar)': 'bb_trap_bar_deadlift', 'trap bar deadlift': 'bb_trap_bar_deadlift', 'sumo deadlift': 'bb_sumo_deadlift', 'sumo deadlift (barbell)': 'bb_sumo_deadlift',
  'romanian deadlift (dumbbell)': 'db_rdl', 'romanian deadlift (barbell)': 'bb_rdl', 'romanian deadlift (smith machine)': 'bb_rdl', 'romanian deadlift': 'bb_rdl', 'rdl': 'bb_rdl', 'rdl (barbell)': 'bb_rdl', 'bb rdl': 'bb_rdl', 'rdl (dumbbell)': 'db_rdl', 'db rdl': 'db_rdl', 'single leg romanian deadlift (dumbbell)': 'db_single_leg_rdl', 'single leg romanian deadlift (barbell)': 'db_single_leg_rdl', 'stiff leg deadlift (barbell)': 'bb_rdl', 'stiff legged deadlift (barbell)': 'bb_rdl', 'stiff legged deadlift': 'bb_rdl', 'straight leg deadlift': 'bb_rdl', 'straight leg deadlift (barbell)': 'bb_rdl', 'straight leg deadlift (dumbbell)': 'db_rdl',
  'bulgarian split squat': 'db_bulgarian_split', 'bulgarian split squat (dumbbell)': 'db_bulgarian_split', 'bulgarian split squat (smith machine)': 'db_bulgarian_split', 'split squat (dumbbell)': 'db_bulgarian_split',
  'lunge (dumbbell)': 'db_walking_lunge', 'walking lunge (dumbbell)': 'db_walking_lunge', 'walking lunge': 'db_walking_lunge', 'reverse lunge (dumbbell)': 'db_walking_lunge', 'lunge (barbell)': 'db_walking_lunge',
  'sumo squat': 'db_sumo_squat', 'sumo squat (dumbbell)': 'db_sumo_squat', 'step up': 'db_step_up', 'step up (dumbbell)': 'db_step_up',
  'hip thrust (barbell)': 'bb_hip_thrust', 'hip thrust (machine)': 'machine_hip_thrust', 'hip thrust (smith machine)': 'bb_hip_thrust',
  'good morning (barbell)': 'bb_good_morning', 'back extension (machine)': 'bw_back_extension',
  'iso-lateral chest press': 'machine_chest_press', 'iso-lateral row': 'machine_row', 'shoulder press (smith machine)': 'machine_shoulder_press',
  'lat pulldown - underhand (cable)': 'cable_close_pulldown', 'bicep curl (ez bar)': 'bb_ez_curl', 'preacher curl (ez bar)': 'machine_preacher_curl',
  'leg press (machine)': 'machine_leg_press', 'leg press horizontal (machine)': 'machine_leg_press', 'single leg press (machine)': 'machine_leg_press',
  'leg extension (machine)': 'machine_leg_ext', 'hack squat (machine)': 'machine_hack_squat', 'pendulum squat (machine)': 'machine_hack_squat',
  'belt squat (machine)': 'machine_belt_squat', 'v squat (machine)': 'machine_v_squat',
  'lying leg curl (machine)': 'machine_leg_curl', 'seated leg curl (machine)': 'machine_seated_leg_curl', 'standing leg curl (machine)': 'machine_leg_curl',
  'standing calf raise (dumbbell)': 'db_calf_raise', 'standing calf raise (machine)': 'db_calf_raise', 'calf press (machine)': 'db_calf_raise',
  'seated calf raise': 'machine_seated_calf', 'seated calf raise (machine)': 'machine_seated_calf',
  'hip abduction (machine)': 'machine_hip_abduction', 'hip adduction (machine)': 'machine_hip_adduction',
  'glute kickback (cable)': 'cable_glute_kickback', 'glute kickback (machine)': 'machine_glute_kickback',
  'kettlebell swing': 'kb_swing', 'glute bridge': 'bw_glute_bridge', 'jump squat': 'bw_jump_squat',
  // Core
  'plank': 'bw_plank', 'side plank': 'bw_side_plank', 'dead bug': 'bw_dead_bug', 'bird dog': 'bw_bird_dog',
  'bicycle crunch': 'bw_bicycle_crunch', 'reverse crunch': 'bw_reverse_crunch', 'russian twist': 'bw_russian_twist',
  'v up': 'bw_v_up', 'hollow body hold': 'bw_hollow_hold', 'mountain climber': 'bw_mountain_climber',
  'ab wheel': 'bw_ab_wheel', 'hanging leg raise': 'pullup_hanging_leg_raise', 'hanging knee raise': 'pullup_hanging_knee_raise',
  'cable crunch': 'cable_crunch', 'crunch (machine)': 'machine_ab_crunch', 'ab crunch (machine)': 'machine_ab_crunch',
  'torso rotation (machine)': 'machine_torso_rotation',
  'crunch': 'bw_crunch', 'sit up': 'bw_crunch', 'woodchopper': 'cable_woodchop', 'pallof press': 'cable_pallof_press',
  // Cardio & Hybrid
  'treadmill': 'cardio_treadmill_run', 'running': 'cardio_zone2_run', 'outdoor run': 'cardio_zone2_run', 'jogging': 'cardio_zone2_run',
  'walking': 'cardio_brisk_walk', 'hiking': 'cardio_hiking', 'cycling': 'cardio_spin_bike', 'spinning': 'cardio_spin_bike', 'stationary bike': 'cardio_spin_bike',
  'rowing machine': 'cardio_rowing_erg', 'rowing': 'cardio_rowing_erg', 'elliptical trainer': 'cardio_elliptical', 'elliptical': 'cardio_elliptical',
  'stair machine (floors)': 'cardio_stair_climber', 'stair machine (steps)': 'cardio_stair_climber', 'stairmaster': 'cardio_stair_climber',
  'jump rope': 'cardio_jump_rope', 'swimming': 'cardio_swimming_free', 'burpee': 'cardio_burpee', 'battle ropes': 'cardio_battle_ropes', 'sled push': 'sled_power_push', 'sled pull': 'cardio_sled_drag'
};

function inferMuscleFromTitle(title) {
  const s = String(title || '').toLowerCase();
  // 1. Cardio (guard against walking lunge / farmer walk / barbell row)
  if (/(treadmill|\brun\b|running|\bjog|hiking|\bhike\b|cycl|bike|spin|rowing machine|\berg\b|elliptical|stair|swim|jump rope|burpee|battle rope|cardio|跑步|單車|飛輪|游泳|跳繩|有氧|划船機)/.test(s) || (/\bwalk/.test(s) && !/lunge|farmer|suitcase|carry/.test(s))) return 'cardio';
  // 2. Power / Plyometrics
  if (/(box jump|med.?ball|power clean|hang clean|\bsnatch\b|plyo|跳箱|藥球|爆發|高翻|抓舉)/.test(s)) return 'power';
  // 3. Core explicit (hanging leg raise must NOT be stolen by "leg")
  if (/(hanging leg raise|hanging knee raise|\bplank\b|crunch|sit[\s-]?up|dead bug|bird dog|russian twist|woodchop|pallof|torso rotation|ab wheel|hollow|mountain climber|v[\s-]?up|suitcase|捲腹|舉腿|棒式|平板撐|死蟲|鳥狗|腹肌|腹斜)/.test(s)) return 'core';
  // 4. Legs & Glutes BEFORE back/arms/chest (so Back Squat, Leg Curl, Glute Kickback, Smith RDL, Walking Lunge all classify as legs!)
  if (/(\bsquat|deadlift|\brdl\b|lunge|\bleg\b|legs|calf|calves|glute|\bhip\b|hamstring|quad|adduct|abduct|good morning|pull.?through|step[\s-]?up|kettlebell swing|kb swing|hack|pendulum|belt squat|v[\s-]?squat|深蹲|硬舉|硬拉|羅馬尼亞|弓箭步|腿|臀|小腿|髖|內收|外展|早安)/.test(s)) return 'legs';
  // 5. Arms BEFORE chest/back (so Bench Dip, Incline Bench Curl, Close-Grip Bench classify as arms!)
  if (/(\bcurl|tricep|bicep|skull|pushdown|kickback|wrist|forearm|farmer|bench dip|close[\s-]?grip bench|二頭|三頭|彎舉|下壓|前臂|腕|農夫|手臂)/.test(s)) return 'arms';
  // 6. Shoulders BEFORE back/chest (so Lateral Raise doesn't match "lat" and Rear Delt Fly doesn't match "fly"!)
  if (/(shoulder|\bohp\b|overhead press|military press|lateral raise|front raise|rear delt|reverse fly|reverse pec|\bdelt|face pull|arnold|upright row|landmine press|肩|三角肌|側平舉|前平舉|後束|面拉|臉拉|阿諾)/.test(s)) return 'shoulders';
  // 7. Chest
  if (/(\bbench\b|chest|\bpec\b|chest fly|butterfly|push[\s-]?up|chest dip|\bdips?\b|臥推|推胸|夾胸|蝴蝶機|胸|伏地挺身|掌上壓)/.test(s)) return 'chest';
  // 8. Back (strict word boundaries so "machine" NEVER matches "chin" and "lateral" NEVER matches "lat"!)
  if (/(\bpull[\s-]?up|\bchin[\s-]?up|\brow\b|\brows\b|\blat\b|\blats\b|pulldown|shrug|\bback\b|pullover|t[\s-]?bar|hyperextension|superman|背|划船|下拉|高拉|引體|聳肩|羅馬椅|山羊挺身)/.test(s)) return 'back';
  return 'core';
}

function inferPrimaryMusclesFromTitle(title, muscle) {
  const s = String(title || '').toLowerCase();
  if (muscle === 'legs') {
    if (/deadlift|\brdl\b|hamstring|leg curl|good morning|硬舉|硬拉|羅馬尼亞|腿後/.test(s)) return ['腿後側肌群（膕繩肌）', '臀大肌'];
    if (/glute|hip thrust|kickback|abduct|bridge|臀|外展/.test(s)) return ['臀大肌', '臀中肌'];
    if (/adduct|內收/.test(s)) return ['大腿內收肌群'];
    if (/calf|calves|提踵|小腿/.test(s)) return ['腓腸肌', '比目魚肌'];
    return ['股四頭肌', '臀大肌'];
  }
  if (muscle === 'chest') return ['胸大肌'];
  if (muscle === 'back') {
    if (/shrug|聳肩/.test(s)) return ['上斜方肌'];
    if (/extension|hyper|superman|下背|羅馬椅/.test(s)) return ['豎脊肌（下背）', '臀大肌'];
    return ['背闊肌', '菱形肌'];
  }
  if (muscle === 'shoulders') {
    if (/rear|reverse|face pull|後束|面拉|臉拉/.test(s)) return ['後束三角肌'];
    if (/lateral|側平舉/.test(s)) return ['中束三角肌'];
    return ['前束三角肌', '中束三角肌'];
  }
  if (muscle === 'arms') {
    if (/tricep|pushdown|skull|dip|三頭/.test(s)) return ['肱三頭肌'];
    if (/wrist|farmer|forearm|前臂|農夫/.test(s)) return ['前臂屈肌（握力）'];
    return ['肱二頭肌'];
  }
  if (muscle === 'core') {
    if (/twist|rotation|oblique|woodchop|side plank|腹斜|旋轉/.test(s)) return ['腹內外斜肌'];
    return ['腹直肌', '腹橫肌'];
  }
  return [MUSCLE_MAP[muscle]?.name || '核心'];
}

function inferEquipFromTitle(title) {
  const s = String(title || '').toLowerCase();
  if (/smith|史密斯/.test(s)) return 'machine';
  if (/barbell|ez bar|trap bar|槓鈴/.test(s)) return 'barbell';
  if (/dumbbell|啞鈴/.test(s)) return 'dumbbell';
  if (/cable|rope|滑輪|繩索|龍門/.test(s)) return 'cable';
  if (/machine|pec deck|leg press|hack|器械|機械/.test(s)) return 'machine';
  if (/kettlebell|壺鈴/.test(s)) return 'kettlebell';
  if (/band|彈力帶/.test(s)) return 'band';
  return 'bodyweight';
}

function matchHevyExercise(hevyTitle) {
  const raw = String(hevyTitle || '').trim();
  const norm = raw.toLowerCase().replace(/\s+/g, ' ');
  if (HEVY_SYNONYMS[norm] && EX_MAP[HEVY_SYNONYMS[norm]]) return { id: HEVY_SYNONYMS[norm], matched: true };
  // Also try exact Chinese or English match against EXERCISES
  const exact = EXERCISES.find(ex => ex.name.toLowerCase() === norm || ex.en.toLowerCase() === norm);
  if (exact) return { id: exact.id, matched: true };

  const hevyEquip = inferEquipFromTitle(norm);
  const inferredMuscle = inferMuscleFromTitle(norm);
  const hevyIncline = /incline|上斜/.test(norm);
  const hevyDecline = /decline|下斜/.test(norm);
  const stopWords = new Set(['the', 'and', 'with', 'for', 'bar', 'grip', 'wide', 'close', 'single', 'arm', 'seated', 'standing', 'machine', 'smith', 'cable', 'dumbbell', 'barbell']);
  const tokens = norm.replace(/[(),-/]/g, ' ').split(/\s+/).filter(w => w.length > 2 && !stopWords.has(w));

  let best = null, bestScore = 0;
  EXERCISES.forEach(ex => {
    // Prevent catastrophic cross-muscle false matches (e.g., Straight Leg Deadlift -> Hanging Leg Raise, Back Extension -> Leg Extension)
    if (inferredMuscle && ex.muscle !== inferredMuscle) return;
    const target = (ex.en + ' ' + ex.name).toLowerCase();
    // Prevent incline/decline mismatch on presses/flyes
    if (hevyIncline !== /incline|上斜/.test(target) && /press|fly|bench|臥推|飛鳥/.test(norm)) return;
    if (hevyDecline !== /decline|下斜/.test(target) && /press|fly|bench|臥推|飛鳥/.test(norm)) return;
    let sc = 0;
    tokens.forEach(tok => { if (target.includes(tok)) sc += 1; });
    if (sc < 2 && tokens.length >= 2) return;
    if (sc === 0) return;
    let score = tokens.length ? sc / tokens.length : 0;
    if (hevyEquip !== 'bodyweight' && ex.equipment === hevyEquip) score += 0.22;
    else if (hevyEquip !== 'bodyweight' && ex.equipment !== hevyEquip) score -= 0.18;
    if (score > bestScore) { bestScore = score; best = ex; }
  });
  if (best && bestScore >= 0.65) return { id: best.id, matched: true };
  const slug = norm.replace(/[^a-z0-9\u4e00-\u9fff]+/g, '_').replace(/^_|_$/g, '').slice(0, 32) || ('ex_' + Math.abs(raw.split('').reduce((a, c) => (a * 31 + c.charCodeAt(0)) | 0, 0)));
  return {
    id: 'hevy_' + slug,
    customName: raw,
    customMuscle: inferredMuscle,
    customEquip: hevyEquip,
    matched: false
  };
}

function parseCSVRows(text) {
  const rows = []; let row = [], cell = '', inQuotes = false;
  const s = String(text || '').replace(/^\uFEFF/, '').replace(/\r\n/g, '\n').replace(/\r/g, '\n');
  for (let i = 0; i < s.length; i++) {
    const ch = s[i];
    if (inQuotes) {
      if (ch === '"' && s[i + 1] === '"') { cell += '"'; i++; }
      else if (ch === '"') inQuotes = false;
      else cell += ch;
    } else {
      if (ch === '"') inQuotes = true;
      else if (ch === ',') { row.push(cell); cell = ''; }
      else if (ch === '\n') { row.push(cell); if (row.some(c => c.trim() !== '')) rows.push(row); row = []; cell = ''; }
      else cell += ch;
    }
  }
  if (cell.length || row.length) { row.push(cell); if (row.some(c => c.trim() !== '')) rows.push(row); }
  return rows;
}

const HEVY_MONTHS = {
  jan: 0, january: 0, feb: 1, february: 1, mar: 2, march: 2, apr: 3, april: 3,
  may: 4, jun: 5, june: 5, jul: 6, july: 6, aug: 7, august: 7,
  sep: 8, sept: 8, september: 8, oct: 9, october: 9, nov: 10, november: 10, dec: 11, december: 11
};

function buildLocalDate(y, m0, d, hh = 12, mm = 0, ss = 0, ampm = '') {
  let h = Number(hh) || 0;
  const ap = String(ampm || '').toLowerCase();
  if (ap === 'pm' && h < 12) h += 12;
  if (ap === 'am' && h === 12) h = 0;
  return new Date(Number(y), Number(m0), Number(d), h, Number(mm) || 0, Number(ss) || 0);
}

function parseHevyDate(str) {
  if (!str) return null;
  const s = String(str).trim();
  if (!s) return null;
  // 1) Hevy standard: "12 May 2024, 18:30" or "5 Jan 2025, 6:30 PM"
  let m = s.match(/^(\d{1,2})\s+([A-Za-z]+)\.?\s+(\d{4})(?:[,\s]+(\d{1,2}):(\d{2})(?::(\d{2}))?\s*(AM|PM)?)?/i);
  if (m && HEVY_MONTHS[m[2].toLowerCase()] !== undefined) {
    return buildLocalDate(m[3], HEVY_MONTHS[m[2].toLowerCase()], m[1], m[4] ?? 12, m[5] ?? 0, m[6] ?? 0, m[7]);
  }
  // 2) US format: "May 12, 2024, 6:30 PM" or "Dec 8, 2026 18:30"
  m = s.match(/^([A-Za-z]+)\.?\s+(\d{1,2}),?\s+(\d{4})(?:[,\s]+(\d{1,2}):(\d{2})(?::(\d{2}))?\s*(AM|PM)?)?/i);
  if (m && HEVY_MONTHS[m[1].toLowerCase()] !== undefined) {
    return buildLocalDate(m[3], HEVY_MONTHS[m[1].toLowerCase()], m[2], m[4] ?? 12, m[5] ?? 0, m[6] ?? 0, m[7]);
  }
  // 3) ISO / Slash YYYY-MM-DD or YYYY/MM/DD (always LOCAL time to avoid UTC -1 day shift!)
  m = s.match(/^(\d{4})[-/年](\d{1,2})[-/月](\d{1,2})日?(?:[T\s]+(\d{1,2}):(\d{2})(?::(\d{2}))?\s*(AM|PM)?)?/i);
  if (m) {
    return buildLocalDate(m[1], Number(m[2]) - 1, m[3], m[4] ?? 12, m[5] ?? 0, m[6] ?? 0, m[7]);
  }
  // 4) DD/MM/YYYY or MM/DD/YYYY
  m = s.match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})(?:[,\s]+(\d{1,2}):(\d{2})(?::(\d{2}))?\s*(AM|PM)?)?/i);
  if (m) {
    const a = Number(m[1]), b = Number(m[2]);
    const day = a > 12 ? a : (b > 12 ? b : a);
    const mon = a > 12 ? b : (b > 12 ? a : b);
    return buildLocalDate(m[3], mon - 1, day, m[4] ?? 12, m[5] ?? 0, m[6] ?? 0, m[7]);
  }
  // 5) Fallback native parser (replace ALL commas)
  const d = new Date(s.replace(/,/g, ' '));
  return !isNaN(d.getTime()) ? d : null;
}

function parseHevyCSV(csvText) {
  const rows = parseCSVRows(csvText);
  if (rows.length < 2) throw new Error('CSV 內容為空或缺少標題列');
  const headers = rows[0].map(h => h.replace(/^\uFEFF/, '').trim().toLowerCase());
  const col = (...names) => {
    for (const n of names) { const idx = headers.indexOf(n); if (idx !== -1) return idx; }
    return -1;
  };
  const idxTitle = col('title', 'workout_title'),
        idxStart = col('start_time', 'date'),
        idxEnd = col('end_time'),
        idxDesc = col('description', 'notes'),
        idxEx = col('exercise_title', 'exercise_name'),
        idxType = col('set_type'),
        idxKg = col('weight_kg', 'weight'),
        idxLbs = col('weight_lbs'),
        idxUnit = col('unit'),
        idxReps = col('reps', 'reps_or_min'),
        idxDur = col('duration_seconds');

  if (idxEx === -1) throw new Error('找不到 Hevy 標準欄位 "exercise_title"，請確認是否為 Hevy 匯出的 CSV 檔案');

  const sessions = new Map();
  const unmatchedNames = new Set();
  const matchedPairs = new Map();
  let dateWarnings = 0;
  const hasLbsCol = idxLbs >= 0 && idxKg === -1;

  for (let i = 1; i < rows.length; i++) {
    const r = rows[i];
    const exTitle = (r[idxEx] || '').trim();
    if (!exTitle) continue;
    const title = (idxTitle >= 0 ? r[idxTitle] : 'Hevy Workout') || 'Hevy Workout';
    const startRaw = idxStart >= 0 ? (r[idxStart] || '').trim() : '';
    const endRaw = idxEnd >= 0 ? (r[idxEnd] || '').trim() : '';
    const key = `${startRaw}__${title}`;

    if (!sessions.has(key)) {
      let startD = parseHevyDate(startRaw);
      if (!startD) { startD = new Date(); dateWarnings++; }
      const endD = endRaw ? parseHevyDate(endRaw) : null;
      const durMin = endD && endD > startD ? Math.max(5, Math.min(360, Math.round((endD - startD) / 60000))) : 45;
      sessions.set(key, {
        title: title.trim(), date: formatDateISO(startD), completedAt: startD.getTime(),
        durationMin: durMin, note: idxDesc >= 0 ? (r[idxDesc] || '').trim() : '', exMap: new Map()
      });
    }
    const sess = sessions.get(key);
    const match = matchHevyExercise(exTitle);
    const rowUnit = idxUnit >= 0 ? String(r[idxUnit] || '').trim().toLowerCase() : '';
    const useLbs = hasLbsCol || rowUnit === 'lbs' || (idxLbs >= 0 && r[idxLbs] && (!r[idxKg] || idxKg === -1));
    if (!sess.exMap.has(match.id)) {
      if (match.matched) matchedPairs.set(exTitle, EX_MAP[match.id]?.name || match.id);
      else unmatchedNames.add(exTitle);
      sess.exMap.set(match.id, {
        id: match.id, customName: match.customName, customMuscle: match.customMuscle, customEquip: match.customEquip,
        weightUnit: useLbs ? 'lbs' : 'kg', sets: []
      });
    }
    let kgVal = 0;
    if (useLbs && idxLbs >= 0 && r[idxLbs]) {
      kgVal = Math.round((parseFloat(r[idxLbs]) / KG_TO_LBS) * 100) / 100;
    } else if (idxKg >= 0 && r[idxKg]) {
      const rawW = parseFloat(r[idxKg]);
      kgVal = rowUnit === 'lbs' ? Math.round((rawW / KG_TO_LBS) * 100) / 100 : rawW;
    }
    const repsVal = idxReps >= 0 && r[idxReps] ? parseInt(r[idxReps], 10) : 0;
    const durSec = idxDur >= 0 && r[idxDur] ? parseInt(r[idxDur], 10) : 0;
    const rawType = (idxType >= 0 ? r[idxType] : 'normal').toLowerCase();
    const setType = rawType.includes('warm') ? 'W' : rawType.includes('drop') ? 'D' : rawType.includes('fail') ? 'F' : 'N';
    const exObj = EX_MAP[match.id];
    const isCardio = (exObj && isCardioEx(exObj)) || match.customMuscle === 'cardio';

    let finalReps = repsVal > 0 ? repsVal : (durSec > 0 ? durSec : 10);
    let finalUnit = repsVal > 0 ? '下' : (durSec > 0 ? '秒' : '下');
    if (isCardio && durSec > 0) {
      finalReps = Math.max(1, Math.round(durSec / 60));
      finalUnit = '分';
    }

    sess.exMap.get(match.id).sets.push({
      weight: isNaN(kgVal) ? 0 : kgVal,
      reps: finalReps,
      unit: finalUnit,
      zone: isCardio ? (exObj?.defaultZone || 2) : undefined,
      type: setType, done: true
    });
  }

  const logs = Array.from(sessions.values()).map((s, idx) => {
    const items = Array.from(s.exMap.values());
    return {
      id: 'hevy_' + Date.now() + '_' + idx, source: 'hevy', title: s.title, date: s.date, completedAt: s.completedAt,
      durationMin: s.durationMin, feel: 'moderate',
      note: s.note ? `[Hevy: ${s.title}] ${s.note}` : `[Hevy 匯入] ${s.title}`,
      stretched: false, stretchMins: 0, items, ...summarizeLogItems(items)
    };
  }).sort((a, b) => b.date.localeCompare(a.date));

  return {
    logs,
    matchedEx: matchedPairs.size,
    customEx: unmatchedNames.size,
    matchedList: Array.from(matchedPairs.entries()).slice(0, 12),
    unmatchedList: Array.from(unmatchedNames).slice(0, 12),
    dateWarnings,
    dateRange: logs.length ? `${logs[logs.length - 1].date} ~ ${logs[0].date}` : ''
  };
}

function registerUnmatchedHevyExercises(logs) {
  if (!Array.isArray(state.customExercises)) state.customExercises = [];
  const existing = new Set(state.customExercises.map(c => c.id));
  const poseByMuscle = {
    chest: 'bench_flat_press', back: 'machine_row', shoulders: 'ohp_seated',
    arms: 'bicep_curl', legs: 'air_squat', core: 'plank', power: 'plyo_box_jump', cardio: 'cardio_run'
  };
  let added = 0;
  (logs || []).forEach(l => (l.items || []).forEach(it => {
    if (!EX_MAP[it.id] && it.customName && !existing.has(it.id)) {
      const mId = MUSCLE_MAP[it.customMuscle] ? it.customMuscle : 'core';
      const eqId = EQUIP_MAP[it.customEquip] ? it.customEquip : 'bodyweight';
      const isCardioNew = mId === 'cardio';
      state.customExercises.push({
        id: it.id, name: it.customName, en: it.customName,
        muscle: mId, secondary: [], equipment: eqId,
        type: isCardioNew ? 'cardio' : (mId === 'power' ? 'power' : 'compound'),
        mode: isCardioNew ? 'cardio' : undefined,
        defaultZone: isCardioNew ? 2 : undefined,
        difficulty: 'Hevy 導入',
        defaultSets: 3, defaultReps: 10, defaultWeight: 0, unit: isCardioNew ? '分' : '下',
        pose: poseByMuscle[mId] || 'plank',
        primaryMuscles: inferPrimaryMusclesFromTitle(it.customName, mId),
        secondaryMuscles: ['核心穩定'],
        tags: [mId === 'back' ? 'pull' : 'push'],
        breathing: '離心吸氣 · 用力呼氣',
        guide: {
          setup: '由 Hevy 紀錄自動導入之自訂動作，請維持核心穩定與關節自然對位。',
          concentric: '穩定發力至頂峰收縮停留 1 秒。',
          eccentric: '控制 2–3 秒慢放回起始位置。'
        },
        mistakes: ['避免重量過重導致身體代償借力。', '維持穩定呼吸節奏切勿憋氣過久。'],
        concepts: { antagonist: [], surrounding: ['cable_face_pull', 'bw_plank'], multiAngle: [] },
        stretches: ['st_child_pose'],
        isCustom: true
      });
      existing.add(it.id);
      added++;
    }
  }));
  if (added > 0) syncExerciseRegistry();
}

// Auto-heal legacy Hevy/custom exercises previously misclassified by old regex (e.g. Smith Machine RDL -> back)
function repairLegacyHevyData() {
  let changed = false;
  const poseByMuscle = {
    chest: 'bench_flat_press', back: 'machine_row', shoulders: 'ohp_seated',
    arms: 'bicep_curl', legs: 'air_squat', core: 'plank', power: 'plyo_box_jump', cardio: 'cardio_run'
  };
  if (Array.isArray(state.customExercises)) {
    state.customExercises.forEach(c => {
      if (!c || !c.id) return;
      const isHevyCustom = String(c.id).startsWith('hevy_') || c.difficulty === 'Hevy 導入';
      if (isHevyCustom) {
        const fixedM = inferMuscleFromTitle(c.name || c.en || c.id);
        const fixedEq = inferEquipFromTitle(c.name || c.en || c.id);
        if (fixedM && c.muscle !== fixedM) { c.muscle = fixedM; changed = true; }
        if (fixedEq && (!EQUIP_MAP[c.equipment] || c.equipment === 'smith')) { c.equipment = fixedEq; changed = true; }
        if (!c.pose || !POSE_TEMPLATES[c.pose] || changed) { c.pose = poseByMuscle[c.muscle] || 'plank'; }
      }
      if (!Array.isArray(c.primaryMuscles) || c.primaryMuscles.length === 0 || mapMuscleNamesToZones(c.primaryMuscles).length === 0) {
        c.primaryMuscles = inferPrimaryMusclesFromTitle(c.name || c.en || '', c.muscle);
        changed = true;
      }
      if (!Array.isArray(c.secondaryMuscles)) { c.secondaryMuscles = ['核心穩定']; changed = true; }
      if (!c.guide) {
        c.guide = { setup: '維持核心穩定與關節自然對位。', concentric: '穩定發力至頂峰收縮停留 1 秒。', eccentric: '控制 2–3 秒慢放回起始位置。' };
        changed = true;
      }
      if (!Array.isArray(c.mistakes)) { c.mistakes = ['避免重量過重導致身體代償借力。']; changed = true; }
    });
  }
  syncExerciseRegistry();
  if (Array.isArray(state.history)) {
    state.history.forEach(log => {
      let logChanged = false;
      (log.items || []).forEach(it => {
        if (!it) return;
        if (it.customName || String(it.id || '').startsWith('hevy_')) {
          const title = it.customName || EX_MAP[it.id]?.name || it.id;
          const fixedM = inferMuscleFromTitle(title);
          if (fixedM && it.customMuscle !== fixedM) { it.customMuscle = fixedM; logChanged = true; }
          const reMatch = matchHevyExercise(title);
          if (reMatch.matched && EX_MAP[reMatch.id] && !EX_MAP[reMatch.id].isCustom && String(it.id).startsWith('hevy_')) {
            it.id = reMatch.id;
            logChanged = true;
          }
        }
      });
      if (logChanged) {
        Object.assign(log, summarizeLogItems(log.items || []));
        changed = true;
      }
    });
  }
  if (changed) savePersisted();
  return changed;
}

function deleteHevyImportedLogs() {
  const before = state.history.length;
  state.history = state.history.filter(h => h.source !== 'hevy');
  const removed = before - state.history.length;
  if (removed > 0) savePersisted();
  return removed;
}

function deleteAllWorkoutHistory() {
  const cnt = state.history.length;
  state.history = [];
  state.stretchLogs = [];
  savePersisted();
  return cnt;
}

function buildStandardCSV() {
  const esc = (v) => {
    const s = String(v ?? '');
    return /[",\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
  };
  const header = ['date', 'workout_title', 'duration_min', 'exercise_name', 'exercise_en', 'machine_variant', 'set_index', 'set_type', 'weight', 'unit', 'reps_or_min', 'rep_unit', 'hr_zone', 'est_1rm_kg', 'notes'];
  const lines = [header.join(',')];
  state.history.forEach(log => {
    (log.items || []).forEach(it => {
      const ex = EX_MAP[it.id];
      const name = ex?.name || it.customName || it.id;
      const en = ex?.en || it.customName || it.id;
      const u = it.weightUnit || 'kg';
      const isCardio = isCardioEx(ex);
      (it.sets || []).forEach((s, idx) => {
        const loadKg = getEffectiveSetLoadKg(ex, s);
        const e1 = !isCardio && loadKg > 0 && s.unit !== '秒' && s.unit !== '分' ? calcEpley1RM(loadKg, s.reps) : '';
        const hrZone = isCardio ? `Z${s.zone || ex?.defaultZone || 2}` : '';
        const typeStr = s.type === 'W' ? 'warmup' : s.type === 'D' ? 'dropset' : s.type === 'F' ? 'failure' : 'normal';
        lines.push([
          log.date, log.title || 'FitLogic 訓練', log.durationMin || 0, name, en, it.variantLabel || '',
          idx + 1, typeStr, isCardio ? '' : fmtWeight(s.weight, u), isCardio ? '' : u, s.reps || 0, s.unit || (isCardio ? '分' : '下'), hrZone, e1, log.note || ''
        ].map(esc).join(','));
      });
    });
  });
  return '\uFEFF' + lines.join('\n');
}

function exportWorkoutsCSV() {
  if (!state.history.length) { showToast('尚無訓練紀錄可匯出 CSV', 'error'); return; }
  const csv = buildStandardCSV();
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url; a.download = `fitlogic_workouts_${formatDateISO(new Date())}.csv`; a.click();
  URL.revokeObjectURL(url);
  markBackupCompleted();
  showToast(`已匯出 ${state.history.length} 筆訓練至標準 CSV`, 'success');
}

// Canonical Strong / Hevy English Exercise Names (for Hevy "Import Strong CSV")
const STRONG_EX_NAME_MAP = {
  db_bench_press: 'Bench Press (Dumbbell)', db_incline_press: 'Incline Bench Press (Dumbbell)', db_decline_press: 'Decline Bench Press (Dumbbell)',
  db_fly: 'Chest Fly (Dumbbell)', db_incline_fly: 'Incline Chest Fly (Dumbbell)', db_floor_press: 'Floor Press (Dumbbell)',
  bb_bench_press: 'Bench Press (Barbell)', bb_incline_press: 'Incline Bench Press (Barbell)', bb_decline_press: 'Decline Bench Press (Barbell)',
  smith_incline_press: 'Incline Bench Press (Smith Machine)', smith_squat: 'Squat (Smith Machine)',
  cable_fly_mid: 'Cable Crossover', cable_fly_low: 'Low to High Cable Fly', cable_fly_high: 'High to Low Cable Fly',
  machine_chest_press: 'Chest Press (Machine)', machine_incline_press: 'Incline Chest Press (Machine)', machine_decline_press: 'Decline Chest Press (Machine)',
  pec_deck_fly: 'Butterfly (Pec Deck)', bw_pushup: 'Push Up', bw_incline_pushup: 'Incline Push Up', bw_knee_pushup: 'Knee Push Up',
  dip_chest: 'Chest Dip', dip_tricep: 'Triceps Dip',
  bw_pullup: 'Pull Up', bw_chinup: 'Chin Up', bw_inverted_row: 'Inverted Row',
  cable_lat_pulldown: 'Lat Pulldown (Cable)', cable_close_pulldown: 'Lat Pulldown - Close Grip (Cable)', machine_lat_pulldown: 'Lat Pulldown (Machine)',
  cable_seated_row: 'Seated Row (Cable)', cable_single_arm_row: 'Single Arm Cable Row', cable_straight_arm_pulldown: 'Straight Arm Lat Pulldown (Cable)',
  bb_bent_row: 'Bent Over Row (Barbell)', bb_pendlay_row: 'Pendlay Row (Barbell)',
  db_one_arm_row: 'Bent Over One Arm Row (Dumbbell)', db_bent_row: 'Bent Over Row (Dumbbell)', db_chest_supported_row: 'Chest Supported Incline Row (Dumbbell)',
  db_pullover: 'Pullover (Dumbbell)', db_shrug: 'Shrug (Dumbbell)',
  machine_row: 'Seated Row (Machine)', machine_tbar_row: 'T Bar Row', machine_assisted_pullup: 'Pull Up (Assisted)',
  bw_back_extension: 'Back Extension', band_pull_apart: 'Band Pullaparts', bw_superman: 'Superman',
  db_ohp: 'Shoulder Press (Dumbbell)', db_arnold_press: 'Arnold Press (Dumbbell)', bb_ohp: 'Overhead Press (Barbell)', bb_push_press: 'Push Press',
  machine_shoulder_press: 'Shoulder Press (Machine)', db_lat_raise: 'Lateral Raise (Dumbbell)', cable_lat_raise: 'Lateral Raise (Cable)',
  db_front_raise: 'Front Raise (Dumbbell)', db_rear_fly: 'Reverse Fly (Dumbbell)', cable_rear_cross: 'Reverse Fly (Cable)',
  reverse_pec_deck: 'Reverse Fly (Machine)', cable_face_pull: 'Face Pull (Cable)', db_upright_row: 'Upright Row (Dumbbell)',
  db_bicep_curl: 'Bicep Curl (Dumbbell)', db_hammer_curl: 'Hammer Curl (Dumbbell)', db_incline_curl: 'Incline Curl (Dumbbell)',
  db_concentration_curl: 'Concentration Curl (Dumbbell)', bb_bicep_curl: 'Bicep Curl (Barbell)', bb_ez_curl: 'EZ Bar Biceps Curl',
  cable_bicep_curl: 'Bicep Curl (Cable)', cable_hammer_curl: 'Hammer Curl (Cable)', machine_preacher_curl: 'Preacher Curl (Machine)',
  db_tricep_ext: 'Triceps Extension (Dumbbell)', db_skullcrusher: 'Skullcrusher (Dumbbell)', db_tricep_kickback: 'Triceps Kickback (Dumbbell)',
  bb_close_bench: 'Close Grip Bench Press (Barbell)', cable_tricep_pushdown: 'Triceps Pushdown (Cable - Straight Bar)',
  cable_overhead_tricep: 'Triceps Extension (Cable)', machine_tricep_dip: 'Seated Dip Machine', bw_bench_dip: 'Bench Dip',
  db_farmer_walk: 'Farmers Walk', db_wrist_curl: 'Wrist Curl (Dumbbell)',
  bb_back_squat: 'Squat (Barbell)', bb_front_squat: 'Front Squat (Barbell)', db_goblet_squat: 'Goblet Squat (Kettlebell)',
  bw_air_squat: 'Squat (Bodyweight)', bb_deadlift: 'Deadlift (Barbell)', bb_trap_bar_deadlift: 'Trap Bar Deadlift',
  bb_sumo_deadlift: 'Sumo Deadlift (Barbell)', db_rdl: 'Romanian Deadlift (Dumbbell)', bb_rdl: 'Romanian Deadlift (Barbell)',
  db_single_leg_rdl: 'Single Leg Romanian Deadlift (Dumbbell)', db_bulgarian_split: 'Bulgarian Split Squat',
  db_walking_lunge: 'Lunge (Dumbbell)', db_sumo_squat: 'Sumo Squat (Dumbbell)', db_step_up: 'Step Up',
  bb_hip_thrust: 'Hip Thrust (Barbell)', machine_hip_thrust: 'Hip Thrust (Machine)', bb_good_morning: 'Good Morning (Barbell)',
  machine_leg_press: 'Leg Press', machine_leg_ext: 'Leg Extension (Machine)', machine_hack_squat: 'Hack Squat (Machine)',
  machine_belt_squat: 'Belt Squat (Machine)', machine_v_squat: 'V Squat (Machine)',
  machine_leg_curl: 'Lying Leg Curl (Machine)', machine_seated_leg_curl: 'Seated Leg Curl (Machine)',
  db_calf_raise: 'Standing Calf Raise (Dumbbell)', machine_seated_calf: 'Seated Calf Raise (Plate Loaded)',
  machine_hip_abduction: 'Hip Abduction (Machine)', machine_hip_adduction: 'Hip Adduction (Machine)',
  cable_glute_kickback: 'Glute Kickback (Cable)', machine_glute_kickback: 'Glute Kickback (Machine)',
  kb_swing: 'Kettlebell Swing', bw_glute_bridge: 'Glute Bridge', bw_jump_squat: 'Jump Squat',
  bw_plank: 'Plank', bw_side_plank: 'Side Plank', bw_dead_bug: 'Dead Bug', bw_bird_dog: 'Bird Dog',
  bw_bicycle_crunch: 'Bicycle Crunch', bw_reverse_crunch: 'Reverse Crunch', bw_russian_twist: 'Russian Twist',
  bw_v_up: 'V Up', bw_hollow_hold: 'Hollow Body Hold', bw_mountain_climber: 'Mountain Climber', bw_ab_wheel: 'Ab Wheel',
  pullup_hanging_leg_raise: 'Hanging Leg Raise', pullup_hanging_knee_raise: 'Hanging Knee Raise',
  cable_crunch: 'Cable Crunch', machine_ab_crunch: 'Crunch (Machine)', machine_torso_rotation: 'Torso Rotation (Machine)',
  bw_crunch: 'Crunch', cable_woodchop: 'Cable Twist', cable_pallof_press: 'Pallof Press',
  cardio_treadmill_run: 'Running (Treadmill)', cardio_incline_walk: 'Walking (Treadmill)', cardio_zone2_run: 'Running',
  cardio_brisk_walk: 'Walking', cardio_hiking: 'Hiking', cardio_spin_bike: 'Cycling (Indoor)',
  cardio_outdoor_bike: 'Cycling', cardio_rowing_erg: 'Rowing (Machine)', cardio_elliptical: 'Elliptical Machine',
  cardio_stair_climber: 'Stairmaster', cardio_jump_rope: 'Jump Rope', cardio_swimming_free: 'Swimming',
  cardio_burpee: 'Burpee', cardio_battle_ropes: 'Battle Ropes', cardio_sled_drag: 'Sled Pull', sled_power_push: 'Sled Push'
};

function getStrongExerciseName(ex, customName) {
  if (ex && STRONG_EX_NAME_MAP[ex.id]) return STRONG_EX_NAME_MAP[ex.id];
  const fallback = (ex?.en || customName || ex?.name || 'Custom Exercise').trim();
  return fallback;
}

function buildStrongCSV() {
  const esc = (v) => {
    const s = String(v ?? '');
    return /[",\n\r]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
  };
  const fmtStrongDate = (log) => {
    const d = log.completedAt ? new Date(log.completedAt) : parseLocalISO(log.date);
    if (!d || Number.isNaN(d.getTime())) return `${log.date || formatDateISO(new Date())} 12:00:00`;
    const pad = (n) => String(n).padStart(2, '0');
    return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())} ${pad(d.getHours())}:${pad(d.getMinutes())}:${pad(d.getSeconds())}`;
  };
  const fmtStrongDur = (mins) => {
    const m = Math.max(1, Math.round(Number(mins) || 45));
    if (m < 60) return `${m}m`;
    const h = Math.floor(m / 60), rem = m % 60;
    return rem > 0 ? `${h}h ${rem}m` : `${h}h`;
  };
  // Exact Strong App English CSV header (required by Hevy Import Strong CSV, weights MUST be in kg, no BOM)
  const header = ['Date', 'Workout Name', 'Duration', 'Exercise Name', 'Set Order', 'Weight', 'Reps', 'Distance', 'Seconds', 'Notes', 'Workout Notes', 'RPE'];
  const lines = [header.join(',')];
  const sortedLogs = [...(state.history || [])].sort((a, b) => (a.completedAt || 0) - (b.completedAt || 0) || String(a.date).localeCompare(String(b.date)));
  sortedLogs.forEach(log => {
    const dateStr = fmtStrongDate(log);
    const workoutName = log.title || 'FitLogic Workout';
    const durStr = fmtStrongDur(log.durationMin);
    const workoutNotes = (log.note || '').replace(/\r?\n/g, ' ');
    (log.items || []).forEach(it => {
      const ex = EX_MAP[it.id];
      const exName = getStrongExerciseName(ex, it.customName);
      const isCardio = isCardioEx(ex);
      const itemNote = (it.variantLabel || '').replace(/\r?\n/g, ' ');
      let normalOrder = 0;
      (it.sets || []).forEach(s => {
        const stType = s.type || 'N';
        let setOrder;
        if (stType === 'W') setOrder = 'W';
        else if (stType === 'D') setOrder = 'D';
        else if (stType === 'F') setOrder = 'F';
        else { normalOrder++; setOrder = String(normalOrder); }
        // Strong CSV imported by Hevy MUST have weights in kg (internal s.weight is already stored in kg)
        const rawKg = Number(s.weight) || 0;
        const isAssistedNeg = !isCardio && rawKg < 0;
        const kgVal = isCardio ? 0 : Math.round(Math.abs(rawKg) * 100) / 100;
        const setNote = isAssistedNeg
          ? [itemNote, `輔助減重 ${kgVal}kg`].filter(Boolean).join(' · ')
          : itemNote;
        const isTimedSec = !isCardio && s.unit === '秒';
        const repsVal = (isCardio || isTimedSec) ? 0 : Math.max(0, Math.round(Number(s.reps) || 0));
        const secVal = isCardio
          ? Math.max(0, Math.round((Number(s.reps) || 0) * 60))
          : (isTimedSec ? Math.max(0, Math.round(Number(s.reps) || 0)) : 0);
        lines.push([
          dateStr, workoutName, durStr, exName, setOrder,
          kgVal, repsVal, 0, secVal, setNote, workoutNotes, ''
        ].map(esc).join(','));
      });
    });
  });
  return lines.join('\n');
}

function exportHevyStrongCSV() {
  if (!state.history.length) { showToast('尚無訓練紀錄可匯出至 Hevy', 'error'); return; }
  const csv = buildStrongCSV();
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url; a.download = `fitlogic_strong_for_hevy_${formatDateISO(new Date())}.csv`; a.click();
  URL.revokeObjectURL(url);
  markBackupCompleted();
  showToast(`已匯出 ${state.history.length} 筆訓練（Strong CSV / kg），請至 Hevy → Import Strong CSV 匯入`, 'success');
}

// Cross-Device Sync Code (FL7: UTF-8 safe Base64 snapshot with Smart Merge, compatible with FL6!)
function exportSyncCode() {
  markBackupCompleted();
  const payload = {
    v: 8, ts: Date.now(),
    theme: state.theme,
    trainingGoal: state.trainingGoal || 'hypertrophy',
    customGoal: state.customGoal || { ...DEFAULT_CUSTOM_GOAL },
    hrProfile: state.hrProfile || { age: 30, restHR: 60 },
    history: state.history, stretchLogs: state.stretchLogs, favorites: state.favorites,
    bodyweightLogs: state.bodyweightLogs, healthLogs: state.healthLogs || [], exerciseNotes: state.exerciseNotes, weeklySplit: state.weeklySplit,
    volumeUnit: state.volumeUnit, exerciseUnits: state.exerciseUnits,
    lastVariantByEx: state.lastVariantByEx, machineProfiles: state.machineProfiles,
    customExercises: state.customExercises, customTemplates: state.customTemplates || [], activeGym: state.activeGym,
    mesocycle: state.mesocycle, injuryShields: state.injuryShields, repRanges: state.repRanges,
    lastBackupAt: state.lastBackupAt || 0, lastBackupCount: state.lastBackupCount || 0
  };
  return 'FL7:' + btoa(unescape(encodeURIComponent(JSON.stringify(payload))));
}

function importSyncCode(codeStr, mode = 'merge') {
  const clean = String(codeStr || '').trim();
  const b64 = (clean.startsWith('FL7:') || clean.startsWith('FL6:')) ? clean.slice(4) : clean;
  const data = JSON.parse(decodeURIComponent(escape(atob(b64))));
  if (!data || !Array.isArray(data.history)) throw new Error('無效的同步碼格式');

  let mergedLogs = 0;
  if (mode === 'replace') {
    state.history = data.history.filter(h => !h.isDemo);
    state.stretchLogs = data.stretchLogs || [];
    state.customExercises = data.customExercises || [];
    state.customTemplates = Array.isArray(data.customTemplates) ? data.customTemplates : [];
    state.machineProfiles = data.machineProfiles || {};
    state.bodyweightLogs = data.bodyweightLogs || [];
    state.healthLogs = Array.isArray(data.healthLogs) ? data.healthLogs : [];
    state.exerciseNotes = data.exerciseNotes || {};
    state.favorites = Array.isArray(data.favorites) ? data.favorites : [];
    state.exerciseUnits = data.exerciseUnits || {};
    state.lastVariantByEx = data.lastVariantByEx || {};
    state.repRanges = data.repRanges || {};
    state.activeGym = typeof data.activeGym === 'string' ? data.activeGym : '';
    if (data.weeklySplit) state.weeklySplit = data.weeklySplit;
    mergedLogs = state.history.length;
  } else {
    const keys = new Set(state.history.map(h => `${h.date}|${h.totalSets}|${h.totalVolume}|${h.cardioMins || 0}`));
    data.history.filter(h => !h.isDemo).forEach(h => {
      const k = `${h.date}|${h.totalSets}|${h.totalVolume}|${h.cardioMins || 0}`;
      if (!keys.has(k)) { state.history.push(h); keys.add(k); mergedLogs++; }
    });
    const stKeys = new Set(state.stretchLogs.map(s => s.id || `${s.date}|${s.type || ''}|${s.title}`));
    (data.stretchLogs || []).forEach(s => {
      const k = s.id || `${s.date}|${s.type || ''}|${s.title}`;
      if (!stKeys.has(k)) { state.stretchLogs.push(s); stKeys.add(k); }
    });
    const cIds = new Set(state.customExercises.map(c => c.id));
    (data.customExercises || []).forEach(c => { if (!cIds.has(c.id)) state.customExercises.push(c); });
    if (!Array.isArray(state.customTemplates)) state.customTemplates = [];
    const ctIds = new Set(state.customTemplates.map(t => t.id));
    (data.customTemplates || []).forEach(t => { if (t && t.id && !ctIds.has(t.id)) { state.customTemplates.push(t); ctIds.add(t.id); } });
    Object.entries(data.machineProfiles || {}).forEach(([exId, arr]) => {
      if (!state.machineProfiles[exId]) state.machineProfiles[exId] = [];
      const vIds = new Set(state.machineProfiles[exId].map(v => v.id));
      (arr || []).forEach(v => { if (!vIds.has(v.id)) state.machineProfiles[exId].push(v); });
    });
    const bwByDate = new Map(state.bodyweightLogs.map(b => [b.date, b]));
    (data.bodyweightLogs || []).forEach(b => {
      const exBw = bwByDate.get(b.date);
      if (!exBw) { state.bodyweightLogs.push(b); bwByDate.set(b.date, b); }
      else {
        if (exBw.bodyFatPct === undefined && b.bodyFatPct !== undefined) exBw.bodyFatPct = b.bodyFatPct;
        if (exBw.waistCm === undefined && b.waistCm !== undefined) exBw.waistCm = b.waistCm;
      }
    });
    state.bodyweightLogs.sort((a, b) => a.date.localeCompare(b.date));
    if (!Array.isArray(state.healthLogs)) state.healthLogs = [];
    const hlByDate = new Map(state.healthLogs.map(h => [h.date, h]));
    (data.healthLogs || []).forEach(h => {
      if (!h || !h.date) return;
      const exH = hlByDate.get(h.date);
      if (!exH) { state.healthLogs.push({ ...h }); hlByDate.set(h.date, state.healthLogs[state.healthLogs.length - 1]); }
      else { Object.assign(exH, h); }
    });
    state.healthLogs.sort((a, b) => a.date.localeCompare(b.date));
    if (data.exerciseNotes) state.exerciseNotes = { ...state.exerciseNotes, ...data.exerciseNotes };
    if (data.lastVariantByEx) state.lastVariantByEx = { ...state.lastVariantByEx, ...data.lastVariantByEx };
    if (typeof data.activeGym === 'string' && data.activeGym) state.activeGym = data.activeGym;
    if (data.weeklySplit) state.weeklySplit = data.weeklySplit;
    if (Array.isArray(data.favorites)) state.favorites = Array.from(new Set([...state.favorites, ...data.favorites]));
    if (data.exerciseUnits) state.exerciseUnits = { ...state.exerciseUnits, ...data.exerciseUnits };
    if (data.repRanges) state.repRanges = { ...state.repRanges, ...data.repRanges };
  }
  if (data.volumeUnit === 'kg' || data.volumeUnit === 'lbs') state.volumeUnit = data.volumeUnit;
  if (data.mesocycle) state.mesocycle = data.mesocycle;
  if (Array.isArray(data.injuryShields)) state.injuryShields = data.injuryShields;
  if (data.theme && THEME_MAP[data.theme]) { state.theme = applyTheme(data.theme); }
  if (data.trainingGoal && GOAL_MAP[data.trainingGoal]) state.trainingGoal = data.trainingGoal;
  if (data.customGoal && typeof data.customGoal === 'object') state.customGoal = { ...DEFAULT_CUSTOM_GOAL, ...data.customGoal };
  if (data.hrProfile && data.hrProfile.age) state.hrProfile = data.hrProfile;
  if (state.activeGym && getGymPreset(state.activeGym)) seedGymPresetProfiles(state.activeGym, true);
  syncExerciseRegistry();
  repairLegacyHevyData();
  markBackupCompleted();
  return { mergedLogs, totalHistory: state.history.length };
}

// =========================================================================
// 11. CLEAN ZERO-DEMO PERSISTENCE, PR & COACH ANALYTICS
// =========================================================================
const STORAGE_KEY = 'fitlogic_v7_data';

function formatDateISO(d) { return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; }
function daysAgoISO(n) { const d = new Date(); d.setHours(12, 0, 0, 0); d.setDate(d.getDate() - n); return formatDateISO(d); }
function parseLocalISO(iso) { const [y, m, d] = iso.split('-').map(Number); return new Date(y, m - 1, d, 12, 0, 0); }
function daysBetween(isoA, isoB) { return Math.round((parseLocalISO(isoB) - parseLocalISO(isoA)) / 86400000); }
function getStartOfWeek(refDate) { const d = new Date(refDate); d.setHours(0, 0, 0, 0); const day = d.getDay(); d.setDate(d.getDate() + (day === 0 ? -6 : 1 - day)); return d; }

function summarizeLogItems(items) {
  let totalSets = 0, effectiveSets = 0, totalVolume = 0, cardioMins = 0;
  const muscleSet = new Set();
  items.forEach(it => {
    const ex = EX_MAP[it.id];
    const m = ex ? ex.muscle : (it.customMuscle || null);
    if (m) muscleSet.add(m);
    const setsArr = Array.isArray(it.sets) ? it.sets : [];
    totalSets += setsArr.length;
    effectiveSets += countEffectiveSets(setsArr);
    if (isCardioEx(ex)) {
      setsArr.forEach(s => { cardioMins += Math.max(0, Number(s.reps) || 0); });
    } else {
      setsArr.forEach(s => {
        const loadKg = getEffectiveSetLoadKg(ex, s);
        const effW = loadKg > 0 ? loadKg : (s.unit === '秒' ? 5 : 10);
        totalVolume += (s.reps || 0) * effW;
      });
    }
  });
  return { totalSets, effectiveSets, totalVolume: Math.round(totalVolume), cardioMins: Math.round(cardioMins), muscles: Array.from(muscleSet) };
}

function createCleanDefaults() {
  return {
    theme: 'studio',
    trainingGoal: 'hypertrophy',
    customGoal: { ...DEFAULT_CUSTOM_GOAL },
    hrProfile: { age: 30, restHR: 60 },
    history: [],
    stretchLogs: [],
    favorites: [],
    bodyweightLogs: [],
    healthLogs: [],
    exerciseNotes: {},
    weeklySplit: getDefaultWeeklySplit(),
    volumeUnit: 'kg',
    exerciseUnits: {},
    lastVariantByEx: {},
    machineProfiles: {},
    customExercises: [],
    customTemplates: [],
    activeGym: '',
    injuryShields: [],
    mesocycle: { enabled: true, name: '5 週漸進週期', totalWeeks: 5, currentWeek: 1, forceDeload: false, startDate: formatDateISO(new Date()) },
    repRanges: {},
    notifyRestEnd: false,
    lastBackupAt: 0,
    lastBackupCount: 0
  };
}

function loadPersisted() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const p = JSON.parse(raw);
      if (p && Array.isArray(p.history)) {
        return { ...createCleanDefaults(), ...p, history: p.history.filter(h => !h.isDemo) };
      }
    }
  } catch (e) {}
  return createCleanDefaults();
}

function savePersisted() {
  try {
    state.history.sort((a, b) => b.date.localeCompare(a.date));
    localStorage.setItem(STORAGE_KEY, JSON.stringify({
      theme: state.theme,
      trainingGoal: state.trainingGoal || 'hypertrophy',
      customGoal: state.customGoal || { ...DEFAULT_CUSTOM_GOAL },
      hrProfile: state.hrProfile || { age: 30, restHR: 60 },
      history: state.history, stretchLogs: state.stretchLogs, favorites: state.favorites,
      bodyweightLogs: state.bodyweightLogs, healthLogs: state.healthLogs || [], exerciseNotes: state.exerciseNotes, weeklySplit: state.weeklySplit,
      volumeUnit: state.volumeUnit, exerciseUnits: state.exerciseUnits,
      lastVariantByEx: state.lastVariantByEx, machineProfiles: state.machineProfiles,
      customExercises: state.customExercises, customTemplates: state.customTemplates || [],
      activeGym: state.activeGym || '',
      injuryShields: state.injuryShields || [], mesocycle: state.mesocycle,
      repRanges: state.repRanges || {}, notifyRestEnd: Boolean(state.notifyRestEnd),
      lastBackupAt: state.lastBackupAt || 0, lastBackupCount: state.lastBackupCount || 0
    }));
  } catch (e) {}
}

function markBackupCompleted() {
  state.lastBackupAt = Date.now();
  state.lastBackupCount = (state.history || []).length;
  savePersisted();
}

// Backup Health Reminder: triggers when >= 10 days OR >= 3 new workouts since last backup
function getBackupHealthStatus() {
  const total = (state.history || []).length;
  if (total < 3) return { needsBackup: false, daysSince: 0, newWorkouts: 0, reason: '' };
  const lastAt = Number(state.lastBackupAt || 0);
  const lastCnt = Number(state.lastBackupCount || 0);
  const newWorkouts = Math.max(0, total - lastCnt);
  const daysSince = lastAt > 0 ? Math.floor((Date.now() - lastAt) / 86400000) : 999;
  const needsBackup = !lastAt || daysSince >= 10 || newWorkouts >= 3;
  const reason = !lastAt
    ? `目前已累積 ${total} 筆訓練紀錄，尚未匯出過本機備份`
    : daysSince >= 10
      ? `距離上次備份已過 ${daysSince} 天（新增 ${newWorkouts} 筆訓練）`
      : `自上次備份以來已新增 ${newWorkouts} 筆訓練紀錄`;
  return { needsBackup, daysSince, newWorkouts, reason };
}

function saveQueueAsCustomTemplate(name) {
  const clean = String(name || '').trim();
  if (!clean || !state.queue || state.queue.length === 0) return null;
  if (!Array.isArray(state.customTemplates)) state.customTemplates = [];
  const tpl = {
    id: 'ctpl_' + Date.now(),
    name: clean,
    ids: state.queue.map(q => q.id),
    goal: state.trainingGoal || 'hypertrophy',
    createdAt: formatDateISO(new Date())
  };
  state.customTemplates.unshift(tpl);
  savePersisted();
  return tpl;
}

function deleteCustomTemplate(id) {
  state.customTemplates = (state.customTemplates || []).filter(t => t.id !== id);
  savePersisted();
}

function getRecentFrequentExercises(limit = 6) {
  const freq = {};
  (state.history || []).slice(0, 20).forEach((log, idx) => {
    const recencyW = Math.max(1, 20 - idx);
    (log.items || []).forEach(it => {
      if (EX_MAP[it.id]) freq[it.id] = (freq[it.id] || 0) + recencyW;
    });
  });
  (state.favorites || []).forEach(id => {
    if (EX_MAP[id]) freq[id] = (freq[id] || 0) + 12;
  });
  return Object.entries(freq)
    .sort((a, b) => b[1] - a[1])
    .slice(0, limit)
    .map(([id]) => EX_MAP[id])
    .filter(Boolean);
}

function computeWeeklyStreak() {
  const split = state.weeklySplit || getDefaultWeeklySplit();
  const scheduled = (split.days || []).filter(d => d && d !== 'rest').length;
  const targetDays = Math.max(2, Math.min(5, scheduled || 3));
  const now = new Date();
  const thisMon = getStartOfWeek(now);
  const weekDaysCount = (monDate) => {
    const s = formatDateISO(monDate);
    const eDate = new Date(monDate); eDate.setDate(eDate.getDate() + 6);
    const e = formatDateISO(eDate);
    const days = new Set((state.history || []).filter(h => h.date >= s && h.date <= e).map(h => h.date));
    const effSets = (state.history || []).filter(h => h.date >= s && h.date <= e).reduce((acc, h) => acc + (h.effectiveSets ?? h.totalSets ?? 0), 0);
    return { days: days.size, effSets };
  };
  const curW = weekDaysCount(thisMon);
  const prevMon = new Date(thisMon); prevMon.setDate(prevMon.getDate() - 7);
  const prevW = weekDaysCount(prevMon);
  const setsDeltaPct = prevW.effSets > 0 ? Math.round(((curW.effSets - prevW.effSets) / prevW.effSets) * 100) : (curW.effSets > 0 ? 100 : 0);

  let streak = curW.days >= targetDays ? 1 : 0;
  let probeMon = new Date(prevMon);
  for (let i = 0; i < 52; i++) {
    const w = weekDaysCount(probeMon);
    if (w.days >= targetDays) { streak++; probeMon.setDate(probeMon.getDate() - 7); }
    else break;
  }
  return { streak, targetDays, thisWeekDays: curW.days, thisWeekSets: curW.effSets, lastWeekSets: prevW.effSets, setsDeltaPct };
}

function quickLogMixedWorkout({ dateISO, muscles = [], durationMin = 40, feel = 'moderate', note = '' }) {
  if (!muscles || muscles.length === 0) return null;
  const repExByMuscle = {
    chest: 'db_bench_press', back: 'cable_lat_pulldown', shoulders: 'db_ohp',
    arms: 'db_bicep_curl', legs: 'db_goblet_squat', core: 'bw_plank',
    cardio: 'cardio_zone2_run', power: 'kb_swing'
  };
  const perSets = feel === 'hard' ? 4 : feel === 'easy' ? 2 : 3;
  const items = muscles.map(m => {
    const exId = repExByMuscle[m] || 'bw_plank';
    const ex = EX_MAP[exId];
    const isCardio = ex && isCardioEx(ex);
    const sets = isCardio
      ? [{ weight: 0, reps: Math.max(10, Math.round(durationMin / Math.max(1, muscles.length))), unit: '分', zone: feel === 'hard' ? 4 : 2, type: 'N', done: true }]
      : Array.from({ length: perSets }, () => ({ weight: ex?.defaultWeight || 0, reps: ex?.defaultReps || 10, unit: ex?.unit || '下', type: 'N', done: true }));
    return { id: exId, weightUnit: state.volumeUnit || 'kg', sets };
  });
  const mNames = muscles.map(m => MUSCLE_MAP[m]?.name || m);
  const log = {
    id: 'q_' + Date.now(),
    source: 'quick',
    title: `快速補錄：${mNames.join('＋')}`,
    date: dateISO || formatDateISO(new Date()),
    completedAt: parseLocalISO(dateISO || formatDateISO(new Date())).getTime(),
    durationMin: Math.max(5, Number(durationMin) || 40),
    feel: feel || 'moderate',
    note: note ? String(note).trim() : `自由混合快錄（${mNames.join('、')}）`,
    stretched: false, stretchMins: 0,
    items,
    ...summarizeLogItems(items)
  };
  state.history.unshift(log);
  savePersisted();
  return log;
}

// =========================================================================
// 13.5 APPLE HEALTH / GARMIN CONNECT / iOS SHORTCUTS HEALTH ENGINE
// =========================================================================
const HIGH_STEPS_THRESHOLD = 13500;

function classifyBloodPressure(sys, dia) {
  const s = Number(sys), d = Number(dia);
  if (!s || !d || isNaN(s) || isNaN(d)) return null;
  if (s >= 140 || d >= 90) return { label: '血壓偏高警戒', color: '#e11d48', tip: '建議避免大重量閉氣努責（Valsalva），改採中高次數與穩定呼吸節奏。', high: true };
  if (s >= 130 || d >= 80) return { label: '血壓微高 (1期)', color: '#d97706', tip: '重訓時請保持呼氣發力、避免憋氣，並多安排 Zone 2 有氧。', high: true };
  if (s >= 120 && d < 80) return { label: '略高於理想', color: '#0284c7', tip: '維持規律有氧與穩定呼吸即可安心訓練。', high: false };
  return { label: '理想正常', color: '#059669', tip: '血壓狀態極佳，可正常進行各類肌力與心肺訓練。', high: false };
}

function upsertHealthLog(entry, silent = false) {
  if (!entry || !entry.date) return null;
  if (!Array.isArray(state.healthLogs)) state.healthLogs = [];
  const d = String(entry.date).slice(0, 10);
  let rec = state.healthLogs.find(h => h.date === d);
  if (!rec) { rec = { date: d, source: entry.source || 'manual' }; state.healthLogs.push(rec); }
  if (entry.source) rec.source = entry.source;
  const setNum = (k, min, max, dec = 0) => {
    const v = Number(entry[k]);
    if (!isNaN(v) && v >= min && v <= max) rec[k] = dec > 0 ? Math.round(v * (10 ** dec)) / (10 ** dec) : Math.round(v);
  };
  setNum('steps', 1, 150000, 0);
  setNum('restingHR', 32, 120, 0);
  setNum('avgHR', 40, 210, 0);
  setNum('bpSys', 70, 240, 0);
  setNum('bpDia', 40, 150, 0);
  setNum('sleepHrs', 1, 18, 1);
  setNum('vo2max', 15, 90, 1);

  state.healthLogs.sort((a, b) => a.date.localeCompare(b.date));
  // Auto-sync restingHR & age into Karvonen HR Profile!
  const ageVal = Number(entry.age);
  const newAge = (!isNaN(ageVal) && ageVal >= 14 && ageVal <= 85) ? Math.round(ageVal) : (state.hrProfile?.age || 30);
  const newRhr = rec.restingHR || (state.hrProfile?.restHR || 60);
  if (rec.restingHR || (!isNaN(ageVal) && ageVal >= 14 && ageVal <= 85)) {
    state.hrProfile = { age: newAge, restHR: newRhr };
  }
  // Auto-sync weight / bodyFat into Body Metrics if present!
  if (Number(entry.weightKg) >= 25 && Number(entry.weightKg) <= 260) {
    addBodyweightLog(Number(entry.weightKg), 'kg', d, { bodyFatPct: entry.bodyFatPct });
  }
  if (!silent) savePersisted();
  return rec;
}

function getLatestHealthSnapshot() {
  const logs = [...(state.healthLogs || [])].sort((a, b) => b.date.localeCompare(a.date));
  const latestSteps = logs.find(l => typeof l.steps === 'number') || null;
  const latestRhr = logs.find(l => typeof l.restingHR === 'number') || null;
  const latestBp = logs.find(l => typeof l.bpSys === 'number' && typeof l.bpDia === 'number') || null;
  const latestSleep = logs.find(l => typeof l.sleepHrs === 'number') || null;
  const bpClass = latestBp ? classifyBloodPressure(latestBp.bpSys, latestBp.bpDia) : null;
  const isHighSteps = Boolean(latestSteps && latestSteps.steps >= HIGH_STEPS_THRESHOLD);
  const srcMap = { apple: 'Apple 健康', garmin: 'Garmin Connect', shortcut: 'iPhone 捷徑', manual: '手動記錄' };
  const topLog = logs[0] || null;
  return {
    hasData: logs.length > 0, count: logs.length,
    date: topLog?.date || '',
    sourceLabel: topLog ? (srcMap[topLog.source] || topLog.source || '已同步') : '',
    steps: latestSteps?.steps ?? null,
    restingHR: latestRhr?.restingHR ?? state.hrProfile?.restHR ?? null,
    bpSys: latestBp?.bpSys ?? null,
    bpDia: latestBp?.bpDia ?? null,
    age: state.hrProfile?.age || null,
    latestSteps, latestRhr, latestBp, latestSleep, bpClass, isHighSteps
  };
}

function deleteAllHealthLogs() {
  const n = (state.healthLogs || []).length;
  state.healthLogs = [];
  savePersisted();
  return n;
}

function getSmartStretchRecommendation() {
  const findPlan = (id) => (typeof STRETCH_PLANS !== 'undefined' ? STRETCH_PLANS.find(p => p.id === id) : null);
  const todayISO = formatDateISO(new Date());
  const todayLogs = (state.history || []).filter(h => h.date === todayISO);
  const todayMuscles = new Set(todayLogs.flatMap(l => l.muscles || []));
  const hSnap = getLatestHealthSnapshot();
  const isTodayHighSteps = Boolean(hSnap.latestSteps && hSnap.latestSteps.date === todayISO && hSnap.latestSteps.steps >= HIGH_STEPS_THRESHOLD);

  if (todayMuscles.has('legs')) {
    const p = findPlan('plan_15_lower_deep') || findPlan('plan_10_leg_basic');
    if (p) return { plan: p, badge: '今日剛練下肢', reason: '你今天完成了下肢訓練，建議優先深層放鬆臀腿與髖屈肌加速恢復。', color: '#059669' };
  }
  if (isTodayHighSteps || hSnap.isHighSteps) {
    const p = findPlan('plan_5_runner_calf') || findPlan('plan_15_cardio_legs');
    if (p) return { plan: p, badge: `高步數日 ${(hSnap.steps || 0).toLocaleString()} 步`, reason: `偵測到日步數達 ${HIGH_STEPS_THRESHOLD.toLocaleString()} 步門檻，優先舒緩小腿與足踝緊繃。`, color: '#d97706' };
  }
  if (todayMuscles.has('cardio')) {
    const p = findPlan('plan_15_cardio_legs') || findPlan('plan_5_runner_calf');
    if (p) return { plan: p, badge: '今日有氧後恢復', reason: '有氧訓練後執行下肢與足踝伸展，可顯著減少隔日痠痛。', color: '#06b6d4' };
  }
  if (todayMuscles.has('chest') || todayMuscles.has('shoulders')) {
    const p = findPlan('plan_5_push') || findPlan('plan_10_chest_thoracic');
    if (p) return { plan: p, badge: '今日剛練推日肌群', reason: '開展胸大肌、前三角與胸椎活動度，避免肩關節前傾緊繃。', color: '#e11d48' };
  }
  if (todayMuscles.has('back') || todayMuscles.has('arms')) {
    const p = findPlan('plan_5_pull') || findPlan('plan_15_upper_full');
    if (p) return { plan: p, badge: '今日剛練拉日肌群', reason: '釋放背闊肌、斜方肌與握力前臂張力。', color: '#0284c7' };
  }
  if (todayMuscles.has('core')) {
    const p = findPlan('plan_10_core_waist');
    if (p) return { plan: p, badge: '今日剛練核心', reason: '延展腹斜肌與側腰，平衡核心收縮張力。', color: '#7c3aed' };
  }

  // Fallback: check most fatigued zones in 18-zone recovery map
  const recov = computeMuscleRecoveryMap();
  if (recov.fatiguedGroups && recov.fatiguedGroups.length > 0) {
    const fg = recov.fatiguedGroups.join('、');
    const isLower = /股四|腿後|臀|小腿/.test(fg);
    const p = isLower ? (findPlan('plan_10_leg_basic') || findPlan('plan_15_lower_deep')) : (findPlan('plan_15_upper_full') || findPlan('plan_10_chest_thoracic'));
    if (p) return { plan: p, badge: '疲勞部位優先修復', reason: `18 區熱力圖顯示「${fg}」仍在深度修復中，推薦針對性伸展。`, color: '#f59e0b' };
  }

  return null;
}

function parseHealthImportText(rawText) {
  const txt = String(rawText || '').replace(/^\uFEFF/, '').trim();
  if (!txt) throw new Error('內容為空');
  const byDate = new Map();
  let detectedAge = null;
  let source = 'apple';
  const ensure = (iso) => {
    if (!byDate.has(iso)) byDate.set(iso, { date: iso, source, stepsSum: 0, rhrArr: [], hrArr: [], sysArr: [], diaArr: [], bwArr: [], bfArr: [] });
    return byDate.get(iso);
  };

  // 1) Apple Health export.xml (attribute-order independent)
  if (txt.includes('<HealthData') || txt.includes('HKQuantityTypeIdentifier')) {
    source = 'apple';
    const dobM = txt.match(/HKCharacteristicTypeIdentifierDateOfBirth="(\d{4})-(\d{2})-(\d{2})"/);
    if (dobM) {
      const y = Number(dobM[1]), m = Number(dobM[2]), d = Number(dobM[3]);
      const now = new Date();
      let age = now.getFullYear() - y;
      if (now.getMonth() + 1 < m || (now.getMonth() + 1 === m && now.getDate() < d)) age--;
      if (age >= 14 && age <= 85) detectedAge = age;
    }
    const recRe = /<Record\b([^>]+)>/g;
    let m;
    while ((m = recRe.exec(txt)) !== null) {
      const attrs = m[1];
      const tM = attrs.match(/\btype="([^"]+)"/);
      const dM = attrs.match(/\bstartDate="(\d{4}-\d{2}-\d{2})/);
      const vM = attrs.match(/\bvalue="([\d.]+)"/);
      if (!tM || !dM || !vM) continue;
      const type = tM[1], iso = dM[1], val = parseFloat(vM[1]);
      if (isNaN(val)) continue;
      const b = ensure(iso);
      if (type === 'HKQuantityTypeIdentifierStepCount') b.stepsSum += val;
      else if (type === 'HKQuantityTypeIdentifierRestingHeartRate') b.rhrArr.push(val);
      else if (type === 'HKQuantityTypeIdentifierHeartRate') b.hrArr.push(val);
      else if (type === 'HKQuantityTypeIdentifierBloodPressureSystolic') b.sysArr.push(val);
      else if (type === 'HKQuantityTypeIdentifierBloodPressureDiastolic') b.diaArr.push(val);
      else if (type === 'HKQuantityTypeIdentifierBodyMass') b.bwArr.push(val);
      else if (type === 'HKQuantityTypeIdentifierBodyFatPercentage') b.bfArr.push(val <= 1 ? val * 100 : val);
    }
  } else if (txt.startsWith('{') || txt.startsWith('[')) {
    // 2) JSON (Health Auto Export or custom JSON)
    const obj = JSON.parse(txt);
    const arr = Array.isArray(obj) ? obj : (obj.data?.metrics || obj.records || [obj]);
    arr.forEach(item => {
      if (item.name && Array.isArray(item.data)) {
        const nm = String(item.name).toLowerCase();
        item.data.forEach(pt => {
          const dt = parseHevyDate(pt.date || pt.start); if (!dt) return;
          const b = ensure(formatDateISO(dt));
          const v = Number(pt.qty ?? pt.value ?? pt.Avg ?? 0);
          if (nm.includes('step')) b.stepsSum += v;
          else if (nm.includes('resting')) b.rhrArr.push(v);
          else if (nm.includes('heart_rate') || nm.includes('heart rate')) b.hrArr.push(v);
          else if (nm.includes('systolic')) b.sysArr.push(v);
          else if (nm.includes('diastolic')) b.diaArr.push(v);
          else if (nm.includes('weight') || nm.includes('body_mass')) b.bwArr.push(v);
          else if (nm.includes('body_fat')) b.bfArr.push(v <= 1 ? v * 100 : v);
        });
      } else {
        const dt = parseHevyDate(item.date || item.Date) || new Date();
        const b = ensure(formatDateISO(dt));
        if (item.steps) b.stepsSum += Number(item.steps);
        if (item.restingHR || item.rhr) b.rhrArr.push(Number(item.restingHR || item.rhr));
        if (item.bpSys) b.sysArr.push(Number(item.bpSys));
        if (item.bpDia) b.diaArr.push(Number(item.bpDia));
        if (item.weightKg) b.bwArr.push(Number(item.weightKg));
        if (item.age) detectedAge = Number(item.age);
      }
    });
  } else {
    // 3) CSV (Garmin Connect Daily/Activities CSV or Health Auto Export CSV)
    const rows = parseCSVRows(txt);
    if (rows.length < 2) throw new Error('CSV 內容為空或格式不正確');
    const hdr = rows[0].map(h => h.replace(/^\uFEFF/, '').trim().toLowerCase());
    if (hdr.some(h => h.includes('garmin') || h.includes('activity type') || h.includes('avg hr') || h.includes('resting heart'))) source = 'garmin';
    const findCol = (...pats) => hdr.findIndex(h => pats.some(p => h.includes(p)));
    const iDate = findCol('date', '日期', 'time');
    const iSteps = findCol('step', '步數');
    const iRhr = findCol('resting', '靜息', 'rhr');
    const iHr = findCol('avg hr', 'heart rate', '心率');
    const iSys = findCol('systolic', '收縮壓', 'bp_sys');
    const iDia = findCol('diastolic', '舒張壓', 'bp_dia');
    const iBp = findCol('blood pressure', '血壓');
    const iBw = findCol('weight', '體重');
    const iBf = findCol('body fat', '體脂');
    const iAge = findCol('age', '年齡');

    for (let i = 1; i < rows.length; i++) {
      const r = rows[i];
      const dt = iDate >= 0 ? parseHevyDate(r[iDate]) : new Date();
      if (!dt) continue;
      const b = ensure(formatDateISO(dt));
      b.source = source;
      if (iSteps >= 0 && r[iSteps]) b.stepsSum += Number(String(r[iSteps]).replace(/,/g, '')) || 0;
      if (iRhr >= 0 && r[iRhr]) { const v = parseFloat(r[iRhr]); if (!isNaN(v)) b.rhrArr.push(v); }
      if (iHr >= 0 && r[iHr] && iHr !== iRhr) { const v = parseFloat(r[iHr]); if (!isNaN(v)) b.hrArr.push(v); }
      if (iSys >= 0 && r[iSys]) { const v = parseFloat(r[iSys]); if (!isNaN(v)) b.sysArr.push(v); }
      if (iDia >= 0 && r[iDia]) { const v = parseFloat(r[iDia]); if (!isNaN(v)) b.diaArr.push(v); }
      if (iBp >= 0 && r[iBp] && String(r[iBp]).includes('/')) {
        const [s, d] = String(r[iBp]).split('/').map(Number);
        if (!isNaN(s) && !isNaN(d)) { b.sysArr.push(s); b.diaArr.push(d); }
      }
      if (iBw >= 0 && r[iBw]) { const v = parseFloat(r[iBw]); if (!isNaN(v)) b.bwArr.push(v); }
      if (iBf >= 0 && r[iBf]) { const v = parseFloat(r[iBf]); if (!isNaN(v)) b.bfArr.push(v <= 1 ? v * 100 : v); }
      if (iAge >= 0 && r[iAge]) { const v = parseInt(r[iAge], 10); if (v >= 14 && v <= 85) detectedAge = v; }
    }
  }

  const avg = arr => arr.length ? arr.reduce((a, b) => a + b, 0) / arr.length : null;
  const entries = Array.from(byDate.values()).map(b => ({
    date: b.date,
    source: b.source,
    steps: b.stepsSum > 0 ? Math.round(b.stepsSum) : undefined,
    restingHR: b.rhrArr.length ? Math.round(avg(b.rhrArr)) : undefined,
    avgHR: b.hrArr.length ? Math.round(avg(b.hrArr)) : undefined,
    bpSys: b.sysArr.length ? Math.round(avg(b.sysArr)) : undefined,
    bpDia: b.diaArr.length ? Math.round(avg(b.diaArr)) : undefined,
    weightKg: b.bwArr.length ? Math.round(avg(b.bwArr) * 10) / 10 : undefined,
    bodyFatPct: b.bfArr.length ? Math.round(avg(b.bfArr) * 10) / 10 : undefined,
    age: detectedAge || undefined
  })).filter(e => e.steps || e.restingHR || e.avgHR || e.bpSys || e.weightKg)
    .sort((a, b) => b.date.localeCompare(a.date));

  if (!entries.length) throw new Error('未解析到有效的步數、心率、血壓或體重數據');
  return { source, entries, detectedAge, dateRange: `${entries[entries.length - 1].date} ~ ${entries[0].date}` };
}

function parseHealthShortcutURL() {
  try {
    if (typeof window === 'undefined' || !window.location) return null;
    const params = new URLSearchParams(window.location.search || '');
    const hRaw = params.get('health');
    const payload = { date: formatDateISO(new Date()), source: 'shortcut' };
    let found = false;
    if (hRaw) {
      hRaw.split(',').forEach(pair => {
        const [k, v] = pair.split(':');
        if (!k || !v) return;
        const key = k.trim().toLowerCase(), val = v.trim();
        if (key === 'steps') { payload.steps = Number(val); found = true; }
        else if (key === 'rhr') { payload.restingHR = Number(val); found = true; }
        else if (key === 'hr') { payload.avgHR = Number(val); found = true; }
        else if (key === 'bp' && val.includes('/')) { const [s, d] = val.split('/').map(Number); payload.bpSys = s; payload.bpDia = d; found = true; }
        else if (key === 'bw') { payload.weightKg = Number(val); found = true; }
        else if (key === 'bf') { payload.bodyFatPct = Number(val); found = true; }
        else if (key === 'age') { payload.age = Number(val); found = true; }
        else if (key === 'date' && /^\d{4}-\d{2}-\d{2}$/.test(val)) { payload.date = val; }
      });
    } else {
      ['steps', 'rhr', 'bp', 'bw', 'bf', 'age'].forEach(k => {
        const v = params.get(k);
        if (!v) return;
        found = true;
        if (k === 'steps') payload.steps = Number(v);
        if (k === 'rhr') payload.restingHR = Number(v);
        if (k === 'bp' && v.includes('/')) { const [s, d] = v.split('/').map(Number); payload.bpSys = s; payload.bpDia = d; }
        if (k === 'bw') payload.weightKg = Number(v);
        if (k === 'bf') payload.bodyFatPct = Number(v);
        if (k === 'age') payload.age = Number(v);
      });
    }
    if (!found) return null;
    const saved = upsertHealthLog(payload, false);
    if (window.history && window.history.replaceState) {
      window.history.replaceState({}, document.title, window.location.pathname);
    }
    return saved;
  } catch (e) { return null; }
}

const DRAFT_KEY = 'fitlogic_v7_draft';
function saveWorkoutDraft() {
  try {
    if (!state.queue || state.queue.length === 0) { localStorage.removeItem(DRAFT_KEY); return; }
    localStorage.setItem(DRAFT_KEY, JSON.stringify({
      ts: Date.now(),
      sessionDate: state.sessionDate,
      sessionNote: state.sessionNote || '',
      sessionFeel: state.sessionFeel || 'moderate',
      workoutStartTs: state.workoutStartTs || null,
      workoutElapsedSec: state.workoutElapsedSec || 0,
      queue: state.queue
    }));
  } catch (e) {}
}
function loadWorkoutDraft() {
  try {
    const raw = localStorage.getItem(DRAFT_KEY);
    if (!raw) return null;
    const d = JSON.parse(raw);
    if (!d || !Array.isArray(d.queue) || d.queue.length === 0) return null;
    if (Date.now() - (d.ts || 0) > 1000 * 60 * 60 * 36) { localStorage.removeItem(DRAFT_KEY); return null; }
    return d;
  } catch (e) { return null; }
}
function clearWorkoutDraft() {
  try { localStorage.removeItem(DRAFT_KEY); } catch (e) {}
}

function clearAllUserData() {
  const clean = createCleanDefaults();
  clean.theme = state.theme;
  Object.assign(state, clean);
  state.queue = [];
  state.workoutStartTs = null;
  state.workoutElapsedSec = 0;
  clearWorkoutDraft();
  try { localStorage.removeItem(STORAGE_KEY); localStorage.removeItem('fitlogic_v6_data'); localStorage.removeItem('fitlogic_v4_data'); } catch (e) {}
  syncExerciseRegistry();
  savePersisted();
}

function computeAllPRs() {
  const prs = {};
  state.history.forEach(log => {
    (log.items || []).forEach(it => {
      const ex = EX_MAP[it.id];
      if (isCardioEx(ex)) return;
      const key = it.variantId ? `${it.id}__${it.variantId}` : it.id;
      const unit = it.weightUnit || getPreferredUnit(it.id, it.variantId);
      const vObj = getVariantObj(it.id, it.variantId);
      const displayName = (ex?.name || it.customName || it.id) + (vObj ? ` (${vObj.brand})` : '');
      (it.sets || []).forEach(s => {
        const loadKg = getEffectiveSetLoadKg(ex, s);
        if (!loadKg || loadKg <= 0 || s.unit === '秒' || s.unit === '分') return;
        const e1rm = calcEpley1RM(loadKg, s.reps);
        if (!prs[key] || e1rm > prs[key].est1RM) {
          prs[key] = { key, id: it.id, variantId: it.variantId || null, name: displayName, maxWeight: loadKg, rawWeight: s.weight, reps: s.reps, est1RM: e1rm, unit, date: log.date };
        }
      });
    });
  });
  return prs;
}

function computeMuscleSets(logs) {
  const sets = { chest: 0, back: 0, shoulders: 0, arms: 0, legs: 0, core: 0 };
  const effectiveSets = { chest: 0, back: 0, shoulders: 0, arms: 0, legs: 0, core: 0 };
  const volume = { chest: 0, back: 0, shoulders: 0, arms: 0, legs: 0, core: 0 };
  logs.forEach(log => {
    (log.items || []).forEach(it => {
      const ex = EX_MAP[it.id];
      const m = ex ? ex.muscle : (it.customMuscle || null);
      if (!m || sets[m] === undefined) return;
      const setsArr = Array.isArray(it.sets) ? it.sets : [];
      const workSets = countEffectiveSets(setsArr) || setsArr.length;
      sets[m] += setsArr.length;
      effectiveSets[m] += workSets;
      setsArr.forEach(s => {
        const loadKg = getEffectiveSetLoadKg(ex, s);
        volume[m] += (s.reps || 0) * (loadKg > 0 ? loadKg : 10);
      });
      if (ex) (ex.secondary || []).forEach(sec => {
        if (sets[sec] === undefined) return;
        sets[sec] += Math.round(setsArr.length * 0.35 * 10) / 10;
        effectiveSets[sec] += Math.round(workSets * 0.35 * 10) / 10;
      });
    });
  });
  return { sets, effectiveSets, volume };
}

function analyzeCoachFeedback() {
  const todayISO = formatDateISO(new Date());
  const last7 = state.history.filter(h => { const d = daysBetween(h.date, todayISO); return d >= 0 && d <= 6; });
  const { sets: weekSets, effectiveSets: weekEffSets } = computeMuscleSets(last7);
  const meso = getMesocyclePhase();
  const activeGoal = getActiveGoalMeta();
  const recov = computeMuscleRecoveryMap();
  const recovery = recov.groupRecovery;

  const lastTrainedDays = {};
  ['chest', 'back', 'shoulders', 'arms', 'legs', 'core'].forEach(m => {
    const hit = state.history.filter(h => (h.items || []).some(it => (EX_MAP[it.id]?.muscle || it.customMuscle) === m))
      .sort((a, b) => b.date.localeCompare(a.date))[0];
    lastTrainedDays[m] = hit ? Math.max(0, daysBetween(hit.date, todayISO)) : 99;
  });

  const deficits = ['chest', 'back', 'shoulders', 'arms', 'legs', 'core'].map(m => {
    const target = Math.max(4, Math.round(MUSCLE_MAP[m].weeklyTarget * meso.volumeScale * (activeGoal.weeklyScale || 1)));
    const effDone = Math.round(weekEffSets[m]);
    return { id: m, name: MUSCLE_MAP[m].name, color: MUSCLE_MAP[m].color, done: effDone, target, ratio: effDone / target };
  }).sort((a, b) => a.ratio - b.ratio);

  const insights = [];
  if (meso.isDeload) {
    insights.push({ type: 'info', title: `目前為減量恢復週（第 ${meso.currentWeek}/${meso.totalWeeks} 週）`, detail: '本週目標組數已自動調降至 60%、負重降至 75%，專注關節與神經系統恢復以迎接下輪突破。' });
  }
  if (state.injuryShields.length) {
    insights.push({ type: 'warning', title: `傷痛保護已啟用：${state.injuryShields.map(id => INJURY_MAP[id]?.name).join('、')}`, detail: '動作庫、課表建議與練後拉筋皆已自動過濾高風險動作並優先配置復健伸展。' });
  }
  if (last7.length === 0) {
    insights.push({ type: 'info', title: '尚無近 7 日訓練紀錄', detail: '開始你的第一場訓練、依今日排定分化載入課表，或使用「導入 Hevy / 補錄歷史」建立個人分析基線。' });
  } else {
    const weakest = deficits[0];
    if (weakest.ratio < 0.65) {
      insights.push({ type: 'warning', title: `優先加強部位：${weakest.name}（${weakest.done} / ${weakest.target} 正式組）`, detail: `${weakest.name}近 7 日有效正式組數落後其他肌群，且目前恢復度 ${recovery[weakest.id]}%，建議下一次優先安排為主軸。` });
    }
    const pushSets = weekEffSets.chest + weekEffSets.shoulders * 0.7;
    const pullSets = weekEffSets.back;
    if (pushSets > 6 && pullSets < pushSets * 0.7) {
      insights.push({ type: 'alert', title: `推拉失衡提醒（推 ${Math.round(pushSets)} 組 vs 背拉 ${Math.round(pullSets)} 組）`, detail: '推舉量顯著高於背部拉力，建議補足划船、下拉與臉拉維持肩關節平衡。' });
    } else if (pushSets >= 6 && pullSets >= 6) {
      insights.push({ type: 'success', title: '上肢推拉張力均衡', detail: `近 7 日推（${Math.round(pushSets)} 組）與拉（${Math.round(pullSets)} 組）比例健康。` });
    }
  }

  const eligible = deficits.filter(d => recovery[d.id] >= 80);
  const primaryRec = eligible[0] || deficits[0];
  const pairMap = { legs: 'core', back: 'arms', chest: 'arms', shoulders: 'core', arms: 'core', core: 'back' };
  const secId = (recovery[pairMap[primaryRec.id]] >= 80 && pairMap[primaryRec.id] !== primaryRec.id) ? pairMap[primaryRec.id] : (eligible[1]?.id || 'core');

  const chosen = [];
  const pool = (state.filterEquip && state.filterEquip !== 'all')
    ? EXERCISES.filter(e => e.equipment === state.filterEquip || e.equipment === 'bodyweight') : EXERCISES;
  const pick = (mId, maxLen) => {
    const cands = pool.filter(e => e.muscle === mId).sort((a, b) => (a.type === 'compound' ? -1 : 1) - (b.type === 'compound' ? -1 : 1));
    for (const ex of cands) {
      if (chosen.length >= maxLen) break;
      if (chosen.some(c => c.id === ex.id)) continue;
      if (checkWholeSessionConflict(chosen.map(c => ({ id: c.id, sets: Array(c.defaultSets).fill({ type: 'N' }) })), ex)) continue;
      chosen.push(ex);
    }
  };
  pick(primaryRec.id, 3); pick(secId, 5);
  if (chosen.length < 4) {
    for (const ex of EXERCISES.filter(e => e.muscle === primaryRec.id || e.muscle === secId)) {
      if (chosen.length >= 4) break;
      if (chosen.some(c => c.id === ex.id)) continue;
      if (checkWholeSessionConflict(chosen.map(c => ({ id: c.id, sets: Array(c.defaultSets).fill({ type: 'N' }) })), ex)) continue;
      chosen.push(ex);
    }
  }

  const trainedToday = state.history.some(h => h.date === todayISO);
  return {
    weekSets, weekEffSets, lastTrainedDays, recovery, recov, deficits, insights, meso,
    nextPlan: {
      label: trainedToday ? '明日建議課表' : '下一次建議課表',
      primary: MUSCLE_MAP[primaryRec.id], secondary: MUSCLE_MAP[secId],
      reason: `${MUSCLE_MAP[primaryRec.id].name}恢復度 ${recovery[primaryRec.id]}%（近 7 日 ${primaryRec.done}/${primaryRec.target} 組），建議作為主訓並搭配${MUSCLE_MAP[secId].name}收尾${meso.isDeload ? '（減量週請降載至 75% 重量）' : ''}。`,
      exercises: chosen
    }
  };
}

// =========================================================================
// 12. GLOBAL STATE, TIMERS & MODAL ENGINE
// =========================================================================
const persisted = loadPersisted();
const state = {
  tab: 'train',
  prevTab: 'train',
  theme: applyTheme(persisted.theme || 'studio'),
  trainingGoal: GOAL_MAP[persisted.trainingGoal] ? persisted.trainingGoal : 'hypertrophy',
  customGoal: { ...DEFAULT_CUSTOM_GOAL, ...(persisted.customGoal || {}) },
  hrProfile: persisted.hrProfile || { age: 30, restHR: 60 },
  planTplCat: 'all',
  filterEquip: 'all',
  filterMuscle: 'all',
  conceptFilter: 'all',
  onlyFavorites: false,
  searchQuery: '',
  globalSearch: true,
  showForbidden: true,
  selectedAnchorId: null,
  queue: [],
  sessionDate: formatDateISO(new Date()),
  sessionDurationOverride: '',
  sessionStretchedBackfill: false,
  sessionFeel: 'moderate',
  sessionNote: '',
  workoutStartTs: null,
  workoutElapsedSec: 0,

  restTotalSec: (persisted.trainingGoal === 'custom' ? Number(persisted.customGoal?.restSec) : GOAL_MAP[persisted.trainingGoal]?.restSec) || 90,
  restRemainSec: 0,
  restRunning: false,
  autoRestOnCheck: true,
  notifyRestEnd: Boolean(persisted.notifyRestEnd),

  stretchSubTab: 'plans',
  stretchDuration: 'all',
  stretchFocus: 'all',
  stretchPart: 'all',

  coachChartKey: '',
  focusedRecoveryZone: null,
  summaryPeriod: 'week',
  summaryOffset: 0,
  studioSubTab: 'gyms',
  gymOnlyFilter: true,
  studioGymCat: 'all',
  studioGymBrand: 'all',

  history: persisted.history,
  stretchLogs: persisted.stretchLogs,
  favorites: persisted.favorites || [],
  bodyweightLogs: persisted.bodyweightLogs || [],
  healthLogs: persisted.healthLogs || [],
  exerciseNotes: persisted.exerciseNotes || {},
  weeklySplit: persisted.weeklySplit || getDefaultWeeklySplit(),
  volumeUnit: persisted.volumeUnit || 'kg',
  exerciseUnits: persisted.exerciseUnits || {},
  lastVariantByEx: persisted.lastVariantByEx || {},
  machineProfiles: persisted.machineProfiles || {},
  customExercises: persisted.customExercises || [],
  customTemplates: persisted.customTemplates || [],
  activeGym: persisted.activeGym || '',
  injuryShields: persisted.injuryShields || [],
  mesocycle: persisted.mesocycle || { enabled: true, name: '5 週漸進週期', totalWeeks: 5, currentWeek: 1, forceDeload: false, startDate: formatDateISO(new Date()) },
  repRanges: persisted.repRanges || {},
  lastBackupAt: Number(persisted.lastBackupAt || 0),
  lastBackupCount: Number(persisted.lastBackupCount || 0),
  mobileSheetOpen: false,
  openSetTypePicker: null,

  poseAnimFrame: null,
  timerInterval: null
};
syncExerciseRegistry();
repairLegacyHevyData();
if (state.activeGym && getGymPreset(state.activeGym)) seedGymPresetProfiles(state.activeGym, true);

function setTrainingGoal(goalId) {
  const g = getActiveGoalMeta(goalId);
  if (!g) return;
  state.trainingGoal = g.id;
  state.restTotalSec = g.restSec;
  savePersisted();
}

function updateHRProfile(age, restHR) {
  const safeAge = Math.max(14, Math.min(85, Number(age) || 30));
  const safeRest = Math.max(38, Math.min(110, Number(restHR) || 60));
  state.hrProfile = { age: safeAge, restHR: safeRest };
  savePersisted();
  return computeHRZones(safeAge, safeRest);
}

if (typeof document !== 'undefined') {
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      const root = document.getElementById('modal-root');
      if (root && !root.classList.contains('hidden')) closeModal();
    }
  });
}

setInterval(() => {
  if (state.workoutStartTs) {
    state.workoutElapsedSec = Math.floor((Date.now() - state.workoutStartTs) / 1000);
    const fmt = formatMMSS(state.workoutElapsedSec);
    document.querySelectorAll('[data-q-role="live-stopwatch"]').forEach(sw => { sw.textContent = fmt; });
    const hsw = document.getElementById('hero-stopwatch');
    if (hsw) hsw.textContent = fmt;
  }
  if (state.restRunning && state.restRemainSec > 0) {
    state.restRemainSec--;
    if (state.restRemainSec > 0 && state.restRemainSec <= 3) playCountdownBeep(false);
    updateRestTimerUI();
    if (state.restRemainSec === 0) {
      state.restRunning = false;
      releaseWakeLock();
      playCountdownBeep(true);
      sendRestNotification('組間休息結束，準備開始下一組！');
      showToast('組間休息結束，準備開始下一組', 'success');
      updateRestTimerUI();
    }
  }
}, 1000);

function formatMMSS(sec) { return `${String(Math.floor(sec / 60)).padStart(2, '0')}:${String(sec % 60).padStart(2, '0')}`; }
function startRestTimer(seconds = state.restTotalSec) { state.restTotalSec = seconds; state.restRemainSec = seconds; state.restRunning = true; requestWakeLock(); updateRestTimerUI(); }
function stopRestTimer() { state.restRunning = false; state.restRemainSec = 0; releaseWakeLock(); updateRestTimerUI(); }

function updateRestTimerUI() {
  const box = document.getElementById('rest-timer-pill');
  if (!box) return;
  if (state.restRemainSec <= 0 && !state.restRunning) {
    box.innerHTML = `<button id="rt-quick-60" title="啟動組間休息計時 (${state.restTotalSec || 90}秒)" aria-label="組間休息計時" class="btn-ghost h-9 px-2.5 rounded-xl text-xs font-semibold flex items-center justify-center gap-1.5">${ic('clock', 'w-4 h-4')}<span class="hidden xl:inline">計時</span></button>`;
    const btn = document.getElementById('rt-quick-60');
    if (btn) btn.onclick = () => startRestTimer(state.restTotalSec || 90);
    return;
  }
  box.innerHTML = `
    <div class="flex items-center gap-1 h-9 px-2 rounded-xl border text-xs font-mono tabular-nums" style="border-color:color-mix(in srgb, var(--accent) 55%, var(--border)); background:color-mix(in srgb, var(--accent) 12%, var(--card))">
      <span class="font-bold flex items-center gap-1" style="color:var(--accent)">${ic('clock', 'w-3.5 h-3.5')}${formatMMSS(state.restRemainSec)}</span>
      <button id="rt-plus" class="px-1.5 py-0.5 rounded bg-[var(--card)] text-xs font-sans">+15</button>
      <button id="rt-toggle" class="p-1 rounded bg-[var(--card)]">${state.restRunning ? ic('pause', 'w-3 h-3') : ic('play', 'w-3 h-3')}</button>
      <button id="rt-stop" class="p-0.5 text-[var(--muted-foreground)] hover:text-[#e11d48]">${ic('x', 'w-3.5 h-3.5')}</button>
    </div>`;
  document.getElementById('rt-plus').onclick = () => { state.restRemainSec += 15; state.restTotalSec = Math.max(state.restTotalSec, state.restRemainSec); updateRestTimerUI(); };
  document.getElementById('rt-toggle').onclick = () => { state.restRunning = !state.restRunning; if (state.restRunning) requestWakeLock(); else releaseWakeLock(); updateRestTimerUI(); };
  document.getElementById('rt-stop').onclick = () => { state.restRunning = false; state.restRemainSec = 0; releaseWakeLock(); updateRestTimerUI(); };
}

function escapeHtml(str) { return String(str ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
function showToast(msg, tone = 'default') {
  const root = document.getElementById('toast-root'); if (!root) return;
  const el = document.createElement('div');
  const accent = tone === 'error' ? '#e11d48' : tone === 'success' ? '#059669' : 'var(--accent)';
  el.className = 'pointer-events-auto fade-in px-3.5 py-2.5 rounded-xl border bg-[var(--card)] text-[var(--foreground)] shadow-lg text-xs sm:text-sm font-medium flex items-center gap-2 max-w-xs';
  el.style.borderColor = accent;
  el.innerHTML = `<span class="w-2 h-2 rounded-full shrink-0" style="background:${accent}"></span><span>${escapeHtml(msg)}</span>`;
  root.appendChild(el);
  setTimeout(() => { el.style.opacity = '0'; el.style.transition = 'opacity 0.25s'; setTimeout(() => el.remove(), 260); }, 2800);
}
function stopModalTimers() {
  if (typeof window.__flStopMediaTimer === 'function') window.__flStopMediaTimer();
  if (state.poseAnimFrame) { cancelAnimationFrame(state.poseAnimFrame); state.poseAnimFrame = null; }
  if (state.timerInterval) { clearInterval(state.timerInterval); state.timerInterval = null; }
  if (!state.restRunning) releaseWakeLock();
}
function closeModal() {
  stopModalTimers();
  state.mobileSheetOpen = false;
  const root = document.getElementById('modal-root'); if (!root) return;
  root.classList.add('hidden'); root.innerHTML = '';
}
function openModal(html, isMobileSheet = false) {
  stopModalTimers();
  state.mobileSheetOpen = isMobileSheet;
  const root = document.getElementById('modal-root'); if (!root) return;
  root.innerHTML = html; root.classList.remove('hidden');
  root.onclick = (e) => { if (e.target === root) closeModal(); };
}
// =========================================================================
// 14. SMART DAY-AWARE RECOMMENDATION ENGINE (YESTERDAY -> TODAY + TOMORROW)
// =========================================================================
function _tplMuscles(tpl) {
  const counts = {};
  (tpl.ids || []).forEach(id => {
    const ex = EX_MAP[id]; if (!ex) return;
    counts[ex.muscle] = (counts[ex.muscle] || 0) + 1;
  });
  return counts;
}

function _tplSplitCode(tpl) {
  const id = tpl.id || '';
  if (id.includes('push')) return 'push';
  if (id.includes('pull') || id.includes('posture_back')) return 'pull';
  if (id.includes('legs') || id.includes('power_lower') || id.includes('runner')) return 'legs';
  if (id.includes('upper') || id.includes('power_upper')) return 'upper';
  if (id.includes('shoulders_arms')) return 'shoulders_arms';
  if (id.includes('z2') || id.includes('low_impact') || id.includes('run_rope')) return 'zone2';
  if (id.includes('hiit') || id.includes('4x4') || id.includes('erg_tri')) return 'hiit';
  if (id.includes('power')) return 'power_strength';
  if (id.includes('core') || id.includes('endurance')) return 'zone2';
  return 'full_body';
}

function getSmartDayRecommendations(selectedTodayTplId) {
  const now = new Date();
  const yestDate = new Date(now); yestDate.setDate(now.getDate() - 1);
  const tomDate = new Date(now); tomDate.setDate(now.getDate() + 1);
  const yestISO = formatDateISO(yestDate);
  const todayISO = formatDateISO(now);
  const tomISO = formatDateISO(tomDate);
  const toIdx = d => (d.getDay() === 0 ? 6 : d.getDay() - 1);
  const yestIdx = toIdx(yestDate), todayIdx = toIdx(now), tomIdx = toIdx(tomDate);
  const yestLabel = WEEKDAY_LABELS[yestIdx], todayLabel = WEEKDAY_LABELS[todayIdx], tomLabel = WEEKDAY_LABELS[tomIdx];

  // 1) Analyze Yesterday's actual trained exercises & muscles
  const yestLogs = (state.history || []).filter(h => h.date === yestISO);
  const yestMuscles = new Set();
  const yestExNames = [];
  yestLogs.forEach(log => {
    (log.items || []).forEach(it => {
      const ex = EX_MAP[it.id]; if (!ex) return;
      yestMuscles.add(ex.muscle);
      if (yestExNames.length < 4 && !yestExNames.includes(ex.name)) yestExNames.push(ex.name);
    });
  });

  // 2) Compute per-muscle-group current recovery % (0-100) using actual computeMuscleRecoveryMap().groupRecovery
  const recMap = computeMuscleRecoveryMap();
  const groupRec = {
    chest: recMap.groupRecovery?.chest ?? 100,
    back: recMap.groupRecovery?.back ?? 100,
    shoulders: recMap.groupRecovery?.shoulders ?? 100,
    arms: recMap.groupRecovery?.arms ?? 100,
    legs: recMap.groupRecovery?.legs ?? 100,
    core: recMap.groupRecovery?.core ?? 100,
    power: recMap.groupRecovery?.legs ?? 100,
    cardio: recMap.groupRecovery?.legs ?? 100
  };

  const split = state.weeklySplit || getDefaultWeeklySplit();
  const isFreeform = split.presetId === 'freeform';
  const todaySplitCode = isFreeform ? 'full_body' : (split.days?.[todayIdx] || 'rest');
  const tomSplitCode = isFreeform ? 'full_body' : (split.days?.[tomIdx] || 'rest');
  const goal = state.trainingGoal || 'hypertrophy';

  // 2.5) Compute days since each major muscle group was last trained (Neglected Muscle Detection!)
  const daysSinceMuscle = {};
  const majorMuscles = ['chest', 'back', 'legs', 'shoulders', 'arms', 'core'];
  majorMuscles.forEach(m => { daysSinceMuscle[m] = 999; });
  if ((state.history || []).length > 0) {
    (state.history || []).forEach(log => {
      const diff = daysBetween(log.date, todayISO);
      if (diff < 0) return;
      (log.items || []).forEach(it => {
        const m = EX_MAP[it.id]?.muscle || it.customMuscle;
        if (m && daysSinceMuscle[m] !== undefined && diff < daysSinceMuscle[m]) daysSinceMuscle[m] = diff;
      });
    });
  }
  const neglectedList = (state.history || []).length > 0
    ? majorMuscles.filter(m => daysSinceMuscle[m] >= 7 && (groupRec[m] ?? 100) >= 85)
        .sort((a, b) => daysSinceMuscle[b] - daysSinceMuscle[a])
    : [];
  const topNeglected = neglectedList[0] || null;
  const neglectedBanner = topNeglected
    ? `${MUSCLE_MAP[topNeglected]?.name || topNeglected}已 ${daysSinceMuscle[topNeglected] >= 99 ? '超過 30 天' : `${daysSinceMuscle[topNeglected]} 天`}未練 · 系統已自動加權優先推薦`
    : '';

  // Helper to score all templates given fatigued muscles & recovery map (Gym-Aware!)
  const activeGymName = state.activeGym || '';
  function scoreTemplates(fatiguedSet, recByGroup, preferredSplitCode, excludeIds = []) {
    return WORKOUT_TEMPLATES.filter(t => !excludeIds.includes(t.id)).map(tpl => {
      const gymAdapt = adaptTemplateForGym(tpl, activeGymName);
      const effIds = gymAdapt.ids.length ? gymAdapt.ids : (tpl.ids || []);
      const effTpl = { ...tpl, ids: effIds };
      const mCounts = _tplMuscles(effTpl);
      const mKeys = Object.keys(mCounts);
      const totalEx = effIds.length || 1;
      let injuredCnt = 0;
      effIds.forEach(id => { const ex = EX_MAP[id]; if (ex && checkInjuryConflict(ex)) injuredCnt++; });
      let overlapEx = 0;
      mKeys.forEach(m => { if (fatiguedSet.has(m) && m !== 'core' && m !== 'cardio') overlapEx += mCounts[m]; });
      const overlapRatio = overlapEx / totalEx;
      const avgRec = mKeys.length ? Math.round(mKeys.reduce((s, m) => s + (recByGroup[m] ?? 95), 0) / mKeys.length) : 95;
      let neglectedPts = 0;
      const hitNeglected = [];
      mKeys.forEach(m => {
        const d = daysSinceMuscle[m];
        if (d !== undefined && d >= 7 && !fatiguedSet.has(m)) {
          const w = d >= 14 ? 28 : 14;
          neglectedPts += w * (mCounts[m] / totalEx);
          hitNeglected.push(MUSCLE_MAP[m]?.name || m);
        }
      });
      const tSplit = _tplSplitCode(tpl);
      const splitBonus = (!isFreeform && preferredSplitCode !== 'rest' && tSplit === preferredSplitCode && overlapRatio < 0.35) ? 18 : 0;
      const goalBonus = tpl.goal === goal ? 8 : 0;
      const gymBonus = activeGymName ? ((gymAdapt.compatPct >= 100 ? 6 : 0) - gymAdapt.adaptedCount * 3) : 0;
      const score = avgRec * 0.72 - overlapRatio * 55 - injuredCnt * 35 + splitBonus + goalBonus + neglectedPts + gymBonus;
      return { tpl, adaptedIds: effIds, gymAdapt, score, avgRec, overlapRatio, injuredCnt, mKeys, tSplit, hitNeglected, neglectedPts };
    }).sort((a, b) => b.score - a.score);
  }

  // 3) Pick Top 3 diverse options for TODAY (Primary Strength/Split, Complementary Option, Cardio/Core Option)
  const rankedToday = scoreTemplates(yestMuscles, groupRec, todaySplitCode);
  const todayPrimary = rankedToday[0];
  const todayAlt1 = rankedToday.find(r => r.tpl.id !== todayPrimary.tpl.id && r.tSplit !== todayPrimary.tSplit && r.tpl.cat !== 'cardio') || rankedToday[1];
  const todayAlt2 = rankedToday.find(r => r.tpl.id !== todayPrimary.tpl.id && r.tpl.id !== todayAlt1?.tpl.id && (r.tpl.cat === 'cardio' || r.tpl.id.includes('core') || r.tpl.cat === 'hybrid')) || rankedToday[2];
  const todayChoices = [todayPrimary, todayAlt1, todayAlt2].filter(Boolean);

  // Build human-readable rationale for each Today choice
  const yestMuscleNames = [...yestMuscles].map(m => MUSCLE_MAP[m]?.name || m);
  todayChoices.forEach((c, idx) => {
    const targetNames = c.mKeys.slice(0, 3).map(m => MUSCLE_MAP[m]?.name || m).join('、');
    if (c.hitNeglected && c.hitNeglected.length > 0 && c.neglectedPts >= 8) {
      c.reason = `「${c.hitNeglected.slice(0, 2).join('、')}」已超過 7 天未練且恢復度達 ${c.avgRec}%，系統優先推薦補齊長期缺口。`;
    } else if (yestMuscles.size > 0) {
      if (c.tpl.cat === 'cardio') {
        c.reason = `昨日（${yestLabel}）已練${yestMuscleNames.join('／')}，今日若想保留肌力恢復，可選低干擾有氧促進循環排酸。`;
      } else if (c.overlapRatio < 0.15) {
        c.reason = `昨日（${yestLabel}）已刺激${yestMuscleNames.join('／')}，今日切換至「${targetNames}」（恢復度 ${c.avgRec}%），避開疲勞肌群零衝突。`;
      } else {
        c.reason = `綜合昨日訓練與肌群恢復度（${c.avgRec}%），安排「${targetNames}」維持本週均衡刺激。`;
      }
    } else if (!isFreeform && todaySplitCode !== 'rest' && c.tSplit === todaySplitCode) {
      c.reason = `今日（${todayLabel}）週排程為「${SPLIT_DAY_MAP[todaySplitCode]?.label}」，目標肌群恢復度 ${c.avgRec}%，狀態極佳可直接開練。`;
    } else {
      c.reason = idx === 0
        ? `目前全身肌群恢復度高（${c.avgRec}%），優先推薦「${targetNames}」建立本週訓練動能。`
        : `備選方向：切換至「${targetNames}」（目標恢復度 ${c.avgRec}%），依今日體感自由挑選。`;
    }
  });

  // 4) Determine active Today plan (user-selected choice OR current non-empty queue OR todayPrimary)
  const chosenToday = todayChoices.find(c => c.tpl.id === selectedTodayTplId) || todayPrimary;
  const todayMuscles = new Set();
  if (selectedTodayTplId) {
    Object.keys(_tplMuscles(chosenToday.tpl)).forEach(m => todayMuscles.add(m));
  } else if (state.queue && state.queue.length > 0) {
    state.queue.forEach(q => { const ex = EX_MAP[q.id]; if (ex) todayMuscles.add(ex.muscle); });
  } else {
    Object.keys(_tplMuscles(chosenToday.tpl)).forEach(m => todayMuscles.add(m));
  }

  // 5) Project TOMORROW's recovery (+24h decay for yesterday, fresh fatigue for today's muscles)
  const tomRec = {};
  Object.keys(groupRec).forEach(m => {
    let r = Math.min(100, groupRec[m] + 28); // +24h natural recovery
    if (todayMuscles.has(m) && m !== 'cardio' && m !== 'core') r = Math.max(35, r - 48);
    else if (todayMuscles.has(m)) r = Math.max(70, r - 18);
    tomRec[m] = Math.round(r);
  });

  const rankedTom = scoreTemplates(todayMuscles, tomRec, tomSplitCode, [chosenToday.tpl.id]);
  const tomPrimary = rankedTom[0];
  const tomAlt = rankedTom.find(r => r.tpl.id !== tomPrimary.tpl.id && r.tSplit !== tomPrimary.tSplit) || rankedTom[1];
  const todayMuscleNames = [...todayMuscles].slice(0, 3).map(m => MUSCLE_MAP[m]?.name || m).join('／') || '主訓肌群';
  [tomPrimary, tomAlt].filter(Boolean).forEach((c, idx) => {
    const tNames = c.mKeys.slice(0, 3).map(m => MUSCLE_MAP[m]?.name || m).join('、');
    c.reason = idx === 0
      ? `預估完成今日「${chosenToday.tpl.name}」（${todayMuscleNames}）後，明日（${tomLabel}）銜接「${tNames}」最順暢，讓今日肌群完整修復 48 小時。`
      : `明日備選：若明日（${tomLabel}）想換節奏，可改練「${tNames}」（預估恢復度 ${c.avgRec}%）。`;
  });

  return {
    yestLabel, todayLabel, tomLabel, yestISO, todayISO, tomISO, tomIdx,
    yestTrained: yestLogs.length > 0,
    yestMuscleNames, yestExNames,
    neglectedBanner, neglectedList,
    todayChoices, chosenTodayId: chosenToday.tpl.id,
    tomPrimary, tomAlt
  };
}

// =========================================================================
// 15. PRE-WORKOUT 5-MIN DYNAMIC WARM-UP GENERATOR (INTERCONNECTED W/ QUEUE,
//     INJURY SHIELDS & 6-AXIS RADAR MOBILITY AXIS)
// =========================================================================
function hasWarmupToday() {
  const todayISO = formatDateISO(new Date());
  return (state.stretchLogs || []).some(s => s.date === todayISO && s.type === 'warmup');
}

function inferSplitCodeFromLogs(dayLogs) {
  const mCounts = {};
  (dayLogs || []).forEach(l => (l.items || []).forEach(it => {
    const ex = EX_MAP[it.id];
    const m = ex?.muscle || it.customMuscle || 'core';
    mCounts[m] = (mCounts[m] || 0) + (it.sets?.length || 1);
  }));
  const entries = Object.entries(mCounts).sort((a, b) => b[1] - a[1]);
  if (!entries.length) return 'full_body';
  const distinctStrength = entries.filter(([m]) => !['core', 'cardio'].includes(m)).map(([m]) => m);
  if (distinctStrength.length >= 3 || (distinctStrength.includes('legs') && distinctStrength.some(m => ['chest', 'back', 'shoulders'].includes(m)))) {
    return 'full_body';
  }
  const top = entries[0][0];
  if (top === 'cardio') return 'zone2';
  if (top === 'power') return 'power_strength';
  if (top === 'legs') return 'legs';
  if (top === 'chest' || top === 'shoulders') return (mCounts.back >= (mCounts.chest || 0) ? 'upper' : 'push');
  if (top === 'back') return (mCounts.chest >= (mCounts.back || 0) ? 'upper' : 'pull');
  if (top === 'arms') return 'shoulders_arms';
  return 'full_body';
}

function computeSmartWeekSchedule() {
  const split = state.weeklySplit || getDefaultWeeklySplit();
  const mon = getStartOfWeek(new Date());
  const todayISO = formatDateISO(new Date());
  const trainedCodesThisWeek = new Set();
  const days = WEEKDAY_LABELS.map((lbl, i) => {
    const d = new Date(mon); d.setDate(d.getDate() + i);
    const iso = formatDateISO(d);
    const dayLogs = (state.history || []).filter(h => h.date === iso);
    const trained = dayLogs.length > 0;
    const schedCode = split.days?.[i] || 'rest';
    const actualCode = trained ? inferSplitCodeFromLogs(dayLogs) : null;
    if (trained && actualCode) trainedCodesThisWeek.add(actualCode);
    const actualMuscles = trained
      ? Array.from(new Set(dayLogs.flatMap(l => l.muscles || []))).map(m => MUSCLE_MAP[m]?.name || m)
      : [];
    return {
      idx: i, lbl, shortLbl: lbl.slice(1), iso,
      isToday: iso === todayISO, isPast: iso < todayISO,
      trained, dayLogs, actualCode,
      actualMeta: actualCode ? (SPLIT_DAY_MAP[actualCode] || SPLIT_DAY_MAP.full) : null,
      actualMuscles,
      schedCode, sched: SPLIT_DAY_MAP[schedCode] || SPLIT_DAY_MAP.rest,
      smartCode: schedCode, smartMeta: SPLIT_DAY_MAP[schedCode] || SPLIT_DAY_MAP.rest,
      adapted: false, adaptReason: ''
    };
  });

  // Smart-adapt today & remaining days based on what was ACTUALLY trained earlier this week
  const coreCycle = ['push', 'pull', 'legs', 'cardio', 'upper', 'lower'];
  const plannedSoFar = new Set(trainedCodesThisWeek);
  let prevCode = null;
  days.forEach((d, i) => {
    if (d.trained) { prevCode = d.actualCode; return; }
    if (d.isPast) { prevCode = null; return; }
    if (d.schedCode === 'rest') { prevCode = null; return; }

    let pick = d.schedCode;
    let reason = '';
    const conflictWithPrev = prevCode && prevCode === pick && pick !== 'cardio';
    const alreadyDoneEarly = trainedCodesThisWeek.has(pick) && !plannedSoFar.has('legs') && pick !== 'cardio';

    if (conflictWithPrev || alreadyDoneEarly) {
      const nextBest = coreCycle.find(c => !plannedSoFar.has(c) && c !== prevCode && SPLIT_DAY_MAP[c])
        || coreCycle.find(c => c !== prevCode && SPLIT_DAY_MAP[c])
        || pick;
      if (nextBest !== pick) {
        reason = conflictWithPrev
          ? `前一日已練「${SPLIT_DAY_MAP[prevCode]?.short || prevCode}」，智慧錯開改排「${SPLIT_DAY_MAP[nextBest]?.short}」`
          : `本週已練過「${SPLIT_DAY_MAP[pick]?.short}」，智慧補齊「${SPLIT_DAY_MAP[nextBest]?.short}」`;
        pick = nextBest;
        d.adapted = true;
        d.adaptReason = reason;
      }
    }
    d.smartCode = pick;
    d.smartMeta = SPLIT_DAY_MAP[pick] || SPLIT_DAY_MAP.rest;
    plannedSoFar.add(pick);
    prevCode = pick;
  });

  const hasAnyAdapt = days.some(d => d.adapted);
  return { days, hasAnyAdapt };
}

function applySmartWeekSchedule() {
  const { days } = computeSmartWeekSchedule();
  if (!state.weeklySplit) state.weeklySplit = getDefaultWeeklySplit();
  const nextDays = days.map(d => (d.trained || d.isPast) ? d.schedCode : d.smartCode);
  state.weeklySplit = { presetId: 'custom', days: nextDays };
  savePersisted();
  return true;
}

function generateDynamicWarmup() {
  const shields = new Set(state.injuryShields || []);
  const muscles = new Set();
  (state.queue || []).forEach(q => { const ex = EX_MAP[q.id]; if (ex) muscles.add(ex.muscle); });
  let focus = '全身動態激活';
  if (muscles.size === 0) {
    const today = getTodaySplitInfo();
    (today.meta?.muscles || []).forEach(m => muscles.add(m));
  }
  const hasLower = muscles.has('legs') || muscles.has('power') || muscles.has('cardio');
  const hasPush = muscles.has('chest') || muscles.has('shoulders');
  const hasPull = muscles.has('back') || muscles.has('arms');

  let steps = [];
  if (hasLower && !hasPush && !hasPull) {
    focus = '下肢與心肺 5 分鐘動態激活';
    steps = [
      { name: '貓牛式脊椎流動', pose: 'st_cat_cow', eq: 'bodyweight', sec: 60, cue: '逐節活動胸椎與骨盆，吸氣開胸、呼氣拱背。' },
      { name: '世界最偉大伸展（左右交替）', pose: 'st_world_greatest', eq: 'bodyweight', sec: 60, cue: '大弓箭步展開髖屈肌並旋轉胸椎向天。' },
      { name: '跪姿弓箭步動態開髖', pose: 'st_hip_flexor', eq: 'bodyweight', sec: 60, cue: '夾臀微向前推，喚醒髂腰肌與骨盆穩定。' },
      { name: '徒手臀橋激活臀大肌', pose: 'glute_bridge', eq: 'bodyweight', sec: 60, cue: '腳跟發力頂髖 15 下，確保深蹲硬舉時臀肌率先啟動。' },
      shields.has('knee')
        ? { name: '屈膝比目魚肌與踝關節活動', pose: 'st_soleus_calf', eq: 'bodyweight', sec: 60, cue: '護膝模式：溫和活動足踝背屈角度，免跳躍。' }
        : { name: '徒手控制深蹲（慢下快起）', pose: 'air_squat', eq: 'bodyweight', sec: 60, cue: '全幅度 10–12 下潤滑膝髖關節並提升核心溫度。' }
    ];
  } else if (hasPush && !hasLower) {
    focus = '上肢推日肩胸 5 分鐘激活';
    steps = [
      { name: '貓牛式胸椎預熱', pose: 'st_cat_cow', eq: 'bodyweight', sec: 60, cue: '打開僵硬胸椎，避免推舉時腰椎代償。' },
      { name: '仰臥開書胸椎旋轉', pose: 'st_open_book', eq: 'bodyweight', sec: 60, cue: '左右各 6 次動態開展胸大肌與胸椎旋轉度。' },
      { name: '靠牆天使肩胛滑動', pose: 'st_wall_angel', eq: 'bodyweight', sec: 60, cue: 'W 至 Y 字慢速滑動，活化下斜方肌穩定肩峰。' },
      { name: '彈力帶水平拉開（活化後束）', pose: 'band_pull_apart', eq: 'band', sec: 60, cue: '輕阻力 15 下啟動旋轉肌袖與肩胛後收。' },
      shields.has('wrist')
        ? { name: '前臂屈肌溫和伸展', pose: 'st_wrist', eq: 'bodyweight', sec: 60, cue: '護腕模式：溫和活動腕關節屈伸角度。' }
        : { name: '跪姿伏地挺身熱身組', pose: 'bw_knee_pushup', eq: 'bodyweight', sec: 60, cue: '輕快 8–10 下預熱胸大肌、前束與三頭肌。' }
    ];
  } else if (hasPull && !hasLower) {
    focus = '上肢拉日背闊 5 分鐘激活';
    steps = [
      { name: '貓牛式脊椎流動', pose: 'st_cat_cow', eq: 'bodyweight', sec: 60, cue: '建立肩胛下沉與胸椎伸展控制感。' },
      { name: '穿針引線胸椎旋轉', pose: 'st_thread_needle', eq: 'bodyweight', sec: 60, cue: '鬆開中上背菱形肌與肩胛內側緊繃。' },
      { name: '靠牆天使肩胛啟動', pose: 'st_wall_angel', eq: 'bodyweight', sec: 60, cue: '強化肩胛上迴旋與下斜方肌神經募集。' },
      { name: '彈力帶水平拉開', pose: 'band_pull_apart', eq: 'band', sec: 60, cue: '15 下預熱後三角與中斜方，找回夾背體感。' },
      { name: '扶牆二頭與前臂動態延展', pose: 'st_wall_bicep', eq: 'bodyweight', sec: 60, cue: '輕柔拉長二頭肌腱與前臂屈肌，準備抓握負重。' }
    ];
  } else {
    focus = '全身混合體能 5 分鐘激活';
    steps = [
      { name: '貓牛式脊椎啟動', pose: 'st_cat_cow', eq: 'bodyweight', sec: 60, cue: '從頸椎到腰椎逐節喚醒神經控制。' },
      { name: '世界最偉大伸展', pose: 'st_world_greatest', eq: 'bodyweight', sec: 60, cue: '一次打開髖屈肌、膕繩肌與胸椎旋轉。' },
      { name: '靠牆天使肩胛激活', pose: 'st_wall_angel', eq: 'bodyweight', sec: 60, cue: '穩定肩關節與上背姿態。' },
      { name: '徒手臀橋啟動後側鏈', pose: 'glute_bridge', eq: 'bodyweight', sec: 60, cue: '12–15 下喚醒臀肌與核心骨盆鎖定。' },
      shields.has('knee') || shields.has('low_back')
        ? { name: '鳥狗式核心抗旋穩定', pose: 'bird_dog', eq: 'bodyweight', sec: 60, cue: '保護模式：無衝擊喚醒深層核心與背臀協同。' }
        : { name: '開合跳提升心率與體溫', pose: 'cardio_jumping_jacks', eq: 'bodyweight', sec: 60, cue: '輕快節奏提升心率至暖身區間，準備進入主訓。' }
    ];
  }
  const totalSec = steps.reduce((s, x) => s + x.sec, 0);
  return { focus, totalMin: Math.round(totalSec / 60), totalSec, steps, doneToday: hasWarmupToday() };
}

function completeDynamicWarmup(focusLabel) {
  const todayISO = formatDateISO(new Date());
  if (!Array.isArray(state.stretchLogs)) state.stretchLogs = [];
  if (!hasWarmupToday()) {
    state.stretchLogs.unshift({
      id: 'wu_' + Date.now(), date: todayISO, type: 'warmup',
      title: `課前 5 分鐘動態暖身（${focusLabel || '全身激活'}）`, minutes: 5
    });
    savePersisted();
  }
}

function startLivePoseAnim(containerId, poseKey, equip, color, animOpts) {
  if (state.poseAnimFrame) cancelAnimationFrame(state.poseAnimFrame);
  const motion = animOpts && animOpts.motion;
  const mirror = Boolean(animOpts && animOpts.mirror);
  const altContainerId = (animOpts && animOpts.altContainerId) || null;
  let viewMode = (animOpts && animOpts.viewMode) || (altContainerId && getPoseViewMeta(poseKey).hasAlt ? 'dual' : 'primary');
  const flowPose = poseKey === 'st_cat_cow' || poseKey === 'st_wall_angel' || poseKey === 'st_world_greatest';
  const style = motion === 'flow' || (motion !== 'hold' && flowPose) ? 'stretch_flow'
    : (motion === 'hold' || String(poseKey || '').startsWith('st_')) ? 'stretch'
    : /^plyo_|jump_squat|medball|kb_snatch|power_clean|hang_high_pull|push_press|burpee/i.test(poseKey) ? 'plyo'
    : /^cardio_|^spin_bike|^shuttle_run|^sled_/i.test(poseKey) ? 'cardio'
    : 'strength';
  const base = style === 'stretch_flow' ? 3600 : style === 'stretch' ? 4800 : style === 'plyo' ? 2200 : style === 'cardio' ? 1400 : 2800;
  const period = Math.round(base / 0.7);
  let lastTs = performance.now(), phaseAcc = 0, cycle = 0;
  let paused = false, manualT = null, forceDraw = true;

  function drawFrame(tVal, renderOpts) {
    const el = document.getElementById(containerId);
    if (!el) return false;
    const altEl = altContainerId ? document.getElementById(altContainerId) : null;
    if (viewMode === 'dual' && altEl && getPoseViewMeta(poseKey).hasAlt) {
      el.innerHTML = renderPoseSVG(poseKey, tVal, equip, color, renderOpts);
      altEl.innerHTML = renderPoseSVG(poseKey, tVal, equip, color, { ...renderOpts, useAltView: true });
    } else if (viewMode === 'alt' && getPoseViewMeta(poseKey).hasAlt) {
      el.innerHTML = renderPoseSVG(poseKey, tVal, equip, color, { ...renderOpts, useAltView: true });
    } else {
      el.innerHTML = renderPoseSVG(poseKey, tVal, equip, color, renderOpts);
    }
    return true;
  }

  function tick(now) {
    const el = document.getElementById(containerId);
    if (!el) { state.poseAnimFrame = null; return; }
    const dt = Math.min(80, now - lastTs);
    lastTs = now;
    if (!paused && manualT === null) {
      phaseAcc += dt;
      if (phaseAcc >= period) { phaseAcc %= period; cycle++; }
    }
    if (manualT !== null) {
      if (forceDraw) {
        const stretchPose = String(poseKey || '').startsWith('st_');
        const staticLabel = manualT <= 0.1 ? '起始預備姿勢' : (manualT >= 0.9 ? (stretchPose ? '終點停留' : '頂峰收縮姿勢') : '');
        drawFrame(manualT, { phaseLabel: staticLabel, mirror });
        forceDraw = false;
      }
    } else if (!paused || forceDraw) {
      const u = phaseAcc / period;
      const tempo = evalAnimTempo(u, style, cycle);
      drawFrame(tempo.t, {
        phaseLabel: tempo.label, fast: tempo.fast, breathPulse: tempo.breathPulse, uCycle: u, mirror
      });
      forceDraw = false;
    }
    state.poseAnimFrame = requestAnimationFrame(tick);
  }
  state.poseAnimFrame = requestAnimationFrame(tick);
  return {
    setPhase(val) { if (val === 'play') { manualT = null; paused = false; lastTs = performance.now(); } else { manualT = val; paused = true; } forceDraw = true; },
    setPaused(p) { paused = Boolean(p); if (!paused) lastTs = performance.now(); forceDraw = true; },
    setViewMode(m) { viewMode = m || 'primary'; forceDraw = true; }
  };
}


// =========================================================================
// FITLOGIC PRO 7.0 UI PART 1 (ZERO DEMO · ZERO RIR · ZERO EMOJI · 3 THEMES)
//  - Rich Athletic Hero Command Strip (Activity Ring + Today's Split + 7-Day Dots)
//  - Pixel-Aligned 5-Col (+ Delete) Pro Set Logger (iOS No-Zoom + Decimal Keypad)
//  - Inline Exercise Memory Cue Notes & Bodyweight ±Load Support
//  - Modals (Detail w/ Dual-View & Cue Note, Machine Photo Setup, Swap, Plates, Hevy, Stretch)
// =========================================================================

function getAnchorExercise() {
  if (state.queue.length > 0) return EX_MAP[state.queue[state.queue.length - 1].id];
  if (state.selectedAnchorId && EX_MAP[state.selectedAnchorId]) return EX_MAP[state.selectedAnchorId];
  return null;
}

// Plan A: Default to the last machine actually used for this exercise (within active gym if set); otherwise generic (null).
function resolveDefaultVariantId(exId) {
  const activeGym = state.activeGym || '';
  const hasExplicit = Object.prototype.hasOwnProperty.call(state.lastVariantByEx || {}, exId);
  if (hasExplicit) {
    const saved = state.lastVariantByEx[exId];
    if (!saved) return null; // User explicitly used generic last time
    const vObj = getVariantObj(exId, saved);
    if (!vObj) return null;
    if (activeGym && vObj.gym && vObj.gym !== activeGym) return null;
    return vObj.id;
  }
  // Fallback to most recent history log for this exercise (respecting Plan A cross-gym guard)
  for (let i = 0; i < (state.history || []).length; i++) {
    const log = state.history[i];
    if (activeGym && log.gym && log.gym !== activeGym) continue;
    const found = (log.items || []).find(it => it.id === exId);
    if (found) {
      if (!found.variantId) return null;
      const vObj = getVariantObj(exId, found.variantId);
      if (!vObj) return null;
      if (activeGym && vObj.gym && vObj.gym !== activeGym) return null;
      return vObj.id;
    }
  }
  return null;
}

function createQueueEntry(ex, explicitVariantId = undefined) {
  const variantId = explicitVariantId !== undefined
    ? explicitVariantId
    : resolveDefaultVariantId(ex.id);
  const weightUnit = getPreferredUnit(ex.id, variantId);
  const stats = getExerciseHistoryStats(ex.id, variantId);
  const isCardio = isCardioEx(ex);
  const repUnit = isCardio ? '分' : (stats.lastSets[0]?.unit || ex.unit || '下');
  const meso = getMesocyclePhase();
  const activeGoal = getActiveGoalMeta();

  let sets;
  if (stats.lastSets && stats.lastSets.length > 0) {
    sets = stats.lastSets.map(s => ({
      weight: Number(s.weight) || 0,
      reps: Number(s.reps) || ex.defaultReps,
      zone: isCardio ? (Number(s.zone) || ex.defaultZone || 2) : undefined,
      type: s.type || 'N',
      done: false
    }));
    if (!isCardio && meso.isDeload && sets.length > 2) {
      const warms = sets.filter(s => s.type === 'W').slice(0, 1);
      const works = sets.filter(s => s.type !== 'W');
      sets = [...warms, ...works.slice(0, Math.max(2, Math.round(works.length * 0.6)))];
    }
  } else if (isCardio) {
    const count = Math.max(1, ex.defaultSets || 1);
    const baseMin = ex.defaultReps || 20;
    const adjMin = Math.max(5, Math.round(baseMin * Math.max(0.75, Math.min(1.35, activeGoal.cardioBias || 1))));
    sets = Array.from({ length: count }, () => ({
      weight: 0,
      reps: adjMin,
      zone: ex.defaultZone || 2,
      type: 'N',
      done: false
    }));
  } else {
    const goalSets = Math.max(2, Math.min(6, Math.round((ex.defaultSets || 3) * (activeGoal.setsMult || 1))));
    const count = meso.isDeload ? Math.max(2, Math.round(goalSets * 0.65)) : goalSets;
    const [gMin, gMax] = getTargetRepRange(ex.id);
    const initReps = ex.unit === '秒' ? ex.defaultReps : Math.round((gMin + gMax) / 2);
    sets = Array.from({ length: count }, (_, i) => {
      const isW = ex.defaultWeight > 0 && count >= 4 && i === 0;
      return {
        weight: isW ? Math.max(2, Math.round(ex.defaultWeight * 0.8)) : ex.defaultWeight,
        reps: initReps,
        type: isW ? 'W' : 'N',
        done: false
      };
    });
  }

  return { id: ex.id, variantId: variantId || null, weightUnit, unit: repUnit, supersetNext: false, sets };
}

function toggleInjuryShield(shieldId) {
  const idx = state.injuryShields.indexOf(shieldId);
  if (idx >= 0) {
    state.injuryShields.splice(idx, 1);
    showToast(`已關閉「${INJURY_MAP[shieldId]?.name}」保護`);
  } else {
    state.injuryShields.push(shieldId);
    showToast(`已啟用「${INJURY_MAP[shieldId]?.name}」：相關高負荷動作將自動鎖定`, 'success');
  }
  savePersisted();
  render();
}

function applyProgressionSuggestion(qIdx) {
  const item = state.queue[qIdx]; if (!item) return;
  const prog = getProgressionRecommendation(item.id, item.variantId);
  if (!prog) return;
  let updated = 0;
  item.sets.forEach(s => {
    if (s.type === 'W' || s.done) return;
    if (prog.suggestedWeightKg !== null) s.weight = prog.suggestedWeightKg;
    if (prog.suggestedReps) s.reps = prog.suggestedReps;
    updated++;
  });
  showToast(`已套用漸進建議至 ${updated} 個未完成正式組`, 'success');
  render();
}

function applyActiveGym(gymName) {
  state.activeGym = gymName || '';
  let seeded = 0;
  if (state.activeGym && getGymPreset(state.activeGym)) {
    seeded = seedGymPresetProfiles(state.activeGym, true);
    state.gymOnlyFilter = true;
  } else if (!state.activeGym) {
    state.gymOnlyFilter = false;
  }
  let switched = 0;
  if (state.activeGym) {
    state.queue.forEach((item) => {
      const curObj = getVariantObj(item.id, item.variantId);
      const isCrossGym = Boolean(curObj && curObj.gym && curObj.gym !== state.activeGym);
      if (isCrossGym) {
        const nextVarId = resolveDefaultVariantId(item.id);
        item.variantId = nextVarId;
        item.weightUnit = getPreferredUnit(item.id, nextVarId);
        const anyDone = item.sets.some(s => s.done);
        const stats = getExerciseHistoryStats(item.id, nextVarId);
        if (!anyDone && stats.lastSets.length > 0) {
          item.sets = stats.lastSets.map(s => ({ weight: Number(s.weight) || 0, reps: Number(s.reps) || EX_MAP[item.id].defaultReps, type: s.type || 'N', done: false }));
        }
        switched++;
      }
    });
  }
  savePersisted();
  const extra = [seeded ? `載入 ${seeded} 台分店器械` : '', switched ? `重置 ${switched} 項跨分店器械為通用` : ''].filter(Boolean).join('、');
  showToast(state.activeGym ? `已切換所在場館：${state.activeGym}${extra ? `（${extra}）` : ''}` : '已切換為自動場館模式（顯示全部動作）', 'success');
  render();
}

function addToQueue(exId, force = false, explicitVariantId = undefined) {
  const ex = EX_MAP[exId]; if (!ex) return;
  if (state.queue.some(q => q.id === exId)) { showToast(`「${ex.name}」已在目前課表中`); return; }
  if (!force) {
    const conflict = checkWholeSessionConflict(state.queue, ex, getAnchorExercise());
    if (conflict) { openForbiddenWarningModal(ex, conflict); return; }
  }
  const entry = createQueueEntry(ex, explicitVariantId);
  state.queue.push(entry);
  state.selectedAnchorId = ex.id;
  if (!state.workoutStartTs && state.sessionDate === formatDateISO(new Date())) state.workoutStartTs = Date.now();
  const stats = getExerciseHistoryStats(ex.id, entry.variantId);
  showToast(stats.lastDate ? `已加入「${ex.name}」並帶入上次（${stats.lastDate}）數據` : `已加入「${ex.name}」`, 'success');
  render();
}

function removeFromQueue(idx) {
  const rem = state.queue.splice(idx, 1)[0];
  state.openSetTypePicker = null;
  if (idx > 0 && state.queue[idx - 1]) state.queue[idx - 1].supersetNext = false;
  if (rem) showToast(`已移除「${EX_MAP[rem.id]?.name}」`);
  render();
}
function moveQueueItem(idx, dir) {
  const t = idx + dir; if (t < 0 || t >= state.queue.length) return;
  const tmp = state.queue[idx]; state.queue[idx] = state.queue[t]; state.queue[t] = tmp;
  state.openSetTypePicker = null;
  state.queue.forEach(q => { q.supersetNext = false; });
  render();
}
function toggleSupersetWithNext(qIdx) {
  if (qIdx < 0 || qIdx >= state.queue.length - 1) return;
  state.queue[qIdx].supersetNext = !state.queue[qIdx].supersetNext;
  showToast(state.queue[qIdx].supersetNext ? '已串聯為超級組 (Superset)' : '已解除超級組連結', 'success');
  render();
}
function applyAutoOptimizeOrder() {
  state.queue = optimizeQueueOrder(state.queue).map(q => ({ ...q, supersetNext: false }));
  state.openSetTypePicker = null;
  showToast('已依生物力學順序自動重排（大複合 → 機械／單邊 → 孤立 → 核心）', 'success');
  render();
}
function swapQueueItem(qIdx, newExId) {
  const newEx = EX_MAP[newExId];
  if (!newEx || !state.queue[qIdx]) return;
  const oldName = EX_MAP[state.queue[qIdx].id]?.name || '';
  state.queue[qIdx] = createQueueEntry(newEx);
  showToast(`已將「${oldName}」安全替換為「${newEx.name}」`, 'success');
  render();
}
function addSetRow(qIdx) {
  const item = state.queue[qIdx]; if (!item) return;
  const ex = EX_MAP[item.id];
  const last = item.sets[item.sets.length - 1] || { weight: ex?.defaultWeight || 0, reps: ex?.defaultReps || 10, zone: ex?.defaultZone || 2, type: 'N' };
  item.sets.push({ weight: last.weight, reps: last.reps, zone: isCardioEx(ex) ? (last.zone || ex.defaultZone || 2) : undefined, type: 'N', done: false });
  render();
}
const SET_TYPE_OPTIONS = [
  { id: 'N', badge: '1', name: '正式組', short: '計入有效組與升重', color: '#2563eb' },
  { id: 'W', badge: 'W', name: '熱身組', short: '不計有效組與升重', color: '#d97706' },
  { id: 'D', badge: 'D', name: '遞減組', short: '降重續做 · 計有效', color: '#db2777' },
  { id: 'F', badge: 'F', name: '力竭組', short: '做到力竭 · 計有效', color: '#e11d48' }
];
function removeSetRow(qIdx, sIdx) {
  const item = state.queue[qIdx];
  if (!item || item.sets.length <= 1) { showToast('每個動作至少需保留 1 組', 'error'); return; }
  item.sets.splice(sIdx, 1);
  state.openSetTypePicker = null;
  render();
}
function toggleSetTypePicker(qIdx, sIdx) {
  const key = `${qIdx}:${sIdx}`;
  state.openSetTypePicker = state.openSetTypePicker === key ? null : key;
  render();
}
function setSetType(qIdx, sIdx, nextType) {
  const s = state.queue[qIdx]?.sets?.[sIdx]; if (!s) return;
  const valid = ['N', 'W', 'D', 'F'].includes(nextType) ? nextType : 'N';
  s.type = valid;
  state.openSetTypePicker = null;
  saveWorkoutDraft();
  const meta = SET_TYPE_OPTIONS.find(o => o.id === valid);
  if (meta) showToast(`已設為${meta.name}（${meta.short}）`, 'default');
  render();
}
function cycleSetType(qIdx, sIdx) {
  const s = state.queue[qIdx]?.sets?.[sIdx]; if (!s) return;
  const order = ['N', 'W', 'D', 'F'];
  const next = order[(order.indexOf(s.type || 'N') + 1) % order.length];
  setSetType(qIdx, sIdx, next);
}
function toggleSetDone(qIdx, sIdx) {
  const item = state.queue[qIdx];
  const s = item?.sets?.[sIdx]; if (!s) return;
  const ex = EX_MAP[item.id];
  s.done = !s.done;
  if (s.done) {
    if (!state.workoutStartTs && state.sessionDate === formatDateISO(new Date())) state.workoutStartTs = Date.now();
    // 1) Live PR Breakthrough Detection
    let hitLivePR = false;
    if (ex && !isCardioEx(ex) && item.unit !== '秒' && isEffectiveSet(s)) {
      const loadKg = getEffectiveSetLoadKg(ex, s);
      if (loadKg > 0 && (Number(s.reps) || 0) > 0) {
        const e1rm = calcEpley1RM(loadKg, s.reps);
        const histStats = getExerciseHistoryStats(ex.id, item.variantId);
        const prevSessionMax = item.sets.reduce((mx, st, idx) => {
          if (idx === sIdx || !st.done || !isEffectiveSet(st)) return mx;
          const l2 = getEffectiveSetLoadKg(ex, st);
          return l2 > 0 ? Math.max(mx, calcEpley1RM(l2, st.reps)) : mx;
        }, 0);
        if (histStats.best1RM > 0 && e1rm > Math.max(histStats.best1RM, prevSessionMax)) {
          hitLivePR = true;
          const u = item.weightUnit || 'kg';
          playCountdownBeep(true);
          showToast(`新個人紀錄 PR！${ex.name} ${fmtWeight(loadKg, u)}${u} × ${s.reps}（估算 1RM ${fmtWeight(e1rm, u)}${u}）`, 'success');
        }
      }
    }
    if (!hitLivePR) playBeep(523, 100);
    // 2) Smart Superset Flow: defer rest timer on Superset A, prompt immediate transition to B
    const nextItem = item.supersetNext ? state.queue[qIdx + 1] : null;
    if (nextItem) {
      const nextName = EX_MAP[nextItem.id]?.name || '下一動作';
      if (!hitLivePR) showToast(`超級組 A 完成！立即銜接：${nextName}（完成 B 後再休息）`, 'default');
    } else if (state.autoRestOnCheck && state.sessionDate === formatDateISO(new Date())) {
      startRestTimer(state.restTotalSec || 90);
    }
    // Auto-collapse once all working sets of this exercise are completed (including the last exercise)
    const workSets = item.sets.filter(st => st.type !== 'W');
    const allDone = workSets.length > 0 ? workSets.every(st => st.done) : item.sets.every(st => st.done);
    if (allDone) {
      item.collapsed = true;
    }
  }
  render();
}
function toggleExerciseRepUnit(qIdx) {
  const item = state.queue[qIdx]; if (!item) return;
  item.unit = item.unit === '秒' ? '下' : '秒'; render();
}
function toggleExerciseWeightUnit(qIdx, newUnit) {
  const item = state.queue[qIdx]; if (!item) return;
  item.weightUnit = newUnit;
  state.exerciseUnits[item.id] = newUnit;
  const v = getVariantObj(item.id, item.variantId);
  if (v) v.unit = newUnit;
  savePersisted(); render();
}
function switchQueueVariant(qIdx, newVariantId) {
  const item = state.queue[qIdx]; if (!item) return;
  const ex = EX_MAP[item.id]; if (!ex) return;
  const vId = newVariantId || null;
  item.variantId = vId;
  state.lastVariantByEx[item.id] = vId || '';
  const vObj = getVariantObj(item.id, vId);
  item.weightUnit = getPreferredUnit(item.id, vId);

  const anyDone = item.sets.some(s => s.done);
  const stats = getExerciseHistoryStats(item.id, vId);
  if (!anyDone && stats.lastSets.length > 0) {
    item.sets = stats.lastSets.map(s => ({ weight: Number(s.weight) || 0, reps: Number(s.reps) || ex.defaultReps, type: s.type || 'N', done: false }));
  }
  savePersisted();
  showToast(vObj ? `已切換至「${vObj.brand} (${vObj.unit})」並同步該器械紀錄` : '已切換為標準通用紀錄', 'success');
  render();
}
function updateSetWeightCascade(qIdx, sIdx, rawDisplayVal, silent = false) {
  const item = state.queue[qIdx]; if (!item || !item.sets[sIdx]) return;
  const ex = EX_MAP[item.id];
  const allowNeg = isBodyweightLoadEx(ex);
  const newKg = inputToKg(rawDisplayVal, item.weightUnit, allowNeg);
  item.sets[sIdx].weight = newKg;
  let cascaded = 0;
  if (item.sets[sIdx].type !== 'W') {
    for (let i = sIdx + 1; i < item.sets.length; i++) {
      if (!item.sets[i].done && item.sets[i].type !== 'W') { item.sets[i].weight = newKg; cascaded++; }
    }
  }
  if (cascaded > 0 && !silent) showToast(`已同步套用 ${fmtWeight(newKg, item.weightUnit)} ${item.weightUnit} 至後續 ${cascaded} 個未完成組`);
  saveWorkoutDraft();
  syncQueueNumberInputs(qIdx);
}
function syncQueueNumberInputs(qIdx) {
  const item = state.queue[qIdx]; if (!item) return;
  const u = item.weightUnit || 'kg';
  item.sets.forEach((st, sIdx) => {
    document.querySelectorAll(`[data-set-weight="${qIdx}:${sIdx}"]`).forEach(inp => {
      if (document.activeElement === inp) return;
      inp.value = fmtWeight(st.weight, u);
    });
    document.querySelectorAll(`[data-set-reps="${qIdx}:${sIdx}"]`).forEach(inp => {
      if (document.activeElement === inp) return;
      inp.value = st.reps;
    });
  });
  const liveVolEl = document.getElementById('hero-live-vol');
  if (liveVolEl) {
    const liveVolKg = state.queue.reduce((sum, q) => {
      const ex2 = EX_MAP[q.id];
      return sum + q.sets.reduce((s2, st) => s2 + (st.reps || 0) * getEffectiveSetLoadKg(ex2, st), 0);
    }, 0);
    liveVolEl.textContent = fmtVolume(liveVolKg);
  }
}
function toggleFavorite(exId) {
  const idx = state.favorites.indexOf(exId);
  if (idx >= 0) { state.favorites.splice(idx, 1); showToast('已取消收藏'); }
  else { state.favorites.push(exId); showToast('已加入常用收藏', 'success'); }
  savePersisted(); render();
}

function loadTemplate(tplId) {
  const tpl = WORKOUT_TEMPLATES.find(t => t.id === tplId); if (!tpl) return;
  if (tpl.goal && GOAL_MAP[tpl.goal]) setTrainingGoal(tpl.goal);
  const gymName = state.activeGym || '';
  if (gymName && getGymPreset(gymName)) seedGymPresetProfiles(gymName, true);
  const adapted = adaptTemplateForGym(tpl, gymName);
  const filtered = adapted.ids.map(id => EX_MAP[id]).filter(ex => ex && !checkInjuryConflict(ex));
  const skipped = adapted.ids.length - filtered.length;
  state.queue = filtered.map(ex => createQueueEntry(ex));
  if (state.sessionDate === formatDateISO(new Date())) state.workoutStartTs = Date.now();
  const gymMsg = adapted.adaptedCount > 0 ? `，已依「${adapted.gymShort}」器械替換 ${adapted.adaptedCount} 項` : (gymName ? `（已套用 ${adapted.gymShort} 器械）` : '');
  showToast(`已載入「${tpl.name}」（${filtered.length} 項動作${gymMsg}${skipped ? `，略過 ${skipped} 項傷痛鎖定` : ''}）`, 'success');
  render();
}

function loadTodaySplitWorkout() {
  const today = getTodaySplitInfo();
  if (today.dayCode === 'rest') {
    state.tab = 'stretch';
    showToast('今日排定為休息恢復日，為你開啟放鬆拉筋中心', 'success');
    render();
    return;
  }
  const gymName = state.activeGym || '';
  if (gymName && getGymPreset(gymName)) seedGymPresetProfiles(gymName, true);
  const targetMuscles = today.meta.muscles || [];
  const prevMatch = state.history.find(h => h.muscles && targetMuscles.some(m => h.muscles.includes(m)));
  if (prevMatch && prevMatch.items?.length) {
    const used = new Set();
    const resolvedItems = [];
    let replaced = 0;
    prevMatch.items.forEach(it => {
      const ex = EX_MAP[it.id];
      if (!ex || checkInjuryConflict(ex)) return;
      if (!gymName || isExerciseAvailableAtGym(ex, gymName)) {
        if (!used.has(ex.id)) { used.add(ex.id); resolvedItems.push({ ex, variantId: gymName ? undefined : (it.variantId || undefined) }); }
      } else {
        const subId = findGymSubstitute(ex.id, gymName, used);
        if (subId && EX_MAP[subId] && !used.has(subId)) {
          used.add(subId); resolvedItems.push({ ex: EX_MAP[subId], variantId: undefined }); replaced++;
        }
      }
    });
    if (resolvedItems.length >= 2) {
      state.queue = resolvedItems.map(r => createQueueEntry(r.ex, r.variantId));
      state.sessionDate = formatDateISO(new Date());
      state.workoutStartTs = Date.now();
      const preset = getGymPreset(gymName);
      showToast(`已載入上次同分化課表（${prevMatch.date} · ${resolvedItems.length} 項${replaced ? `，依${preset?.shortName || gymName}替換 ${replaced} 項` : ''}）`, 'success');
      render();
      return;
    }
  }
  if (today.meta.tplId) {
    loadTemplate(today.meta.tplId);
  }
}

function startBackfillMode(dateISO) {
  state.sessionDate = dateISO || daysAgoISO(1);
  state.sessionDurationOverride = '45';
  state.sessionStretchedBackfill = false;
  state.workoutStartTs = null;
  state.tab = 'train';
  showToast(`已切換補錄模式（日期：${state.sessionDate}）`, 'success');
  render();
}

function finishWorkout() {
  if (state.queue.length === 0) { showToast('請先加入至少 1 個動作', 'error'); return; }
  const todayISO = formatDateISO(new Date());
  const targetDate = state.sessionDate || todayISO;
  const isBackfill = targetDate !== todayISO;
  const beforePRs = computeAllPRs();

  const items = state.queue.map(q => {
    const vObj = getVariantObj(q.id, q.variantId);
    const ex = EX_MAP[q.id];
    const isCardio = isCardioEx(ex);
    const allowNeg = isBodyweightLoadEx(ex);
    if (!isCardio) state.lastVariantByEx[q.id] = q.variantId || '';
    return {
      id: q.id,
      variantId: q.variantId || null,
      variantLabel: vObj ? `${vObj.brand} · ${vObj.gym}` : '',
      weightUnit: q.weightUnit || 'kg',
      sets: q.sets.map(s => ({
        weight: isCardio ? 0 : (allowNeg ? (Number(s.weight) || 0) : Math.max(0, Number(s.weight) || 0)),
        reps: Math.max(1, Number(s.reps) || 1),
        unit: isCardio ? '分' : q.unit,
        zone: isCardio ? (Number(s.zone) || ex?.defaultZone || 2) : undefined,
        type: s.type || 'N',
        done: true
      }))
    };
  });

  const newPRs = [];
  items.forEach(it => {
    const ex = EX_MAP[it.id];
    if (isCardioEx(ex)) return;
    const key = it.variantId ? `${it.id}__${it.variantId}` : it.id;
    const prevBest = beforePRs[key]?.est1RM || 0;
    let bestHere = 0, bestSet = null;
    it.sets.forEach(s => {
      const loadKg = getEffectiveSetLoadKg(ex, s);
      if (loadKg > 0 && s.unit !== '秒' && s.unit !== '分') {
        const e1 = calcEpley1RM(loadKg, s.reps);
        if (e1 > bestHere) { bestHere = e1; bestSet = { ...s, loadKg }; }
      }
    });
    if (bestHere > prevBest && bestSet) {
      newPRs.push({ name: (ex?.name || it.id) + (it.variantLabel ? ` (${it.variantLabel})` : ''), weight: bestSet.loadKg, reps: bestSet.reps, est1RM: bestHere, unit: it.weightUnit });
    }
  });

  const cardioSumMin = items.reduce((sum, it) => isCardioEx(EX_MAP[it.id]) ? sum + it.sets.reduce((s2, x) => s2 + (Number(x.reps) || 0), 0) : sum, 0);
  const strengthSetsCnt = items.reduce((sum, it) => !isCardioEx(EX_MAP[it.id]) ? sum + it.sets.length : sum, 0);
  const estDur = Math.max(15, Math.round(cardioSumMin + strengthSetsCnt * 2.5));
  const durMin = isBackfill
    ? Math.max(5, parseInt(state.sessionDurationOverride || String(estDur), 10) || estDur)
    : (state.workoutElapsedSec > 120 ? Math.round(state.workoutElapsedSec / 60) : estDur);

  const completedAt = isBackfill ? parseLocalISO(targetDate).getTime() : Date.now();
  const logSummary = summarizeLogItems(items);
  const titleMuscles = (logSummary.muscles || []).slice(0, 2).map(mid => MUSCLE_MAP[mid]?.name || mid).join('＋');
  const log = {
    id: 'w_' + Date.now(),
    source: isBackfill ? 'backfill' : 'live',
    title: titleMuscles ? `${titleMuscles} 訓練` : 'FitLogic 訓練',
    gym: state.activeGym || '',
    date: targetDate,
    completedAt,
    durationMin: durMin,
    feel: state.sessionFeel || 'moderate',
    note: state.sessionNote.trim(),
    stretched: isBackfill ? Boolean(state.sessionStretchedBackfill) : false,
    stretchMins: isBackfill && state.sessionStretchedBackfill ? 10 : 0,
    items,
    ...logSummary
  };

  state.history.unshift(log);
  if (isBackfill && state.sessionStretchedBackfill) {
    state.stretchLogs.unshift({ id: 'sl_' + Date.now(), date: targetDate, title: '補錄：練後伸展', minutes: 10 });
  }
  state.queue = [];
  state.openSetTypePicker = null;
  clearWorkoutDraft();
  state.sessionNote = '';
  state.sessionDate = todayISO;
  state.workoutStartTs = null;
  state.workoutElapsedSec = 0;
  state.restRunning = false;
  state.restRemainSec = 0;
  state.trainFocusMode = 'catalog';
  savePersisted();

  if (isBackfill) {
    closeModal(); state.tab = 'summary';
    showToast(`已成功補錄 ${targetDate} 的訓練紀錄`, 'success'); render();
  } else {
    openPostWorkoutStretchModal(log, newPRs); render();
  }
}

// =========================================================================
// MODALS: MACHINE SETUP (W/ PHOTO), SWAP, PLATES, DETAIL (W/ CUE NOTE), HEVY
// =========================================================================
function openMachineSetupModal(qIdxOrExId, editVariantId = null, fromStudio = false) {
  const isQueue = typeof qIdxOrExId === 'number';
  const item = isQueue ? state.queue[qIdxOrExId] : null;
  const exId = isQueue ? item?.id : qIdxOrExId;
  const ex = EX_MAP[exId]; if (!ex) return;
  const existing = editVariantId ? getVariantObj(ex.id, editVariantId) : null;
  const allSaved = getVariantsForExercise(ex.id);
  let tempPhoto = existing?.photo || '';

  openModal(`
    <div class="bg-[var(--card)] border border-[var(--border)] rounded-2xl max-w-lg w-full max-h-[92vh] overflow-y-auto shadow-2xl fade-in">
      <div class="sticky top-0 z-10 bg-[var(--card)]/95 backdrop-blur border-b border-[var(--border)] px-5 py-4 flex items-center justify-between gap-2">
        <div>
          <div class="text-xs font-bold uppercase tracking-wider" style="color:var(--accent)">MACHINE &amp; SEAT SETUP</div>
          <h2 class="text-base font-bold mt-0.5">${escapeHtml(ex.name)} — 場館器械與椅高調校</h2>
        </div>
        <button id="ms-close" class="p-1.5 rounded-lg hover:bg-[var(--secondary)] text-[var(--muted-foreground)]">${ic('x', 'w-4 h-4')}</button>
      </div>
      <div class="p-5 space-y-4">
        <div class="p-3 rounded-xl bg-[var(--background)] border border-[var(--border)] text-xs text-[var(--muted-foreground)] leading-relaxed">
          不同場館機械槓桿阻力、滑輪比與單位各異。建立獨立檔案後，切換場館即自動對應單位、插銷照片與該機台專屬 PR 曲線。
        </div>
        <div class="space-y-3 text-xs">
          <div class="grid grid-cols-2 gap-2.5">
            <label class="space-y-1"><span class="font-semibold text-[var(--muted-foreground)]">場館／分店名稱 *</span><input id="ms-gym" type="text" value="${escapeHtml(existing?.gym || state.activeGym || '')}" placeholder="例：公司附近分店" class="w-full px-2.5 py-2 rounded-lg bg-[var(--background)] border border-[var(--border)]" /></label>
            <label class="space-y-1"><span class="font-semibold text-[var(--muted-foreground)]">器械品牌／型號 *</span><input id="ms-brand" type="text" value="${escapeHtml(existing?.brand || '')}" placeholder="例：Technogym 針式" class="w-full px-2.5 py-2 rounded-lg bg-[var(--background)] border border-[var(--border)]" /></label>
          </div>
          <div class="grid grid-cols-2 gap-2.5">
            <label class="space-y-1"><span class="font-semibold text-[var(--muted-foreground)]">此機台標示單位</span>
              <select id="ms-unit" class="w-full px-2.5 py-2 rounded-lg bg-[var(--background)] border border-[var(--border)] font-mono font-bold">
                <option value="kg" ${(existing?.unit || item?.weightUnit || 'kg') === 'kg' ? 'selected' : ''}>kg（公斤）</option>
                <option value="lbs" ${(existing?.unit || item?.weightUnit) === 'lbs' ? 'selected' : ''}>lbs（磅）</option>
              </select>
            </label>
            <label class="space-y-1"><span class="font-semibold text-[var(--muted-foreground)]">機台編號貼紙（選填）</span><input id="ms-sticker" type="text" value="${escapeHtml(existing?.sticker || '')}" placeholder="例：A-12 / HS-04" class="w-full px-2.5 py-2 rounded-lg bg-[var(--background)] border border-[var(--border)] font-mono" /></label>
          </div>
          <div class="grid grid-cols-2 gap-2.5">
            <label class="space-y-1"><span class="font-semibold text-[var(--muted-foreground)]">座椅高度（椅高）</span><input id="ms-seat" type="text" value="${escapeHtml(existing?.seat || '')}" placeholder="例：第 4 格" class="w-full px-2.5 py-2 rounded-lg bg-[var(--background)] border border-[var(--border)]" /></label>
            <label class="space-y-1"><span class="font-semibold text-[var(--muted-foreground)]">靠背／胸墊／腿墊</span><input id="ms-back" type="text" value="${escapeHtml(existing?.back || '')}" placeholder="例：第 2 格" class="w-full px-2.5 py-2 rounded-lg bg-[var(--background)] border border-[var(--border)]" /></label>
          </div>
          <div class="grid grid-cols-2 gap-2.5">
            <label class="space-y-1"><span class="font-semibold text-[var(--muted-foreground)]">滑輪高度／踏板腳位</span><input id="ms-pulley" type="text" value="${escapeHtml(existing?.pulley || '')}" placeholder="例：第 5 孔／偏下" class="w-full px-2.5 py-2 rounded-lg bg-[var(--background)] border border-[var(--border)]" /></label>
            <label class="space-y-1"><span class="font-semibold text-[var(--muted-foreground)]">握把／配件</span><input id="ms-grip" type="text" value="${escapeHtml(existing?.grip || '')}" placeholder="例：對握內把 / MAG 把" class="w-full px-2.5 py-2 rounded-lg bg-[var(--background)] border border-[var(--border)]" /></label>
          </div>

          <div class="p-3 rounded-xl bg-[var(--background)] border border-[var(--border)] flex items-center justify-between gap-3">
            <div class="flex items-center gap-2.5 min-w-0">
              <div id="ms-photo-preview" class="w-12 h-12 rounded-lg bg-[var(--card)] border border-[var(--border)] flex items-center justify-center overflow-hidden shrink-0">
                ${tempPhoto ? `<img src="${tempPhoto}" alt="調校照片" class="w-full h-full object-cover" />` : `<span class="text-[var(--muted-foreground)]">${ic('camera', 'w-5 h-5')}</span>`}
              </div>
              <div class="min-w-0">
                <div class="font-bold">椅高／插銷孔位實拍縮圖</div>
                <div class="text-[var(--muted-foreground)]">自動壓縮本機儲存，現場一眼對照</div>
              </div>
            </div>
            <div class="flex items-center gap-1.5 shrink-0">
              <label class="btn-ghost px-2.5 py-1.5 rounded-lg font-semibold cursor-pointer flex items-center gap-1">${ic('camera', 'w-3.5 h-3.5')}上傳<input id="ms-photo-input" type="file" accept="image/*" class="hidden" /></label>
              ${tempPhoto ? `<button id="ms-photo-clear" class="p-1.5 rounded-lg text-[var(--muted-foreground)] hover:text-[#e11d48]">${ic('trash', 'w-3.5 h-3.5')}</button>` : ''}
            </div>
          </div>

          <label class="block space-y-1"><span class="font-semibold text-[var(--muted-foreground)]">備註（如空架重量、阻力手感）</span><input id="ms-note" type="text" value="${escapeHtml(existing?.note || '')}" placeholder="例：空架起跳 15 lbs、雙側獨立軌道" class="w-full px-2.5 py-2 rounded-lg bg-[var(--background)] border border-[var(--border)]" /></label>
        </div>

        <div class="flex items-center justify-between gap-2 pt-2 border-t border-[var(--border)]">
          ${existing ? `<button id="ms-delete" class="px-3 py-2 rounded-xl border border-[#e11d48]/40 text-[#e11d48] text-xs font-semibold">刪除此檔案</button>` : '<div></div>'}
          <div class="flex items-center gap-2">
            <button id="ms-cancel" class="btn-ghost px-3.5 py-2 rounded-xl text-xs font-semibold">取消</button>
            <button id="ms-save" class="px-4 py-2 rounded-xl text-white text-xs sm:text-sm font-semibold" style="background:var(--accent)">${existing ? '更新檔案' : '儲存並套用'}</button>
          </div>
        </div>

        ${allSaved.length > 0 ? `
          <div class="pt-3 border-t border-[var(--border)] space-y-2">
            <div class="text-xs font-bold text-[var(--muted-foreground)]">已儲存於「${escapeHtml(ex.name)}」的器械（${allSaved.length}）</div>
            <div class="space-y-1.5">${allSaved.map(v => `
              <div class="p-2.5 rounded-xl bg-[var(--background)] border border-[var(--border)] flex items-center justify-between gap-2 text-xs">
                <div class="flex items-center gap-2 min-w-0">
                  ${v.photo ? `<img src="${v.photo}" alt="縮圖" class="w-8 h-8 rounded object-cover shrink-0 border border-[var(--border)]" />` : ''}
                  <div class="min-w-0"><div class="font-bold truncate">${escapeHtml(v.brand)} · ${escapeHtml(v.gym)} <span class="font-mono" style="color:var(--accent)">(${v.unit})</span></div><div class="text-[var(--muted-foreground)] truncate">${escapeHtml(formatVariantSpecs(v) || '未填寫格數')}</div></div>
                </div>
                <button data-edit-v="${v.id}" class="btn-ghost px-2.5 py-1 rounded-lg font-semibold shrink-0">編輯</button>
              </div>`).join('')}
            </div>
          </div>
        ` : ''}
      </div>
    </div>
  `);

  document.getElementById('ms-close').onclick = closeModal;
  document.getElementById('ms-cancel').onclick = closeModal;
  document.getElementById('ms-photo-input').onchange = async (e) => {
    const f = e.target.files?.[0]; if (!f) return;
    try {
      tempPhoto = await compressImageToDataURL(f, 260);
      const pv = document.getElementById('ms-photo-preview');
      if (pv) pv.innerHTML = `<img src="${tempPhoto}" alt="調校照片" class="w-full h-full object-cover" />`;
      showToast('已壓縮並載入椅高照片縮圖', 'success');
    } catch { showToast('照片讀取失敗', 'error'); }
  };
  const pClr = document.getElementById('ms-photo-clear');
  if (pClr) pClr.onclick = () => { tempPhoto = ''; const pv = document.getElementById('ms-photo-preview'); if (pv) pv.innerHTML = ic('camera', 'w-5 h-5'); };

  document.querySelectorAll('[data-edit-v]').forEach(b => b.onclick = () => openMachineSetupModal(qIdxOrExId, b.dataset.editV, fromStudio));
  const delBtn = document.getElementById('ms-delete');
  if (delBtn && existing) {
    delBtn.onclick = () => {
      state.machineProfiles[ex.id] = (state.machineProfiles[ex.id] || []).filter(v => v.id !== existing.id);
      if (item && item.variantId === existing.id) item.variantId = null;
      savePersisted(); closeModal(); showToast('已刪除器械設定檔'); render();
    };
  }
  document.getElementById('ms-save').onclick = () => {
    const gym = document.getElementById('ms-gym').value.trim() || '常用場館';
    const brand = document.getElementById('ms-brand').value.trim();
    if (!brand) { showToast('請輸入器械品牌或型號', 'error'); return; }
    const obj = {
      id: existing ? existing.id : 'mp_' + Date.now(),
      gym, brand,
      unit: document.getElementById('ms-unit').value,
      sticker: document.getElementById('ms-sticker').value.trim(),
      seat: document.getElementById('ms-seat').value.trim(),
      back: document.getElementById('ms-back').value.trim(),
      pulley: document.getElementById('ms-pulley').value.trim(),
      grip: document.getElementById('ms-grip').value.trim(),
      note: document.getElementById('ms-note').value.trim(),
      photo: tempPhoto,
      ...(existing?.presetMachineId ? { presetMachineId: existing.presetMachineId } : {}),
      ...(existing?.isPreset ? { isPreset: true } : {})
    };
    if (!state.machineProfiles[ex.id]) state.machineProfiles[ex.id] = [];
    if (existing) { const idx = state.machineProfiles[ex.id].findIndex(v => v.id === existing.id); if (idx >= 0) state.machineProfiles[ex.id][idx] = obj; }
    else state.machineProfiles[ex.id].push(obj);
    state.lastVariantByEx[ex.id] = obj.id;
    if (item) { item.variantId = obj.id; item.weightUnit = obj.unit; }
    savePersisted(); closeModal();
    showToast(`已儲存「${obj.brand} · ${obj.gym}」調校檔案`, 'success'); render();
  };
}

function openSwapExerciseModal(qIdx) {
  const item = state.queue[qIdx]; if (!item) return;
  const ex = EX_MAP[item.id]; if (!ex) return;
  const alts = getSwapAlternatives(state.queue, qIdx);
  const gymPreset = getGymPreset(state.activeGym);
  openModal(`
    <div class="bg-[var(--card)] border border-[var(--border)] rounded-2xl max-w-lg w-full max-h-[88vh] overflow-y-auto shadow-2xl fade-in">
      <div class="sticky top-0 z-10 bg-[var(--card)]/95 backdrop-blur border-b border-[var(--border)] px-5 py-4 flex items-center justify-between gap-2">
        <div><div class="text-xs font-bold uppercase tracking-wider" style="color:var(--accent)">SAFE EXERCISE SWAP${state.activeGym ? ` · ${escapeHtml(gymPreset?.shortName || state.activeGym)}` : ''}</div><h2 class="text-base font-bold mt-0.5">安全替換「${escapeHtml(ex.name)}」</h2></div>
        <button id="sw-close" class="p-1.5 rounded-lg hover:bg-[var(--secondary)] text-[var(--muted-foreground)]">${ic('x', 'w-4 h-4')}</button>
      </div>
      <div class="p-5 space-y-3">
        <p class="text-xs text-[var(--muted-foreground)]">${state.activeGym ? `已依「<strong>${escapeHtml(state.activeGym)}</strong>」器械清單、課表衝突與傷痛保護，優先推薦該分店可用的同部位替代動作：` : '已自動過濾目前課表衝突與已開啟之傷痛保護，優先推薦免等原器材之同部位替代動作：'}</p>
        ${alts.length === 0 ? `<div class="p-4 text-center text-xs text-[var(--muted-foreground)]">目前無其他無衝突之同部位動作可替換。</div>` : `
          <div class="space-y-2">
            ${alts.map(({ ex: alt, diffEquip, gymMachineLabel }) => {
              const eq = EQUIP_MAP[alt.equipment], mc = MUSCLE_MAP[alt.muscle].color;
              return `
                <div class="p-3 rounded-xl bg-[var(--background)] border border-[var(--border)] flex items-center gap-3">
                  <div class="w-16 h-12 rounded-lg bg-[var(--card)] border border-[var(--border)] shrink-0 overflow-hidden">${renderItemThumbHTML(alt.id, alt.pose, 0.72, alt.equipment, mc)}</div>
                  <div class="min-w-0 flex-1">
                    <div class="text-xs sm:text-sm font-bold truncate">${escapeHtml(alt.name)}</div>
                    ${gymMachineLabel ? `<div class="text-[11px] font-semibold truncate mt-0.5" style="color:var(--accent)">${ic('building', 'w-3 h-3')} ${escapeHtml(gymMachineLabel)}</div>` : ''}
                    <div class="flex items-center gap-1.5 flex-wrap mt-0.5 text-xs">
                      <span class="px-1.5 py-0.5 rounded font-semibold" style="background:color-mix(in srgb, ${eq.color} 14%, transparent); color:${eq.color}">${eq.name}</span>
                      <span class="text-[var(--muted-foreground)] truncate">${escapeHtml((alt.primaryMuscles || [])[0] || '')}</span>
                      ${diffEquip ? `<span class="text-[#059669] font-semibold">免等原器材</span>` : ''}
                    </div>
                  </div>
                  <button data-do-swap="${alt.id}" class="px-3 py-1.5 rounded-lg text-white text-xs font-semibold shrink-0" style="background:var(--accent)">替換</button>
                </div>`;
            }).join('')}
          </div>
        `}
      </div>
    </div>
  `);
  document.getElementById('sw-close').onclick = closeModal;
  document.querySelectorAll('[data-do-swap]').forEach(b => b.onclick = () => { closeModal(); swapQueueItem(qIdx, b.dataset.doSwap); });
}

function openBarbellPlateModal(qIdx) {
  const item = state.queue[qIdx]; if (!item) return;
  const ex = EX_MAP[item.id]; if (!ex) return;
  const u = item.weightUnit || 'kg';
  const topKg = Math.max(0, ...item.sets.filter(s => s.type !== 'W').map(s => s.weight || 0));
  let curDisp = fmtWeight(topKg || ex.defaultWeight || 40, u);

  function renderCalc() {
    const res = calcBarbellPlates(curDisp, u);
    const wPreview = buildWarmupSets(inputToKg(curDisp, u), u);
    openModal(`
      <div class="bg-[var(--card)] border border-[var(--border)] rounded-2xl max-w-md w-full overflow-hidden shadow-2xl fade-in">
        <div class="px-5 py-4 border-b border-[var(--border)] flex items-center justify-between gap-2">
          <div><div class="text-xs font-bold uppercase tracking-wider text-[#0284c7]">BARBELL UTILITY</div><h2 class="text-base font-bold mt-0.5">${escapeHtml(ex.name)} — 配片與熱身</h2></div>
          <button id="bp-close" class="p-1.5 rounded-lg hover:bg-[var(--secondary)] text-[var(--muted-foreground)]">${ic('x', 'w-4 h-4')}</button>
        </div>
        <div class="p-5 space-y-4">
          <div class="flex items-center justify-between gap-3">
            <label class="text-xs font-bold text-[var(--muted-foreground)]">目標總重量（含奧槓 ${res.bar}${u}）</label>
            <div class="flex items-center gap-1.5"><input id="bp-weight" type="number" inputmode="decimal" min="0" max="500" step="${u === 'lbs' ? 5 : 2.5}" value="${curDisp}" class="w-24 px-2.5 py-1.5 rounded-lg bg-[var(--background)] border border-[var(--border)] font-mono font-bold text-right" /><span class="text-xs font-mono font-bold">${u}</span></div>
          </div>
          <div class="p-3.5 rounded-xl bg-[var(--background)] border border-[var(--border)] space-y-2">
            <div class="text-xs font-bold flex items-center justify-between"><span>單邊裝片清單（每側）</span><span class="font-mono text-[#0284c7]">實裝 ${res.achieved}${u}</span></div>
            ${res.underBar ? `<div class="text-xs text-[var(--muted-foreground)]">低於標準奧槓空桿（${res.bar}${u}）。</div>`
              : res.perSide.length === 0 ? `<div class="text-xs text-[var(--muted-foreground)]">僅空槓（${res.bar}${u}），兩側免裝槓片。</div>`
              : `<div class="flex flex-wrap gap-1.5">${res.perSide.map(p => `<span class="px-2.5 py-1 rounded-lg font-mono text-xs font-bold text-white" style="background:#0284c7">${p.weight}${u} × ${p.count}</span>`).join('')}</div>`}
          </div>
          <div class="p-3.5 rounded-xl bg-[var(--background)] border border-[var(--border)] space-y-2.5">
            <div class="text-xs font-bold flex items-center gap-1.5 text-[#d97706]">${ic('flame', 'w-3.5 h-3.5')}建議漸進熱身組（依目標 ${curDisp}${u}）</div>
            <div class="grid grid-cols-3 gap-1.5 text-center font-mono text-xs">
              ${wPreview.map((w, i) => `<div class="p-2 rounded-lg bg-[var(--card)] border border-[var(--border)]"><div class="text-[var(--muted-foreground)]">W${i + 1}</div><div class="font-bold mt-0.5">${fmtWeight(w.weight, u)}${u} × ${w.reps}</div></div>`).join('')}
            </div>
            <button id="bp-insert-warm" class="w-full py-2 rounded-xl text-white text-xs font-semibold flex items-center justify-center gap-1.5" style="background:#d97706">${ic('flame', 'w-3.5 h-3.5')}一鍵插入以上 3 組熱身至日誌</button>
          </div>
        </div>
      </div>
    `);
    document.getElementById('bp-close').onclick = closeModal;
    document.getElementById('bp-weight').onchange = (e) => { curDisp = Math.max(0, Number(e.target.value) || 0); renderCalc(); };
    document.getElementById('bp-insert-warm').onclick = () => {
      const targetKg = inputToKg(curDisp, u);
      item.sets = [...buildWarmupSets(targetKg, u), ...item.sets.filter(s => s.type !== 'W')];
      closeModal(); showToast(`已插入 3 組漸進熱身組（目標 ${curDisp}${u}）`, 'success'); render();
    };
  }
  renderCalc();
}

window.startLivePoseAnim = startLivePoseAnim;
window.renderDualPoseStageHTML = renderDualPoseStageHTML;
function renderDualPoseStageHTML(prefix, poseKey, heightCls = 'h-36 sm:h-48', extraRightHtml = '') {
  const vm = getPoseViewMeta(poseKey);
  if (!vm.hasAlt) {
    return `
      <div class="flex items-center justify-between gap-2 text-xs text-[var(--muted-foreground)] mb-1.5">
        <span class="font-semibold shrink-0">${escapeHtml(vm.primaryLabel)}</span>
        ${extraRightHtml}
      </div>
      <div id="${prefix}-box" class="w-full ${heightCls} max-w-sm mx-auto"></div>`;
  }
  const short1 = vm.primaryLabel.replace(/視角$/, '').slice(0, 6);
  const short2 = vm.altLabel.replace(/視角$/, '').slice(0, 6);
  return `
    <div class="flex flex-wrap items-center justify-between gap-1.5 text-xs mb-2">
      <div class="inline-flex p-0.5 rounded-lg bg-[var(--background)] border border-[var(--border)] text-[11px] font-semibold">
        <button data-vmode-${prefix}="dual" class="px-2 py-0.5 rounded-md text-white transition-all" style="background:var(--accent)">雙視角</button>
        <button data-vmode-${prefix}="primary" class="px-2 py-0.5 rounded-md text-[var(--muted-foreground)] transition-all">${escapeHtml(short1)}</button>
        <button data-vmode-${prefix}="alt" class="px-2 py-0.5 rounded-md text-[var(--muted-foreground)] transition-all">${escapeHtml(short2)}</button>
      </div>
      ${extraRightHtml}
    </div>
    <div id="${prefix}-grid" class="grid grid-cols-2 gap-2">
      <div id="${prefix}-pane-1" class="rounded-xl bg-[var(--card)]/70 border border-[var(--border)]/70 p-1.5 flex flex-col">
        <div id="${prefix}-lbl-1" class="text-[10px] font-bold text-center text-[var(--muted-foreground)] mb-1 truncate">${escapeHtml(vm.primaryLabel)}</div>
        <div id="${prefix}-box" class="w-full aspect-[11/7]"></div>
      </div>
      <div id="${prefix}-pane-2" class="rounded-xl bg-[var(--card)]/70 border border-[var(--border)]/70 p-1.5 flex flex-col">
        <div id="${prefix}-lbl-2" class="text-[10px] font-bold text-center text-[var(--muted-foreground)] mb-1 truncate">${escapeHtml(vm.altLabel)}</div>
        <div id="${prefix}-alt-box" class="w-full aspect-[11/7]"></div>
      </div>
    </div>`;
}

function bindPoseViewSwitcher(prefix, poseKey, animCtrl) {
  const vm = getPoseViewMeta(poseKey);
  if (!vm.hasAlt || !animCtrl) return;
  const btns = document.querySelectorAll(`[data-vmode-${prefix}]`);
  btns.forEach(btn => {
    btn.onclick = () => {
      const mode = btn.getAttribute(`data-vmode-${prefix}`);
      btns.forEach(b => {
        b.style.background = '';
        b.className = 'px-2 py-0.5 rounded-md text-[var(--muted-foreground)] transition-all';
      });
      btn.className = 'px-2 py-0.5 rounded-md text-white transition-all';
      btn.style.background = 'var(--accent)';
      const grid = document.getElementById(`${prefix}-grid`);
      const pane2 = document.getElementById(`${prefix}-pane-2`);
      const lbl1 = document.getElementById(`${prefix}-lbl-1`);
      if (mode === 'dual') {
        if (grid) grid.className = 'grid grid-cols-2 gap-2';
        if (pane2) pane2.classList.remove('hidden');
        if (lbl1) lbl1.textContent = vm.primaryLabel;
      } else {
        if (grid) grid.className = 'grid grid-cols-1 max-w-sm mx-auto';
        if (pane2) pane2.classList.add('hidden');
        if (lbl1) lbl1.textContent = mode === 'alt' ? vm.altLabel : vm.primaryLabel;
      }
      animCtrl.setViewMode(mode);
    };
  });
}

function openExerciseDetailModal(exId) {
  const ex = EX_MAP[exId]; if (!ex) return;
  const m = MUSCLE_MAP[ex.muscle] || MUSCLE_MAP.core, eq = EQUIP_MAP[ex.equipment] || EQUIP_MAP.bodyweight;
  const primaryList = Array.isArray(ex.primaryMuscles) && ex.primaryMuscles.length ? ex.primaryMuscles : [m.name];
  const secondaryList = Array.isArray(ex.secondaryMuscles) ? ex.secondaryMuscles : [];
  const guideObj = ex.guide || { setup: '維持核心穩定與關節自然對位。', concentric: '穩定發力至頂峰收縮停留 1 秒。', eccentric: '控制 2–3 秒慢放回起始位置。' };
  const mistakesList = Array.isArray(ex.mistakes) && ex.mistakes.length ? ex.mistakes : ['避免重量過重導致身體代償借力。', '維持穩定呼吸節奏切勿憋氣過久。'];
  const queueIds = state.queue.map(q => q.id), inQueue = queueIds.includes(ex.id);
  const isFav = state.favorites.includes(ex.id);
  const conflict = checkWholeSessionConflict(state.queue, ex, getAnchorExercise());
  const caution = !conflict ? checkSessionCaution(state.queue, ex) : null;
  const vId = resolveDefaultVariantId(ex.id);
  const stats = getExerciseHistoryStats(ex.id, vId);
  const prog = getProgressionRecommendation(ex.id, vId);
  const prefUnit = getPreferredUnit(ex.id, vId);
  const savedVars = getVariantsForExercise(ex.id);
  const cueNote = getExerciseNote(ex.id);
  const primaryZones = mapMuscleNamesToZones(primaryList);
  const secondaryZones = mapMuscleNamesToZones(secondaryList).filter(z => !primaryZones.includes(z));
  const viewMeta = getPoseViewMeta(ex.pose);
  const showDevPose = /[?&]dev=1\b/.test(location.search || '');
  const isCustomNoMedia = Boolean(ex.isCustom || !getMediaEntry(ex.id));
  let focusedZone = null;

  openModal(`
    <div class="bg-[var(--card)] border border-[var(--border)] rounded-2xl max-w-4xl w-full max-h-[93vh] flex flex-col overflow-hidden shadow-2xl fade-in">
      <!-- Sticky Compact Header -->
      <div class="shrink-0 bg-[var(--card)] border-b border-[var(--border)] px-4 sm:px-5 py-3 flex items-start justify-between gap-2.5">
        <div class="min-w-0">
          <div class="flex items-center gap-1.5 flex-wrap">
            <span class="px-2 py-0.5 rounded-md text-xs font-bold text-white" style="background:${m.color}">${m.name}</span>
            <span class="px-2 py-0.5 rounded-md text-xs font-semibold" style="background:color-mix(in srgb, ${eq.color} 14%, transparent); color:${eq.color}">${eq.name}</span>
            <span class="px-2 py-0.5 rounded-md text-xs border border-[var(--border)] text-[var(--muted-foreground)]">${ex.type === 'compound' ? '複合' : ex.type === 'power' ? '爆發' : ex.type === 'cardio' ? '心肺' : '孤立'} · ${escapeHtml(ex.difficulty || '自訂')}</span>
            ${ex.isCustom ? `<span class="px-2 py-0.5 rounded-md text-xs font-bold text-[#4f46e5]" style="background:color-mix(in srgb, #4f46e5 14%, transparent)">自訂</span>` : ''}
            ${stats.bestSet ? `<span class="px-2 py-0.5 rounded-md text-xs font-bold font-mono flex items-center gap-1" style="background:color-mix(in srgb, #d97706 14%, transparent); color:#d97706">${ic('trophy', 'w-3 h-3')}PR ${fmtWeight(stats.bestSet.effectiveLoadKg || stats.bestSet.weight, prefUnit)}${prefUnit}×${stats.bestSet.reps}</span>` : ''}
          </div>
          <h2 class="text-base sm:text-xl font-bold mt-1 tracking-tight leading-snug">${escapeHtml(ex.name)} <span class="text-xs sm:text-sm font-normal text-[var(--muted-foreground)]">${escapeHtml(ex.en)}</span></h2>
        </div>
        <div class="flex items-center gap-1 shrink-0">
          <button id="modal-fav-btn" class="p-2 rounded-xl border border-[var(--border)] hover:bg-[var(--secondary)] ${isFav ? 'text-[#d97706]' : 'text-[var(--muted-foreground)]'}">${ic('star', 'w-4 h-4', isFav ? 'currentColor' : 'none')}</button>
          <button id="modal-close-btn" class="p-2 rounded-xl hover:bg-[var(--secondary)] text-[var(--muted-foreground)]">${ic('x', 'w-4 h-4')}</button>
        </div>
      </div>

      <!-- Trainee-First Scroll Body -->
      <div class="flex-1 overflow-y-auto p-3.5 sm:p-5 space-y-4">
        ${conflict ? `
          <div class="p-3 rounded-xl border border-[#e11d48]/50 text-xs sm:text-sm flex items-start gap-2.5" style="background:color-mix(in srgb, #e11d48 8%, var(--card))">
            <span class="text-[#e11d48] mt-0.5 shrink-0">${ic('ban', 'w-4 h-4')}</span>
            <div><div class="font-bold text-[#e11d48]">${escapeHtml(conflict.title)}</div><p class="mt-0.5">${escapeHtml(conflict.reason)}</p></div>
          </div>
        ` : caution ? `
          <div class="p-3 rounded-xl border border-[#d97706]/50 text-xs flex items-center gap-2" style="background:color-mix(in srgb, #d97706 8%, var(--card))">
            <span class="text-[#d97706] shrink-0">${ic('alert', 'w-4 h-4')}</span><span class="font-semibold text-[#b45309]">${escapeHtml(caution)}</span>
          </div>
        ` : ''}

        ${isCustomNoMedia ? `
          <!-- Custom / Hevy-Imported Exercise Notice (No Media, No Generic Guide/Mistakes; Keep Anatomy & Pairings!) -->
          <section class="rounded-2xl border border-[var(--border)] bg-[var(--background)] p-4 flex items-start gap-3">
            <div class="w-10 h-10 rounded-xl shrink-0 flex items-center justify-center" style="background:color-mix(in srgb, ${m.color} 14%, var(--card)); color:${m.color}">${ic('dumbbell', 'w-5 h-5')}</div>
            <div class="min-w-0 space-y-1">
              <div class="text-xs sm:text-sm font-bold">自訂／匯入動作（沒有示範圖例）</div>
              <p class="text-xs text-[var(--muted-foreground)] leading-relaxed">由於這是自訂或從外部匯入的動作，沒有內建示範圖例、動作提示與常見錯誤；下方仍完整標示目標肌群解剖圖與建議配搭動作。</p>
            </div>
          </section>
        ` : `
          <!-- 1. Hero Motion Stage (Immediately Visible First!) -->
          <section class="rounded-2xl border border-[var(--border)] pose-stage p-3 sm:p-4">
            ${renderMediaOrPoseStageHTML('live-pose', ex.id, ex.pose, getMediaEntry(ex.id) ? 'h-52 sm:h-64' : (viewMeta.hasAlt ? 'h-36 sm:h-48' : 'h-44 sm:h-52'), `<span class="font-mono text-[11px] text-[var(--muted-foreground)] truncate flex items-center gap-1">${ic('wind', 'w-3 h-3 text-[#059669]')}${escapeHtml(ex.breathing || '離心吸氣 · 用力呼氣')}</span>`)}
            ${showDevPose ? `
              <div class="mt-2 text-[10px]">
                <button id="toggle-pose-debug" class="text-[var(--muted-foreground)] hover:text-[var(--foreground)] font-mono">[DEV] 顯示 Pose 參數</button>
                <div id="pose-debug-panel" class="hidden mt-1 p-2 rounded bg-[var(--background)] border border-[var(--border)] font-mono text-[9px] leading-tight max-h-32 overflow-y-auto"></div>
              </div>
            ` : ''}
            <div class="grid grid-cols-3 gap-1.5 mt-2.5 pt-2.5 border-t border-[var(--border)]">
              <button data-phase="play" class="pose-phase-btn py-1.5 px-1 rounded-lg text-xs font-semibold text-white flex items-center justify-center gap-1 truncate" style="background:var(--accent)">${ic('pause', 'w-3 h-3')}暫停</button>
              <button data-phase="0" class="pose-phase-btn py-1.5 px-1 rounded-lg text-xs font-semibold bg-[var(--secondary)] text-[var(--secondary-foreground)] text-center truncate">1. 起始</button>
              <button data-phase="1" class="pose-phase-btn py-1.5 px-1 rounded-lg text-xs font-semibold bg-[var(--secondary)] text-[var(--secondary-foreground)] text-center truncate">2. 頂峰</button>
            </div>
          </section>

          <!-- 2. Core Execution Cues (Directly Under Animation for Instant Reference!) -->
          <section class="space-y-2">
            <div class="flex items-center justify-between gap-2">
              <h3 class="text-xs sm:text-sm font-bold flex items-center gap-1.5">${ic('target', 'w-4 h-4 text-[var(--accent)]')}動作要點（3 步驟）</h3>
              <span class="text-[11px] text-[var(--muted-foreground)]">點上方 1.起始 / 2.頂峰 可對照</span>
            </div>
            <div class="grid md:grid-cols-3 gap-2.5">
              ${[
                { idx: 0, title: '1. 起始位置', color: '#0284c7', text: guideObj.setup || '' },
                { idx: 1, title: '2. 用力發力（向心）', color: '#e11d48', text: guideObj.concentric || '' },
                { idx: 2, title: '3. 放鬆還原（離心）', color: '#059669', text: guideObj.eccentric || '' }
              ].map(g => `
                <div id="guide-card-${g.idx}" class="p-3 rounded-xl border border-[var(--border)] bg-[var(--background)] space-y-1 transition-all" style="border-top: 3px solid ${g.color}">
                  <div class="text-xs font-bold" style="color:${g.color}">${g.title}</div>
                  <p class="text-xs sm:text-sm leading-relaxed">${escapeHtml(g.text)}</p>
                </div>`).join('')}
            </div>
          </section>

          <!-- 3. Common Mistakes & Fixes (Right After Cues!) -->
          <section class="p-3.5 sm:p-4 rounded-xl border border-[#e11d48]/35 space-y-2" style="background:color-mix(in srgb, #e11d48 5%, var(--background))">
            <div class="text-xs sm:text-sm font-bold text-[#e11d48] flex items-center gap-1.5">${ic('alert', 'w-4 h-4')}常見錯誤與修正（必讀 ${mistakesList.length} 點）</div>
            <ol class="space-y-1.5 text-xs sm:text-sm leading-relaxed">
              ${mistakesList.map((mk, idx) => `<li class="flex gap-2"><span class="w-5 h-5 rounded-full text-white text-xs font-bold flex items-center justify-center shrink-0 mt-0.5" style="background:#e11d48">${idx + 1}</span><span>${escapeHtml(mk)}</span></li>`).join('')}
            </ol>
          </section>
        `}

        <!-- 4. Target Muscle Anatomy Map -->
        <section class="rounded-2xl border border-[var(--border)] bg-[var(--background)] p-3.5 sm:p-4 space-y-3">
          <div class="flex flex-wrap items-center justify-between gap-2 text-xs">
            <span class="font-bold">目標肌群解剖標示（點選點亮）</span>
            <span id="zone-focus-label" class="font-medium text-[var(--muted-foreground)]">自動標示前後分布</span>
          </div>
          <div class="flex flex-wrap gap-1.5">
            ${primaryList.map(pm => {
              const z = mapMuscleNamesToZones([pm])[0] || '';
              return `<button data-hl-zone="${z}" data-hl-name="${escapeHtml(pm)}" class="px-2.5 py-1 rounded-lg text-xs font-bold transition-transform hover:scale-105 cursor-pointer" style="background:color-mix(in srgb, #f43f5e 16%, transparent); color:#e11d48">${escapeHtml(pm)}</button>`;
            }).join('')}
            ${secondaryList.map(sm => {
              const z = mapMuscleNamesToZones([sm])[0] || '';
              return `<button data-hl-zone="${z}" data-hl-name="${escapeHtml(sm)}" class="px-2.5 py-1 rounded-lg text-xs font-semibold transition-transform hover:scale-105 cursor-pointer" style="background:color-mix(in srgb, #f59e0b 16%, transparent); color:#b45309">${escapeHtml(sm)}</button>`;
            }).join('')}
          </div>
          <div id="detail-body-map" class="rounded-xl bg-[var(--card)] border border-[var(--border)] p-2 max-w-md mx-auto">${renderAnatomicalBodyMap(primaryZones, secondaryZones, focusedZone, true)}</div>
          <div class="flex items-center justify-center gap-4 text-xs text-[var(--muted-foreground)]">
            <span class="flex items-center gap-1.5"><span class="w-2.5 h-2.5 rounded-full" style="background:#f43f5e"></span>主要發力</span>
            <span class="flex items-center gap-1.5"><span class="w-2.5 h-2.5 rounded-full" style="background:#f59e0b"></span>次要協同</span>
          </div>
        </section>

        <!-- 5. Personal Cue Note, Progression & Saved Machine Setups -->
        <section class="p-3.5 sm:p-4 rounded-2xl border border-[var(--border)] bg-[var(--background)] space-y-3">
          <div class="text-xs font-bold text-[var(--muted-foreground)] uppercase tracking-wider">我的紀錄、備忘口訣與場館器械</div>
          ${ex.energySystem ? `
            <div class="px-3 py-2 rounded-xl text-xs font-semibold flex items-center gap-2 text-[#0891b2]" style="background:color-mix(in srgb, #06b6d4 10%, var(--card)); border:1px solid color-mix(in srgb, #06b6d4 28%, transparent)">
              ${ic('activity', 'w-3.5 h-3.5 shrink-0')}<span>能量系統：${escapeHtml(ex.energySystem)}</span>
            </div>
          ` : ''}
          ${prog ? `
            <div class="p-3 rounded-xl border flex flex-wrap items-center justify-between gap-2 text-xs" style="border-color:color-mix(in srgb, ${prog.color} 40%, var(--border)); background:color-mix(in srgb, ${prog.color} 7%, var(--card))">
              <div class="flex items-center gap-2"><span style="color:${prog.color}">${ic('trendingUp', 'w-4 h-4')}</span><div><span class="font-bold" style="color:${prog.color}">${escapeHtml(prog.badge)}</span><span class="text-[var(--muted-foreground)] ml-1.5">${escapeHtml(prog.detail)}</span></div></div>
              <span class="font-mono text-[var(--muted-foreground)]">目標 ${prog.repRange[0]}–${prog.repRange[1]}${ex.unit}</span>
            </div>
          ` : ''}
          <div class="space-y-1.5">
            <div class="flex items-center justify-between gap-2 text-xs">
              <span class="font-bold flex items-center gap-1.5" style="color:var(--accent)">${ic('bookmark', 'w-3.5 h-3.5')}個人備忘口訣（常駐顯示於日誌）</span>
              <button id="modal-save-cue" class="px-2.5 py-1 rounded-lg text-white text-xs font-semibold" style="background:var(--accent)">儲存口訣</button>
            </div>
            <input id="modal-cue-input" type="text" value="${escapeHtml(cueNote)}" placeholder="例：手肘內收 45°、底端停頓 1 秒、肩胛下沉鎖定..." class="w-full px-3 py-2 rounded-lg bg-[var(--card)] border border-[var(--border)] text-xs" />
          </div>
          ${savedVars.length > 0 ? `
            <div class="space-y-1.5 pt-1 border-t border-[var(--border)]/60">
              <div class="text-xs font-bold flex items-center gap-1.5">${ic('sliders', 'w-3.5 h-3.5')}已儲存場館機型與調校（${savedVars.length}）</div>
              <div class="grid sm:grid-cols-2 gap-2">${savedVars.map(v => `
                <div class="p-2 rounded-lg bg-[var(--card)] border border-[var(--border)] text-xs flex items-center gap-2">
                  ${v.photo ? `<img src="${v.photo}" alt="調校" class="w-9 h-9 rounded object-cover shrink-0 border border-[var(--border)]" />` : ''}
                  <div class="min-w-0">
                    <div class="font-bold truncate">${escapeHtml(v.brand)} · ${escapeHtml(v.gym)} <span class="font-mono" style="color:var(--accent)">(${v.unit})</span></div>
                    <div class="text-[var(--muted-foreground)] mt-0.5 truncate">${escapeHtml(formatVariantSpecs(v) || '未填寫格數')}</div>
                  </div>
                </div>`).join('')}
              </div>
            </div>
          ` : ''}
        </section>

        <!-- 6. Concept Pairings -->
        <section class="grid sm:grid-cols-3 gap-2.5 text-xs">
          ${[
            { title: '拮抗肌超級組', color: '#0284c7', ids: ex.concepts?.antagonist || [] },
            { title: '周圍穩定護關節', color: '#059669', ids: ex.concepts?.surrounding || [] },
            { title: '同肌群多角度', color: '#4f46e5', ids: ex.concepts?.multiAngle || [] }
          ].map(col => `
            <div class="p-3 rounded-xl bg-[var(--background)] border border-[var(--border)] space-y-2">
              <div class="font-bold" style="color:${col.color}">${col.title}</div>
              <div class="flex flex-wrap gap-1.5">${col.ids.map(id => EX_MAP[id]).filter(Boolean).map(cx => `<button data-quick-pair="${cx.id}" class="px-2 py-1 rounded-lg bg-[var(--card)] border border-[var(--border)] text-xs font-medium transition-colors">+ ${escapeHtml(cx.name)}</button>`).join('') || '<span class="text-[var(--muted-foreground)]">無</span>'}</div>
            </div>`).join('')}
        </section>
      </div>

      <!-- Sticky Bottom Action Bar (Always 1-Tap Accessible!) -->
      <div class="shrink-0 bg-[var(--card)] border-t border-[var(--border)] px-4 sm:px-5 py-3 flex items-center justify-between gap-2">
        <button id="modal-set-anchor" class="btn-ghost px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold">設為參考基準</button>
        <div class="flex items-center gap-2">
          ${inQueue ? `<span class="px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold text-[#059669] flex items-center gap-1" style="background:color-mix(in srgb, #059669 12%, transparent)">${ic('check', 'w-4 h-4')}已在課表中</span>`
            : conflict ? `<button id="modal-force-add" class="px-4 py-2 rounded-xl border border-[#e11d48] text-[#e11d48] text-xs sm:text-sm font-semibold">忽略限制強制加入</button>`
            : `<button id="modal-add-btn" class="px-5 py-2 rounded-xl text-white text-xs sm:text-sm font-semibold flex items-center gap-1.5 shadow-sm" style="background:var(--accent)">${ic('plus', 'w-4 h-4')}加入今日訓練</button>`}
        </div>
      </div>
    </div>
  `);

  const anim = isCustomNoMedia ? { setPhase() {}, setPaused() {}, setViewMode() {} } : startMediaOrPoseAnim('live-pose-box', ex.id, ex.pose, ex.equipment, m.color, {
    altContainerId: viewMeta.hasAlt ? 'live-pose-alt-box' : null,
    viewMode: viewMeta.hasAlt ? 'dual' : 'primary'
  });
  if (!isCustomNoMedia && !getMediaEntry(ex.id)) bindPoseViewSwitcher('live-pose', ex.pose, anim);

  const mapBox = document.getElementById('detail-body-map');
  const lbl = document.getElementById('zone-focus-label');
  const focusOn = (zId, label) => {
    focusedZone = focusedZone === zId ? null : zId;
    if (mapBox) mapBox.innerHTML = renderAnatomicalBodyMap(primaryZones, secondaryZones, focusedZone, true);
    if (lbl) lbl.textContent = focusedZone ? `已點亮：${label || ZONE_META[focusedZone]?.name}` : '自動標示前後分布';
    if (mapBox) mapBox.querySelectorAll('[data-zone]').forEach(el => el.onclick = () => focusOn(el.getAttribute('data-zone'), ZONE_META[el.getAttribute('data-zone')]?.name));
  };
  document.querySelectorAll('[data-hl-zone]').forEach(b => b.onclick = () => { if (b.dataset.hlZone) focusOn(b.dataset.hlZone, b.dataset.hlName); });
  if (mapBox) mapBox.querySelectorAll('[data-zone]').forEach(el => el.onclick = () => focusOn(el.getAttribute('data-zone'), ZONE_META[el.getAttribute('data-zone')]?.name));

  document.getElementById('modal-save-cue').onclick = () => {
    setExerciseNote(ex.id, document.getElementById('modal-cue-input').value);
    showToast('已儲存個人動作備忘口訣', 'success');
    render();
  };
  const dbgBtn = document.getElementById('toggle-pose-debug');
  const dbgPanel = document.getElementById('pose-debug-panel');
  if (dbgBtn && dbgPanel) {
    dbgBtn.onclick = () => {
      const show = dbgPanel.classList.toggle('hidden') === false;
      if (show) {
        const tpl = POSE_TEMPLATES[ex.pose] || {};
        const info = {
          pose: ex.pose,
          mode: tpl.mode || 'side',
          equip: tpl.equip,
          barPos: tpl.barPos,
          hasAlt: viewMeta.hasAlt,
          a: tpl.a,
          b: tpl.b,
          frames: tpl.frames ? tpl.frames.length : 0
        };
        dbgPanel.textContent = JSON.stringify(info, null, 1).slice(0, 800);
      }
    };
  }
  document.getElementById('modal-close-btn').onclick = closeModal;
  document.getElementById('modal-fav-btn').onclick = () => { toggleFavorite(ex.id); openExerciseDetailModal(ex.id); };
  const highlightGuide = (idx) => {
    [0, 1, 2].forEach(i => {
      const card = document.getElementById('guide-card-' + i);
      if (!card) return;
      card.style.boxShadow = i === idx ? '0 0 0 2px var(--accent)' : '';
      card.style.borderColor = i === idx ? 'var(--accent)' : '';
    });
  };
  let isPlaying = true;
  const playBtnEl = document.querySelector('.pose-phase-btn[data-phase="play"]');
  const setPlayBtnUI = (playing) => {
    if (!playBtnEl) return;
    playBtnEl.innerHTML = playing ? `${ic('pause', 'w-3 h-3')}暫停` : `${ic('play', 'w-3 h-3')}動態`;
    if (playing) {
      playBtnEl.className = 'pose-phase-btn py-1.5 px-1 rounded-lg text-xs font-semibold text-white flex items-center justify-center gap-1 text-center truncate';
      playBtnEl.style.background = 'var(--accent)';
    } else {
      playBtnEl.style.background = '';
      playBtnEl.className = 'pose-phase-btn py-1.5 px-1 rounded-lg text-xs font-semibold bg-[var(--secondary)] text-[var(--secondary-foreground)] flex items-center justify-center gap-1 text-center truncate';
    }
  };
  document.querySelectorAll('.pose-phase-btn').forEach(btn => {
    btn.onclick = () => {
      const ph = btn.dataset.phase;
      document.querySelectorAll('.pose-phase-btn').forEach(b => { b.style.background = ''; b.className = 'pose-phase-btn py-1.5 px-1 rounded-lg text-xs font-semibold bg-[var(--secondary)] text-[var(--secondary-foreground)] flex items-center justify-center gap-1 text-center truncate'; });
      if (ph === 'play') {
        if (isPlaying) {
          isPlaying = false;
          anim.setPaused(true);
          setPlayBtnUI(false);
        } else {
          isPlaying = true;
          anim.setPhase('play');
          highlightGuide(-1);
          setPlayBtnUI(true);
        }
      } else {
        isPlaying = false;
        setPlayBtnUI(false);
        btn.className = 'pose-phase-btn py-1.5 px-1 rounded-lg text-xs font-semibold text-white flex items-center justify-center gap-1 text-center truncate';
        btn.style.background = 'var(--accent)';
        anim.setPhase(Number(ph));
        highlightGuide(Number(ph));
      }
    };
  });
  document.getElementById('modal-set-anchor').onclick = () => { state.selectedAnchorId = ex.id; closeModal(); showToast(`已以「${ex.name}」為基準`); render(); };
  const addBtn = document.getElementById('modal-add-btn'); if (addBtn) addBtn.onclick = () => { closeModal(); addToQueue(ex.id); };
  const forceBtn = document.getElementById('modal-force-add'); if (forceBtn) forceBtn.onclick = () => { closeModal(); addToQueue(ex.id, true); };
  document.querySelectorAll('[data-quick-pair]').forEach(b => b.onclick = () => {
    const pairId = b.dataset.quickPair;
    closeModal();
    if (!state.queue.some(q => q.id === ex.id)) addToQueue(ex.id, true);
    addToQueue(pairId);
  });
}

function openDynamicWarmupModal() {
  const wu = generateDynamicWarmup();
  let stepIdx = 0;
  let remSec = wu.steps[0]?.sec || 60;
  let running = true;
  let timerId = null;
  requestWakeLock();

  const WARMUP_MEDIA_MAP = {
    st_cat_cow: 'st_cat_cow', st_world_greatest: 'st_world_greatest',
    st_hip_flexor: 'st_hip_flexor_lunge', glute_bridge: 'bw_glute_bridge',
    st_soleus_calf: 'st_soleus_bent_calf', air_squat: 'bw_air_squat',
    st_open_book: 'st_open_book', st_wall_angel: 'st_wall_angel',
    band_pull_apart: 'band_pull_apart', st_wrist: 'st_wrist_flexor',
    bw_knee_pushup: 'bw_knee_pushup', st_thread_needle: 'st_thread_needle',
    st_child: 'st_child_pose', st_door_chest: 'st_door_chest'
  };

  function renderStep() {
    const cur = wu.steps[stepIdx];
    const totalSteps = wu.steps.length;
    const wuVm = getPoseViewMeta(cur.pose);
    const wuMediaId = WARMUP_MEDIA_MAP[cur.pose] || cur.pose;
    openModal(`
      <div class="bg-[var(--card)] border border-[var(--border)] rounded-2xl max-w-md w-full p-5 shadow-2xl fade-in space-y-4">
        <div class="flex items-start justify-between gap-2">
          <div>
            <span class="px-2 py-0.5 rounded-md text-xs font-bold text-white bg-[#0d9488]">課前 ${wu.totalMin} 分鐘動態暖身</span>
            <h2 class="text-base font-bold mt-1">${escapeHtml(wu.focus)}</h2>
            <p class="text-xs text-[var(--muted-foreground)]">依今日課表與傷痛保護自動生成 · 完成將計入六軸「活動恢復」</p>
          </div>
          <button id="wu-close" class="p-1.5 rounded-lg hover:bg-[var(--secondary)] text-[var(--muted-foreground)]">${ic('x', 'w-4 h-4')}</button>
        </div>

        <div class="grid grid-cols-5 gap-1">
          ${wu.steps.map((st, i) => `<button data-wu-step="${i}" class="h-1.5 rounded-full transition-all" style="background:${i < stepIdx ? '#10b981' : i === stepIdx ? 'var(--accent)' : 'var(--border)'}" title="${escapeHtml(st.name)}"></button>`).join('')}
        </div>

        <div class="rounded-xl pose-stage border border-[var(--border)] p-2.5 sm:p-3">
          ${renderMediaOrPoseStageHTML('wu-pose', wuMediaId, cur.pose, getMediaEntry(wuMediaId) ? 'h-48 sm:h-56' : (wuVm.hasAlt ? 'h-32 sm:h-40' : 'h-44'))}
        </div>

        <div class="p-3.5 rounded-xl bg-[var(--background)] border border-[var(--border)] space-y-1.5">
          <div class="flex items-center justify-between gap-2">
            <span class="text-sm font-bold">${stepIdx + 1}/${totalSteps}. ${escapeHtml(cur.name)}</span>
            <span id="wu-timer" class="px-2.5 py-0.5 rounded-lg font-mono text-sm font-bold text-white" style="background:var(--accent)">${remSec}s</span>
          </div>
          <p class="text-xs text-[var(--muted-foreground)] leading-relaxed">${escapeHtml(cur.cue)}</p>
        </div>

        <div class="grid grid-cols-3 gap-2">
          <button id="wu-prev" class="py-2 rounded-xl border border-[var(--border)] text-xs font-semibold ${stepIdx === 0 ? 'opacity-40' : 'hover:border-[var(--accent)]'}" ${stepIdx === 0 ? 'disabled' : ''}>上一步</button>
          <button id="wu-toggle" class="py-2 rounded-xl border border-[var(--border)] bg-[var(--secondary)] text-xs font-bold">${running ? '暫停計時' : '繼續計時'}</button>
          ${stepIdx < totalSteps - 1
            ? `<button id="wu-next" class="py-2 rounded-xl text-white text-xs font-bold" style="background:var(--accent)">下一步</button>`
            : `<button id="wu-finish" class="py-2 rounded-xl text-white text-xs font-bold bg-[#059669]">完成暖身</button>`}
        </div>
      </div>
    `);
    const wuAnim = startMediaOrPoseAnim('wu-pose-box', wuMediaId, cur.pose, cur.eq, '#0d9488', {
      altContainerId: wuVm.hasAlt ? 'wu-pose-alt-box' : null,
      viewMode: wuVm.hasAlt ? 'dual' : 'primary'
    });
    if (!getMediaEntry(wuMediaId)) bindPoseViewSwitcher('wu-pose', cur.pose, wuAnim);
    if (state.timerInterval) clearInterval(state.timerInterval);
    state.timerInterval = setInterval(() => {
      const el = document.getElementById('wu-timer');
      if (!el) { clearInterval(state.timerInterval); state.timerInterval = null; return; }
      if (!running) return;
      remSec--;
      if (remSec > 0 && remSec <= 3) playCountdownBeep(false);
      if (remSec <= 0) {
        playCountdownBeep(true);
        if (stepIdx < totalSteps - 1) { stepIdx++; remSec = wu.steps[stepIdx].sec; renderStep(); }
        else { clearInterval(state.timerInterval); state.timerInterval = null; completeDynamicWarmup(wu.focus); closeModal(); showToast('已完成 5 分鐘動態暖身！六軸「活動恢復」已更新', 'success'); render(); }
      } else {
        el.textContent = remSec + 's';
      }
    }, 1000);

    document.getElementById('wu-close').onclick = closeModal;
    document.querySelectorAll('[data-wu-step]').forEach(b => b.onclick = () => { stepIdx = Number(b.dataset.wuStep); remSec = wu.steps[stepIdx].sec; renderStep(); });
    const prevBtn = document.getElementById('wu-prev');
    if (prevBtn) prevBtn.onclick = () => { if (stepIdx > 0) { stepIdx--; remSec = wu.steps[stepIdx].sec; renderStep(); } };
    document.getElementById('wu-toggle').onclick = () => { running = !running; document.getElementById('wu-toggle').textContent = running ? '暫停計時' : '繼續計時'; };
    const nextBtn = document.getElementById('wu-next');
    if (nextBtn) nextBtn.onclick = () => { stepIdx++; remSec = wu.steps[stepIdx].sec; renderStep(); };
    const finBtn = document.getElementById('wu-finish');
    if (finBtn) finBtn.onclick = () => { playCountdownBeep(true); completeDynamicWarmup(wu.focus); closeModal(); showToast('已完成 5 分鐘動態暖身！六軸「活動恢復」已更新', 'success'); render(); };
  }
  renderStep();
}

function openQuickBackfillModal(dateISO) {
  const targetDate = dateISO || formatDateISO(new Date());
  const selected = new Set();
  let dur = 40;
  let feel = 'moderate';
  let note = '';
  const muscleChoices = [
    { id: 'chest', label: '胸部', color: '#e11d48' },
    { id: 'back', label: '背部', color: '#2563eb' },
    { id: 'shoulders', label: '肩部', color: '#d97706' },
    { id: 'arms', label: '手臂', color: '#7c3aed' },
    { id: 'legs', label: '腿與臀', color: '#059669' },
    { id: 'core', label: '核心', color: '#0d9488' },
    { id: 'cardio', label: '心肺有氧', color: '#06b6d4' },
    { id: 'power', label: '爆發力', color: '#f97316' }
  ];
  function renderQuickModal() {
    openModal(`
      <div class="bg-[var(--card)] border border-[var(--border)] rounded-2xl max-w-md w-full p-5 shadow-2xl fade-in space-y-4">
        <div class="flex items-start justify-between gap-2">
          <div>
            <span class="px-2 py-0.5 rounded-md text-xs font-bold text-white" style="background:var(--accent)">30 秒混合快速補錄</span>
            <h2 class="text-base font-bold mt-1">補記 ${escapeHtml(targetDate)} 訓練</h2>
            <p class="text-xs text-[var(--muted-foreground)]">不用分類推拉日！直接多選當天練到的部位即可自動更新恢復度與推薦</p>
          </div>
          <button id="qbf-close" class="p-1.5 rounded-lg hover:bg-[var(--secondary)] text-[var(--muted-foreground)]">${ic('x', 'w-4 h-4')}</button>
        </div>
        <div class="space-y-1.5">
          <div class="text-xs font-bold">1. 當天練了哪些部位（可複選）</div>
          <div class="grid grid-cols-4 gap-1.5">
            ${muscleChoices.map(m => {
              const on = selected.has(m.id);
              return `<button data-qbf-m="${m.id}" class="py-2 px-1 rounded-xl text-xs font-bold border transition-all text-center ${on ? 'text-white shadow-sm' : 'bg-[var(--background)] border-[var(--border)]'}" style="${on ? `background:${m.color}; border-color:${m.color}` : ''}">${m.label}</button>`;
            }).join('')}
          </div>
        </div>
        <div class="grid grid-cols-2 gap-3 text-xs">
          <div class="space-y-1.5">
            <div class="font-bold">2. 約練多久</div>
            <div class="grid grid-cols-4 gap-1">
              ${[20, 30, 45, 60].map(d => `<button data-qbf-dur="${d}" class="py-1.5 rounded-lg border font-mono font-bold ${dur === d ? 'text-white' : 'bg-[var(--background)] border-[var(--border)]'}" style="${dur === d ? 'background:var(--accent); border-color:var(--accent)' : ''}">${d}分</button>`).join('')}
            </div>
          </div>
          <div class="space-y-1.5">
            <div class="font-bold">3. 整體體感</div>
            <div class="grid grid-cols-3 gap-1">
              ${[{ id: 'easy', l: '輕鬆', c: '#059669' }, { id: 'moderate', l: '剛好', c: '#2563eb' }, { id: 'hard', l: '高強度', c: '#e11d48' }].map(f => `<button data-qbf-feel="${f.id}" class="py-1.5 rounded-lg border font-bold ${feel === f.id ? 'text-white' : 'bg-[var(--background)] border-[var(--border)]'}" style="${feel === f.id ? `background:${f.c}; border-color:${f.c}` : ''}">${f.l}</button>`).join('')}
            </div>
          </div>
        </div>
        <input id="qbf-note" type="text" value="${escapeHtml(note)}" placeholder="備忘（選填，例：胸背超級組＋跑步 20 分）" class="w-full px-3 py-2 rounded-xl bg-[var(--background)] border border-[var(--border)] text-xs" />
        <div class="space-y-2 pt-1">
          <button id="qbf-save" class="w-full py-2.5 rounded-xl text-white text-sm font-bold ${selected.size === 0 ? 'opacity-45' : ''}" style="background:#059669">立即入帳（已選 ${selected.size} 部位）</button>
          <button id="qbf-advanced" class="w-full py-2 rounded-xl border border-[var(--border)] text-xs font-semibold text-[var(--muted-foreground)] hover:text-[var(--foreground)]">改用進階逐組補錄（填寫詳細動作與重量）</button>
        </div>
      </div>
    `);
    document.getElementById('qbf-close').onclick = closeModal;
    document.querySelectorAll('[data-qbf-m]').forEach(b => b.onclick = () => {
      const m = b.dataset.qbfM;
      if (selected.has(m)) selected.delete(m); else selected.add(m);
      note = document.getElementById('qbf-note')?.value || note;
      renderQuickModal();
    });
    document.querySelectorAll('[data-qbf-dur]').forEach(b => b.onclick = () => { dur = Number(b.dataset.qbfDur); note = document.getElementById('qbf-note')?.value || note; renderQuickModal(); });
    document.querySelectorAll('[data-qbf-feel]').forEach(b => b.onclick = () => { feel = b.dataset.qbfFeel; note = document.getElementById('qbf-note')?.value || note; renderQuickModal(); });
    document.getElementById('qbf-save').onclick = () => {
      if (selected.size === 0) { showToast('請先點選至少 1 個訓練部位', 'error'); return; }
      note = document.getElementById('qbf-note')?.value || '';
      quickLogMixedWorkout({ dateISO: targetDate, muscles: [...selected], durationMin: dur, feel, note });
      closeModal();
      showToast(`已快速補錄 ${targetDate} 混合訓練，恢復熱力圖與推薦已同步更新`, 'success');
      render();
    };
    document.getElementById('qbf-advanced').onclick = () => { closeModal(); startBackfillMode(targetDate); };
  }
  renderQuickModal();
}

function openSaveCustomTemplateModal() {
  if (!state.queue || state.queue.length === 0) { showToast('請先加入動作再存為常用課表', 'error'); return; }
  const defName = `我的課表（${state.queue.slice(0, 2).map(q => EX_MAP[q.id]?.name || '').filter(Boolean).join('＋')}）`;
  openModal(`
    <div class="bg-[var(--card)] border border-[var(--border)] rounded-2xl max-w-sm w-full p-5 shadow-2xl fade-in space-y-4">
      <div class="flex items-center justify-between gap-2">
        <h2 class="text-base font-bold">存為我的常用課表</h2>
        <button id="sct-close" class="p-1 rounded-lg hover:bg-[var(--secondary)] text-[var(--muted-foreground)]">${ic('x', 'w-4 h-4')}</button>
      </div>
      <p class="text-xs text-[var(--muted-foreground)]">將目前隊列中的 ${state.queue.length} 個動作存成個人常用模板，下次於「排程 → 課表庫」可一鍵載入。</p>
      <input id="sct-name" type="text" value="${escapeHtml(defName)}" class="w-full px-3 py-2 rounded-xl bg-[var(--background)] border border-[var(--border)] text-sm font-semibold" />
      <div class="flex justify-end gap-2">
        <button id="sct-cancel" class="btn-ghost px-3.5 py-2 rounded-xl text-xs font-semibold">取消</button>
        <button id="sct-save" class="px-4 py-2 rounded-xl text-white text-xs font-bold" style="background:var(--accent)">儲存課表</button>
      </div>
    </div>
  `);
  document.getElementById('sct-close').onclick = closeModal;
  document.getElementById('sct-cancel').onclick = closeModal;
  document.getElementById('sct-save').onclick = () => {
    const nm = document.getElementById('sct-name')?.value?.trim();
    if (!nm) { showToast('請輸入課表名稱', 'error'); return; }
    saveQueueAsCustomTemplate(nm);
    closeModal();
    showToast(`已儲存常用課表「${nm}」`, 'success');
    render();
  };
}

function openHealthImportModal(initialTab = 'file') {
  let tab = initialTab;
  let parsed = null;
  function renderHealthModal(rawTxt = '', errMsg = '') {
    const baseUrl = (typeof window !== 'undefined' && window.location && window.location.protocol.startsWith('http'))
      ? (window.location.origin + window.location.pathname)
      : 'https://你的網址/fitlogic/';
    const shortcutSample = `${baseUrl}?health=steps:14200,rhr:56,bp:118/76,bw:72.4,age:${state.hrProfile?.age || 30}`;
    const snap = getLatestHealthSnapshot();
    openModal(`
      <div class="bg-[var(--card)] border border-[var(--border)] rounded-2xl max-w-xl w-full max-h-[92vh] overflow-y-auto shadow-2xl fade-in">
        <div class="sticky top-0 z-10 bg-[var(--card)]/95 backdrop-blur border-b border-[var(--border)] px-5 py-4 flex items-center justify-between gap-2">
          <div>
            <div class="text-xs font-bold uppercase tracking-wider text-[#0d9488]">APPLE HEALTH · GARMIN · SHORTCUTS</div>
            <h2 class="text-base sm:text-lg font-bold mt-0.5">同步 iOS 健康 / Garmin 生理數據</h2>
          </div>
          <button id="hl-close" class="p-1.5 rounded-lg hover:bg-[var(--secondary)] text-[var(--muted-foreground)]">${ic('x', 'w-4 h-4')}</button>
        </div>
        <div class="p-5 space-y-4">
          <div class="grid grid-cols-3 gap-1.5 p-1 rounded-xl bg-[var(--background)] border border-[var(--border)] text-xs">
            ${[
              { id: 'file', label: '檔案匯入' },
              { id: 'shortcut', label: 'iPhone 捷徑' },
              { id: 'manual', label: '手動快記' }
            ].map(t => `<button data-hl-tab="${t.id}" class="py-1.5 rounded-lg font-bold transition-all ${tab === t.id ? 'bg-[var(--card)] text-[var(--foreground)] shadow-sm border border-[var(--border)]' : 'text-[var(--muted-foreground)]'}">${t.label}</button>`).join('')}
          </div>

          ${tab === 'file' ? `
            <div class="p-3 rounded-xl bg-[var(--background)] border border-[var(--border)] text-xs space-y-1 text-[var(--muted-foreground)]">
              <div class="font-bold text-[var(--foreground)]">支援格式（100% 本機離線解析，不上傳雲端）</div>
              <p>· <strong>Apple 健康</strong>：匯出之 <code>export.xml</code> 或 Health Auto Export 的 CSV／JSON（自動讀年齡、步數、靜息心率、血壓、體重體脂）</p>
              <p>· <strong>Garmin Connect</strong>：網頁版匯出之每日健康／活動 CSV（步數、靜息心率、平均心率）</p>
            </div>
            <div class="flex flex-wrap items-center gap-2">
              <label class="px-4 py-2 rounded-xl text-white text-xs sm:text-sm font-semibold cursor-pointer flex items-center gap-1.5 hover:opacity-90" style="background:#0d9488">${ic('upload', 'w-4 h-4')}選擇 XML / CSV / JSON 檔案<input id="hl-file-in" type="file" accept=".xml,.csv,.json,.txt" class="hidden" /></label>
            </div>
            <textarea id="hl-text-in" rows="4" placeholder="或直接貼上 Apple 健康 XML / Garmin CSV 片段..." class="w-full p-3 rounded-xl bg-[var(--background)] border border-[var(--border)] font-mono text-xs">${escapeHtml(rawTxt)}</textarea>
            <div class="flex justify-end"><button id="hl-parse-btn" class="px-4 py-1.5 rounded-xl bg-[var(--secondary)] text-xs font-semibold">解析預覽</button></div>
            ${errMsg ? `<div class="p-3 rounded-xl border border-[#e11d48]/50 text-xs text-[#e11d48] font-semibold">${escapeHtml(errMsg)}</div>` : ''}
            ${parsed ? `
              <div class="p-3.5 rounded-xl border border-[#059669]/45 space-y-2.5" style="background:color-mix(in srgb, #059669 7%, var(--card))">
                <div class="text-xs sm:text-sm font-bold text-[#059669]">解析成功：${parsed.entries.length} 天紀錄（${parsed.dateRange}）${parsed.detectedAge ? ` · 年齡 ${parsed.detectedAge} 歲` : ''}</div>
                <div class="space-y-1 max-h-36 overflow-y-auto text-xs font-mono">
                  ${parsed.entries.slice(0, 8).map(e => `<div class="p-2 rounded-lg bg-[var(--card)] border border-[var(--border)] flex flex-wrap gap-2 justify-between"><span><strong>${e.date}</strong></span><span>${e.steps ? `${e.steps}步` : ''} ${e.restingHR ? `RHR ${e.restingHR}` : ''} ${e.bpSys ? `BP ${e.bpSys}/${e.bpDia}` : ''} ${e.weightKg ? `${e.weightKg}kg` : ''}</span></div>`).join('')}
                </div>
                <button id="hl-confirm-btn" class="w-full py-2.5 rounded-xl text-white text-sm font-semibold" style="background:#059669">確認導入並同步心率／恢復／體態</button>
              </div>
            ` : ''}
          ` : tab === 'shortcut' ? `
            <div class="space-y-3 text-xs">
              <div class="p-3.5 rounded-xl bg-[var(--background)] border border-[var(--border)] space-y-2">
                <div class="font-bold text-sm text-[#0d9488]">iPhone「捷徑」3 步實現每日一鍵同步 Apple 健康</div>
                <ol class="list-decimal pl-4 space-y-1 text-[var(--muted-foreground)] leading-relaxed">
                  <li>打開 iPhone 內建「捷徑」App → 新增捷徑。</li>
                  <li>依序加入「尋找健康樣本」：今日<strong>步數</strong>、最新<strong>靜息心率</strong>、<strong>血壓</strong>、<strong>體重</strong>。</li>
                  <li>加入「打開 URL」，把下方範例網址的數值換成剛剛抓到的健康變數，按一下捷徑就自動寫入 FitLogic！</li>
                </ol>
              </div>
              <div class="p-3 rounded-xl bg-[var(--background)] border border-[var(--border)] space-y-1.5">
                <div class="font-semibold text-[var(--muted-foreground)]">捷徑同步網址格式（支援 steps / rhr / bp / bw / bf / age）</div>
                <div class="p-2 rounded-lg bg-[var(--card)] border border-[var(--border)] font-mono text-[11px] break-all select-all">${escapeHtml(shortcutSample)}</div>
                <button id="hl-copy-shortcut" class="w-full py-2 rounded-xl text-white font-semibold" style="background:#0d9488">複製捷徑範本網址</button>
              </div>
            </div>
          ` : `
            <div class="space-y-3 text-xs">
              <p class="text-[var(--muted-foreground)]">輸入今日生理數據，將自動連動 Karvonen 心率區間、血壓訓練安全提醒與高步數日（≥${HIGH_STEPS_THRESHOLD.toLocaleString()} 步）下肢恢復微調。</p>
              <div class="grid grid-cols-2 gap-2.5">
                <label class="space-y-1"><span class="font-bold">今日步數</span><input id="hl-m-steps" type="number" inputmode="numeric" value="${snap.latestSteps?.steps || ''}" placeholder="例：14200" class="w-full px-3 py-2 rounded-xl bg-[var(--background)] border border-[var(--border)] font-mono" /></label>
                <label class="space-y-1"><span class="font-bold">靜息心率 (bpm)</span><input id="hl-m-rhr" type="number" inputmode="numeric" value="${state.hrProfile?.restHR || ''}" placeholder="例：56" class="w-full px-3 py-2 rounded-xl bg-[var(--background)] border border-[var(--border)] font-mono" /></label>
                <label class="space-y-1"><span class="font-bold">收縮壓 (高壓)</span><input id="hl-m-sys" type="number" inputmode="numeric" value="${snap.latestBp?.bpSys || ''}" placeholder="例：118" class="w-full px-3 py-2 rounded-xl bg-[var(--background)] border border-[var(--border)] font-mono" /></label>
                <label class="space-y-1"><span class="font-bold">舒張壓 (低壓)</span><input id="hl-m-dia" type="number" inputmode="numeric" value="${snap.latestBp?.bpDia || ''}" placeholder="例：76" class="w-full px-3 py-2 rounded-xl bg-[var(--background)] border border-[var(--border)] font-mono" /></label>
                <label class="space-y-1"><span class="font-bold">年齡（同步心率）</span><input id="hl-m-age" type="number" inputmode="numeric" value="${state.hrProfile?.age || 30}" placeholder="例：32" class="w-full px-3 py-2 rounded-xl bg-[var(--background)] border border-[var(--border)] font-mono" /></label>
                <label class="space-y-1"><span class="font-bold">體重 (${state.volumeUnit}，選填)</span><input id="hl-m-bw" type="number" inputmode="decimal" step="0.1" value="${getLatestBodyweightKg() ? fmtWeight(getLatestBodyweightKg(), state.volumeUnit) : ''}" placeholder="同步體態曲線" class="w-full px-3 py-2 rounded-xl bg-[var(--background)] border border-[var(--border)] font-mono" /></label>
              </div>
              <button id="hl-manual-save" class="w-full py-2.5 rounded-xl text-white text-sm font-bold" style="background:#059669">儲存並同步至全系統</button>
            </div>
          `}
        </div>
      </div>
    `);
    document.getElementById('hl-close').onclick = closeModal;
    document.querySelectorAll('[data-hl-tab]').forEach(b => b.onclick = () => { tab = b.dataset.hlTab; renderHealthModal(rawTxt); });
    const fIn = document.getElementById('hl-file-in');
    if (fIn) fIn.onchange = (e) => {
      const f = e.target.files?.[0]; if (!f) return;
      const rd = new FileReader();
      rd.onload = () => { const t = String(rd.result || ''); try { parsed = parseHealthImportText(t); renderHealthModal(t); } catch (err) { parsed = null; renderHealthModal(t, err.message); } };
      rd.readAsText(f);
    };
    const pBtn = document.getElementById('hl-parse-btn');
    if (pBtn) pBtn.onclick = () => { const t = document.getElementById('hl-text-in')?.value || ''; try { parsed = parseHealthImportText(t); renderHealthModal(t); } catch (err) { parsed = null; renderHealthModal(t, err.message); } };
    const cBtn = document.getElementById('hl-confirm-btn');
    if (cBtn && parsed) cBtn.onclick = () => {
      parsed.entries.forEach(e => upsertHealthLog(e, true));
      savePersisted(); closeModal();
      showToast(`已成功同步 ${parsed.entries.length} 天健康數據，心率與恢復已更新`, 'success');
      render();
    };
    const cpBtn = document.getElementById('hl-copy-shortcut');
    if (cpBtn) cpBtn.onclick = () => {
      navigator.clipboard?.writeText(shortcutSample).then(() => showToast('已複製 iPhone 捷徑範本網址', 'success')).catch(() => showToast('請手動全選上方網址複製'));
    };
    const mSave = document.getElementById('hl-manual-save');
    if (mSave) mSave.onclick = () => {
      const steps = document.getElementById('hl-m-steps')?.value;
      const rhr = document.getElementById('hl-m-rhr')?.value;
      const sys = document.getElementById('hl-m-sys')?.value;
      const dia = document.getElementById('hl-m-dia')?.value;
      const age = document.getElementById('hl-m-age')?.value;
      const bwRaw = parseFloat(document.getElementById('hl-m-bw')?.value);
      const weightKg = (!isNaN(bwRaw) && bwRaw > 0) ? (state.volumeUnit === 'lbs' ? bwRaw / 2.20462262 : bwRaw) : undefined;
      upsertHealthLog({ date: formatDateISO(new Date()), source: 'manual', steps, restingHR: rhr, bpSys: sys, bpDia: dia, age, weightKg });
      closeModal();
      showToast('已更新今日生理與體重數據，並連動全系統', 'success');
      render();
    };
  }
  renderHealthModal();
}

function openForbiddenWarningModal(candidateEx, block) {
  const scopeLabel = block.scope === 'injury' ? '傷痛保護排除' : block.scope === 'overload' ? '過度疲勞保護鎖定' : block.scope === 'session' ? '整套訓練順序衝突' : '動作緊接禁止';
  openModal(`
    <div class="bg-[var(--card)] border border-[#e11d48]/50 rounded-2xl max-w-md w-full p-5 shadow-2xl fade-in space-y-4">
      <div class="flex items-start gap-3">
        <div class="w-10 h-10 rounded-xl flex items-center justify-center shrink-0 text-[#e11d48]" style="background:color-mix(in srgb, #e11d48 14%, transparent)">${ic(block.scope === 'injury' ? 'shieldAlert' : 'ban', 'w-5 h-5')}</div>
        <div>
          <span class="text-xs font-bold uppercase tracking-wider text-[#e11d48]">${scopeLabel}</span>
          <h2 class="text-base font-bold mt-0.5">${escapeHtml(block.title)}</h2>
          <p class="text-xs text-[var(--muted-foreground)] mt-0.5">欲加入：${escapeHtml(candidateEx.name)}</p>
        </div>
      </div>
      <p class="text-xs sm:text-sm leading-relaxed bg-[var(--background)] p-3.5 rounded-xl border border-[var(--border)]">${escapeHtml(block.reason)}</p>
      <div class="flex items-center justify-end gap-2 pt-1">
        <button id="fw-cancel" class="px-4 py-2 rounded-xl text-white text-xs sm:text-sm font-semibold" style="background:var(--accent)">返回挑選安全動作</button>
        <button id="fw-force" class="px-3 py-2 rounded-xl border border-[var(--border)] text-xs text-[var(--muted-foreground)] hover:text-[var(--foreground)]">仍強制加入</button>
      </div>
    </div>
  `);
  document.getElementById('fw-cancel').onclick = closeModal;
  document.getElementById('fw-force').onclick = () => { closeModal(); addToQueue(candidateEx.id, true); };
}

function openHevyImportModal() {
  let parsedPreview = null;
  function renderHevyModal(csvText = '', errMsg = '') {
    openModal(`
      <div class="bg-[var(--card)] border border-[var(--border)] rounded-2xl max-w-2xl w-full max-h-[92vh] overflow-y-auto shadow-2xl fade-in">
        <div class="sticky top-0 z-10 bg-[var(--card)]/95 backdrop-blur border-b border-[var(--border)] px-5 py-4 flex items-center justify-between gap-2">
          <div><div class="text-xs font-bold uppercase tracking-wider text-[#0284c7]">HEVY DATA SYNC (IMPORT / EXPORT)</div><h2 class="text-base sm:text-lg font-bold mt-0.5">Hevy 雙向互通（導入 CSV ／ 匯出 Strong CSV）</h2></div>
          <button id="hv-close" class="p-1.5 rounded-lg hover:bg-[var(--secondary)] text-[var(--muted-foreground)]">${ic('x', 'w-4 h-4')}</button>
        </div>
        <div class="p-5 space-y-4">
          <div class="p-3.5 rounded-xl border border-[#0284c7]/40 space-y-2 text-xs" style="background:color-mix(in srgb, #0284c7 7%, var(--card))">
            <div class="flex flex-wrap items-center justify-between gap-2">
              <div>
                <div class="font-bold text-[#0284c7] flex items-center gap-1.5">${ic('download', 'w-4 h-4')}匯出至 Hevy（Strong CSV 標準英文格式 · kg）</div>
                <p class="text-[var(--muted-foreground)] mt-0.5">下載後於 Hevy App 前往 Profile → Settings → Export &amp; Import Data → Import Data → <strong>Import Strong CSV</strong> 選取即可（重量已自動轉為 kg；Hevy 同時僅支援保留一次 CSV 匯入）。</p>
              </div>
              <button id="hv-export-strong" class="px-3.5 py-2 rounded-xl text-white font-semibold shrink-0 flex items-center gap-1.5 hover:opacity-90" style="background:#0284c7">${ic('download', 'w-3.5 h-3.5')}匯出 Strong CSV (${state.history.length} 筆)</button>
            </div>
          </div>
          <div class="p-3.5 rounded-xl bg-[var(--background)] border border-[var(--border)] text-xs space-y-1">
            <div class="font-bold">從 Hevy 導入至 FitLogic 步驟</div>
            <p class="text-[var(--muted-foreground)]">於 Hevy App 前往 Profile → Settings → Export &amp; Import Data → Export Data 下載 <code>workouts.csv</code>，上傳或貼上內容即可自動對應動作與重量單位。</p>
          </div>
          <div class="flex flex-wrap items-center gap-2">
            <label class="px-4 py-2 rounded-xl text-white text-xs sm:text-sm font-semibold cursor-pointer flex items-center gap-1.5 hover:opacity-90" style="background:var(--accent)">${ic('upload', 'w-4 h-4')}上傳 Hevy CSV 檔案<input id="hv-file-input" type="file" accept=".csv,text/csv,text/plain" class="hidden" /></label>
          </div>
          <textarea id="hv-textarea" rows="5" placeholder="或直接貼上 Hevy CSV 內容..." class="w-full p-3 rounded-xl bg-[var(--background)] border border-[var(--border)] font-mono text-xs">${escapeHtml(csvText)}</textarea>
          <div class="flex justify-end"><button id="hv-parse-btn" class="px-4 py-1.5 rounded-xl bg-[var(--secondary)] text-xs font-semibold">解析並預覽內容</button></div>
          ${errMsg ? `<div class="p-3 rounded-xl border border-[#e11d48]/50 text-xs text-[#e11d48] font-semibold" style="background:color-mix(in srgb, #e11d48 8%, var(--card))">${escapeHtml(errMsg)}</div>` : ''}
          ${parsedPreview ? `
            <div class="p-4 rounded-xl border border-[#059669]/45 space-y-3" style="background:color-mix(in srgb, #059669 7%, var(--card))">
              <div class="flex flex-wrap items-center justify-between gap-2">
                <div class="text-sm font-bold text-[#059669]">解析成功：共 ${parsedPreview.logs.length} 次訓練${parsedPreview.dateRange ? `（${parsedPreview.dateRange}）` : ''}</div>
                <div class="text-xs text-[var(--muted-foreground)]">精準配對 ${parsedPreview.matchedEx} 項${parsedPreview.customEx ? ` · 自動建立自訂動作 ${parsedPreview.customEx} 項` : ''}</div>
              </div>
              ${parsedPreview.dateWarnings ? `<div class="p-2 rounded-lg text-xs text-[#b45309] bg-[#fef3c7]/50 border border-[#f59e0b]/40">有 ${parsedPreview.dateWarnings} 筆紀錄缺少有效日期，已暫以今日日期標記。</div>` : ''}
              ${parsedPreview.unmatchedList && parsedPreview.unmatchedList.length ? `<div class="text-xs text-[var(--muted-foreground)]">將自動保留為自訂動作：${parsedPreview.unmatchedList.map(n => escapeHtml(n)).join('、')}</div>` : ''}
              <div class="space-y-2 max-h-48 overflow-y-auto">${parsedPreview.logs.map(l => `<div class="p-2.5 rounded-xl bg-[var(--card)] border border-[var(--border)] flex items-center justify-between gap-2 text-xs"><div class="min-w-0"><span class="font-mono font-bold mr-1.5">${l.date}</span><span class="font-bold">${escapeHtml(l.title)}</span><div class="text-[var(--muted-foreground)] truncate mt-0.5">${l.items.map(it => EX_MAP[it.id]?.name || it.customName).join('、')}</div></div><span class="font-mono font-semibold shrink-0">${l.effectiveSets} 正式組</span></div>`).join('')}</div>
              <button id="hv-confirm-import" class="w-full py-2.5 rounded-xl text-white text-sm font-semibold" style="background:#059669">確認導入 ${parsedPreview.logs.length} 筆 Hevy 訓練紀錄</button>
            </div>
          ` : ''}
          ${state.history.some(h => h.source === 'hevy') ? `
            <div class="pt-2 border-t border-[var(--border)] flex items-center justify-between gap-2 text-xs">
              <span class="text-[var(--muted-foreground)]">目前已有 ${state.history.filter(h => h.source === 'hevy').length} 筆 Hevy 匯入紀錄</span>
              <button id="hv-wipe-hevy" class="px-3 py-1.5 rounded-lg border border-[#e11d48]/50 text-[#e11d48] font-semibold hover:bg-[#e11d48]/10">刪除所有 Hevy 匯入紀錄</button>
            </div>
          ` : ''}
        </div>
      </div>
    `);
    document.getElementById('hv-close').onclick = closeModal;
    const expStrongBtn = document.getElementById('hv-export-strong');
    if (expStrongBtn) expStrongBtn.onclick = exportHevyStrongCSV;
    document.getElementById('hv-file-input').onchange = (e) => {
      const f = e.target.files?.[0]; if (!f) return;
      const rd = new FileReader();
      rd.onload = () => { const txt = String(rd.result || ''); try { parsedPreview = parseHevyCSV(txt); renderHevyModal(txt); } catch (err) { parsedPreview = null; renderHevyModal(txt, err.message); } };
      rd.readAsText(f);
    };
    document.getElementById('hv-parse-btn').onclick = () => { const txt = document.getElementById('hv-textarea').value; try { parsedPreview = parseHevyCSV(txt); renderHevyModal(txt); } catch (err) { parsedPreview = null; renderHevyModal(txt, err.message); } };
    const wipeHevyBtn = document.getElementById('hv-wipe-hevy');
    if (wipeHevyBtn) wipeHevyBtn.onclick = () => {
      const n = deleteHevyImportedLogs();
      showToast(`已刪除 ${n} 筆 Hevy 匯入紀錄`, 'success');
      renderHevyModal(csvText);
      render();
    };
    const confirmBtn = document.getElementById('hv-confirm-import');
    if (confirmBtn && parsedPreview) {
      confirmBtn.onclick = () => {
        registerUnmatchedHevyExercises(parsedPreview.logs);
        const existingKeys = new Set(state.history.map(h => `${h.date}|${h.totalSets}|${h.totalVolume}|${h.cardioMins || 0}`));
        let added = 0, skipped = 0;
        parsedPreview.logs.forEach(l => {
          const k = `${l.date}|${l.totalSets}|${l.totalVolume}|${l.cardioMins || 0}`;
          if (existingKeys.has(k)) { skipped++; return; }
          state.history.push(l); existingKeys.add(k); added++;
        });
        savePersisted(); closeModal(); state.tab = 'summary';
        showToast(`已成功導入 ${added} 筆 Hevy 紀錄${skipped ? `（略過 ${skipped} 筆重複）` : ''}`, 'success'); render();
      };
    }
  }
  renderHevyModal();
}

function openPostWorkoutStretchModal(log, newPRs = []) {
  const routine = generatePostWorkoutStretches(log.items);
  const totalSec = routine.reduce((s, r) => s + r.sec, 0);
  const totalMins = Math.max(1, Math.round(totalSec / 60));
  const checked = new Set();
  function renderInner() {
    openModal(`
      <div class="bg-[var(--card)] border border-[var(--border)] rounded-2xl max-w-2xl w-full max-h-[92vh] overflow-y-auto shadow-2xl fade-in">
        <div class="sticky top-0 z-10 bg-[var(--card)]/95 backdrop-blur border-b border-[var(--border)] px-5 py-4 flex items-center justify-between gap-3">
          <div><div class="text-xs font-bold uppercase tracking-wider text-[#059669]">WORKOUT LOGGED · RECOVERY PROTOCOL</div><h2 class="text-base sm:text-lg font-bold mt-0.5">專屬練後拉筋指引（${routine.length} 動作 · 約 ${totalMins} 分鐘）</h2></div>
          <button id="pw-close" class="p-1.5 rounded-lg hover:bg-[var(--secondary)] text-[var(--muted-foreground)]">${ic('x', 'w-4 h-4')}</button>
        </div>
        <div class="p-5 space-y-4">
          ${newPRs.length ? `
            <div class="p-3.5 rounded-xl border border-[#d97706]/45 space-y-1.5" style="background:color-mix(in srgb, #d97706 10%, var(--card))">
              <div class="text-xs sm:text-sm font-bold text-[#b45309] flex items-center gap-1.5">${ic('trophy', 'w-4 h-4')}刷新 ${newPRs.length} 項個人最佳紀錄 (PR)</div>
              <div class="flex flex-wrap gap-1.5">${newPRs.map(p => `<span class="px-2.5 py-0.5 rounded-lg text-xs font-semibold bg-[var(--card)] border border-[#d97706]/35">${escapeHtml(p.name)}：${fmtWeight(p.weight, p.unit)}${p.unit} × ${p.reps}</span>`).join('')}</div>
            </div>
          ` : ''}
          <div class="p-3.5 rounded-xl border border-[#059669]/40 flex flex-wrap items-center justify-between gap-3" style="background:color-mix(in srgb, #059669 8%, var(--card))">
            <div><div class="text-sm font-bold">啟動練後引導拉筋計時器</div><div class="text-xs text-[var(--muted-foreground)]">左右分段計時（附 5 秒換邊預備）、右側姿勢鏡像、停留跟呼吸微動</div></div>
            <button id="pw-start-timer" class="px-4 py-2 rounded-xl text-white text-xs sm:text-sm font-semibold flex items-center gap-1.5" style="background:#059669">${ic('play', 'w-3.5 h-3.5')}開始跟練</button>
          </div>
          <div class="space-y-2.5">
            ${routine.map((r, i) => {
              const isDone = checked.has(r.stretch.id);
              return `
                <div class="p-3 rounded-xl border ${isDone ? 'border-[#059669]/60' : 'border-[var(--border)]'} bg-[var(--background)] flex gap-3 items-start">
                  <div class="w-20 h-14 rounded-lg bg-[var(--card)] border border-[var(--border)] shrink-0 overflow-hidden">${renderItemThumbHTML(r.stretch.id, r.stretch.pose, 0.85, 'bodyweight', '#059669')}</div>
                  <div class="flex-1 min-w-0">
                    <div class="flex items-center justify-between gap-2"><div class="font-bold text-xs sm:text-sm truncate">${i + 1}. ${escapeHtml(r.stretch.name)}</div><span class="text-xs font-mono px-2 py-0.5 rounded-md bg-[var(--secondary)] shrink-0">${formatStretchDose(r.stretch)}</span></div>
                    <div class="text-xs font-semibold text-[#059669] mt-0.5">${escapeHtml(r.reason)}</div>
                    <p class="text-xs text-[var(--muted-foreground)] mt-1">${escapeHtml(r.stretch.cues[0])}</p>
                  </div>
                  <button data-toggle-st="${r.stretch.id}" class="mt-1 w-7 h-7 rounded-lg border flex items-center justify-center shrink-0 ${isDone ? 'border-[#059669] text-white' : 'border-[var(--border)]'}" style="${isDone ? 'background:#059669' : ''}">${isDone ? ic('check', 'w-3.5 h-3.5') : ''}</button>
                </div>`;
            }).join('')}
          </div>
          <div class="flex flex-wrap items-center justify-between gap-2 pt-3 border-t border-[var(--border)]">
            <button id="pw-skip-to-coach" class="btn-ghost px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold">略過拉筋，查看分析</button>
            <button id="pw-mark-done" class="px-4 py-2 rounded-xl text-white text-xs sm:text-sm font-semibold flex items-center gap-1.5" style="background:#059669">${ic('check', 'w-4 h-4')}完成拉筋並查看分析</button>
          </div>
        </div>
      </div>
    `);
    document.getElementById('pw-close').onclick = closeModal;
    document.getElementById('pw-skip-to-coach').onclick = () => { closeModal(); state.tab = 'coach'; render(); };
    document.getElementById('pw-mark-done').onclick = () => {
      log.stretched = true; log.stretchMins = totalMins;
      state.stretchLogs.unshift({ id: 'sl_' + Date.now(), date: log.date, title: `練後專屬拉筋（${log.muscles.map(m => MUSCLE_MAP[m]?.name || m).join('＋')}）`, minutes: totalMins });
      savePersisted(); closeModal(); state.tab = 'coach'; showToast('已完成練後拉筋', 'success'); render();
    };
    document.getElementById('pw-start-timer').onclick = () => openGuidedStretchPlayer({
      title: '練後專屬拉筋', minutes: totalMins, steps: routine.map(r => ({ id: r.stretch.id, sec: r.sec })),
      onComplete: () => { log.stretched = true; log.stretchMins = totalMins; state.stretchLogs.unshift({ id: 'sl_' + Date.now(), date: log.date, title: '練後專屬拉筋', minutes: totalMins }); savePersisted(); state.tab = 'coach'; showToast('練後拉筋全部完成', 'success'); render(); }
    });
    document.querySelectorAll('[data-toggle-st]').forEach(b => b.onclick = () => { const s = b.dataset.toggleSt; checked.has(s) ? checked.delete(s) : checked.add(s); renderInner(); });
  }
  renderInner();
}

function formatStretchDose(st) {
  if (!st) return '';
  if (st.motion === 'flow') return st.sides ? `每側 ${st.duration}s 流動` : `${st.duration}s 流動`;
  return st.sides ? `每側 ${st.duration}s` : `${st.duration}s`;
}

function expandStretchPhases(steps) {
  const phases = [];
  let move = 0;
  let lastId = null;
  (steps || []).forEach(step => {
    const st = STRETCH_MAP[step.id];
    if (!st) return;
    const total = Math.max(10, Math.round(Number(step.sec) || (st.sides ? st.duration * 2 : st.duration)));
    if (st.id !== lastId) { move++; lastId = st.id; }
    const flow = st.motion === 'flow';
    if (st.sides) {
      const left = Math.max(10, Math.floor(total / 2));
      const right = Math.max(10, total - left);
      phases.push({ id: st.id, sec: left, side: 'L', mirror: false, flow, move });
      phases.push({ id: st.id, sec: right, side: 'R', mirror: true, flow, move });
    } else {
      phases.push({ id: st.id, sec: total, side: null, mirror: false, flow, move });
    }
  });
  return phases;
}

function openGuidedStretchPlayer(plan) {
  const phases = expandStretchPhases(plan.steps);
  if (!phases.length) return;
  const totalMoves = phases[phases.length - 1].move;
  const actualPlanMins = Math.max(1, Math.round(phases.reduce((s, p) => s + p.sec, 0) / 60));
  let phaseIdx = 0, remaining = phases[0].sec, running = true, elapsedInStep = 0;
  let switchPrepSec = 0; // 5-sec side-switch preparation countdown before Right side
  let animCtrl = null;
  requestWakeLock();

  function getTotalRemainingSec() {
    let sum = Math.max(0, remaining) + Math.max(0, switchPrepSec);
    for (let i = phaseIdx + 1; i < phases.length; i++) sum += phases[i].sec;
    return sum;
  }

  function paintLive() {
    const ph = phases[phaseIdx];
    const inPrep = switchPrepSec > 0;
    const pct = inPrep
      ? Math.max(0, Math.min(100, Math.round(((5 - switchPrepSec) / 5) * 100)))
      : Math.max(0, Math.min(100, Math.round(((ph.sec - remaining) / Math.max(1, ph.sec)) * 100)));
    const c = document.getElementById('gp-clock');
    const bar = document.getElementById('gp-bar');
    const br = document.getElementById('gp-breath');
    const tot = document.getElementById('gp-total-rem');
    if (c) c.textContent = inPrep ? `換邊 ${switchPrepSec}s` : formatMMSS(Math.max(0, remaining));
    if (bar) bar.style.width = pct + '%';
    if (tot) tot.textContent = `剩餘 ${formatMMSS(getTotalRemainingSec())}`;
    if (br) {
      if (inPrep) {
        br.innerHTML = ic('swap', 'w-3.5 h-3.5') + '準備切換至右側（姿勢已鏡像）…';
      } else {
        const b2 = ((elapsedInStep % 10) + 10) % 10;
        br.innerHTML = ic('wind', 'w-3.5 h-3.5') + (b2 < 4 ? `慢吸氣 (${4 - b2}s)` : `深呼氣放鬆 (${10 - b2}s)`);
      }
    }
  }

  function renderPlayer() {
    const ph = phases[phaseIdx];
    const st = STRETCH_MAP[ph.id];
    if (!st) { advancePhase(); return; }
    const pColor = STRETCH_PART_MAP[st.part]?.color || '#059669';
    const sideColor = ph.side === 'R' ? '#d97706' : '#0284c7';
    const sideLine = ph.side === 'L' ? `第一側（左） ${ph.sec}s · 完成後將提示換邊`
      : ph.side === 'R' ? `第二側（右） ${ph.sec}s · 姿勢已左右鏡像`
      : (ph.flow ? `流動 ${ph.sec}s · 跟着呼吸慢速來回` : `停留 ${ph.sec}s · 雙側同步`);
    const nextPh = phases[phaseIdx + 1];
    const nextLabel = switchPrepSec > 0 ? '立即開始' : (!nextPh ? '完成' : (nextPh.id === ph.id && nextPh.side === 'R' ? '換邊' : '下一個'));
    const gpVm = getPoseViewMeta(st.pose);

    openModal(`
      <div class="bg-[var(--card)] border border-[var(--border)] rounded-2xl ${gpVm.hasAlt ? 'max-w-xl' : 'max-w-lg'} w-full overflow-hidden shadow-2xl fade-in max-h-[94vh] overflow-y-auto">
        <div class="px-5 py-3.5 border-b border-[var(--border)] flex items-center justify-between gap-2">
          <div class="min-w-0">
            <div class="text-xs text-[var(--muted-foreground)] truncate">${escapeHtml(plan.title)}</div>
            <div class="flex items-center gap-2 text-sm font-bold font-mono">
              <span>動作 ${ph.move} / ${totalMoves}</span>
              <span id="gp-total-rem" class="text-xs font-normal text-[var(--muted-foreground)]">剩餘 ${formatMMSS(getTotalRemainingSec())}</span>
            </div>
          </div>
          <button id="gp-close" title="結束拉筋計時" class="p-1.5 rounded-lg hover:bg-[var(--secondary)] text-[var(--muted-foreground)]">${ic('x', 'w-4 h-4')}</button>
        </div>
        <div class="flex gap-1 px-4 pt-3">${phases.map((_, i) => `<div class="h-1.5 flex-1 rounded-full" style="background:${i < phaseIdx ? '#059669' : i === phaseIdx ? pColor : 'var(--border)'}"></div>`).join('')}</div>
        <div class="p-4 sm:p-5 space-y-3.5">
          <div class="text-center">
            <span class="px-2.5 py-0.5 rounded-md text-xs font-bold text-white" style="background:${pColor}">${STRETCH_PART_MAP[st.part]?.name || ''}</span>
            <h2 class="text-lg font-bold mt-1.5">${escapeHtml(st.name)}</h2>
            <div id="gp-side" class="text-xs font-bold mt-1" style="color:${sideColor}">${sideLine}</div>
          </div>
          <div class="rounded-xl pose-stage border border-[var(--border)] p-2.5 sm:p-3">${renderMediaOrPoseStageHTML('gp-pose', st.id, st.pose, getMediaEntry(st.id) ? 'h-48 sm:h-56' : (gpVm.hasAlt ? 'h-32 sm:h-40' : 'h-44'))}</div>
          <div class="text-center space-y-2">
            <div class="flex items-center justify-center gap-2">
              <div id="gp-clock" class="text-4xl font-bold font-mono tabular-nums" style="color:${switchPrepSec > 0 ? '#d97706' : pColor}">${switchPrepSec > 0 ? `換邊 ${switchPrepSec}s` : formatMMSS(remaining)}</div>
              ${switchPrepSec === 0 ? `<button id="gp-plus15" title="延長本段 15 秒" class="px-2 py-1 rounded-lg border border-[var(--border)] bg-[var(--background)] text-xs font-mono font-bold hover:border-[var(--accent)]">+15s</button>` : ''}
            </div>
            <div class="w-full h-2 rounded-full bg-[var(--secondary)] overflow-hidden"><div id="gp-bar" class="h-full rounded-full transition-all duration-300" style="width:0%; background:${switchPrepSec > 0 ? '#d97706' : pColor}"></div></div>
            <div id="gp-breath" class="text-xs font-semibold text-[#059669] flex items-center justify-center gap-1.5">${ic('wind', 'w-3.5 h-3.5')}慢吸氣 (4s)</div>
          </div>
          <div class="p-3 rounded-xl bg-[var(--background)] border border-[var(--border)] text-xs space-y-1">
            ${st.cues.map(c => `<p>· ${escapeHtml(c)}</p>`).join('')}
            <p class="pt-1 font-semibold text-[#059669]">· ${escapeHtml(st.breathing)}</p>
            ${ph.side === 'R' ? `<p class="text-[11px] font-semibold text-[#d97706]">· 目前為對側練習，左右方向與上述示範相反即可。</p>` : ''}
          </div>
          <div class="flex items-center justify-between gap-2">
            <button id="gp-prev" class="btn-ghost px-3 py-2 rounded-xl text-xs font-semibold flex items-center gap-1 ${phaseIdx === 0 ? 'opacity-40 pointer-events-none' : ''}">${ic('chevLeft', 'w-3.5 h-3.5')}上一個</button>
            <button id="gp-toggle" class="px-5 py-2.5 rounded-xl text-white text-xs sm:text-sm font-semibold flex items-center gap-1.5" style="background:${pColor}">${running ? ic('pause', 'w-3.5 h-3.5') + '暫停' : ic('play', 'w-3.5 h-3.5') + '繼續'}</button>
            <button id="gp-next" class="btn-ghost px-3 py-2 rounded-xl text-xs font-semibold flex items-center gap-1">${nextLabel}${ic('chevRight', 'w-3.5 h-3.5')}</button>
          </div>
        </div>
      </div>
    `);
    // Prevent accidental backdrop tap from aborting an active stretch session
    const mRoot = document.getElementById('modal-root');
    if (mRoot) mRoot.onclick = null;
    requestWakeLock();
    animCtrl = startMediaOrPoseAnim('gp-pose-box', st.id, st.pose, 'bodyweight', pColor, {
      mirror: ph.mirror,
      motion: ph.flow ? 'flow' : 'hold',
      altContainerId: gpVm.hasAlt ? 'gp-pose-alt-box' : null,
      viewMode: gpVm.hasAlt ? 'dual' : 'primary'
    });
    bindPoseViewSwitcher('gp-pose', st.pose, animCtrl);
    if (!running && animCtrl?.setPaused) animCtrl.setPaused(true);
    paintLive();
    document.getElementById('gp-close').onclick = closeModal;
    const plus15 = document.getElementById('gp-plus15');
    if (plus15) plus15.onclick = () => {
      remaining += 15;
      ph.sec += 15;
      paintLive();
      showToast('已延長本段伸展 +15 秒');
    };
    document.getElementById('gp-prev').onclick = () => {
      if (phaseIdx <= 0) return;
      phaseIdx--;
      switchPrepSec = 0;
      remaining = phases[phaseIdx].sec;
      elapsedInStep = 0;
      renderPlayer();
    };
    document.getElementById('gp-next').onclick = () => {
      if (switchPrepSec > 0) { switchPrepSec = 0; renderPlayer(); return; }
      advancePhase();
    };
    document.getElementById('gp-toggle').onclick = () => {
      running = !running;
      if (animCtrl?.setPaused) animCtrl.setPaused(!running);
      const b = document.getElementById('gp-toggle');
      if (b) b.innerHTML = running ? ic('pause', 'w-3.5 h-3.5') + '暫停' : ic('play', 'w-3.5 h-3.5') + '繼續';
    };
    if (state.timerInterval) clearInterval(state.timerInterval);
    state.timerInterval = setInterval(() => {
      if (!running) return;
      if (switchPrepSec > 0) {
        switchPrepSec--;
        if (switchPrepSec > 0 && switchPrepSec <= 3) playCountdownBeep(false);
        if (switchPrepSec === 0) { playCountdownBeep(true); renderPlayer(); return; }
        paintLive();
        return;
      }
      remaining--;
      elapsedInStep++;
      if (remaining > 0 && remaining <= 3) playCountdownBeep(false);
      if (remaining <= 0) { playCountdownBeep(true); advancePhase(); return; }
      paintLive();
    }, 1000);
  }

  function advancePhase() {
    if (phaseIdx < phases.length - 1) {
      const prev = phases[phaseIdx];
      phaseIdx++;
      const next = phases[phaseIdx];
      remaining = next.sec;
      elapsedInStep = 0;
      if (prev.id === next.id && next.side === 'R') {
        switchPrepSec = 5;
        playBeep(587, 160);
      } else {
        switchPrepSec = 0;
      }
      renderPlayer();
    } else {
      playBeep(880, 200); setTimeout(() => playBeep(1174, 280), 200); closeModal();
      if (plan.onComplete) plan.onComplete();
      else { state.stretchLogs.unshift({ id: 'sl_' + Date.now(), date: formatDateISO(new Date()), title: plan.title, minutes: plan.minutes || actualPlanMins }); savePersisted(); showToast(`已完成「${plan.title}」`, 'success'); render(); }
    }
  }
  renderPlayer();
}

function openCustomGoalModal() {
  const cg = { ...DEFAULT_CUSTOM_GOAL, ...(state.customGoal || {}) };
  openModal(`
    <div class="bg-[var(--card)] border border-[var(--border)] rounded-2xl max-w-md w-full overflow-hidden shadow-2xl fade-in max-h-[92vh] overflow-y-auto">
      <div class="px-5 py-3.5 border-b border-[var(--border)] flex items-center justify-between gap-2">
        <div>
          <div class="text-xs font-bold uppercase tracking-wider text-[var(--accent)]">CUSTOM PERSONAL GOAL</div>
          <h2 class="text-base font-bold mt-0.5">自訂個人訓練目標</h2>
        </div>
        <button id="cg-close" class="p-1.5 rounded-lg hover:bg-[var(--secondary)] text-[var(--muted-foreground)]">${ic('x', 'w-4 h-4')}</button>
      </div>
      <div class="p-5 space-y-3.5 text-xs">
        <label class="block space-y-1">
          <span class="font-semibold">目標名稱</span>
          <input id="cg-name" type="text" maxlength="16" value="${escapeHtml(cg.name)}" placeholder="例：備賽雕線 / 膝傷恢復期" class="w-full px-3 py-2 rounded-xl bg-[var(--background)] border border-[var(--border)] text-sm font-semibold" />
        </label>
        <div class="grid grid-cols-2 gap-2.5">
          <label class="block space-y-1">
            <span class="font-semibold">目標最低下數</span>
            <input id="cg-rmin" type="number" inputmode="numeric" min="1" max="40" value="${cg.repMin}" class="w-full px-3 py-2 rounded-xl bg-[var(--background)] border border-[var(--border)] font-mono text-sm font-bold" />
          </label>
          <label class="block space-y-1">
            <span class="font-semibold">目標最高下數（達標升重）</span>
            <input id="cg-rmax" type="number" inputmode="numeric" min="2" max="60" value="${cg.repMax}" class="w-full px-3 py-2 rounded-xl bg-[var(--background)] border border-[var(--border)] font-mono text-sm font-bold" />
          </label>
        </div>
        <label class="block space-y-1">
          <span class="font-semibold">預設組間休息（秒）</span>
          <input id="cg-rest" type="number" inputmode="numeric" min="15" max="300" step="5" value="${cg.restSec}" class="w-full px-3 py-2 rounded-xl bg-[var(--background)] border border-[var(--border)] font-mono text-sm font-bold" />
        </label>
        <div class="grid grid-cols-3 gap-2">
          <label class="block space-y-1">
            <span class="font-semibold">單動作組數</span>
            <select id="cg-sets" class="w-full px-2 py-2 rounded-xl bg-[var(--background)] border border-[var(--border)] font-semibold">
              <option value="0.65" ${cg.setsMult <= 0.7 ? 'selected' : ''}>65% 精簡</option>
              <option value="0.8" ${cg.setsMult > 0.7 && cg.setsMult <= 0.9 ? 'selected' : ''}>80% 輕量</option>
              <option value="1" ${cg.setsMult > 0.9 && cg.setsMult <= 1.05 ? 'selected' : ''}>100% 標準</option>
              <option value="1.2" ${cg.setsMult > 1.05 && cg.setsMult <= 1.3 ? 'selected' : ''}>120% 高量</option>
              <option value="1.35" ${cg.setsMult > 1.3 ? 'selected' : ''}>135% 極致</option>
            </select>
          </label>
          <label class="block space-y-1">
            <span class="font-semibold">每週肌群目標</span>
            <select id="cg-weekly" class="w-full px-2 py-2 rounded-xl bg-[var(--background)] border border-[var(--border)] font-semibold">
              <option value="0.7" ${cg.weeklyScale <= 0.75 ? 'selected' : ''}>70% 維持</option>
              <option value="0.85" ${cg.weeklyScale > 0.75 && cg.weeklyScale <= 0.92 ? 'selected' : ''}>85% 適中</option>
              <option value="1" ${cg.weeklyScale > 0.92 && cg.weeklyScale <= 1.08 ? 'selected' : ''}>100% 標準</option>
              <option value="1.2" ${cg.weeklyScale > 1.08 ? 'selected' : ''}>120% 強化</option>
            </select>
          </label>
          <label class="block space-y-1">
            <span class="font-semibold">有氧週目標</span>
            <select id="cg-cardio" class="w-full px-2 py-2 rounded-xl bg-[var(--background)] border border-[var(--border)] font-semibold">
              <option value="0.6" ${cg.cardioBias <= 0.75 ? 'selected' : ''}>60% 低</option>
              <option value="1" ${cg.cardioBias > 0.75 && cg.cardioBias <= 1.15 ? 'selected' : ''}>100% 均衡</option>
              <option value="1.4" ${cg.cardioBias > 1.15 ? 'selected' : ''}>140% 加強</option>
            </select>
          </label>
        </div>
        <p class="text-[11px] text-[var(--muted-foreground)] leading-relaxed">儲存後將自動同步調整：新動作預設組數與次數、雙重漸進升重上限、組間休息計時器、教練週容量目標與有氧建議。</p>
        <div class="flex justify-end gap-2 pt-2 border-t border-[var(--border)]">
          <button id="cg-cancel" class="btn-ghost px-3.5 py-2 rounded-xl font-semibold">取消</button>
          <button id="cg-save" class="px-4 py-2 rounded-xl text-white font-semibold" style="background:var(--accent)">套用自訂目標</button>
        </div>
      </div>
    </div>
  `);
  document.getElementById('cg-close').onclick = closeModal;
  document.getElementById('cg-cancel').onclick = closeModal;
  document.getElementById('cg-save').onclick = () => {
    const rMin = Math.max(1, Math.min(40, Math.round(Number(document.getElementById('cg-rmin').value) || 8)));
    const rMax = Math.max(rMin, Math.min(60, Math.round(Number(document.getElementById('cg-rmax').value) || 12)));
    const restSec = Math.max(15, Math.min(300, Math.round(Number(document.getElementById('cg-rest').value) || 90)));
    state.customGoal = {
      name: (document.getElementById('cg-name').value || '自訂目標').trim() || '自訂目標',
      repMin: rMin,
      repMax: rMax,
      restSec,
      setsMult: Number(document.getElementById('cg-sets').value) || 1.0,
      weeklyScale: Number(document.getElementById('cg-weekly').value) || 1.0,
      cardioBias: Number(document.getElementById('cg-cardio').value) || 1.0
    };
    setTrainingGoal('custom');
    closeModal();
    const gm = getActiveGoalMeta('custom');
    showToast(`已套用自訂目標「${gm.name}」（${gm.desc}）`, 'success');
    render();
  };
}

function openStretchDetailModal(stId) {
  const st = STRETCH_MAP[stId]; if (!st) return;
  const totalSec = st.sides ? st.duration * 2 : st.duration, pColor = STRETCH_PART_MAP[st.part]?.color || '#059669';
  const doseNote = st.sides
    ? `計時先左側 ${st.duration} 秒，再右側 ${st.duration} 秒，右側姿勢會左右鏡像。`
    : `單次停留 ${st.duration} 秒，不用換邊。`;
  const sdVm = getPoseViewMeta(st.pose);
  openModal(`
    <div class="bg-[var(--card)] border border-[var(--border)] rounded-2xl ${sdVm.hasAlt ? 'max-w-xl' : 'max-w-lg'} w-full overflow-hidden shadow-2xl fade-in max-h-[92vh] overflow-y-auto">
      <div class="px-5 py-3.5 border-b border-[var(--border)] flex items-center justify-between gap-2">
        <div><span class="px-2.5 py-0.5 rounded-md text-xs font-bold text-white" style="background:${pColor}">${STRETCH_PART_MAP[st.part]?.name}</span><h2 class="text-base font-bold mt-1">${escapeHtml(st.name)}</h2></div>
        <button id="sd-close" class="p-1.5 rounded-lg hover:bg-[var(--secondary)] text-[var(--muted-foreground)]">${ic('x', 'w-4 h-4')}</button>
      </div>
      <div class="p-4 sm:p-5 space-y-4">
        <div class="rounded-xl pose-stage border border-[var(--border)] p-2.5 sm:p-3">
          ${renderMediaOrPoseStageHTML('sd-pose', st.id, st.pose, getMediaEntry(st.id) ? 'h-48 sm:h-56' : (sdVm.hasAlt ? 'h-36 sm:h-44' : 'h-44'))}
        </div>
        <div class="p-3.5 rounded-xl bg-[var(--background)] border border-[var(--border)] space-y-1.5 text-xs sm:text-sm">${st.cues.map((c, i) => `<p><strong style="color:${pColor}">${i + 1}.</strong> ${escapeHtml(c)}</p>`).join('')}<p class="pt-1 text-xs font-semibold text-[#059669] flex items-center gap-1">${ic('wind', 'w-3.5 h-3.5')}${escapeHtml(st.breathing)}</p><p class="text-xs text-[var(--muted-foreground)]">${doseNote}${st.motion === 'flow' ? '這是流動動作，姿勢會來回，不要死撐。' : ''}</p></div>
        <div class="flex justify-end"><button id="sd-timer" class="px-4 py-2 rounded-xl text-white text-xs sm:text-sm font-semibold flex items-center gap-1.5" style="background:${pColor}">${ic('play', 'w-3.5 h-3.5')}立即計時伸展</button></div>
      </div>
    </div>
  `);
  const sdAnim = startMediaOrPoseAnim('sd-pose-box', st.id, st.pose, 'bodyweight', pColor, {
    motion: st.motion === 'flow' ? 'flow' : 'hold',
    altContainerId: sdVm.hasAlt ? 'sd-pose-alt-box' : null,
    viewMode: sdVm.hasAlt ? 'dual' : 'primary'
  });
  if (!getMediaEntry(st.id)) bindPoseViewSwitcher('sd-pose', st.pose, sdAnim);
  document.getElementById('sd-close').onclick = closeModal;
  document.getElementById('sd-timer').onclick = () => openGuidedStretchPlayer({ title: `單項伸展：${st.name}`, minutes: Math.max(1, Math.round(totalSec / 60)), steps: [{ id: st.id, sec: totalSec }] });
}

function openPlanPreviewModal(planId) {
  const plan = STRETCH_PLANS.find(p => p.id === planId); if (!plan) return;
  openModal(`
    <div class="bg-[var(--card)] border border-[var(--border)] rounded-2xl max-w-xl w-full max-h-[90vh] overflow-y-auto shadow-2xl fade-in">
      <div class="sticky top-0 z-10 bg-[var(--card)]/95 backdrop-blur border-b border-[var(--border)] px-5 py-3.5 flex items-center justify-between gap-2">
        <div><div class="flex items-center gap-2 text-xs"><span class="px-2.5 py-0.5 rounded-md font-bold text-white" style="background:#059669">${plan.minutes} 分鐘</span><span class="px-2 py-0.5 rounded-md bg-[var(--secondary)]">${escapeHtml(plan.focus)}</span></div><h2 class="text-base sm:text-lg font-bold mt-1">${escapeHtml(plan.title)}</h2></div>
        <button id="pp-close" class="p-1.5 rounded-lg hover:bg-[var(--secondary)] text-[var(--muted-foreground)]">${ic('x', 'w-4 h-4')}</button>
      </div>
      <div class="p-5 space-y-4">
        <p class="text-xs sm:text-sm text-[var(--muted-foreground)]">${escapeHtml(plan.desc)}</p>
        <p class="text-xs text-[var(--muted-foreground)]">需換邊的動作會拆成左右兩段，第二側姿勢圖會鏡像。計劃總長不變。動作庫與練後拉筋維持每側 30 秒。</p>
        <div class="space-y-2">${plan.steps.map((step, i) => {
          const st = STRETCH_MAP[step.id], pc = STRETCH_PART_MAP[st.part]?.color || '#059669';
          const left = Math.floor(step.sec / 2);
          const dose = st.sides ? `左 ${left}s＋右 ${step.sec - left}s` : `${step.sec}s`;
          const kind = st.sides ? '左右分段（右側鏡像）' : (st.motion === 'flow' ? '流動來回' : '雙側同步');
          return `<div class="p-2.5 rounded-xl bg-[var(--background)] border border-[var(--border)] flex items-center gap-3"><div class="w-16 h-11 rounded-lg bg-[var(--card)] border border-[var(--border)] shrink-0 overflow-hidden">${renderItemThumbHTML(st.id, st.pose, st.motion === 'flow' ? 0.35 : 0.9, 'bodyweight', pc)}</div><div class="flex-1 min-w-0"><div class="text-xs sm:text-sm font-bold truncate">${i + 1}. ${escapeHtml(st.name)}</div><div class="text-xs text-[var(--muted-foreground)]">${STRETCH_PART_MAP[st.part]?.name} · ${kind}</div></div><span class="text-xs font-mono font-semibold shrink-0" style="color:${pc}">${dose}</span></div>`;
        }).join('')}</div>
        <button id="pp-start" class="w-full py-2.5 rounded-xl text-white text-sm font-semibold flex items-center justify-center gap-1.5" style="background:#059669">${ic('play', 'w-4 h-4')}開始跟練計時（${plan.minutes} 分鐘）</button>
      </div>
    </div>
  `);
  document.getElementById('pp-close').onclick = closeModal;
  document.getElementById('pp-start').onclick = () => openGuidedStretchPlayer(plan);
}

// =========================================================================
// HIIT / TABATA / EMOM / NORWEGIAN 4x4 INTERVAL CONDITIONING TIMER MODAL
// =========================================================================
const INTERVAL_PRESETS = {
  tabata: { id: 'tabata', name: 'Tabata 經典', work: 20, rest: 10, rounds: 8, zone: 5, color: '#e11d48', desc: '20 秒極限全力 / 10 秒休 × 8 輪（共 4 分鐘）' },
  hiit_40_20: { id: 'hiit_40_20', name: 'HIIT 燃脂 40/20', work: 40, rest: 20, rounds: 10, zone: 4, color: '#f97316', desc: '40 秒高強度輸出 / 20 秒緩和 × 10 輪（共 10 分鐘）' },
  emom_10: { id: 'emom_10', name: 'EMOM 10 分鐘', work: 50, rest: 10, rounds: 10, zone: 4, color: '#0284c7', desc: '每分鐘做完目標下數，剩餘時間休息 × 10 輪' },
  norwegian: { id: 'norwegian', name: '挪威 4×4 VO2max', work: 240, rest: 180, rounds: 4, zone: 5, color: '#7c3aed', desc: '4 分鐘 Zone 4–5 高強度 / 3 分鐘輕鬆 × 4 輪（28 分）' }
};

function openIntervalTimerModal(presetKey = 'tabata') {
  const init = INTERVAL_PRESETS[presetKey] || INTERVAL_PRESETS.tabata;
  let cfg = { work: init.work, rest: init.rest, rounds: init.rounds, zone: init.zone, name: init.name };
  let phase = 'ready'; // ready | work | rest | done
  let curRound = 1, remain = 5, running = false;

  const paint = () => {
    const phaseMeta = phase === 'work' ? { label: '全力輸出 (WORK)', col: '#e11d48', bg: 'rgba(225,29,72,0.12)' }
      : phase === 'rest' ? { label: '恢復換氣 (REST)', col: '#059669', bg: 'rgba(5,150,105,0.12)' }
      : phase === 'done' ? { label: '間歇完成！', col: '#0284c7', bg: 'rgba(2,132,199,0.12)' }
      : { label: '預備起跑 (READY)', col: '#d97706', bg: 'rgba(217,119,6,0.12)' };
    const totalMins = Math.max(1, Math.round(((cfg.work + cfg.rest) * cfg.rounds) / 60));

    openModal(`
      <div class="w-full max-w-md rounded-2xl bg-[var(--card)] border border-[var(--border)] shadow-2xl overflow-hidden fade-in max-h-[92vh] overflow-y-auto">
        <div class="px-5 py-3.5 border-b border-[var(--border)] flex items-center justify-between">
          <h3 class="text-sm sm:text-base font-bold flex items-center gap-2">${ic('flame', 'w-4 h-4 text-[#f97316]')}間歇體能計時器（HIIT / Tabata / EMOM）</h3>
          <button id="iv-close" class="p-1.5 rounded-lg hover:bg-[var(--secondary)]">${ic('x', 'w-4 h-4')}</button>
        </div>
        <div class="p-4 sm:p-5 space-y-4">
          <div class="grid grid-cols-2 gap-1.5">
            ${Object.values(INTERVAL_PRESETS).map(p => `
              <button data-iv-preset="${p.id}" class="p-2 rounded-xl border text-left transition-all ${cfg.name === p.name ? 'text-white shadow-sm' : 'bg-[var(--background)] border-[var(--border)]'}" style="${cfg.name === p.name ? `background:${p.color}; border-color:${p.color}` : ''}">
                <div class="text-xs font-bold">${p.name}</div>
                <div class="text-xs opacity-80 font-mono">${p.work}s / ${p.rest}s × ${p.rounds}</div>
              </button>`).join('')}
          </div>

          <div class="rounded-2xl p-5 text-center space-y-2 border" style="background:${phaseMeta.bg}; border-color:${phaseMeta.col}">
            <div class="text-xs font-bold tracking-wide" style="color:${phaseMeta.col}">${phaseMeta.label}</div>
            <div class="text-5xl font-bold font-mono tabular-nums" style="color:${phaseMeta.col}">${formatMMSS(remain)}</div>
            <div class="text-xs font-mono text-[var(--muted-foreground)]">第 <strong>${Math.min(curRound, cfg.rounds)} / ${cfg.rounds}</strong> 輪 · 預估總長 ${totalMins} 分鐘 · 目標 Zone ${cfg.zone}</div>
          </div>

          <div class="grid grid-cols-3 gap-2 text-xs">
            <label class="p-2 rounded-xl bg-[var(--background)] border border-[var(--border)] space-y-1">
              <span class="text-[var(--muted-foreground)] block">衝刺(秒)</span>
              <input id="iv-work" type="number" inputmode="numeric" min="5" max="600" value="${cfg.work}" class="w-full bg-transparent font-mono font-bold text-sm" />
            </label>
            <label class="p-2 rounded-xl bg-[var(--background)] border border-[var(--border)] space-y-1">
              <span class="text-[var(--muted-foreground)] block">休息(秒)</span>
              <input id="iv-rest" type="number" inputmode="numeric" min="0" max="300" value="${cfg.rest}" class="w-full bg-transparent font-mono font-bold text-sm" />
            </label>
            <label class="p-2 rounded-xl bg-[var(--background)] border border-[var(--border)] space-y-1">
              <span class="text-[var(--muted-foreground)] block">總輪數</span>
              <input id="iv-rounds" type="number" inputmode="numeric" min="1" max="30" value="${cfg.rounds}" class="w-full bg-transparent font-mono font-bold text-sm" />
            </label>
          </div>

          <div class="flex items-center gap-2">
            <button id="iv-toggle" class="flex-1 py-2.5 rounded-xl text-white text-sm font-bold flex items-center justify-center gap-1.5" style="background:${running ? '#d97706' : 'var(--accent)'}">${running ? ic('pause', 'w-4 h-4') : ic('play', 'w-4 h-4')}${running ? '暫停' : phase === 'done' ? '重新開始' : '開始計時'}</button>
            <button id="iv-reset" class="btn-ghost px-3.5 py-2.5 rounded-xl text-xs font-semibold">重置</button>
          </div>

          <button id="iv-log-done" class="w-full py-2 rounded-xl border border-[#06b6d4] text-[#0891b2] text-xs font-bold flex items-center justify-center gap-1.5" style="background:color-mix(in srgb, #06b6d4 10%, var(--card))">${ic('check', 'w-3.5 h-3.5')}將本次 ${totalMins} 分鐘間歇 (Z${cfg.zone}) 記進今日日誌</button>
        </div>
      </div>
    `);

    document.getElementById('iv-close').onclick = closeModal;
    document.querySelectorAll('[data-iv-preset]').forEach(b => b.onclick = () => {
      stopModalTimers();
      const p = INTERVAL_PRESETS[b.dataset.ivPreset];
      cfg = { work: p.work, rest: p.rest, rounds: p.rounds, zone: p.zone, name: p.name };
      phase = 'ready'; curRound = 1; remain = 5; running = false;
      paint();
    });
    const syncInputs = () => {
      cfg.work = Math.max(5, Math.min(600, parseInt(document.getElementById('iv-work').value, 10) || 20));
      cfg.rest = Math.max(0, Math.min(300, parseInt(document.getElementById('iv-rest').value, 10) || 10));
      cfg.rounds = Math.max(1, Math.min(30, parseInt(document.getElementById('iv-rounds').value, 10) || 8));
      cfg.name = '自訂間歇';
    };
    ['iv-work', 'iv-rest', 'iv-rounds'].forEach(id => {
      document.getElementById(id).onchange = () => { if (!running) { syncInputs(); phase = 'ready'; curRound = 1; remain = 5; paint(); } };
    });
    document.getElementById('iv-reset').onclick = () => {
      stopModalTimers(); phase = 'ready'; curRound = 1; remain = 5; running = false; paint();
    };
    document.getElementById('iv-toggle').onclick = () => {
      if (phase === 'done') { phase = 'ready'; curRound = 1; remain = 5; }
      running = !running;
      if (running) {
        syncInputs();
        playBeep(660, 120);
        paint();
        state.timerInterval = setInterval(() => {
          remain--;
          if (remain > 0 && remain <= 3) playBeep(523, 90);
          if (remain <= 0) {
            if (phase === 'ready') {
              phase = 'work'; remain = cfg.work; playBeep(880, 260);
            } else if (phase === 'work') {
              if (curRound >= cfg.rounds) {
                phase = 'done'; running = false; stopModalTimers(); playBeep(1046, 360);
              } else if (cfg.rest > 0) {
                phase = 'rest'; remain = cfg.rest; playBeep(440, 220);
              } else {
                curRound++; remain = cfg.work; playBeep(880, 240);
              }
            } else if (phase === 'rest') {
              curRound++; phase = 'work'; remain = cfg.work; playBeep(880, 260);
            }
          }
          paint();
        }, 1000);
      } else {
        stopModalTimers();
        paint();
      }
    };
    document.getElementById('iv-log-done').onclick = () => {
      stopModalTimers();
      const totMin = Math.max(1, Math.round(((cfg.work + cfg.rest) * cfg.rounds) / 60));
      const exId = cfg.name.includes('挪威') ? 'cardio_sprint_intervals' : 'cardio_burpee';
      const ex = EX_MAP[exId] || EX_MAP['cardio_burpee'];
      const entry = {
        id: ex.id, variantId: null, weightUnit: 'kg', unit: '分', supersetNext: false,
        sets: [{ weight: 0, reps: totMin, zone: cfg.zone, type: 'N', done: true }]
      };
      const existIdx = state.queue.findIndex(q => q.id === ex.id);
      if (existIdx >= 0) state.queue[existIdx].sets.push({ weight: 0, reps: totMin, zone: cfg.zone, type: 'N', done: true });
      else state.queue.push(entry);
      if (!state.workoutStartTs) state.workoutStartTs = Date.now();
      closeModal();
      state.tab = 'train';
      showToast(`已記錄 ${totMin} 分鐘「${cfg.name} (Z${cfg.zone})」至今日日誌`, 'success');
      render();
    };
  };
  paint();
}

// =========================================================================
// TAB 1: FOCUSED WORKOUT BUILDER (ZERO HORIZONTAL SCROLL · CLEAR FOCUS)
// =========================================================================
function renderTrainFocusStrip() {
  const meso = getMesocyclePhase();
  const todaySplit = getTodaySplitInfo();
  const activeGoal = getActiveGoalMeta();
  const totalSets = state.queue.reduce((s, q) => s + q.sets.length, 0);
  const doneSets = state.queue.reduce((s, q) => s + q.sets.filter(x => x.done).length, 0);
  const liveVolKg = state.queue.reduce((sum, q) => {
    const ex = EX_MAP[q.id];
    return sum + q.sets.reduce((s2, st) => s2 + (st.reps || 0) * getEffectiveSetLoadKg(ex, st), 0);
  }, 0);
  const liveCardioMin = state.queue.reduce((sum, q) => isCardioEx(EX_MAP[q.id]) ? sum + q.sets.reduce((s2, st) => s2 + (Number(st.reps) || 0), 0) : sum, 0);
  const pct = totalSets > 0 ? Math.round((doneSets / totalSets) * 100) : 0;
  const hSnap = getLatestHealthSnapshot();
  const hasHealthAlert = Boolean(hSnap.bpClass?.high || hSnap.isHighSteps);

  return `
    <section class="hero-panel rounded-2xl px-3.5 sm:px-4 py-3 space-y-2.5">
      <div class="flex items-center justify-between gap-2 flex-nowrap">
        <div class="flex items-center gap-2 min-w-0 flex-1">
          <span class="w-2.5 h-2.5 rounded-full shrink-0" style="background:${totalSets > 0 ? '#10b981' : todaySplit.meta.color}"></span>
          ${totalSets > 0 ? `
            <div class="flex items-center gap-2.5 flex-wrap font-mono text-xs sm:text-sm min-w-0">
              <span class="font-sans font-bold">進行中</span>
              <span><strong>${doneSets}/${totalSets}</strong> 組</span>
              ${liveVolKg > 0 ? `<span><strong id="hero-live-vol">${fmtVolume(liveVolKg)}</strong>${state.volumeUnit}</span>` : ''}
              ${liveCardioMin > 0 ? `<span><strong>${liveCardioMin}</strong>分有氧</span>` : ''}
              <span id="hero-stopwatch" class="font-bold">${formatMMSS(state.workoutElapsedSec)}</span>
            </div>
          ` : `
            <div class="min-w-0 flex-1">
              <div class="text-xs sm:text-sm font-bold truncate">${todaySplit.weekdayLabel} · ${escapeHtml(todaySplit.meta.label)} <span class="font-normal opacity-75 hidden sm:inline">（${EXERCISES.length} 項全能動作）</span></div>
            </div>
          `}
        </div>
        <div class="flex items-center gap-1.5 shrink-0">
          ${meso.isDeload ? `<button id="focus-go-plan-deload" class="px-2 py-1 rounded-lg text-xs font-bold text-white" style="background:#0d9488">減量</button>` : ''}
          ${state.injuryShields.length ? `<button id="focus-go-plan-inj" class="px-2 py-1 rounded-lg text-xs font-bold text-white flex items-center gap-1" style="background:#e11d48">${ic('shieldAlert', 'w-3 h-3')}${state.injuryShields.length}</button>` : ''}
          ${totalSets > 0 ? `<button id="hero-abort-workout" title="取消並清空目前課表" class="px-2.5 py-1.5 rounded-xl text-xs font-semibold border border-white/25 hover:bg-[#e11d48]/85 hover:border-[#e11d48] text-white flex items-center gap-1 transition-colors">${ic('x', 'w-3.5 h-3.5')}取消</button>` : ''}
          ${totalSets === 0 && todaySplit.dayCode !== 'rest' ? `<button id="hero-load-split" class="px-2.5 sm:px-3 py-1.5 rounded-xl text-xs font-bold text-white flex items-center gap-1" style="background:var(--accent)">${ic('zap', 'w-3.5 h-3.5')}載入課表</button>` : ''}
          ${totalSets === 0 ? `<button id="hero-open-drawer" class="lg:hidden px-2.5 py-1.5 rounded-xl text-xs font-semibold border border-white/25 hover:bg-white/10">日誌</button>` : ''}
          ${totalSets === 0 ? `<button id="hero-edit-split" class="px-2.5 py-1.5 rounded-xl text-xs font-semibold border border-white/25 hover:bg-white/10">排程</button>` : ''}
        </div>
      </div>

      <!-- Compact Collapsible Personal Goal Prescription (7 Presets + 1 Custom) -->
      <div class="pt-1.5 border-t border-white/15 space-y-2">
        <div class="flex items-center justify-between gap-2 text-xs">
          <button id="hero-toggle-goals" class="flex items-center gap-1.5 min-w-0 px-2.5 py-1 rounded-lg bg-black/25 hover:bg-black/35 border border-white/15 transition-colors text-left">
            <span class="w-2 h-2 rounded-full shrink-0" style="background:${activeGoal.color}"></span>
            <span class="font-bold shrink-0">${escapeHtml(activeGoal.name)}</span>
            <span class="opacity-80 text-[11px] truncate">${activeGoal.repRange[0]}–${activeGoal.repRange[1]}下 · 休${activeGoal.restSec}s</span>
            <span class="opacity-75 shrink-0 transition-transform ${state.goalDrawerOpen ? 'rotate-180' : ''}">${ic('chevDown', 'w-3 h-3')}</span>
          </button>
          <div class="flex items-center gap-1.5 shrink-0">
            ${activeGoal.id === 'custom' ? `<button id="hero-edit-custom-goal" class="px-2 py-1 rounded-lg border border-white/25 bg-white/10 hover:bg-white/20 text-[11px] font-bold">參數</button>` : ''}
          </div>
        </div>
        ${state.goalDrawerOpen ? `
          <div class="space-y-1.5 fade-in">
            <div class="grid grid-cols-4 gap-1 p-1 rounded-xl bg-black/25 border border-white/10">
              ${TRAINING_GOALS.map(g => {
                const gm = g.id === 'custom' ? getActiveGoalMeta('custom') : g;
                const act = activeGoal.id === g.id;
                return `<button data-set-goal="${g.id}" title="${escapeHtml(gm.desc)}" class="py-1.5 px-1.5 rounded-lg text-xs font-bold transition-all text-center truncate ${act ? 'text-white shadow-sm' : 'opacity-75 hover:opacity-100 hover:bg-white/10'}" style="${act ? `background:${g.color}` : ''}">${g.short}</button>`;
              }).join('')}
            </div>
            <div class="text-[11px] opacity-85 truncate px-0.5">${escapeHtml(activeGoal.name)}：${escapeHtml(activeGoal.desc)}</div>
          </div>
        ` : ''}
      </div>

      ${hasHealthAlert ? `
        <div class="flex flex-wrap items-center gap-1.5 pt-1.5 border-t border-white/15 text-[11px]">
          ${hSnap.bpClass?.high ? `<button data-open-health="1" class="px-2 py-0.5 rounded-lg font-bold bg-[#e11d48]/85 text-white flex items-center gap-1">${ic('shieldAlert', 'w-3 h-3')}血壓 ${hSnap.bpSys}/${hSnap.bpDia} · 避免閉氣發力</button>` : ''}
          ${hSnap.isHighSteps ? `<button data-open-health="1" class="px-2 py-0.5 rounded-lg font-bold bg-[#d97706]/85 text-white flex items-center gap-1">${ic('activity', 'w-3 h-3')}高步數 ${hSnap.steps.toLocaleString()} 步 · 下肢微調</button>` : ''}
        </div>
      ` : ''}

      ${totalSets > 0 ? `<div class="w-full h-1.5 rounded-full bg-white/15 overflow-hidden"><div class="h-full rounded-full transition-all duration-300" style="width:${pct}%; background:${pct === 100 ? '#10b981' : '#38bdf8'}"></div></div>` : ''}
    </section>
  `;
}

// =========================================================================
// TAB 2 (DEDICATED PAGE): WEEKLY SPLIT + MESOCYCLE + INJURY SHIELD + 24 TEMPLATES
// =========================================================================
const PLAN_TPL_CATS = [
  { id: 'all', label: '全部課表' },
  { id: 'strength', label: '肌力增肌' },
  { id: 'power', label: '爆發力' },
  { id: 'cardio', label: '心肺 HIIT' },
  { id: 'endurance', label: '肌耐力' },
  { id: 'hybrid', label: '混合體能' }
];

function renderPlanTab() {
  const meso = getMesocyclePhase();
  const todaySplit = getTodaySplitInfo();
  const split = state.weeklySplit || getDefaultWeeklySplit();
  const smartWeek = computeSmartWeekSchedule();
  const weekDays = smartWeek.days;
  const todayIdx = Math.max(0, weekDays.findIndex(d => d.isToday));
  const selIdx = (typeof state.selectedPlanDayIdx === 'number' && state.selectedPlanDayIdx >= 0 && state.selectedPlanDayIdx <= 6)
    ? state.selectedPlanDayIdx : todayIdx;
  const selDay = weekDays[selIdx] || weekDays[todayIdx];
  const trainedThisWeek = weekDays.filter(d => d.trained).length;
  const scheduledDays = weekDays.filter(d => d.sched.id !== 'rest').length || 3;
  const ringPct = Math.min(100, Math.round((trainedThisWeek / scheduledDays) * 100));
  const ringR = 23, ringCirc = 2 * Math.PI * ringR, ringOffset = ringCirc * (1 - ringPct / 100);
  const activeSub = state.planSubTab || 'templates';
  const shownTpls = state.planTplCat === 'all' ? WORKOUT_TEMPLATES : WORKOUT_TEMPLATES.filter(t => t.cat === state.planTplCat);

  return `
    <div class="space-y-4 fade-in">
      <!-- 1. Interactive History-Aware Smart Weekly Calendar Hero -->
      <section class="hero-panel rounded-2xl p-4 sm:p-5 space-y-3.5">
        <div class="flex flex-wrap items-center justify-between gap-3">
          <div class="flex items-center gap-3.5 min-w-0">
            <div class="relative w-14 h-14 shrink-0 flex items-center justify-center">
              <svg viewBox="0 0 56 56" class="w-14 h-14 -rotate-90">
                <circle cx="28" cy="28" r="${ringR}" fill="none" stroke="currentColor" stroke-opacity="0.16" stroke-width="5" />
                <circle cx="28" cy="28" r="${ringR}" fill="none" stroke="#10b981" stroke-width="5" stroke-linecap="round" stroke-dasharray="${ringCirc.toFixed(1)}" stroke-dashoffset="${ringOffset.toFixed(1)}" />
              </svg>
              <div class="absolute inset-0 flex flex-col items-center justify-center font-mono">
                <span class="text-xs font-bold leading-none">${ringPct}%</span>
                <span class="opacity-70 leading-none mt-0.5" style="font-size:9px">本週</span>
              </div>
            </div>
            <div class="min-w-0 space-y-0.5">
              <div class="text-xs opacity-75 font-semibold">本週智慧排程（點擊任一日檢視實練）</div>
              <h2 class="text-base sm:text-lg font-bold leading-snug">${todaySplit.weekdayLabel}：${escapeHtml(todaySplit.meta.label)}</h2>
              <div class="text-xs font-mono opacity-85">本週完訓 ${trainedThisWeek}/${scheduledDays} 日 · W${meso.currentWeek}/${meso.totalWeeks}${meso.isDeload ? '（減量週）' : ''}</div>
            </div>
          </div>
          <div class="flex flex-wrap items-center gap-1.5 shrink-0">
            ${smartWeek.hasAnyAdapt ? `<button id="plan-smart-rebalance" class="px-3 py-1.5 rounded-xl text-xs font-semibold bg-[#f59e0b] text-white flex items-center gap-1">${ic('sparkles', 'w-3.5 h-3.5')}依實練智慧重排</button>` : ''}
            <button id="plan-open-interval" class="px-3 py-1.5 rounded-xl text-xs font-semibold border border-white/25 hover:bg-white/10 flex items-center gap-1">${ic('flame', 'w-3.5 h-3.5')}間歇計時</button>
            <button id="plan-load-today" class="px-3.5 py-1.5 rounded-xl text-white text-xs font-semibold flex items-center gap-1 bg-white/15 hover:bg-white/25 border border-white/30 transition-colors">${ic('calendarCheck', 'w-3.5 h-3.5')}${todaySplit.dayCode === 'rest' ? '放鬆拉筋' : '載入今日'}</button>
          </div>
        </div>

        <!-- Clickable Mon-Sun Smart Grid -->
        <div class="grid grid-cols-7 gap-1.5 pt-2 border-t border-current/15">
          ${weekDays.map(d => {
            const isSel = d.idx === selIdx;
            const badgeMeta = d.trained ? (d.actualMeta || d.sched) : d.smartMeta;
            return `
              <button data-plan-select-day="${d.idx}" class="relative flex flex-col items-center gap-1 py-1.5 rounded-xl transition-all ${isSel ? 'ring-2 ring-white bg-white/15' : d.isToday ? 'ring-1 ring-white/50 bg-white/10' : 'bg-white/5 hover:bg-white/10'}">
                <span class="text-[11px] font-mono ${isSel ? 'font-bold' : 'opacity-75'}">${d.shortLbl}</span>
                <span class="w-7 h-7 rounded-lg flex items-center justify-center text-[11px] font-bold" style="background:${d.trained ? '#10b981' : badgeMeta.id !== 'rest' ? `color-mix(in srgb, ${badgeMeta.color} 55%, rgba(148,163,184,0.2))` : 'rgba(148,163,184,0.16)'}; color:#ffffff">
                  ${d.trained ? ic('check', 'w-3.5 h-3.5') : badgeMeta.short}
                </span>
                ${d.adapted ? `<span class="absolute top-1 right-1 w-1.5 h-1.5 rounded-full bg-[#f59e0b]" title="${escapeHtml(d.adaptReason)}"></span>` : ''}
              </button>`;
          }).join('')}
        </div>

        <!-- Selected Day Detail Drawer (Collapsible for ultra-clean height) -->
        ${state.planDayDrawerOpen ? `
        <div class="p-3 rounded-xl bg-black/20 border border-white/15 space-y-2 text-xs">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <div class="font-bold flex items-center gap-1.5">
              <span>${selDay.lbl}（${selDay.iso}）</span>
              ${selDay.isToday ? `<span class="px-1.5 py-0.5 rounded text-[10px] bg-white/20">今天</span>` : ''}
              ${selDay.trained ? `<span class="px-1.5 py-0.5 rounded text-[10px] bg-[#10b981] text-white">已完訓 · ${escapeHtml(selDay.actualMuscles.join('、') || selDay.actualMeta?.short || '')}</span>`
                : selDay.adapted ? `<span class="px-1.5 py-0.5 rounded text-[10px] bg-[#f59e0b] text-white">智慧順延：${escapeHtml(selDay.smartMeta.label)}</span>`
                : `<span class="px-1.5 py-0.5 rounded text-[10px] bg-white/15">排定：${escapeHtml(selDay.sched.label)}</span>`}
            </div>
            <div class="flex items-center gap-1.5">
              ${!selDay.trained ? `
                <select data-split-day="${selDay.idx}" class="px-2 py-1 rounded-lg bg-black/30 border border-white/20 text-xs font-semibold text-white">
                  ${SPLIT_DAY_OPTIONS.map(opt => `<option value="${opt.id}" ${selDay.schedCode === opt.id ? 'selected' : ''} style="color:#0f172a">${opt.label}</option>`).join('')}
                </select>
              ` : ''}
              ${selDay.iso <= formatDateISO(new Date()) ? `<button data-plan-quick-backfill="${selDay.iso}" class="px-2.5 py-1 rounded-lg bg-[#059669] text-white font-semibold hover:opacity-90">${selDay.trained ? '快速補記' : '30秒快速補錄'}</button>` : ''}
            </div>
          </div>

          ${selDay.trained ? `
            <div class="space-y-1.5">
              ${selDay.dayLogs.map(log => `
                <div class="p-2.5 rounded-lg bg-black/25 border border-white/10 space-y-1">
                  <div class="flex items-center justify-between gap-2">
                    <span class="font-bold truncate">${escapeHtml(log.title || (log.muscles || []).map(m => MUSCLE_MAP[m]?.name || m).join('＋') || '訓練紀錄')}</span>
                    <div class="flex items-center gap-2 shrink-0 font-mono text-[11px]">
                      <span>${log.effectiveSets ?? log.totalSets}組 · ${log.durationMin}分</span>
                      <button data-del-log="${log.id}" class="px-1.5 py-0.5 rounded bg-[#e11d48]/80 hover:bg-[#e11d48] text-white font-sans font-semibold">刪除</button>
                    </div>
                  </div>
                  <div class="opacity-85 leading-snug">${(log.items || []).map(it => `${escapeHtml(EX_MAP[it.id]?.name || it.customName || it.id)} (${(it.sets || []).length}組)`).join(' · ')}</div>
                </div>
              `).join('')}
            </div>
          ` : `
            <div class="opacity-85 leading-relaxed">
              ${selDay.adapted ? `${escapeHtml(selDay.adaptReason)}。` : selDay.sched.id === 'rest' ? '此日排定為休息恢復日，可執行 5 分鐘動態暖身或拉筋舒緩。' : `排定目標：${escapeHtml(selDay.sched.label)}；可由右上角直接調整或點擊「30秒快速補錄」紀錄混合訓練。`}
            </div>
          `}
        </div>
        ` : `<div class="text-[11px] opacity-75 text-center">點擊上方任一日方塊即可檢視當天實練紀錄或 30 秒快速補錄</div>`}
      </section>

      <!-- 2. Today Smart Recommendation (Compact + Neglected Muscle Alert + Gym-Aware Adaptation) -->
      ${(() => {
        const rec = getSmartDayRecommendations(state.smartPickTodayId || null);
        const activeToday = rec.todayChoices.find(c => c.tpl.id === rec.chosenTodayId) || rec.todayChoices[0];
        const effIds = activeToday.adaptedIds || activeToday.tpl.ids || [];
        const activePreset = getGymPreset(state.activeGym);
        const previewItems = effIds.slice(0, 5).map(id => {
          const ex = EX_MAP[id]; if (!ex) return null;
          const gm = state.activeGym ? getGymMachinesForExercise(id, state.activeGym) : [];
          return { name: ex.name, brand: gm.length ? gm[0].brand : '' };
        }).filter(Boolean);
        return `
        <section class="surface-card rounded-2xl p-4 space-y-3" style="border-top: 3px solid var(--accent)">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h3 class="text-sm sm:text-base font-bold flex items-center gap-1.5">${ic('sparkles', 'w-4 h-4')}今日智慧推薦（${rec.todayLabel}）</h3>
              <p class="text-xs text-[var(--muted-foreground)] mt-0.5">
                ${rec.yestTrained
                  ? `昨日（${rec.yestLabel}）已練：<span class="font-semibold text-[var(--foreground)]">${escapeHtml(rec.yestMuscleNames.join('、'))}</span>`
                  : `依肌群恢復度、久未練部位與傷痛保護為你動態推薦今日方案`}
              </p>
            </div>
            <span class="px-2 py-0.5 rounded-full text-xs font-mono font-bold text-[#059669] shrink-0" style="background:color-mix(in srgb, #059669 12%, transparent)">恢復 ${activeToday.avgRec}%</span>
          </div>
          ${state.activeGym ? `
            <div class="px-3 py-1.5 rounded-xl text-xs font-semibold flex flex-wrap items-center justify-between gap-1.5 text-[#059669]" style="background:color-mix(in srgb, #059669 10%, var(--background)); border:1px solid color-mix(in srgb, #059669 30%, transparent)">
              <span class="flex items-center gap-1.5">${ic('building', 'w-3.5 h-3.5 shrink-0')}已鎖定「${escapeHtml(activePreset?.name || state.activeGym)}」器械清單推薦</span>
              ${activeToday.gymAdapt?.adaptedCount ? `<span class="text-[11px] opacity-90">已自動替換 ${activeToday.gymAdapt.adaptedCount} 項分店未配備動作</span>` : `<span class="text-[11px] opacity-90">100% 符合分店器械</span>`}
            </div>
          ` : ''}
          ${rec.neglectedBanner ? `
            <div class="px-3 py-1.5 rounded-xl text-xs font-semibold flex items-center gap-1.5 text-[#b45309]" style="background:color-mix(in srgb, #f59e0b 14%, var(--background)); border:1px solid color-mix(in srgb, #f59e0b 35%, transparent)">
              ${ic('alert', 'w-3.5 h-3.5 shrink-0')}<span>${escapeHtml(rec.neglectedBanner)}</span>
            </div>
          ` : ''}
          ${(() => {
            const hSnap = getLatestHealthSnapshot();
            if (!hSnap.bpClass?.high && !hSnap.isHighSteps) return '';
            return `<div class="flex flex-wrap gap-1.5 text-xs">
              ${hSnap.bpClass?.high ? `<button data-open-health="1" class="px-2.5 py-1 rounded-xl font-semibold flex items-center gap-1 text-[#be123c]" style="background:color-mix(in srgb, #e11d48 10%, var(--background)); border:1px solid color-mix(in srgb, #e11d48 32%, transparent)">${ic('shieldAlert', 'w-3.5 h-3.5 shrink-0')}血壓 ${hSnap.bpSys}/${hSnap.bpDia} · 避免閉氣發力</button>` : ''}
              ${hSnap.isHighSteps ? `<button data-open-health="1" class="px-2.5 py-1 rounded-xl font-semibold flex items-center gap-1 text-[#b45309]" style="background:color-mix(in srgb, #f59e0b 12%, var(--background)); border:1px solid color-mix(in srgb, #f59e0b 35%, transparent)">${ic('activity', 'w-3.5 h-3.5 shrink-0')}高步數日 ${hSnap.steps.toLocaleString()} 步 · 已微調下肢恢復</button>` : ''}
            </div>`;
          })()}

          <div class="grid grid-cols-1 sm:grid-cols-3 gap-2">
            ${rec.todayChoices.map((c, idx) => {
              const sel = c.tpl.id === activeToday.tpl.id;
              const badge = idx === 0 ? '今日首選' : idx === 1 ? '肌力替換' : '有氧 / 輕量';
              const cCol = c.tpl.color || (idx === 0 ? '#2563eb' : idx === 1 ? '#7c3aed' : '#059669');
              return `<button data-smart-today-pick="${c.tpl.id}" class="p-2.5 rounded-xl border text-left transition-all ${sel ? 'shadow-sm' : 'bg-[var(--background)] border-[var(--border)] hover:border-[var(--foreground)]/30'}" style="${sel ? `background:color-mix(in srgb, ${cCol} 10%, var(--card)); border-color:${cCol}; border-left:3.5px solid ${cCol}` : `border-left:3px solid color-mix(in srgb, ${cCol} 45%, transparent)`}">
                <div class="flex items-center justify-between gap-1 text-[11px] font-bold">
                  <span style="color:${cCol}">${badge}</span>
                  <span class="font-mono text-[var(--muted-foreground)]">${c.avgRec}%</span>
                </div>
                <div class="text-xs sm:text-sm font-bold truncate mt-0.5 text-[var(--foreground)]">${escapeHtml(c.tpl.name)}</div>
              </button>`;
            }).join('')}
          </div>
          <div class="flex flex-wrap items-center gap-1.5 text-xs text-[var(--muted-foreground)]">
            ${previewItems.map(p => `<span class="px-2 py-0.5 rounded-md bg-[var(--background)] border border-[var(--border)] text-[var(--foreground)]">${escapeHtml(p.name)}${p.brand ? ` <span class="text-[10px] font-semibold" style="color:var(--accent)">· ${escapeHtml(p.brand)}</span>` : ''}</span>`).join('')}
            ${effIds.length > 5 ? `<span>＋${effIds.length - 5} 項</span>` : ''}
          </div>
          <div class="flex flex-wrap items-center gap-2">
            <button data-smart-load-today="${activeToday.tpl.id}" class="flex-1 py-2 px-3 rounded-xl text-white text-xs sm:text-sm font-semibold flex items-center justify-center gap-1.5 hover:opacity-95 shadow-sm" style="background:var(--accent)">${ic('play', 'w-4 h-4')}套用今日課表：${escapeHtml(activeToday.tpl.name)}</button>
            <button data-open-warmup="1" class="py-2 px-3 rounded-xl text-xs font-semibold border border-[var(--border)] bg-[var(--background)] hover:border-[#0d9488] hover:text-[#0d9488] flex items-center gap-1 shrink-0">${ic('sparkles', 'w-3.5 h-3.5 text-[#0d9488]')}${hasWarmupToday() ? '已暖身' : '5分暖身'}</button>
          </div>
        </section>`;
      })()}

      <!-- 3. Compact 4-Subtab Switcher (Elevated Card Pills — Zero Solid-Blue Overload) -->
      <section class="surface-card rounded-2xl p-4 sm:p-5 space-y-4">
        <div class="grid grid-cols-4 gap-1.5 p-1 rounded-xl bg-[var(--background)] border border-[var(--border)]">
          ${[
            { id: 'templates', label: `課表庫 (${WORKOUT_TEMPLATES.length})` },
            { id: 'split', label: '一週範本' },
            { id: 'meso', label: '週期減量' },
            { id: 'injury', label: `傷痛護盾${state.injuryShields.length ? ` (${state.injuryShields.length})` : ''}` }
          ].map(t => `<button data-plan-subtab="${t.id}" class="py-2 px-1.5 rounded-lg text-xs font-bold transition-all text-center ${activeSub === t.id ? 'bg-[var(--card)] text-[var(--foreground)] shadow-sm border border-[var(--border)]' : 'text-[var(--muted-foreground)] hover:text-[var(--foreground)] border border-transparent'}">${t.label}</button>`).join('')}
        </div>

        ${activeSub === 'templates' ? `
          <div class="space-y-3">
            ${(state.customTemplates || []).length > 0 ? `
              <div class="space-y-2">
                <div class="text-xs font-bold text-[#d97706] flex items-center gap-1">${ic('star', 'w-3.5 h-3.5')}我的常用課表 (${state.customTemplates.length})</div>
                <div class="grid sm:grid-cols-2 lg:grid-cols-3 gap-2">
                  ${state.customTemplates.map(ct => `
                    <div class="p-3 rounded-xl bg-[var(--background)] border border-[#d97706]/40 flex flex-col justify-between gap-2">
                      <div class="space-y-0.5">
                        <div class="flex items-center justify-between gap-1">
                          <span class="text-xs sm:text-sm font-bold truncate">${escapeHtml(ct.name)}</span>
                          <button data-del-custom-tpl="${ct.id}" class="text-[11px] text-[var(--muted-foreground)] hover:text-[#e11d48] shrink-0">刪除</button>
                        </div>
                        <div class="text-xs text-[var(--muted-foreground)] line-clamp-1">${(ct.ids || []).map(id => EX_MAP[id]?.name || id).join(' · ')}</div>
                      </div>
                      <button data-load-custom-tpl="${ct.id}" class="w-full py-1.5 rounded-lg text-xs font-bold border transition-colors" style="background:color-mix(in srgb, #d97706 13%, var(--card)); color:#d97706; border-color:color-mix(in srgb, #d97706 40%, transparent)">套用我的課表</button>
                    </div>
                  `).join('')}
                </div>
              </div>
            ` : ''}
            <div class="grid grid-cols-3 sm:grid-cols-6 gap-1.5">
              ${(() => {
                const catColors = { all: '#475569', hypertrophy: '#2563eb', power: '#f97316', cardio: '#06b6d4', endurance: '#059669', hybrid: '#7c3aed' };
                return PLAN_TPL_CATS.map(c => {
                  const act = state.planTplCat === c.id;
                  const cc = catColors[c.id] || '#475569';
                  return `<button data-plan-tpl-cat="${c.id}" class="py-1.5 px-2 rounded-xl text-xs font-bold border transition-all text-center ${act ? 'shadow-sm' : 'bg-[var(--background)] border-[var(--border)] text-[var(--muted-foreground)] hover:text-[var(--foreground)]'}" style="${act ? `background:color-mix(in srgb, ${cc} 13%, var(--card)); border-color:${cc}; color:${cc}` : ''}">${c.label}</button>`;
                }).join('');
              })()}
            </div>
            ${(() => {
              const lim = state.planShowAllTpls ? shownTpls.length : 6;
              const visTpls = shownTpls.slice(0, lim);
              return `
                <div class="grid sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
                  ${visTpls.map(t => {
                    const adapted = state.activeGym ? adaptTemplateForGym(t, state.activeGym) : null;
                    const previewIds = (adapted && adapted.ids.length) ? adapted.ids : t.ids;
                    const activeGymPreset = state.activeGym ? getGymPreset(state.activeGym) : null;
                    return `
                    <div class="p-3 rounded-xl bg-[var(--background)] border border-[var(--border)] flex flex-col justify-between gap-2 min-w-0 overflow-hidden" style="border-left: 3.5px solid ${t.color}">
                      <div class="space-y-1">
                        <div class="flex items-center justify-between gap-1.5">
                          <div class="text-xs sm:text-sm font-bold leading-snug">${escapeHtml(t.name)}</div>
                          ${t.goal && GOAL_MAP[t.goal] ? `<span class="px-1.5 py-0.5 rounded text-[11px] font-bold shrink-0" style="background:color-mix(in srgb, ${GOAL_MAP[t.goal].color} 14%, transparent); color:${GOAL_MAP[t.goal].color}">${GOAL_MAP[t.goal].short}</span>` : ''}
                        </div>
                        <div class="text-xs text-[var(--muted-foreground)] leading-snug line-clamp-2">${previewIds.map(id => EX_MAP[id]?.name || id).join(' · ')}</div>
                        ${adapted && adapted.replacements.length > 0 ? `<div class="text-[11px] font-semibold text-[#059669] truncate">${ic('building', 'w-3 h-3 inline')} 已依 ${escapeHtml(activeGymPreset?.shortName || state.activeGym)} 適配 ${adapted.replacements.length} 項</div>` : ''}
                      </div>
                      <div class="flex items-center gap-1.5">
                        <button data-plan-load-tpl="${t.id}" class="flex-1 py-1.5 rounded-lg text-xs font-bold border transition-colors" style="background:color-mix(in srgb, ${t.color} 12%, var(--card)); color:${t.color}; border-color:color-mix(in srgb, ${t.color} 35%, transparent)">套用課表</button>
                        ${t.intervalPreset ? `<button data-open-interval="${t.intervalPreset}" class="btn-ghost px-2.5 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1 shrink-0">${ic('flame', 'w-3.5 h-3.5 text-[#f97316]')}計時</button>` : ''}
                      </div>
                    </div>`;
                  }).join('')}
                </div>
                ${shownTpls.length > 6 ? `<button id="plan-toggle-all-tpls" class="w-full py-2 rounded-xl border border-[var(--border)] bg-[var(--background)] text-xs font-semibold text-[var(--muted-foreground)] hover:text-[var(--foreground)]">${state.planShowAllTpls ? '收起課表庫（只看精選 6 套）' : `展開全部課表（剩餘 ${shownTpls.length - 6} 套）`}</button>` : ''}
              `;
            })()}
          </div>
        ` : activeSub === 'split' ? `
          <div class="space-y-3.5">
            <div class="grid grid-cols-2 sm:grid-cols-3 gap-2">
              ${WEEKLY_SPLIT_PRESETS.map(p => `<button data-split-preset="${p.id}" class="px-3 py-2 rounded-xl text-xs font-bold border transition-all text-center ${split.presetId === p.id ? 'shadow-sm' : 'btn-ghost'}" style="${split.presetId === p.id ? 'background:color-mix(in srgb, var(--accent) 12%, var(--card)); border-color:var(--accent); color:var(--accent)' : ''}">${p.name}</button>`).join('')}
            </div>
            <div class="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-2">
              ${WEEKDAY_LABELS.map((wlbl, idx) => {
                const code = split.days?.[idx] || 'rest';
                const meta = SPLIT_DAY_MAP[code] || SPLIT_DAY_MAP.rest;
                return `
                  <div class="p-2.5 rounded-xl bg-[var(--background)] border border-[var(--border)] space-y-1.5" style="border-top: 3px solid ${meta.color}">
                    <div class="flex items-center justify-between">
                      <span class="text-xs font-bold">${wlbl}</span>
                      <span class="px-1.5 py-0.5 rounded text-[11px] font-bold text-white" style="background:${meta.color}">${meta.short}</span>
                    </div>
                    <select data-split-day="${idx}" class="w-full px-1.5 py-1 rounded-lg bg-[var(--card)] border border-[var(--border)] text-xs font-semibold">
                      ${SPLIT_DAY_OPTIONS.map(opt => `<option value="${opt.id}" ${code === opt.id ? 'selected' : ''}>${opt.label}</option>`).join('')}
                    </select>
                  </div>`;
              }).join('')}
            </div>
          </div>
        ` : activeSub === 'meso' ? `
          <div class="space-y-3.5">
            <div class="flex items-center justify-between gap-2">
              <div>
                <div class="text-sm font-bold">週期化與減量週排程</div>
                <div class="text-xs font-semibold mt-0.5" style="color:${meso.isDeload ? '#0d9488' : 'var(--accent)'}">${escapeHtml(meso.phaseLabel)}</div>
              </div>
              <select id="meso-len-select" class="px-2 py-1 rounded-lg bg-[var(--background)] border border-[var(--border)] text-xs font-mono font-bold">
                ${[4, 5, 6, 8].map(n => `<option value="${n}" ${meso.totalWeeks === n ? 'selected' : ''}>${n} 週</option>`).join('')}
              </select>
            </div>
            <div class="grid gap-1.5" style="grid-template-columns: repeat(${meso.totalWeeks}, minmax(0, 1fr))">
              ${Array.from({ length: meso.totalWeeks }, (_, idx) => {
                const wk = idx + 1, isCur = wk === meso.currentWeek, isDel = wk === meso.totalWeeks;
                return `<button data-meso-week="${wk}" class="p-2 rounded-xl border text-center transition-all ${isCur ? 'text-white shadow-sm' : 'bg-[var(--background)] border-[var(--border)]'}" style="${isCur ? `background:${isDel ? '#0d9488' : 'var(--accent)'}; border-color:${isDel ? '#0d9488' : 'var(--accent)'}` : ''}">
                  <div class="text-xs font-mono font-bold">W${wk}</div>
                  <div class="text-xs ${isCur ? 'opacity-90' : 'text-[var(--muted-foreground)]'}">${isDel ? '減量' : wk === 1 ? '基準' : `+${wk - 1}`}</div>
                </button>`;
              }).join('')}
            </div>
            <div class="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-[var(--border)] text-xs">
              <button id="meso-deload-toggle" class="px-3 py-1.5 rounded-xl font-semibold border ${meso.forceDeload ? 'text-white border-[#0d9488]' : 'btn-ghost'}" style="${meso.forceDeload ? 'background:#0d9488' : ''}">${meso.forceDeload ? '已開啟減量週' : '提前啟動減量週'}</button>
              <button id="meso-next-week" class="px-3.5 py-1.5 rounded-xl text-white font-semibold" style="background:var(--accent)">${meso.currentWeek >= meso.totalWeeks ? '開啟新一輪 (W1)' : `推進至 W${meso.currentWeek + 1}`}</button>
            </div>
          </div>
        ` : `
          <div class="grid sm:grid-cols-2 gap-2.5">
            ${INJURY_SHIELDS.map(sh => {
              const on = state.injuryShields.includes(sh.id);
              return `
                <button data-injury-toggle="${sh.id}" class="text-left p-3 rounded-xl border transition-all space-y-1 ${on ? 'shadow-sm' : 'bg-[var(--background)] border-[var(--border)]'}" style="${on ? `border-color:${sh.color}; background:color-mix(in srgb, ${sh.color} 10%, var(--card))` : ''}">
                  <div class="flex items-center justify-between gap-2">
                    <span class="text-xs sm:text-sm font-bold" style="${on ? `color:${sh.color}` : ''}">${sh.name}</span>
                    <span class="px-2 py-0.5 rounded text-xs font-bold ${on ? 'text-white' : 'bg-[var(--secondary)] text-[var(--muted-foreground)]'}" style="${on ? `background:${sh.color}` : ''}">${on ? '保護中' : '未開啟'}</span>
                  </div>
                  <p class="text-xs text-[var(--muted-foreground)] leading-snug">${escapeHtml(sh.desc)}</p>
                </button>`;
            }).join('')}
            <div class="p-3 rounded-xl border border-dashed border-[var(--border)] bg-[var(--background)] flex flex-col justify-between gap-2">
              <div class="text-xs font-bold text-[#059669]">復健伸展與關節保健</div>
              <div class="flex items-center gap-1.5">
                <button id="plan-go-rehab" class="flex-1 py-1.5 px-2.5 rounded-lg text-white text-xs font-semibold text-center" style="background:#059669">前往拉筋復健</button>
                ${state.injuryShields.length ? `<button id="plan-clear-injuries" class="btn-ghost py-1.5 px-2.5 rounded-lg text-xs font-semibold shrink-0">全部解除</button>` : ''}
              </div>
            </div>
          </div>
        `}
      </section>
    </div>
  `;
}

const MUSCLE_SHORT_LABELS = { all: '全部', chest: '胸', back: '背', shoulders: '肩', arms: '手臂', legs: '腿臀', core: '核心', power: '爆發', cardio: '心肺' };

// Bilingual HK / TW / EN Fitness Synonym Expansion for Instant Search
const SEARCH_SYNONYM_GROUPS = [
  ['跑步', '慢跑', '路跑', '緩跑', '平跑', '跑步機', 'jog', 'jogging', 'run', 'running', 'treadmill'],
  ['跳繩', '跳神', '雙迴旋', 'jump rope', 'skipping'],
  ['引體上升', '引體向上', '拉單槓', '單槓', 'pullup', 'pull-up', 'chinup'],
  ['掌上壓', '伏地挺身', '俯臥撐', 'pushup', 'push-up'],
  ['行山', '爬山', '遠足', '健行', '登山', 'hiking', 'hike', 'trail'],
  ['健走', '快走', '散步', '步行', 'walking', 'walk'],
  ['單車', '腳踏車', '踩單車', '騎車', '公路車', '飛輪', '健身車', 'bike', 'cycling'],
  ['游泳', '游水', '自由式', '蛙式', '蛙泳', 'swim', 'swimming'],
  ['平板支撐', '棒式', '平板', 'plank'],
  ['硬拉', '硬舉', '六角槓', 'deadlift', 'rdl', 'dl'],
  ['卧推', '臥推', '推胸', '胸推', 'bench', 'chest press'],
  ['深蹲', '蹲舉', '空氣深蹲', '靠牆蹲', 'squat'],
  ['哈克', 'hack', 'v字下蹲', '皮帶深蹲', 'belt squat'],
  ['臀推', '臀橋', 'hip thrust', 'glute bridge', 'booty'],
  ['蹬腿', '腿推', 'leg press'],
  ['腿伸展', '踢腿', 'leg extension'],
  ['腿屈伸', '腿後勾', 'leg curl', 'hamstring'],
  ['外展', 'abduction', 'abductor'],
  ['樓梯機', '登階機', 'stairmaster', 'stair'],
  ['蝴蝶機', '夾胸', 'pec deck', 'fly'],
  ['史密斯', 'smith'],
  ['划船', '划艇', 't型杆', 't-bar', 'row'],
  ['下拉', '高拉', 'pulldown', 'lat'],
  ['推肩', '肩推', 'shoulder press', 'ohp'],
  ['二頭', '彎舉', 'bicep', 'curl'],
  ['三頭', '下壓', 'tricep', 'pushdown'],
  ['捲腹', '仰臥起坐', '腹肌', '馬甲線', 'crunch', 'abs'],
  ['山羊挺身', '羅馬椅', '背部伸展', 'hyperextension', 'back extension'],
  ['開合跳', 'jumping jack'],
  ['高抬腿', 'high knee'],
  ['波比', '波比跳', 'burpee']
];

function matchSearchTokens(hay, qRaw) {
  const tokens = qRaw.split(/\s+/).filter(Boolean);
  return tokens.every(tok => {
    if (hay.includes(tok)) return true;
    const isAscii = /^[\x00-\x7F]+$/.test(tok);
    // Avoid 1-char ASCII tokens exploding across unrelated synonym groups (e.g. "d" matching "deadlift" & "treadmill")
    if (isAscii && tok.length < 2) return false;
    for (const grp of SEARCH_SYNONYM_GROUPS) {
      const hitGrp = grp.some(w => {
        if (w === tok) return true;
        if (tok.length >= 2 && (w.includes(tok) || tok.includes(w))) return true;
        return false;
      });
      if (hitGrp && grp.some(w => hay.includes(w))) return true;
    }
    return false;
  });
}

function computeTrainCatalogData() {
  const anchor = getAnchorExercise();
  const queueIds = state.queue.map(q => q.id);
  const wholeSug = getWholeSessionSuggestions(state.queue, anchor, state.filterEquip);
  const antIds = new Set(wholeSug.antagonist.map(a => a.ex.id));
  const surIds = new Set(wholeSug.surrounding.map(a => a.ex.id));
  const mulIds = new Set(wholeSug.multiAngle.map(a => a.ex.id));
  const forbIds = new Set(wholeSug.forbidden.map(f => f.ex.id));

  const qRaw = (state.searchQuery || '').trim().toLowerCase();
  const isSearching = qRaw.length > 0;
  const useGlobal = (isSearching && state.globalSearch) || (state.conceptFilter && state.conceptFilter !== 'all');
  const activeGymName = state.activeGym || '';
  const activeGymPreset = getGymPreset(activeGymName);
  const applyGymFilter = Boolean(activeGymName && state.gymOnlyFilter);

  const matchExercise = (ex, respectGymFilter) => {
    // When actively searching, bypass hidden favorites/concept filters so queries like "deadlift" are never silently hidden
    if (!isSearching) {
      if (state.onlyFavorites && !state.favorites.includes(ex.id)) return false;
      if (state.conceptFilter === 'antagonist' && !antIds.has(ex.id)) return false;
      if (state.conceptFilter === 'surrounding' && !surIds.has(ex.id)) return false;
      if (state.conceptFilter === 'multiAngle' && !mulIds.has(ex.id)) return false;
      if (state.conceptFilter === 'forbidden' && !forbIds.has(ex.id)) return false;
    }
    if (respectGymFilter && !isExerciseAvailableAtGym(ex, activeGymName)) return false;
    if (!useGlobal) {
      if (state.filterEquip !== 'all' && ex.equipment !== state.filterEquip) return false;
      if (state.filterMuscle !== 'all' && ex.muscle !== state.filterMuscle) return false;
    }
    if (qRaw) {
      const gymMachines = activeGymName ? getGymMachinesForExercise(ex.id, activeGymName) : [];
      const savedVars = getVariantsForExercise(ex.id);
      const hay = [
        ex.name, ex.en, ex.id, ex.energySystem || '',
        MUSCLE_MAP[ex.muscle]?.name || '',
        EQUIP_MAP[ex.equipment]?.name || '', EQUIP_MAP[ex.equipment]?.en || '',
        ...(ex.primaryMuscles || []), ...(ex.secondaryMuscles || []),
        ...gymMachines.map(m => `${m.brand} ${m.name} ${m.cat}`),
        ...savedVars.map(v => `${v.gym} ${v.brand}`),
        getExerciseNote(ex.id)
      ].join(' ').toLowerCase();
      return matchSearchTokens(hay, qRaw);
    }
    return true;
  };

  let filtered = EXERCISES.filter(ex => matchExercise(ex, applyGymFilter));
  let hiddenByGymCount = 0;
  if (applyGymFilter && isSearching) {
    const allMatches = EXERCISES.filter(ex => matchExercise(ex, false));
    hiddenByGymCount = Math.max(0, allMatches.length - filtered.length);
  }

  const annotated = filtered.map(ex => {
    const inQueue = queueIds.includes(ex.id);
    const forbidden = checkWholeSessionConflict(state.queue, ex, anchor);
    const caution = (!inQueue && !forbidden) ? checkSessionCaution(state.queue, ex) : null;
    const conceptBadge = (!inQueue && !forbidden)
      ? (antIds.has(ex.id) ? { label: '拮抗肌超級組', icon: 'refresh', color: '#0284c7' }
        : surIds.has(ex.id) ? { label: '周圍肌穩定', icon: 'shield', color: '#059669' }
        : mulIds.has(ex.id) ? { label: '多角度強化', icon: 'layers', color: '#4f46e5' } : null)
      : null;
    const gymMachines = activeGymName ? getGymMachinesForExercise(ex.id, activeGymName) : [];
    // Direct name/en match priority when searching
    const directHit = qRaw ? (String(ex.name || '').toLowerCase().includes(qRaw) || String(ex.en || '').toLowerCase().includes(qRaw)) : false;
    return { ex, inQueue, forbidden, caution, conceptBadge, gymMachines, directHit };
  }).filter(x => isSearching || state.showForbidden || state.conceptFilter === 'forbidden' || !x.forbidden)
    .sort((a, b) => {
      if (qRaw && a.directHit !== b.directHit) return a.directHit ? -1 : 1;
      const sa = a.forbidden ? 3 : a.conceptBadge ? 0 : (a.gymMachines.length > 0 ? 0.5 : 1);
      const sb = b.forbidden ? 3 : b.conceptBadge ? 0 : (b.gymMachines.length > 0 ? 0.5 : 1);
      if (sa !== sb) return sa - sb;
      const ca = a.ex.type === 'compound' ? 0 : 1;
      const cb = b.ex.type === 'compound' ? 0 : 1;
      return ca - cb;
    });

  const baseLim = state.filterMuscle !== 'all' ? 20 : 10;
  const trainLim = isSearching ? Math.max(24, state.trainShowLimit || 24) : Math.max(baseLim, state.trainShowLimit || baseLim);
  const shownAnnotated = annotated.slice(0, trainLim);
  return { anchor, queueIds, wholeSug, qRaw, isSearching, useGlobal, activeGymName, activeGymPreset, applyGymFilter, hiddenByGymCount, annotated, trainLim, shownAnnotated };
}

function renderTrainCatalogResultsHTML(data) {
  const { annotated, trainLim, shownAnnotated, qRaw, activeGymName, activeGymPreset, applyGymFilter, hiddenByGymCount } = data;
  return `
    <div class="flex items-center justify-between px-1 text-xs text-[var(--muted-foreground)]">
      <span>顯示 <strong class="text-[var(--foreground)] font-mono">${shownAnnotated.length}</strong> / ${annotated.length} 個動作${applyGymFilter ? `（${escapeHtml(activeGymPreset?.shortName || activeGymName)}）` : ''}</span>
      <label class="flex items-center gap-1.5 cursor-pointer select-none"><input id="toggle-forbidden" type="checkbox" ${state.showForbidden ? 'checked' : ''} class="accent-[#2563eb]" /><span>顯示禁止動作</span></label>
    </div>

    ${annotated.length === 0 ? `
      <div class="surface-card rounded-2xl p-8 text-center space-y-2.5">
        <div class="font-bold text-sm">找不到符合「${escapeHtml(qRaw || '目前篩選')}」的動作</div>
        ${hiddenByGymCount > 0 ? `<p class="text-xs text-[var(--muted-foreground)]">全部場館共有 ${hiddenByGymCount} 個相關動作，但「${escapeHtml(activeGymPreset?.shortName || activeGymName)}」未配備該器械。</p>` : ''}
        <div class="flex items-center justify-center gap-2 flex-wrap">
          ${hiddenByGymCount > 0 ? `<button id="show-all-gym-search-btn" class="px-4 py-2 rounded-xl text-white text-xs font-semibold" style="background:#059669">搜尋全部場館 (${hiddenByGymCount})</button>` : ''}
          <button id="reset-filters-btn" class="px-4 py-2 rounded-xl text-white text-xs font-semibold" style="background:var(--accent)">顯示全部動作</button>
        </div>
      </div>
    ` : `
      ${hiddenByGymCount > 0 ? `
        <div class="px-3 py-1.5 rounded-xl border border-[var(--border)] bg-[var(--card)] flex items-center justify-between gap-2 text-xs">
          <span class="text-[var(--muted-foreground)]">已隱藏 ${hiddenByGymCount} 個「${escapeHtml(activeGymPreset?.shortName || activeGymName)}」未配備之動作</span>
          <button id="show-all-gym-search-btn" class="font-bold hover:underline shrink-0" style="color:var(--accent)">顯示全部</button>
        </div>
      ` : ''}
      <div class="grid sm:grid-cols-2 gap-2.5">
        ${shownAnnotated.map(({ ex, inQueue, forbidden, caution, conceptBadge, gymMachines }) => {
          const m = MUSCLE_MAP[ex.muscle], eq = EQUIP_MAP[ex.equipment];
          const isFav = state.favorites.includes(ex.id);
          const machineLabel = gymMachines.length
            ? (gymMachines.length === 1 ? `${gymMachines[0].brand} ${gymMachines[0].name}` : `${gymMachines[0].brand} 等 ${gymMachines.length} 台機`)
            : '';
          return `
            <article class="surface-card ex-card rounded-2xl p-2.5 flex flex-col justify-between gap-2 min-w-0 overflow-hidden transition-all ${forbidden ? 'forbidden-card' : 'hover:shadow-md'}" style="border-left: 3.5px solid ${forbidden ? '#94a3b8' : m.color}">
              <div class="flex gap-2.5 items-center">
                <button data-inspect="${ex.id}" class="w-16 h-14 rounded-xl pose-stage border border-[var(--border)] shrink-0 overflow-hidden hover:opacity-95" title="點擊查看教學與解剖圖">
                  ${renderItemThumbHTML(ex.id, ex.pose, 0.72, ex.equipment, forbidden ? '#64748b' : m.color, Boolean(ex.isCustom))}
                </button>
                <div class="min-w-0 flex-1 space-y-0.5">
                  <div class="flex items-start justify-between gap-1">
                    <button data-inspect="${ex.id}" class="text-xs sm:text-sm font-bold text-left leading-snug line-clamp-1 hover:underline">${escapeHtml(ex.name)}</button>
                    <button data-fav="${ex.id}" class="p-0.5 shrink-0 ${isFav ? 'text-[#d97706]' : 'text-[var(--muted-foreground)] hover:text-[#d97706]'}">${ic('star', 'w-3.5 h-3.5', isFav ? 'currentColor' : 'none')}</button>
                  </div>
                  ${ex.en ? `<div class="text-[11px] text-[var(--muted-foreground)] truncate leading-tight">${escapeHtml(ex.en)}</div>` : ''}
                  <div class="flex items-center gap-1 flex-wrap pt-0.5">
                    <span class="px-1.5 py-0.5 rounded text-[11px] font-semibold" style="background:color-mix(in srgb, ${m.color} 14%, transparent); color:${m.color}">${m.name}</span>
                    <span class="px-1.5 py-0.5 rounded text-[11px] font-medium" style="background:color-mix(in srgb, ${eq.color} 13%, transparent); color:${eq.color}">${eq.name}</span>
                    ${conceptBadge ? `<span class="text-[11px] font-semibold" style="color:${conceptBadge.color}">· ${conceptBadge.label}</span>` : ''}
                  </div>
                  ${machineLabel ? `<div class="text-[11px] font-semibold truncate text-[#059669] flex items-center gap-1">${ic('building', 'w-3 h-3 shrink-0')}<span class="truncate">${escapeHtml(machineLabel)}</span></div>` : ''}
                </div>
                ${forbidden ? `<button data-add="${ex.id}" class="px-2 py-1.5 rounded-lg border border-[#e11d48]/50 text-[#e11d48] text-xs font-semibold shrink-0">原因</button>`
                  : inQueue ? `<span class="px-2 py-1.5 rounded-lg text-xs font-semibold text-[#059669] shrink-0" style="background:color-mix(in srgb, #059669 12%, transparent)">${ic('check', 'w-3.5 h-3.5')}</span>`
                  : `<button data-add="${ex.id}" class="px-2.5 py-1.5 rounded-lg text-white text-xs font-semibold shrink-0 flex items-center gap-0.5 hover:opacity-90" style="background:var(--accent)">${ic('plus', 'w-3.5 h-3.5')}加入</button>`}
              </div>
              ${forbidden ? `<div class="px-2 py-1 rounded-lg text-[11px] text-[#e11d48] leading-snug" style="background:color-mix(in srgb, #e11d48 8%, transparent)"><strong>${escapeHtml(forbidden.title)}：</strong>${escapeHtml(forbidden.reason)}</div>`
                : caution ? `<div class="px-2 py-1 rounded-lg text-[11px] text-[#b45309] truncate" style="background:color-mix(in srgb, #d97706 9%, transparent)">${escapeHtml(caution)}</div>` : ''}
            </article>`;
        }).join('')}
      </div>
      ${annotated.length > trainLim ? `<button id="train-load-more" class="w-full py-2.5 rounded-xl border border-[var(--border)] bg-[var(--card)] text-xs font-bold text-[var(--muted-foreground)] hover:text-[var(--foreground)]">顯示更多動作（還有 ${annotated.length - trainLim} 個）</button>` : ''}
    `}
  `;
}

function bindTrainCatalogResultEvents() {
  const box = document.getElementById('train-catalog-results');
  if (!box) return;
  const moreExBtn = box.querySelector('#train-load-more');
  if (moreExBtn) moreExBtn.onclick = () => { state.trainShowLimit = (state.trainShowLimit || 10) + 16; updateTrainCatalogResultsOnly(); };
  const tForb = box.querySelector('#toggle-forbidden');
  if (tForb) tForb.onchange = (e) => { state.showForbidden = e.target.checked; updateTrainCatalogResultsOnly(); };
  const rst = box.querySelector('#reset-filters-btn');
  if (rst) rst.onclick = () => { state.filterEquip = 'all'; state.filterMuscle = 'all'; state.searchQuery = ''; state.onlyFavorites = false; state.conceptFilter = 'all'; state.trainShowLimit = 10; render(); };
  const showAllGym = box.querySelector('#show-all-gym-search-btn');
  if (showAllGym) showAllGym.onclick = () => { state.gymOnlyFilter = false; render(); };
  box.querySelectorAll('[data-add]').forEach(b => b.onclick = () => addToQueue(b.dataset.add));
  box.querySelectorAll('[data-fav]').forEach(b => b.onclick = () => toggleFavorite(b.dataset.fav));
  box.querySelectorAll('[data-inspect]').forEach(b => b.onclick = () => openExerciseDetailModal(b.dataset.inspect));
}

function updateTrainCatalogResultsOnly() {
  const box = document.getElementById('train-catalog-results');
  if (!box) return;
  const data = computeTrainCatalogData();
  box.innerHTML = renderTrainCatalogResultsHTML(data);
  bindTrainCatalogResultEvents();
  const clearBtn = document.getElementById('quick-clear-filters');
  const hasAny = state.filterEquip !== 'all' || state.filterMuscle !== 'all' || (state.searchQuery || '').trim() || state.onlyFavorites || state.conceptFilter !== 'all';
  if (clearBtn) clearBtn.classList.toggle('hidden', !hasAny);
}

function renderTrainTab() {
  const data = computeTrainCatalogData();
  const { anchor, queueIds, wholeSug, qRaw, useGlobal, activeGymName, activeGymPreset } = data;
  const prof = wholeSug.profile;
  const hasFilterActive = state.filterEquip !== 'all' || state.filterMuscle !== 'all' || qRaw || state.onlyFavorites || state.conceptFilter !== 'all';
  const recentFavs = getRecentFrequentExercises(6);
  const focusQueueMobile = state.queue.length > 0 && state.trainFocusMode === 'queue';

  return `
    <div class="space-y-3">
      ${renderTrainFocusStrip()}

      ${state.queue.length > 0 ? `
        <div class="lg:hidden grid grid-cols-2 gap-1.5 p-1 rounded-xl bg-[var(--background)] border border-[var(--border)]">
          <button data-train-focus="queue" class="py-2 rounded-lg text-xs font-bold transition-all ${focusQueueMobile ? 'bg-[var(--card)] text-[var(--foreground)] shadow-sm border border-[var(--border)]' : 'text-[var(--muted-foreground)] border border-transparent'}">專注今日清單 (${state.queue.length})</button>
          <button data-train-focus="catalog" class="py-2 rounded-lg text-xs font-bold transition-all ${!focusQueueMobile ? 'bg-[var(--card)] text-[var(--foreground)] shadow-sm border border-[var(--border)]' : 'text-[var(--muted-foreground)] border border-transparent'}">＋ 瀏覽動作庫</button>
        </div>
      ` : ''}

      <div class="grid lg:grid-cols-12 gap-5 items-start">
        ${focusQueueMobile ? `<div class="lg:hidden min-w-0">${renderQueuePanelHTML(false)}</div>` : ''}

        <!-- LEFT: COMPACT SEARCH, 2-ROW MUSCLE+EQUIP FILTER & PAGINATED CATALOG -->
        <div class="lg:col-span-7 xl:col-span-7 min-w-0 space-y-3 ${focusQueueMobile ? 'hidden lg:block' : ''}">
          <section class="surface-card rounded-2xl p-3 space-y-2">
            <!-- Row 0: Search + Warmup + Fav (+ Reset) -->
            <div class="flex items-center gap-1.5">
              <div class="relative flex-1 min-w-0">
                <span class="absolute left-2.5 top-1/2 -translate-y-1/2 text-[var(--muted-foreground)]">${ic('search', 'w-4 h-4')}</span>
                <input id="ex-search" type="search" autocomplete="off" autocorrect="off" autocapitalize="none" spellcheck="false" value="${escapeHtml(state.searchQuery)}" placeholder="搜尋中英動作、器械品牌（如 deadlift / TechnoGym）..." class="w-full h-9 pl-8 pr-2.5 rounded-xl bg-[var(--background)] border border-[var(--border)] text-xs sm:text-sm" />
              </div>
              <button data-open-warmup="1" title="課前 5 分鐘動態暖身" class="h-9 px-2.5 rounded-xl text-xs font-bold border shrink-0 flex items-center gap-1 ${hasWarmupToday() ? 'text-white border-[#059669]' : 'text-[#0d9488]'}" style="${hasWarmupToday() ? 'background:#059669' : 'background:color-mix(in srgb, #0d9488 10%, var(--card)); border-color:color-mix(in srgb, #0d9488 45%, var(--border))'}">${ic(hasWarmupToday() ? 'check' : 'sparkles', 'w-3.5 h-3.5')}${hasWarmupToday() ? '已暖身' : '暖身'}</button>
              <button id="toggle-fav-only" title="只看收藏動作" class="h-9 px-2.5 rounded-xl text-xs font-semibold border transition-colors flex items-center gap-1 shrink-0 ${state.onlyFavorites ? 'border-[#d97706] text-[#d97706]' : 'btn-ghost'}" style="${state.onlyFavorites ? 'background:color-mix(in srgb, #d97706 12%, transparent)' : ''}">${ic('star', 'w-3.5 h-3.5', state.onlyFavorites ? 'currentColor' : 'none')}</button>
              <button id="quick-clear-filters" title="重設所有篩選" class="h-9 px-2 rounded-xl text-xs font-semibold btn-ghost shrink-0 ${hasFilterActive ? '' : 'hidden'}">重設</button>
            </div>

            ${activeGymName ? `
              <div class="flex items-center justify-between gap-2 px-2.5 py-1.5 rounded-xl text-xs border ${state.gymOnlyFilter ? 'border-[#059669]/45 text-[#059669]' : 'border-[var(--border)] text-[var(--muted-foreground)]'}" style="${state.gymOnlyFilter ? 'background:color-mix(in srgb, #059669 8%, var(--background))' : 'background:var(--background)'}">
                <span class="font-semibold flex items-center gap-1.5 truncate">${ic('building', 'w-3.5 h-3.5 shrink-0')}<span class="truncate">所在場館：${escapeHtml(activeGymPreset?.name || activeGymName)}</span></span>
                <button id="toggle-gym-only-filter" class="px-2 py-0.5 rounded-lg text-[11px] font-bold border shrink-0 transition-colors ${state.gymOnlyFilter ? 'text-white border-[#059669]' : 'btn-ghost'}" style="${state.gymOnlyFilter ? 'background:#059669' : ''}">${state.gymOnlyFilter ? '僅看分店器械：開' : '僅看分店器械：關'}</button>
              </div>
            ` : ''}

            <!-- Filter Row 1 (6 cols, uniform h-9): 全部 / 胸 / 背 / 肩 / 手臂 / 腿臀 -->
            <div class="grid grid-cols-6 gap-1.5">
              ${MUSCLES.slice(0, 6).map(m => {
                const act = state.filterMuscle === m.id && !useGlobal;
                return `<button data-muscle="${m.id}" class="muscle-btn h-9 px-1 rounded-xl text-xs font-semibold border flex items-center justify-center transition-all truncate ${act ? 'text-white shadow-sm' : 'bg-[var(--background)] border-[var(--border)] hover:border-[var(--foreground)]/30'}" style="${act ? `background:${m.color}; border-color:${m.color}` : ''}">${MUSCLE_SHORT_LABELS[m.id] || m.name}</button>`;
              }).join('')}
            </div>

            <!-- Filter Row 2 (6 cols, uniform h-9): 核心 / 爆發 / 心肺 / 間歇 + Always-Visible 器材 (2 cols) -->
            <div class="grid grid-cols-6 gap-1.5">
              ${MUSCLES.slice(6).map(m => {
                const act = state.filterMuscle === m.id && !useGlobal;
                const isHybridCat = m.id === 'power' || m.id === 'cardio';
                return `<button data-muscle="${m.id}" class="muscle-btn h-9 px-1 rounded-xl text-xs font-semibold border flex items-center justify-center transition-all truncate ${act ? 'text-white shadow-sm' : 'bg-[var(--background)] border-[var(--border)]'}" style="${act ? `background:${m.color}; border-color:${m.color}` : isHybridCat ? `border-color:color-mix(in srgb, ${m.color} 45%, var(--border)); color:${m.color}` : ''}">${MUSCLE_SHORT_LABELS[m.id] || m.name}</button>`;
              }).join('')}
              <button id="train-open-interval" title="間歇計時器" class="h-9 px-1 rounded-xl text-xs font-bold border flex items-center justify-center gap-0.5 transition-all truncate text-[#f97316]" style="background:color-mix(in srgb, #f97316 10%, var(--card)); border-color:color-mix(in srgb, #f97316 45%, var(--border))">${ic('flame', 'w-3 h-3 shrink-0')}間歇</button>
              <div class="col-span-2 relative h-9 flex items-center justify-between gap-1 px-2.5 rounded-xl border text-xs font-semibold transition-all min-w-0 ${state.filterEquip !== 'all' ? '' : 'bg-[var(--background)] border-[var(--border)]'}" style="${state.filterEquip !== 'all' ? 'background:color-mix(in srgb, var(--accent) 11%, var(--card)); border-color:var(--accent); color:var(--accent)' : ''}">
                <span class="truncate flex items-center gap-1 min-w-0">
                  <span class="${state.filterEquip !== 'all' ? 'opacity-80' : 'text-[var(--muted-foreground)]'} shrink-0">器材</span>
                  <span class="truncate">${escapeHtml(state.filterEquip === 'all' ? '全部' : (EQUIP_MAP[state.filterEquip]?.name || '全部'))}</span>
                </span>
                <span class="shrink-0 opacity-70">${ic('chevDown', 'w-3 h-3')}</span>
                <select id="equip-select" aria-label="器材篩選" class="absolute inset-0 w-full h-full opacity-0 cursor-pointer">
                  ${EQUIPMENT.map(eq => `<option value="${eq.id}" ${state.filterEquip === eq.id ? 'selected' : ''} style="color:#0f172a; background:#ffffff">${eq.id === 'all' ? '全部' : eq.name}</option>`).join('')}
                </select>
              </div>
            </div>

            <!-- Recent Frequent / Favorites Quick Strip -->
            ${recentFavs.length > 0 && !qRaw ? `
              <div class="pt-1 border-t border-[var(--border)]/70 flex flex-wrap items-center gap-1.5 text-xs">
                <span class="text-[11px] font-bold text-[var(--muted-foreground)] shrink-0">常練快選：</span>
                ${recentFavs.map(ex => {
                  const inQ = queueIds.includes(ex.id);
                  return `<button data-add="${ex.id}" class="px-2 py-0.5 rounded-lg border text-[11px] font-semibold transition-all ${inQ ? 'border-[#059669] text-[#059669]' : 'bg-[var(--background)] border-[var(--border)] hover:border-[var(--accent)]'}">${inQ ? '✓ ' : '+ '}${escapeHtml(ex.name)}</button>`;
                }).join('')}
              </div>
            ` : ''}
          </section>

          <!-- WHOLE-SESSION FATIGUE & BIOMECHANICS MONITOR -->
          ${(state.queue.length > 0 || anchor) ? `
            <section class="surface-card rounded-2xl p-3.5 space-y-2.5" style="border-left: 3px solid var(--accent)">
              <div class="flex flex-wrap items-center justify-between gap-2">
                <div class="flex items-center gap-2 flex-wrap">
                  <span class="px-2 py-0.5 rounded-md text-xs font-bold text-white flex items-center gap-1" style="background:var(--accent)">${ic('activity', 'w-3 h-3')}${state.queue.length > 0 ? `整套監控 (${state.queue.length} 動作 · ${prof.totalEffectiveSets} 組)` : '動作銜接基準'}</span>
                  <span class="text-xs font-bold">${escapeHtml(anchor?.name || '')}</span>
                </div>
                ${state.queue.length === 0 ? `<button id="clear-anchor-btn" class="text-xs text-[var(--muted-foreground)] hover:text-[#e11d48]">清除基準</button>` : ''}
              </div>

              ${state.queue.length > 0 ? `
                <div class="grid grid-cols-2 sm:grid-cols-5 gap-1.5">
                  ${prof.joints.map(j => `
                    <div class="p-1.5 rounded-xl bg-[var(--background)] border ${j.overloaded ? 'border-[#e11d48]' : j.pct >= 75 ? 'border-[#d97706]' : 'border-[var(--border)]'} space-y-1">
                      <div class="flex items-center justify-between text-[11px]"><span class="font-semibold truncate">${j.name}</span><span class="font-mono font-bold ${j.overloaded ? 'text-[#e11d48]' : j.pct >= 75 ? 'text-[#d97706]' : ''}">${j.sets}/${j.cap}</span></div>
                      <div class="w-full h-1 rounded-full bg-[var(--secondary)] overflow-hidden"><div class="h-full rounded-full transition-all" style="width:${j.pct}%; background:${j.overloaded ? '#e11d48' : j.pct >= 75 ? '#d97706' : j.color}"></div></div>
                    </div>`).join('')}
                </div>
              ` : ''}

              <div class="flex flex-wrap gap-1">
                ${[
                  { id: 'all', label: '全部', icon: 'layers', color: '#475569' },
                  { id: 'antagonist', label: `拮抗 (${wholeSug.antagonist.length})`, icon: 'refresh', color: '#0284c7' },
                  { id: 'surrounding', label: `穩定 (${wholeSug.surrounding.length})`, icon: 'shield', color: '#059669' },
                  { id: 'multiAngle', label: `多角 (${wholeSug.multiAngle.length})`, icon: 'target', color: '#4f46e5' },
                  { id: 'forbidden', label: `禁止 (${wholeSug.forbidden.length})`, icon: 'ban', color: '#e11d48' }
                ].map(cf => {
                  const act = state.conceptFilter === cf.id;
                  return `<button data-concept-filter="${cf.id}" class="px-2 py-1 rounded-lg text-[11px] font-semibold border flex items-center gap-1 transition-all ${act ? 'text-white shadow-sm' : 'bg-[var(--background)] border-[var(--border)]'}" style="${act ? `background:${cf.color}; border-color:${cf.color}` : ''}">${ic(cf.icon, 'w-3 h-3')}${cf.label}</button>`;
                }).join('')}
              </div>
            </section>
          ` : ''}

          <div id="train-catalog-results" class="space-y-3">
            ${renderTrainCatalogResultsHTML(data)}
          </div>
        </div>

        <!-- RIGHT (Desktop): PIXEL-ALIGNED 5-COLUMN PRO LOGGER (SUPPORTS STRENGTH + CARDIO) -->
        <aside class="hidden lg:block lg:col-span-5 xl:col-span-5 min-w-0 sticky top-20">
          ${renderQueuePanelHTML()}
        </aside>
      </div>
    </div>
  `;
}

function renderQueuePanelHTML(isMobileSheet = false) {
  const totalSets = state.queue.reduce((s, q) => s + q.sets.length, 0);
  const doneSets = state.queue.reduce((s, q) => s + q.sets.filter(x => x.done).length, 0);
  const effSets = state.queue.reduce((s, q) => s + countEffectiveSets(q.sets), 0);
  const progressPct = totalSets > 0 ? Math.round((doneSets / totalSets) * 100) : 0;
  const liveVolKg = state.queue.reduce((sum, q) => {
    const ex = EX_MAP[q.id];
    return sum + q.sets.reduce((s2, st) => s2 + (st.reps || 0) * getEffectiveSetLoadKg(ex, st), 0);
  }, 0);
  const todayISO = formatDateISO(new Date());
  const isBackfill = state.sessionDate && state.sessionDate !== todayISO;
  const activeGymPreset = state.activeGym ? getGymPreset(state.activeGym) : null;
  const hasAnySeqWarn = state.queue.some((item, idx) => idx > 0 && Boolean(checkWholeSessionConflict(state.queue.slice(0, idx), EX_MAP[item.id])));
  const bwKg = getLatestBodyweightKg();

  return `
    <div class="surface-card rounded-2xl overflow-hidden flex flex-col min-w-0 ${isMobileSheet ? 'max-h-[88vh]' : ''}">
      <div class="px-4 py-3.5 border-b border-[var(--border)] space-y-2.5" style="background:color-mix(in srgb, ${isBackfill ? '#0284c7' : 'var(--accent)'} 7%, var(--card))">
        <div class="flex items-center justify-between gap-2">
          <div class="min-w-0">
            <h2 class="text-sm font-bold flex items-center gap-2">
              ${ic(isBackfill ? 'calendar' : 'dumbbell', 'w-4 h-4')}
              <span>${isBackfill ? '補錄歷史訓練' : '今日訓練日誌'}</span>
              <span class="px-2 py-0.5 rounded-md text-xs font-mono text-white" style="background:${isBackfill ? '#0284c7' : 'var(--accent)'}">${state.queue.length}</span>
            </h2>
            <p class="text-xs text-[var(--muted-foreground)] font-mono tabular-nums mt-0.5 truncate">
              ${isBackfill ? `補錄 ${state.sessionDate} · 正式 ${effSets} 組` : `完成 ${doneSets}/${totalSets} · 正式 ${effSets}組 · ${fmtVolume(liveVolKg)}${state.volumeUnit} · <span data-q-role="live-stopwatch" class="font-bold text-[var(--foreground)]">${formatMMSS(state.workoutElapsedSec)}</span>`}
            </p>
          </div>
          <div class="flex items-center gap-1.5 shrink-0">
            ${state.queue.length >= 2 ? `
              <button data-q-role="focus-current-ex" title="摺疊已完成動作，只展開目前進度" class="px-1.5 py-0.5 rounded-md border border-[var(--border)] bg-[var(--card)] text-[11px] font-semibold hover:border-[var(--accent)]">只看目前</button>
              <button data-q-role="toggle-all-collapse" title="全部摺疊或展開" class="px-1.5 py-0.5 rounded-md border border-[var(--border)] bg-[var(--card)] text-[11px] font-semibold hover:border-[var(--accent)]">${state.queue.every(q => q.collapsed) ? '全展' : '全摺'}</button>
            ` : ''}
            ${state.queue.length ? `<button data-q-role="clear-queue" class="text-xs font-medium text-[var(--muted-foreground)] hover:text-[#e11d48]">清空</button>` : ''}
            ${isMobileSheet ? `<button data-q-role="close-mobile-drawer" class="p-1.5 rounded-lg hover:bg-[var(--secondary)]">${ic('x', 'w-4 h-4')}</button>` : ''}
          </div>
        </div>

        ${totalSets > 0 && !isBackfill ? `<div class="w-full h-1.5 rounded-full bg-[var(--secondary)] overflow-hidden"><div class="h-full rounded-full transition-all duration-300" style="width:${progressPct}%; background:${progressPct === 100 ? '#059669' : 'var(--accent)'}"></div></div>` : ''}

        <div class="flex flex-wrap items-center justify-between gap-2 text-xs pt-2 border-t border-[var(--border)]/60">
          <div class="flex items-center gap-1.5 min-w-0">
            ${state.activeGym ? `<span class="px-2 py-1 rounded-lg text-[11px] font-bold text-[#059669] flex items-center gap-1 max-w-[140px] truncate" style="background:color-mix(in srgb, #059669 12%, var(--card)); border:1px solid color-mix(in srgb, #059669 35%, transparent)">${ic('building', 'w-3 h-3 shrink-0')}<span class="truncate">${escapeHtml(activeGymPreset?.shortName || state.activeGym)}</span></span>` : ''}
            <input data-q-role="session-date-input" type="date" max="${todayISO}" value="${state.sessionDate || todayISO}" class="px-1.5 py-1 rounded-lg bg-[var(--card)] border border-[var(--border)] font-mono text-xs" />
          </div>
          ${isBackfill ? `<button data-q-role="reset-today-date" class="text-xs font-semibold hover:underline" style="color:var(--accent)">切回今日</button>`
            : `<div class="flex items-center gap-1">${[60, 90, 120].map(sec => `<button data-rest-preset="${sec}" class="px-1.5 py-0.5 rounded-md font-mono font-semibold border ${state.restTotalSec === sec ? 'text-white border-[#0284c7]' : 'bg-[var(--card)] border-[var(--border)]'}" style="${state.restTotalSec === sec ? 'background:#0284c7' : ''}">${sec}s</button>`).join('')}</div>`}
        </div>

        ${hasAnySeqWarn ? `
          <div class="p-2 rounded-xl border border-[#e11d48]/45 flex items-center justify-between gap-2 text-xs" style="background:color-mix(in srgb, #e11d48 8%, var(--card))">
            <span class="text-[#e11d48] font-semibold flex items-center gap-1">${ic('alert', 'w-3.5 h-3.5')}偵測到課表順序或傷痛衝突</span>
            <button data-q-role="auto-optimize-order" class="px-2.5 py-1 rounded-lg text-white font-semibold flex items-center gap-1 shrink-0" style="background:var(--accent)">${ic('sparkles', 'w-3 h-3')}智慧重排</button>
          </div>
        ` : ''}
      </div>

      <div data-keep-scroll="1" class="p-3 space-y-2.5 overflow-y-auto ${isMobileSheet ? 'flex-1' : 'max-h-[58vh]'}">
        ${state.queue.length === 0 ? `
          <div class="py-8 text-center space-y-2.5">
            <div class="w-12 h-12 rounded-2xl mx-auto flex items-center justify-center" style="background:color-mix(in srgb, var(--accent) 12%, var(--background)); color:var(--accent)">${ic('dumbbell', 'w-5 h-5')}</div>
            <div class="text-sm font-bold">${isBackfill ? `正在補錄 ${state.sessionDate} 的紀錄` : '準備開始今日訓練'}</div>
            <p class="text-xs text-[var(--muted-foreground)] px-4 leading-relaxed">從左側挑選動作或套用今日排程課表；系統將自動帶入上次同機型數據、椅高與雙重漸進升重建議。</p>
            <div class="flex flex-wrap justify-center gap-2 pt-1">
              <button data-q-role="queue-load-today" class="px-3.5 py-2 rounded-xl text-white text-xs font-semibold flex items-center gap-1.5" style="background:var(--accent)">${ic('calendarCheck', 'w-3.5 h-3.5')}載入今日排定課表</button>
              <button data-q-role="queue-open-hevy" class="btn-ghost px-3.5 py-2 rounded-xl text-xs font-semibold flex items-center gap-1.5">${ic('upload', 'w-3.5 h-3.5')}導入 Hevy CSV</button>
            </div>
          </div>
        ` : state.queue.map((item, qIdx) => {
          const ex = EX_MAP[item.id]; if (!ex) return '';
          const m = MUSCLE_MAP[ex.muscle];
          const isCardio = isCardioEx(ex);
          const earlierQueue = state.queue.slice(0, qIdx);
          const seqWarn = checkWholeSessionConflict(earlierQueue, ex);
          const variants = getVariantsForExercise(ex.id);
          const orderedVars = variants.slice().sort((a, b) => (a.gym === state.activeGym ? 0 : 1) - (b.gym === state.activeGym ? 0 : 1) || String(a.brand).localeCompare(String(b.brand), 'zh-Hant'));
          const curVar = getVariantObj(ex.id, item.variantId);
          const specsStr = formatVariantSpecs(curVar);
          const stats = getExerciseHistoryStats(ex.id, item.variantId);
          const prog = getProgressionRecommendation(ex.id, item.variantId);
          const u = item.weightUnit || 'kg';
          const isBW = isBodyweightLoadEx(ex);
          const isSupersetPrev = qIdx > 0 && state.queue[qIdx - 1]?.supersetNext;
          const cueNote = getExerciseNote(ex.id);

          let curBest1RM = 0;
          let topDoneSet = null;
          if (!isCardio) {
            item.sets.forEach(s => {
              const loadKg = getEffectiveSetLoadKg(ex, s);
              if (loadKg > 0 && item.unit !== '秒') curBest1RM = Math.max(curBest1RM, calcEpley1RM(loadKg, s.reps));
              if (s.done && (!topDoneSet || (s.weight || 0) > (topDoneSet.weight || 0) || ((s.weight || 0) === (topDoneSet.weight || 0) && (s.reps || 0) > (topDoneSet.reps || 0)))) {
                topDoneSet = s;
              }
            });
          }
          const isNewPR = !isCardio && curBest1RM > 0 && stats.best1RM > 0 && curBest1RM > stats.best1RM;

          const doneSets = item.sets.filter(s => s.done).length;
          const totalSets = item.sets.length;
          const workSets = item.sets.filter(s => s.type !== 'W');
          const exCompleted = workSets.length > 0 ? workSets.every(s => s.done) : (totalSets > 0 && doneSets === totalSets);
          const summaryBest = isCardio
            ? `${item.sets.reduce((sum, s) => sum + (Number(s.reps) || 0), 0)}分`
            : (topDoneSet ? (topDoneSet.weight > 0 ? `${fmtWeight(topDoneSet.weight, u)}${u}×${topDoneSet.reps}` : `${topDoneSet.reps}${item.unit}`) : '');
          if (item.collapsed) {
            return `
              <div class="p-2 rounded-xl border flex items-center justify-between gap-2 text-xs transition-colors ${exCompleted ? 'border-[#059669]/45' : 'bg-[var(--background)] border-[var(--border)]'}" style="${exCompleted ? 'background:color-mix(in srgb, #059669 9%, var(--background))' : ''}">
                <button data-q-toggle-collapse="${qIdx}" class="flex items-center gap-1.5 min-w-0 flex-1 text-left" title="點擊展開此動作">
                  <span class="p-0.5 rounded text-[var(--muted-foreground)] shrink-0">${ic('chevRight', 'w-3.5 h-3.5')}</span>
                  <span class="w-4 h-4 rounded text-[10px] font-bold font-mono text-white flex items-center justify-center shrink-0" style="background:${exCompleted ? '#059669' : m.color}">${exCompleted ? '✓' : qIdx + 1}</span>
                  <span class="font-semibold truncate">${escapeHtml(ex.name)}</span>
                  ${curVar ? `<span class="text-[10px] text-[var(--muted-foreground)] truncate max-w-[85px] hidden sm:inline">· ${escapeHtml(curVar.brand)}</span>` : ''}
                  <span class="font-mono text-[11px] shrink-0 ${exCompleted ? 'text-[#059669] font-bold' : 'text-[var(--muted-foreground)]'}">${doneSets}/${totalSets}組${summaryBest ? ` · ${summaryBest}` : ''}</span>
                </button>
                <button data-q-del="${qIdx}" title="移除動作" class="p-1 rounded hover:text-[#e11d48] text-[var(--muted-foreground)] shrink-0">${ic('x', 'w-3 h-3')}</button>
              </div>`;
          }
          let workSetNum = 0;
          let prevWarmIdx = 0;
          let prevWorkIdx = 0;
          const prevWarmSets = isCardio ? [] : stats.lastSets.filter(ps => ps.type === 'W');
          const prevWorkSets = isCardio ? [] : stats.lastSets.filter(ps => ps.type !== 'W');
          const specsMeta = curVar ? [specsStr, curVar.note].filter(Boolean).join(' · ') : '';
          return `
            <div class="p-2.5 sm:p-3 rounded-xl bg-[var(--background)] border min-w-0 overflow-hidden ${seqWarn ? 'border-[#e11d48]' : (item.supersetNext || isSupersetPrev) ? 'border-[#0284c7]/60' : exCompleted ? 'border-[#059669]/50' : 'border-[var(--border)]'} space-y-2">
              <!-- Row 1: Crisp Single-Line Title + Compact Actions -->
              <div class="flex items-center justify-between gap-1.5 min-w-0">
                <div class="flex items-center gap-1.5 min-w-0 flex-1">
                  <button data-q-toggle-collapse="${qIdx}" class="p-0.5 rounded hover:bg-[var(--secondary)] text-[var(--muted-foreground)] shrink-0" title="摺疊">${ic('chevDown', 'w-3.5 h-3.5')}</button>
                  <span class="w-5 h-5 rounded-md text-xs font-bold font-mono text-white flex items-center justify-center shrink-0" style="background:${exCompleted ? '#059669' : m.color}">${exCompleted ? '✓' : qIdx + 1}</span>
                  ${(item.supersetNext || isSupersetPrev) ? `<span class="px-1.5 py-0.5 rounded text-[11px] font-bold font-mono text-[#0284c7] shrink-0" style="background:color-mix(in srgb, #0284c7 14%, transparent)">SS</span>` : ''}
                  <button data-inspect="${ex.id}" class="text-sm font-bold truncate flex-1 min-w-0 text-left hover:underline">${escapeHtml(ex.name)}</button>
                  ${isNewPR ? `<span class="px-1.5 py-0.5 rounded text-[11px] font-bold text-[#b45309] flex items-center gap-0.5 shrink-0" style="background:color-mix(in srgb, #d97706 16%, transparent)">${ic('trophy', 'w-3 h-3')}PR</span>` : ''}
                </div>
                <div class="flex items-center gap-0.5 shrink-0">
                  <button data-q-swap="${qIdx}" title="安全替換動作" class="p-1 rounded hover:bg-[var(--secondary)] text-[var(--muted-foreground)]">${ic('swap', 'w-3.5 h-3.5')}</button>
                  <button data-q-up="${qIdx}" class="p-1 rounded hover:bg-[var(--secondary)] text-[var(--muted-foreground)] ${qIdx === 0 ? 'opacity-30 pointer-events-none' : ''}">${ic('arrowUp', 'w-3.5 h-3.5')}</button>
                  <button data-q-down="${qIdx}" class="p-1 rounded hover:bg-[var(--secondary)] text-[var(--muted-foreground)] ${qIdx === state.queue.length - 1 ? 'opacity-30 pointer-events-none' : ''}">${ic('arrowDown', 'w-3.5 h-3.5')}</button>
                  <button data-q-del="${qIdx}" class="p-1 rounded hover:text-[#e11d48] text-[var(--muted-foreground)]">${ic('x', 'w-3.5 h-3.5')}</button>
                </div>
              </div>

              <!-- Row 2: Unified h-7 / 12px Equipment & Unit Control Bar (Zero iOS Select Bloat) -->
              ${isCardio ? `
                <div class="flex items-center justify-between gap-2 text-xs">
                  <span class="h-7 px-2 rounded-lg text-xs font-bold text-[#0891b2] inline-flex items-center" style="background:color-mix(in srgb, #06b6d4 14%, transparent)">心肺模式 · 時長與強度區間</span>
                  <button data-open-interval="${hasTag(ex, 'hiit') ? 'hiit_40_20' : 'tabata'}" class="h-7 px-2.5 rounded-lg bg-[var(--card)] border border-[var(--border)] hover:border-[#f97316] text-[#f97316] text-xs font-semibold flex items-center gap-1 shrink-0">${ic('flame', 'w-3 h-3')}間歇計時</button>
                </div>
              ` : `
                <div class="space-y-1.5">
                  <div class="flex items-center gap-1.5 min-w-0">
                    <div class="relative flex-1 min-w-0 h-7 px-2 rounded-lg bg-[var(--card)] border ${curVar ? 'border-[var(--accent)]/45' : 'border-[var(--border)]'} flex items-center justify-between gap-1 text-xs font-semibold hover:border-[var(--accent)] transition-colors">
                      <span class="flex items-center gap-1 min-w-0">
                        <span class="${curVar ? 'text-[var(--accent)]' : 'text-[var(--muted-foreground)]'} shrink-0">${ic('building', 'w-3 h-3')}</span>
                        <span class="truncate">${escapeHtml(curVar ? curVar.brand : '通用機型')}</span>
                      </span>
                      <span class="text-[var(--muted-foreground)] shrink-0">${ic('chevDown', 'w-3 h-3')}</span>
                      <select data-variant-select="${qIdx}" aria-label="選擇分店或品牌器材" title="${escapeHtml(curVar ? `${curVar.brand}${specsMeta ? ' · ' + specsMeta : ''}` : '選擇分店／品牌器械')}" class="absolute inset-0 w-full h-full opacity-0 cursor-pointer">
                        <option value="" ${!item.variantId ? 'selected' : ''} style="color:#0f172a;background:#fff">通用機型</option>
                        ${orderedVars.map(v => `<option value="${v.id}" ${item.variantId === v.id ? 'selected' : ''} style="color:#0f172a;background:#fff">${escapeHtml(v.brand)}${v.gym && v.gym !== state.activeGym ? ' · ' + escapeHtml(v.gym) : ''} (${v.unit})</option>`).join('')}
                      </select>
                    </div>
                    <button data-open-setup="${qIdx}" title="${curVar ? '編輯器械椅高與調校' : '新增此動作器械紀錄'}" class="h-7 px-2 rounded-lg border border-[var(--border)] bg-[var(--card)] hover:border-[var(--accent)] text-xs font-semibold flex items-center gap-1 shrink-0">${ic('sliders', 'w-3 h-3')}<span>設定</span></button>
                    <div class="inline-flex items-center h-7 p-0.5 rounded-lg bg-[var(--card)] border border-[var(--border)] shrink-0">
                      <button data-ex-unit="${qIdx}:kg" class="h-full px-1.5 rounded text-xs font-mono font-bold flex items-center ${u === 'kg' ? 'text-white' : 'text-[var(--muted-foreground)]'}" style="${u === 'kg' ? 'background:var(--accent)' : ''}">kg</button>
                      <button data-ex-unit="${qIdx}:lbs" class="h-full px-1.5 rounded text-xs font-mono font-bold flex items-center ${u === 'lbs' ? 'text-white' : 'text-[var(--muted-foreground)]'}" style="${u === 'lbs' ? 'background:var(--accent)' : ''}">lbs</button>
                    </div>
                  </div>
                  <div class="flex items-center justify-between gap-1.5 flex-wrap text-[11px]">
                    <div class="flex items-center gap-1.5 min-w-0 flex-wrap">
                      ${stats.bestSet ? `<span class="font-mono text-[#b45309] font-semibold flex items-center gap-1">${ic('trophy', 'w-3 h-3')}${fmtWeight(stats.bestSet.effectiveLoadKg || stats.bestSet.weight, u)}${u}×${stats.bestSet.reps}</span>`
                        : stats.bestRepsOnly ? `<span class="font-mono text-[#b45309] font-semibold flex items-center gap-1">${ic('trophy', 'w-3 h-3')}${stats.bestRepsOnly.reps}${stats.bestRepsOnly.unit || '下'}</span>`
                        : `<span class="text-[var(--muted-foreground)]">首次紀錄</span>`}
                      ${isBW && bwKg > 0 ? `<span class="px-1.5 py-0.5 rounded font-mono text-[#059669]" style="background:color-mix(in srgb, #059669 12%, transparent)" title="系統將自動以體重 ${fmtWeight(bwKg, u)}${u} + 附加負重計算真實容量與 1RM">自重${fmtWeight(bwKg, u)}${u}</span>` : ''}
                      ${specsMeta ? `<span class="text-[var(--muted-foreground)] truncate max-w-[175px]" title="${escapeHtml(specsMeta)}">· ${escapeHtml(specsMeta)}</span>` : ''}
                    </div>
                    <div class="flex items-center gap-1 shrink-0">
                      <button data-toggle-unit="${qIdx}" class="h-6 px-2 rounded-md bg-[var(--card)] border border-[var(--border)] hover:bg-[var(--secondary)] text-[11px] font-medium">${item.unit === '秒' ? '計時(秒)' : '計次(下)'}</button>
                      ${ex.equipment === 'barbell' ? `<button data-open-plates="${qIdx}" class="h-6 px-2 rounded-md bg-[var(--card)] border border-[var(--border)] hover:border-[#0284c7] hover:text-[#0284c7] text-[11px] font-semibold flex items-center gap-1">${ic('disc', 'w-3 h-3')}配片</button>` : ''}
                    </div>
                  </div>
                </div>
              `}

              <!-- Auto-Progression Coach Pill -->
              ${prog && (prog.status !== 'baseline' || isCardio) ? `
                <div class="px-2.5 py-1.5 rounded-lg flex items-center justify-between gap-2 text-xs" style="background:color-mix(in srgb, ${prog.color} 10%, var(--card)); border:1px solid color-mix(in srgb, ${prog.color} 28%, transparent)">
                  <span class="font-semibold truncate flex items-center gap-1" style="color:${prog.color}" title="${escapeHtml(prog.detail)}">${ic(isCardio ? 'heartPulse' : 'trendingUp', 'w-3.5 h-3.5')}${escapeHtml(prog.badge)}</span>
                  ${!isCardio && prog.status !== 'baseline' ? `<button data-apply-prog="${qIdx}" class="px-2 py-0.5 rounded-md text-white font-semibold shrink-0 hover:opacity-90" style="background:${prog.color}">套用</button>` : ''}
                </div>
              ` : ''}

              <!-- Inline Persistent Cue Note Bar -->
              <div class="flex items-center gap-1.5 px-2 py-1 rounded-lg bg-[var(--card)] border border-[var(--border)] text-xs">
                <span class="text-[var(--muted-foreground)] shrink-0">${ic('bookmark', 'w-3 h-3')}</span>
                <input data-ex-cue="${ex.id}" type="text" value="${escapeHtml(cueNote)}" placeholder="${isCardio ? '加入此有氧備忘（例：坡度 10% 速度 5.0 / 阻力檔 5）...' : '加入此動作常駐口訣（例：手肘內收 45°、離心 2 秒）...'}" class="flex-1 min-w-0 bg-transparent text-xs focus:outline-none" />
              </div>

              ${seqWarn ? `<div class="text-xs text-[#e11d48] font-semibold flex items-center gap-1">${ic('alert', 'w-3.5 h-3.5')}${escapeHtml(seqWarn.title)}</div>` : ''}

              ${!isCardio ? `<div class="px-1 text-[10px] text-[var(--muted-foreground)] leading-snug">點組號：<strong>數字</strong>正式 · <strong class="text-[#d97706]">W</strong>熱身(不計) · <strong class="text-[#db2777]">D</strong>遞減 · <strong class="text-[#e11d48]">F</strong>力竭</div>` : ''}

              <!-- PIXEL-ALIGNED 5-COL (+ DELETE) SET GRID: AUTO-ADAPTS FOR CARDIO vs STRENGTH -->
              <div class="set-grid px-0.5 sm:px-1.5 text-xs text-[var(--muted-foreground)] font-semibold">
                <div class="text-center">${isCardio ? '段' : '組'}</div>
                <div class="text-left">上次</div>
                <div class="text-center">${isCardio ? '強度' : (isBW ? `±${u}` : u)}</div>
                <div class="text-center">${isCardio ? '分鐘' : item.unit}</div>
                <div class="text-center">完成</div>
                <div></div>
              </div>

              <div class="space-y-1">
                ${item.sets.map((s, sIdx) => {
                  let tm;
                  if (isCardio) {
                    tm = { l: String(sIdx + 1), c: m.color, name: `第 ${sIdx + 1} 段` };
                  } else if (s.type === 'W') {
                    tm = { l: 'W', c: '#d97706', name: '熱身組（不計入正式組與升重）' };
                  } else if (s.type === 'D') {
                    tm = { l: 'D', c: '#db2777', name: '遞減組（降重續做，計入有效組）' };
                  } else if (s.type === 'F') {
                    tm = { l: 'F', c: '#e11d48', name: '力竭組（做到力竭，計入有效組）' };
                  } else {
                    workSetNum += 1;
                    tm = { l: String(workSetNum), c: m.color, name: `正式組 第 ${workSetNum} 組` };
                  }
                  const prevSet = isCardio
                    ? (stats.lastSets[sIdx] || null)
                    : (s.type === 'W' ? (prevWarmSets[prevWarmIdx++] || null) : (prevWorkSets[prevWorkIdx++] || null));
                  const prevText = prevSet
                    ? (isCardio ? `Z${prevSet.zone || ex.defaultZone || 2}·${prevSet.reps}分` : (prevSet.weight !== 0 ? `${fmtWeight(prevSet.weight, u)}×${prevSet.reps}` : `${prevSet.reps}${prevSet.unit || '下'}`))
                    : '—';
                  const beatLast = !isCardio && prevSet && ((s.weight > prevSet.weight + 0.01 && s.reps >= prevSet.reps) || (s.weight >= prevSet.weight - 0.01 && s.reps > prevSet.reps));
                  const curZone = Number(s.zone || ex.defaultZone || 2);
                  const pickerKey = `${qIdx}:${sIdx}`;
                  const isPickerOpen = !isCardio && state.openSetTypePicker === pickerKey;
                  return `
                    <div class="set-grid px-0.5 sm:px-1.5 py-1 rounded-lg items-center ${s.done ? 'opacity-90' : ''}" style="${s.done ? 'background:color-mix(in srgb, #059669 12%, transparent)' : ''}">
                      <div class="flex justify-center">
                        ${isCardio
                          ? `<span class="w-6 sm:w-7 h-9 rounded-lg text-xs font-bold font-mono flex items-center justify-center" style="background:color-mix(in srgb, ${tm.c} 16%, transparent); color:${tm.c}">${tm.l}</span>`
                          : `<button data-set-type="${pickerKey}" aria-expanded="${isPickerOpen ? 'true' : 'false'}" title="${tm.name}（點擊選擇組別類型）" class="w-6 sm:w-7 h-9 rounded-lg text-xs font-bold font-mono flex items-center justify-center transition-all ${isPickerOpen ? 'ring-2 ring-offset-1' : ''}" style="background:color-mix(in srgb, ${tm.c} 16%, transparent); color:${tm.c}; ${isPickerOpen ? `--tw-ring-color:${tm.c}` : ''}">${tm.l}</button>`}
                      </div>
                      <div class="font-mono text-[11px] sm:text-xs text-[var(--muted-foreground)] truncate flex items-center gap-0.5" title="上次同類型組：${prevText}"><span class="truncate">${prevText}</span>${beatLast ? `<span class="text-[#059669] shrink-0">${ic('trendingUp', 'w-3 h-3')}</span>` : ''}</div>
                      <div>${isCardio ? `
                        <select data-set-zone="${qIdx}:${sIdx}" class="ios-num-input w-full h-9 px-1 rounded-lg bg-[var(--card)] border border-[var(--border)] font-mono text-xs font-bold text-center cursor-pointer leading-none" style="color:${CARDIO_ZONE_MAP[curZone]?.color || '#06b6d4'}">
                          ${CARDIO_ZONES.map(z => `<option value="${z.zone}" ${curZone === z.zone ? 'selected' : ''}>Z${z.zone}</option>`).join('')}
                        </select>
                      ` : `
                        <div class="flex items-center gap-0.5">
                          <button data-step-weight="${qIdx}:${sIdx}:-1" aria-label="減重" class="w-4 sm:w-5 h-9 rounded-md bg-[var(--card)] border border-[var(--border)] text-xs font-bold hover:border-[var(--accent)] shrink-0">−</button>
                          <input data-set-weight="${qIdx}:${sIdx}" type="number" inputmode="decimal" ${isBW ? 'min="-120"' : 'min="0"'} max="999" step="0.5" value="${fmtWeight(s.weight, u)}" title="${isBW ? '附加負重（可填負數代表輔助機）' : '修改將同步套用至後續未完成組'}" class="ios-num-input w-full min-w-0 h-9 px-0.5 rounded-lg bg-[var(--card)] border border-[var(--border)] font-mono text-center leading-none" />
                          <button data-step-weight="${qIdx}:${sIdx}:1" aria-label="加重" class="w-4 sm:w-5 h-9 rounded-md bg-[var(--card)] border border-[var(--border)] text-xs font-bold hover:border-[var(--accent)] shrink-0">＋</button>
                        </div>
                      `}</div>
                      <div class="flex items-center gap-0.5">
                        <button data-step-reps="${qIdx}:${sIdx}:-1" aria-label="減次" class="w-4 sm:w-5 h-9 rounded-md bg-[var(--card)] border border-[var(--border)] text-xs font-bold hover:border-[var(--accent)] shrink-0">−</button>
                        <input data-set-reps="${qIdx}:${sIdx}" type="number" inputmode="numeric" min="1" max="600" value="${s.reps}" class="ios-num-input w-full min-w-0 h-9 px-0.5 rounded-lg bg-[var(--card)] border border-[var(--border)] font-mono text-center leading-none" />
                        <button data-step-reps="${qIdx}:${sIdx}:1" aria-label="加次" class="w-4 sm:w-5 h-9 rounded-md bg-[var(--card)] border border-[var(--border)] text-xs font-bold hover:border-[var(--accent)] shrink-0">＋</button>
                      </div>
                      <div class="flex justify-center"><button data-set-done="${qIdx}:${sIdx}" aria-label="標記第 ${sIdx + 1} 組完成" class="w-8 sm:w-9 h-9 rounded-lg border flex items-center justify-center transition-colors ${s.done ? 'text-white border-[#059669]' : 'bg-[var(--card)] border-[var(--border)] hover:border-[#059669]'}" style="${s.done ? 'background:#059669' : ''}">${ic('check', 'w-4 h-4')}</button></div>
                      <div class="flex justify-center"><button data-set-del="${qIdx}:${sIdx}" aria-label="刪除第 ${sIdx + 1} 組" class="w-5 sm:w-6 h-9 rounded text-[var(--muted-foreground)] hover:text-[#e11d48] flex items-center justify-center">${ic('minus', 'w-3.5 h-3.5')}</button></div>
                    </div>
                    ${isPickerOpen ? `
                      <div class="p-2 rounded-xl bg-[var(--card)] border border-[var(--accent)]/45 shadow-sm space-y-1.5 fade-in">
                        <div class="flex items-center justify-between gap-2 text-[11px]">
                          <span class="font-bold text-[var(--foreground)]">選擇第 ${sIdx + 1} 列組別類型（切換後正式組號自動順編）</span>
                          <button data-close-set-picker="1" class="p-0.5 rounded text-[var(--muted-foreground)] hover:text-[var(--foreground)]" aria-label="關閉組別選單">${ic('x', 'w-3.5 h-3.5')}</button>
                        </div>
                        <div class="grid grid-cols-2 gap-1.5">
                          ${SET_TYPE_OPTIONS.map(opt => {
                            const active = (s.type || 'N') === opt.id;
                            const badgeColor = opt.id === 'N' ? m.color : opt.color;
                            const badgeTxt = opt.id === 'N' ? ((s.type || 'N') === 'N' ? String(workSetNum) : '#') : opt.badge;
                            return `
                              <button data-pick-set-type="${qIdx}:${sIdx}:${opt.id}" class="flex items-center gap-2 px-2 py-1.5 rounded-lg border text-left transition-all ${active ? 'shadow-sm' : 'bg-[var(--background)] border-[var(--border)] hover:border-[var(--accent)]'}" style="${active ? `background:color-mix(in srgb, ${badgeColor} 12%, var(--card)); border-color:${badgeColor}` : ''}">
                                <span class="w-6 h-6 rounded-md text-xs font-bold font-mono flex items-center justify-center shrink-0" style="background:color-mix(in srgb, ${badgeColor} 18%, transparent); color:${badgeColor}">${badgeTxt}</span>
                                <span class="min-w-0 leading-tight">
                                  <span class="block text-xs font-bold truncate">${opt.name}</span>
                                  <span class="block text-[10px] text-[var(--muted-foreground)] truncate">${opt.short}</span>
                                </span>
                              </button>`;
                          }).join('')}
                        </div>
                      </div>
                    ` : ''}`;
                }).join('')}
              </div>

              <div class="flex items-center gap-1.5">
                <button data-add-set="${qIdx}" class="flex-1 py-1.5 rounded-lg border border-dashed border-[var(--border)] text-xs font-semibold text-[var(--muted-foreground)] flex items-center justify-center gap-1 transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]">${ic('plus', 'w-3.5 h-3.5')}${isCardio ? '新增一段' : '新增一組'}</button>
                ${!isCardio && qIdx < state.queue.length - 1 ? `<button data-toggle-ss="${qIdx}" class="px-2.5 py-1.5 rounded-lg border text-xs font-semibold flex items-center gap-1 transition-colors ${item.supersetNext ? 'text-white border-[#0284c7]' : 'border-[var(--border)] text-[var(--muted-foreground)] hover:border-[#0284c7] hover:text-[#0284c7]'}" style="${item.supersetNext ? 'background:#0284c7' : ''}">${ic('link', 'w-3 h-3')}${item.supersetNext ? '超級組' : '串超級組'}</button>` : ''}
              </div>
            </div>`;
        }).join('')}
      </div>

      ${state.queue.length > 0 ? `
        <div class="p-3.5 border-t border-[var(--border)] bg-[var(--background)]/80 space-y-2.5">
          ${isBackfill ? `<div class="grid grid-cols-2 gap-2 text-xs"><label class="flex items-center gap-1.5 bg-[var(--card)] px-2.5 py-1.5 rounded-lg border border-[var(--border)]"><span class="shrink-0 text-[var(--muted-foreground)]">時長(分)</span><input data-q-role="backfill-dur" type="number" inputmode="numeric" min="5" max="240" value="${escapeHtml(state.sessionDurationOverride || '45')}" class="w-full bg-transparent font-mono font-bold text-right" /></label><label class="flex items-center justify-center gap-1.5 bg-[var(--card)] px-2.5 py-1.5 rounded-lg border border-[var(--border)] cursor-pointer"><input data-q-role="backfill-stretched" type="checkbox" ${state.sessionStretchedBackfill ? 'checked' : ''} class="accent-[#059669]" /><span>當天已拉筋</span></label></div>` : ''}
          <div class="flex items-center justify-between gap-2 text-xs">
            <span class="font-semibold text-[var(--muted-foreground)] shrink-0">整體體感</span>
            <div class="grid grid-cols-3 gap-1 flex-1">
              ${[
                { id: 'easy', label: '輕鬆', col: '#059669' },
                { id: 'moderate', label: '剛好', col: '#2563eb' },
                { id: 'hard', label: '高強度', col: '#e11d48' }
              ].map(f => `<button data-session-feel="${f.id}" class="py-1 rounded-lg border font-semibold transition-all ${state.sessionFeel === f.id ? 'text-white' : 'bg-[var(--card)] border-[var(--border)] text-[var(--muted-foreground)]'}" style="${state.sessionFeel === f.id ? `background:${f.col}; border-color:${f.col}` : ''}">${f.label}</button>`).join('')}
            </div>
          </div>
          <input data-q-role="session-note" type="text" value="${escapeHtml(state.sessionNote)}" placeholder="訓練筆記（選填）" class="w-full px-2.5 py-1.5 rounded-lg bg-[var(--card)] border border-[var(--border)] text-xs" />
          <div class="flex items-center gap-2">
            <button data-q-role="save-custom-tpl" title="將此隊列存成常用課表" class="px-3 py-2.5 rounded-xl border border-[var(--border)] bg-[var(--card)] text-xs font-semibold hover:border-[#d97706] hover:text-[#d97706] shrink-0 flex items-center gap-1">${ic('star', 'w-3.5 h-3.5')}存常用</button>
            <button data-q-role="finish-workout" class="flex-1 py-2.5 px-4 rounded-xl text-white text-sm font-semibold shadow-sm hover:opacity-95 active:scale-[0.99] transition-all flex items-center justify-center gap-1.5" style="background:${isBackfill ? '#0284c7' : 'var(--accent)'}">${ic('check', 'w-4 h-4')}${isBackfill ? `儲存補錄（${state.sessionDate}）` : '完成訓練並拉筋'}</button>
          </div>
        </div>
      ` : ''}
    </div>
  `;
}


// =========================================================================
// FITLOGIC PRO 7.0 UI PART 2 (TABS 2–5 + MASTER RENDER & EVENT WIRING)
//  - Tab 2: Stretch & Recovery (w/ Active Injury Rehab Banner)
//  - Tab 3: Smart Analytics (18-Zone Recovery Heatmap + 4-Pair Balance Ratio
//           + Bodyweight & Relative Strength Standards + 1RM SVG Curve + Mesocycle)
//  - Tab 4: Weekly/Monthly/All-Time Summary (+ Standard CSV Export, Zero Demo)
//  - Tab 5: Studio Hub (Gyms, Custom Exercises, Weekly Split, Themes & FL7 Sync)
// =========================================================================

// =========================================================================
// TAB 2: STRETCH & RECOVERY
// =========================================================================
function renderStretchTab() {
  const durationBuckets = [
    { id: 'all', label: `全部時長 (${STRETCH_PLANS.length})`, col: '#059669' },
    { id: '5', label: `5 分鐘 (${STRETCH_PLANS.filter(p => p.durationCat === '5').length})`, col: '#0284c7' },
    { id: '10', label: `10 分鐘 (${STRETCH_PLANS.filter(p => p.durationCat === '10').length})`, col: '#059669' },
    { id: '15', label: `15 分鐘 (${STRETCH_PLANS.filter(p => p.durationCat === '15').length})`, col: '#d97706' },
    { id: '20+', label: `20+ 分鐘 (${STRETCH_PLANS.filter(p => p.durationCat === '20+').length})`, col: '#4f46e5' }
  ];
  const focusTags = ['all', '練後恢復', '滾筒放鬆', '久坐辦公', '體態改善', '睡前助眠', '全身深度', '日常喚醒'];
  const filteredPlans = STRETCH_PLANS.filter(p => (state.stretchDuration === 'all' || p.durationCat === state.stretchDuration) && (state.stretchFocus === 'all' || p.focus === state.stretchFocus));
  const filteredStretches = STRETCHES.filter(s => state.stretchPart === 'all' || s.part === state.stretchPart);
  const rehabList = getActiveRehabStretches();

  return `
    <div class="space-y-5 fade-in">
      <section class="hero-panel rounded-2xl p-4 sm:p-5 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 class="text-base sm:text-lg font-bold flex items-center gap-2">${ic('stretch', 'w-5 h-5 text-[#10b981]')}放鬆拉筋與身體修復中心</h2>
          <p class="text-xs sm:text-sm opacity-80 mt-0.5">${STRETCH_PLANS.length} 套計劃 ＋ ${STRETCHES.length} 個伸展／滾筒圖解。換邊拆成左右兩段並鏡像姿勢；動作庫與練後維持每側 30 秒。</p>
        </div>
        <div class="inline-flex p-1 rounded-xl bg-black/20 border border-white/15">
          <button data-st-tab="plans" class="px-3.5 py-1.5 rounded-lg text-xs sm:text-sm font-semibold ${state.stretchSubTab === 'plans' ? 'text-white' : 'opacity-75'}" style="${state.stretchSubTab === 'plans' ? 'background:#059669' : ''}">推介計劃 (${STRETCH_PLANS.length})</button>
          <button data-st-tab="library" class="px-3.5 py-1.5 rounded-lg text-xs sm:text-sm font-semibold ${state.stretchSubTab === 'library' ? 'text-white' : 'opacity-75'}" style="${state.stretchSubTab === 'library' ? 'background:#059669' : ''}">分部位動作庫 (${STRETCHES.length})</button>
        </div>
      </section>

      ${rehabList.length ? `
        <section class="surface-card rounded-2xl p-4 space-y-3" style="border-left: 3.5px solid #e11d48">
          <div class="flex flex-wrap items-center justify-between gap-3">
            <div>
              <div class="text-xs font-bold text-[#e11d48] flex items-center gap-1.5">${ic('shieldAlert', 'w-4 h-4')}傷痛保護專屬復健流程（${state.injuryShields.map(id => INJURY_MAP[id]?.name).join('＋')}）</div>
              <p class="text-xs text-[var(--muted-foreground)] mt-0.5">已依據你開啟的關節保護，優先配置 ${rehabList.length} 個低張力舒緩伸展動作。</p>
            </div>
            <button id="start-rehab-player" class="px-4 py-2 rounded-xl text-white text-xs font-semibold flex items-center gap-1.5 shrink-0" style="background:#e11d48">${ic('play', 'w-3.5 h-3.5')}立即開始復健跟練</button>
          </div>
          <div class="flex flex-wrap gap-1.5">
            ${rehabList.map(st => `<button data-st-detail="${st.id}" class="px-3 py-1.5 rounded-xl bg-[var(--background)] border border-[var(--border)] hover:border-[#e11d48] text-xs font-semibold">${escapeHtml(st.name)}</button>`).join('')}
          </div>
        </section>
      ` : ''}

      ${(() => {
        const recSt = typeof getSmartStretchRecommendation === 'function' ? getSmartStretchRecommendation() : null;
        if (!recSt) return '';
        return `
        <section class="surface-card rounded-2xl p-4 flex flex-wrap items-center justify-between gap-3" style="border-left: 3.5px solid ${recSt.color}">
          <div class="space-y-1 min-w-0 flex-1">
            <div class="flex items-center gap-2 flex-wrap">
              <span class="px-2 py-0.5 rounded-md text-[11px] font-bold" style="background:color-mix(in srgb, ${recSt.color} 14%, transparent); color:${recSt.color}">${escapeHtml(recSt.badge)}</span>
              <span class="text-xs sm:text-sm font-bold truncate">今日推薦放鬆：${escapeHtml(recSt.plan.title)}</span>
            </div>
            <p class="text-xs text-[var(--muted-foreground)] leading-snug">${escapeHtml(recSt.reason)}</p>
          </div>
          <div class="flex items-center gap-1.5 shrink-0">
            <button data-plan-preview="${recSt.plan.id}" class="btn-ghost px-3 py-1.5 rounded-xl text-xs font-semibold">清單</button>
            <button data-plan-start="${recSt.plan.id}" class="px-3.5 py-1.5 rounded-xl text-white text-xs font-semibold flex items-center gap-1" style="background:${recSt.color}">${ic('play', 'w-3.5 h-3.5')}開始跟練 (${recSt.plan.minutes}分)</button>
          </div>
        </section>`;
      })()}

      ${state.stretchSubTab === 'plans' ? `
        <section class="space-y-2.5">
          <div class="flex flex-wrap gap-1.5">${durationBuckets.map(b => `<button data-st-dur="${b.id}" class="px-3 py-1.5 rounded-xl text-xs font-semibold border ${state.stretchDuration === b.id ? 'text-white' : 'surface-card'}" style="${state.stretchDuration === b.id ? `background:${b.col}; border-color:${b.col}` : ''}">${b.label}</button>`).join('')}</div>
          <div class="flex flex-wrap gap-1.5">${focusTags.map(f => `<button data-st-focus="${f}" class="px-2.5 py-1 rounded-lg text-xs font-medium border ${state.stretchFocus === f ? 'border-[#059669] font-semibold text-[#059669] bg-[var(--card)]' : 'bg-[var(--background)] border-[var(--border)] text-[var(--muted-foreground)]'}">${f === 'all' ? '全部情境' : f}</button>`).join('')}</div>
        </section>
        ${(() => {
          const vis = state.stretchShowAll ? filteredPlans : filteredPlans.slice(0, 6);
          return `
            <div class="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
              ${vis.map(plan => {
                const durCol = plan.durationCat === '5' ? '#0284c7' : plan.durationCat === '10' ? '#059669' : plan.durationCat === '15' ? '#d97706' : '#4f46e5';
                const previewPose = STRETCH_MAP[plan.steps[0].id]?.pose || 'st_child';
                return `
                  <article class="surface-card rounded-2xl p-3.5 flex flex-col justify-between gap-2.5 hover:shadow-md transition-shadow" style="border-top: 3px solid ${durCol}">
                    <div class="space-y-2">
                      <div class="flex items-center justify-between gap-2"><span class="px-2 py-0.5 rounded-md text-xs font-bold text-white font-mono" style="background:${durCol}">${plan.minutes} 分鐘</span><span class="px-2 py-0.5 rounded-md text-xs font-semibold" style="background:color-mix(in srgb, ${durCol} 12%, transparent); color:${durCol}">${escapeHtml(plan.focus)}</span></div>
                      <div class="flex gap-2.5 items-center"><div class="w-16 h-12 rounded-xl pose-stage border border-[var(--border)] shrink-0 overflow-hidden">${renderItemThumbHTML(plan.steps[0]?.id, previewPose, 0.8, 'bodyweight', durCol)}</div><div class="min-w-0"><h3 class="text-sm font-bold leading-snug line-clamp-1">${escapeHtml(plan.title)}</h3><div class="text-xs text-[var(--muted-foreground)] mt-0.5">${plan.steps.length} 個動作</div></div></div>
                    </div>
                    <div class="flex items-center gap-2 pt-2 border-t border-[var(--border)]">
                      <button data-plan-preview="${plan.id}" class="btn-ghost flex-1 py-1.5 px-2.5 rounded-xl text-xs font-semibold">動作清單</button>
                      <button data-plan-start="${plan.id}" class="flex-1 py-1.5 px-2.5 rounded-xl text-white text-xs font-semibold flex items-center justify-center gap-1" style="background:${durCol}">${ic('play', 'w-3 h-3')}開始跟練</button>
                    </div>
                  </article>`;
              }).join('')}
            </div>
            ${filteredPlans.length > 6 ? `<button id="stretch-toggle-all" class="w-full py-2.5 rounded-xl border border-[var(--border)] bg-[var(--card)] text-xs font-bold text-[var(--muted-foreground)] hover:text-[var(--foreground)]">${state.stretchShowAll ? '收起（只看前 6 套）' : `展開全部拉筋計畫（還有 ${filteredPlans.length - 6} 套）`}</button>` : ''}
          `;
        })()}
      ` : `
        <div class="flex flex-wrap gap-1.5">${STRETCH_PARTS.map(p => `<button data-st-part="${p.id}" class="px-3 py-1.5 rounded-xl text-xs font-semibold border ${state.stretchPart === p.id ? 'text-white' : 'surface-card'}" style="${state.stretchPart === p.id ? `background:${p.color}; border-color:${p.color}` : ''}">${p.name}</button>`).join('')}</div>
        ${(() => {
          const vis = state.stretchShowAll ? filteredStretches : filteredStretches.slice(0, 6);
          return `
            <div class="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
              ${vis.map(st => {
                const pc = STRETCH_PART_MAP[st.part]?.color || '#059669';
                return `
                  <article class="surface-card rounded-2xl p-3 flex flex-col justify-between gap-2.5 hover:shadow-md transition-shadow" style="border-left: 3.5px solid ${pc}">
                    <div class="flex gap-2.5 items-center"><button data-st-detail="${st.id}" class="w-16 h-12 rounded-xl pose-stage border border-[var(--border)] shrink-0 overflow-hidden">${renderItemThumbHTML(st.id, st.pose, st.motion === 'flow' ? 0.35 : 0.9, 'bodyweight', pc)}</button><div class="min-w-0 flex-1"><span class="px-1.5 py-0.5 rounded-md text-[11px] font-semibold" style="background:color-mix(in srgb, ${pc} 14%, transparent); color:${pc}">${STRETCH_PART_MAP[st.part]?.name}</span><button data-st-detail="${st.id}" class="text-sm font-bold text-left hover:underline block mt-0.5 truncate w-full">${escapeHtml(st.name)}</button><div class="text-xs text-[var(--muted-foreground)] font-mono">${formatStretchDose(st)} · ${st.level}</div></div></div>
                    <div class="flex items-center justify-between pt-2 border-t border-[var(--border)]"><span class="text-xs truncate flex items-center gap-1" style="color:${pc}">${ic('wind', 'w-3 h-3')}${escapeHtml(st.breathing)}</span><button data-st-detail="${st.id}" class="px-2.5 py-1 rounded-lg text-white text-xs font-semibold shrink-0 ml-2" style="background:${pc}">圖解計時</button></div>
                  </article>`;
              }).join('')}
            </div>
            ${filteredStretches.length > 6 ? `<button id="stretch-toggle-all" class="w-full py-2.5 rounded-xl border border-[var(--border)] bg-[var(--card)] text-xs font-bold text-[var(--muted-foreground)] hover:text-[var(--foreground)]">${state.stretchShowAll ? '收起（只看前 6 項）' : `展開全部拉筋動作（還有 ${filteredStretches.length - 6} 項）`}</button>` : ''}
          `;
        })()}
      `}
    </div>
  `;
}

// =========================================================================
// TAB 3: SMART ANALYTICS (RECOVERY HEATMAP + BALANCE RATIO + BW STRENGTH + 1RM)
// =========================================================================
function renderCoachTab() {
  const { nextPlan, insights, deficits, recovery, recov, lastTrainedDays, meso } = analyzeCoachFeedback();
  const prList = Object.values(computeAllPRs()).sort((a, b) => b.est1RM - a.est1RM).slice(0, 8);
  const balances = computeBalanceRatios();
  const relStrength = computeRelativeStrengthStandards();
  const focusedZoneInfo = state.focusedRecoveryZone ? recov.zoneMap[state.focusedRecoveryZone] : null;
  const radar = computeFiveAxisFitness();
  const weeklyCardio = computeWeeklyCardioStats(7);
  const hrData = computeHRZones(state.hrProfile?.age || 30, state.hrProfile?.restHR || 60);

  const trainedKeys = new Map();
  state.history.forEach(log => (log.items || []).forEach(it => {
    const key = it.variantId ? `${it.id}__${it.variantId}` : it.id;
    if (!trainedKeys.has(key) && EX_MAP[it.id] && !isCardioEx(EX_MAP[it.id])) {
      const v = getVariantObj(it.id, it.variantId);
      trainedKeys.set(key, { key, id: it.id, variantId: it.variantId || null, label: EX_MAP[it.id].name + (v ? ` (${v.brand})` : '') });
    }
  }));
  const chartOptions = Array.from(trainedKeys.values());
  const activeOpt = chartOptions.find(o => o.key === state.coachChartKey) || chartOptions[0] || null;
  const chartSeries = activeOpt ? getExerciseProgressionSeries(activeOpt.id, activeOpt.variantId) : [];
  const chartUnit = activeOpt ? getPreferredUnit(activeOpt.id, activeOpt.variantId) : state.volumeUnit;
  const chartProg = activeOpt ? getProgressionRecommendation(activeOpt.id, activeOpt.variantId) : null;
  const chartColor = activeOpt ? (MUSCLE_MAP[EX_MAP[activeOpt.id]?.muscle]?.color || '#2563eb') : '#2563eb';
  const latestBw = getLatestBodyweightKg();
  const coachSub = state.coachSubTab || 'fitness';

  return `
    <div class="space-y-4 fade-in">
      <!-- Analytics 3-Subtab Switcher (Elevated Card Pills) -->
      <div class="p-1.5 rounded-2xl bg-[var(--background)] border border-[var(--border)] grid grid-cols-3 gap-1.5">
        ${[
          { id: 'fitness', label: '體能與恢復' },
          { id: 'strength', label: '力量與體態' },
          { id: 'balance', label: '平衡與心率' }
        ].map(t => `<button data-coach-subtab="${t.id}" class="py-2 rounded-xl text-xs sm:text-sm font-bold transition-all ${coachSub === t.id ? 'bg-[var(--card)] text-[var(--foreground)] shadow-sm border border-[var(--border)]' : 'text-[var(--muted-foreground)] hover:text-[var(--foreground)] border border-transparent'}">${t.label}</button>`).join('')}
      </div>

      ${coachSub === 'fitness' ? `
      <!-- Row 1: 6-AXIS ALL-AROUND FITNESS RADAR + 18-ZONE MUSCLE RECOVERY HEATMAP (Zero Duplication w/ Plan Tab) -->
      <div class="grid lg:grid-cols-12 gap-5 items-stretch">
        <section class="lg:col-span-6 surface-card rounded-2xl p-5 flex flex-col justify-between gap-3.5" style="border-top: 3px solid #f97316">
          <div class="flex items-start justify-between gap-2">
            <div>
              <h3 class="text-sm sm:text-base font-bold flex items-center gap-1.5">${ic('activity', 'w-4 h-4 text-[#f97316]')}六軸全能體能雷達圖</h3>
              <p class="text-xs text-[var(--muted-foreground)] mt-0.5">近 28 天含推拉平衡、極化心肺與活動恢復 · 點擊任一軸線一鍵補強</p>
            </div>
          </div>
          <div class="rounded-xl bg-[var(--background)] border border-[var(--border)] p-2">
            ${renderSixAxisRadarSVG(radar.axes)}
          </div>
          <div class="p-3 rounded-xl bg-[var(--background)] border border-[var(--border)] space-y-2 text-xs">
            <div class="flex items-center justify-between gap-2">
              <span class="font-bold flex items-center gap-1 text-[#0891b2]">${ic('heartPulse', 'w-3.5 h-3.5')}WHO 本週心肺 (目標 150分)</span>
              <span class="font-mono font-bold text-[#0891b2]">${weeklyCardio.equivMin}/${weeklyCardio.target} (${weeklyCardio.pct}%)</span>
            </div>
            <div class="w-full h-2 rounded-full bg-[var(--secondary)] overflow-hidden">
              <div class="h-full rounded-full transition-all" style="width:${weeklyCardio.pct}%; background:#06b6d4"></div>
            </div>
            <p class="text-[var(--muted-foreground)] leading-snug pt-0.5">${escapeHtml(radar.diagnosis)}</p>
            ${radar.weakestAxisId ? `
              <button data-radar-axis="${radar.weakestAxisId}" class="w-full py-2 rounded-lg text-white font-semibold flex items-center justify-center gap-1.5 hover:opacity-90" style="background:${radar.weakestAxisId === 'mobility' ? '#0d9488' : 'var(--accent)'}">
                ${ic('zap', 'w-3.5 h-3.5')}一鍵補強弱項：${escapeHtml(radar.weakestAxisLabel)}
              </button>
            ` : ''}
          </div>
        </section>

        <section class="lg:col-span-6 surface-card rounded-2xl p-5 flex flex-col justify-between gap-3.5" style="border-top: 3px solid #10b981">
          <div class="flex items-start justify-between gap-2">
            <div>
              <h3 class="text-sm sm:text-base font-bold flex items-center gap-1.5">${ic('heartPulse', 'w-4 h-4 text-[#10b981]')}18 區肌群恢復熱力圖（含重訓＋心肺負荷）</h3>
              <p class="text-xs text-[var(--muted-foreground)] mt-0.5">綜合重訓組數、爆發力與心肺衝擊推算各肌群即時就緒度，點擊部位檢視詳情</p>
            </div>
          </div>

          <div id="recovery-heatmap-box" class="rounded-xl bg-[var(--background)] border border-[var(--border)] p-2.5">
            ${renderAnatomicalBodyMap([], [], state.focusedRecoveryZone, false, recov.zoneColors)}
          </div>

          <div class="flex flex-wrap items-center justify-between gap-2 text-xs">
            <div class="flex items-center gap-3 font-medium">
              <span class="flex items-center gap-1.5"><span class="w-2.5 h-2.5 rounded-full" style="background:#e11d48"></span>修復中 (&lt;45%)</span>
              <span class="flex items-center gap-1.5"><span class="w-2.5 h-2.5 rounded-full" style="background:#f59e0b"></span>恢復中 (45–84%)</span>
              <span class="flex items-center gap-1.5"><span class="w-2.5 h-2.5 rounded-full" style="background:#10b981"></span>滿血可練 (≥85%)</span>
            </div>
          </div>

          <div class="p-3 rounded-xl bg-[var(--background)] border border-[var(--border)] text-xs space-y-1">
            ${focusedZoneInfo ? `
              <div class="flex items-center justify-between font-bold">
                <span>${escapeHtml(focusedZoneInfo.name)} — <span style="color:${focusedZoneInfo.color}">${focusedZoneInfo.label} (${focusedZoneInfo.pct}%)</span></span>
                <span class="font-mono text-[var(--muted-foreground)]">${focusedZoneInfo.hoursAgo !== null ? `${focusedZoneInfo.hoursAgo} 小時前練過 (${focusedZoneInfo.recentSets} 組)` : '近期未練 · 完全恢復'}</span>
              </div>
            ` : `
              <div class="flex flex-wrap items-center gap-1.5">
                <span class="font-bold text-[#059669]">今日滿血推薦：</span>
                ${recov.readyGroups.length ? recov.readyGroups.map(n => `<span class="px-2 py-0.5 rounded-md font-semibold" style="background:color-mix(in srgb, #10b981 14%, transparent); color:#059669">${n}</span>`).join('') : '<span class="text-[var(--muted-foreground)]">全身修復中，建議安排伸展</span>'}
              </div>
              ${recov.fatiguedGroups.length ? `<div class="text-[var(--muted-foreground)] pt-0.5">尚在深度恢復：${recov.fatiguedGroups.join('、')}</div>` : ''}
            `}
          </div>
        </section>
      </div>
      ` : ''}

      ${coachSub === 'balance' ? `
      <!-- Row 2: 4-PAIR PUSH / PULL & ANTAGONIST BALANCE RATIO -->
      <section class="surface-card rounded-2xl p-5 space-y-3.5">
        <div>
          <h3 class="text-sm sm:text-base font-bold flex items-center gap-1.5">${ic('scale', 'w-4 h-4 text-[#0284c7]')}推拉與拮抗肌群平衡儀表（近 28 天）</h3>
          <p class="text-xs text-[var(--muted-foreground)] mt-0.5">綠＝落在理想區間、琥珀＝略高、紅＝明顯偏離。顏色看偏多少，不看是哪一側。各列理想比例不同（垂直拉本來就可以多於肩推），黑線之間才是基準，不是正中 1:1。</p>
        </div>
        <div class="grid md:grid-cols-2 gap-3">
          ${balances.map(b => `
            <div class="p-3 rounded-xl bg-[var(--background)] border border-[var(--border)] space-y-1.5 text-xs">
              <div class="flex items-start justify-between gap-2">
                <span class="font-bold leading-snug">${b.leftLabel} vs ${b.rightLabel}</span>
                <span class="px-2 py-0.5 rounded font-bold shrink-0" style="background:color-mix(in srgb, ${b.color} 15%, transparent); color:${b.color}">${b.badge}</span>
              </div>
              <div class="flex items-center justify-between gap-2 font-mono text-[11px] text-[var(--muted-foreground)]">
                <span class="font-bold text-[var(--foreground)]">${b.a} : ${b.b} 組</span>
                <span>現況 ${b.ratioText} · 理想 ${b.idealText}</span>
              </div>
              <div class="relative w-full h-3 rounded-full overflow-hidden bg-[var(--secondary)]">
                ${b.status === 'empty' ? '' : `
                  <div class="absolute inset-y-0 left-0" style="width:${b.leftPct}%; background:var(--accent)"></div>
                  <div class="absolute inset-y-0" style="left:${b.leftPct}%; width:${100 - b.leftPct}%; background:#059669"></div>
                `}
                <div class="absolute inset-y-0 pointer-events-none" style="left:${b.bandLeft}%; width:${Math.max(b.bandWidth, 1.2)}%; background:rgba(255,255,255,0.28); box-shadow:inset 0 0 0 1.5px rgba(255,255,255,0.95)" title="理想區間"></div>
              </div>
              <div class="flex justify-between text-[10px] text-[var(--muted-foreground)]">
                <span>${b.shortL}</span>
                <span>黑線之間＝理想</span>
                <span>${b.shortR}</span>
              </div>
              <p class="text-[var(--muted-foreground)] leading-snug">${escapeHtml(b.tip)}</p>
            </div>
          `).join('')}
        </div>
      </section>

      <!-- APPLE HEALTH / GARMIN CONNECT VITALS DASHBOARD -->
      ${(() => {
        const hSnap = getLatestHealthSnapshot();
        const isHighSteps = typeof hSnap?.steps === 'number' && hSnap.steps >= HIGH_STEPS_THRESHOLD;
        const bpCls = hSnap?.bpClass || null;
        return `
        <section class="surface-card rounded-2xl p-5 space-y-3.5" style="border-top: 3px solid #e11d48">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h3 class="text-sm sm:text-base font-bold flex items-center gap-1.5">${ic('heartPulse', 'w-4 h-4 text-[#e11d48]')}iOS 健康 / Garmin 生理儀表</h3>
              <p class="text-xs text-[var(--muted-foreground)] mt-0.5">
                ${hSnap.hasData ? `最新同步：${hSnap.date} · 來源：${escapeHtml(hSnap.sourceLabel)}（已自動連動心率區間、體態與下肢恢復）` : '匯入 Apple Health / Garmin 數據或設定 iPhone 捷徑，自動連動心率、血壓安全與高步數恢復'}
              </p>
            </div>
            <button data-open-health="1" class="px-3 py-1.5 rounded-xl text-xs font-bold border transition-colors flex items-center gap-1.5 shrink-0" style="background:color-mix(in srgb, #e11d48 11%, var(--card)); color:#e11d48; border-color:color-mix(in srgb, #e11d48 35%, transparent)">${ic('activity', 'w-3.5 h-3.5')}同步 iOS 健康 / Garmin</button>
          </div>
          ${hSnap.hasData ? `
            <div class="grid grid-cols-3 gap-2 text-xs">
              <div class="p-2.5 rounded-xl bg-[var(--background)] border border-[var(--border)] flex flex-col justify-between gap-1">
                <div class="text-[11px] text-[var(--muted-foreground)] font-medium">日步數</div>
                <div class="font-mono font-bold text-sm sm:text-base leading-tight">${typeof hSnap.steps === 'number' ? hSnap.steps.toLocaleString() : '—'} <span class="text-[10px] font-normal text-[var(--muted-foreground)]">步</span></div>
                ${isHighSteps ? `<span class="self-start px-1.5 py-0.5 rounded text-[10px] font-bold text-[#b45309] leading-none" style="background:color-mix(in srgb, #f59e0b 16%, transparent)">高步數 ≥13,500</span>` : `<span class="text-[10px] text-[var(--muted-foreground)]">門檻 13,500</span>`}
              </div>
              <div class="p-2.5 rounded-xl bg-[var(--background)] border border-[var(--border)] flex flex-col justify-between gap-1">
                <div class="text-[11px] text-[var(--muted-foreground)] font-medium">靜息心率</div>
                <div class="font-mono font-bold text-sm sm:text-base text-[#0284c7] leading-tight">${hSnap.restingHR ? `${hSnap.restingHR}` : '—'} <span class="text-[10px] font-normal text-[var(--muted-foreground)]">bpm</span></div>
                <span class="text-[10px] text-[var(--muted-foreground)] font-mono">${hSnap.age ? `年齡 ${hSnap.age} 歲` : '已連動心率'}</span>
              </div>
              <div class="p-2.5 rounded-xl bg-[var(--background)] border border-[var(--border)] flex flex-col justify-between gap-1">
                <div class="text-[11px] text-[var(--muted-foreground)] font-medium">血壓</div>
                <div class="font-mono font-bold text-sm sm:text-base leading-tight" style="${bpCls ? `color:${bpCls.color}` : ''}">${hSnap.bpSys && hSnap.bpDia ? `${hSnap.bpSys}/${hSnap.bpDia}` : '—'}</div>
                ${bpCls ? `<span class="self-start px-1.5 py-0.5 rounded text-[10px] font-bold leading-none" style="background:color-mix(in srgb, ${bpCls.color} 14%, transparent); color:${bpCls.color}">${bpCls.label}</span>` : `<span class="text-[10px] text-[var(--muted-foreground)]">mmHg</span>`}
              </div>
            </div>
            ${bpCls?.high ? `
              <div class="p-3 rounded-xl text-xs font-semibold flex items-start gap-2 text-[#be123c]" style="background:color-mix(in srgb, #e11d48 10%, var(--background)); border:1px solid color-mix(in srgb, #e11d48 35%, transparent)">
                ${ic('shieldAlert', 'w-4 h-4 shrink-0 mt-0.5')}
                <span>血壓偏高提醒（${hSnap.bpSys}/${hSnap.bpDia} mmHg）：${escapeHtml(bpCls.tip)}</span>
              </div>
            ` : ''}
            ${isHighSteps ? `
              <div class="p-2.5 rounded-xl text-xs flex items-center gap-2 text-[#b45309]" style="background:color-mix(in srgb, #f59e0b 10%, var(--background)); border:1px solid color-mix(in srgb, #f59e0b 32%, transparent)">
                ${ic('info', 'w-3.5 h-3.5 shrink-0')}
                <span>偵測到高步數日（${hSnap.steps.toLocaleString()} 步 ≥ 13,500 步門檻），已自動微調小腿與股四頭肌的恢復熱力圖就緒度。</span>
              </div>
            ` : ''}
          ` : `
            <div class="p-4 rounded-xl bg-[var(--background)] border border-[var(--border)] text-center space-y-2 text-xs">
              <div class="font-bold">尚未同步穿戴裝置生理數據</div>
              <p class="text-[var(--muted-foreground)] leading-relaxed">支援 Apple Health 匯出檔（XML/JSON/CSV）、Garmin Connect CSV、iPhone「捷徑」一鍵傳送，或手動快記步數、血壓與靜息心率。</p>
            </div>
          `}
        </section>`;
      })()}

      <!-- KARVONEN HR ZONES CALCULATOR -->
      <section class="surface-card rounded-2xl p-5 flex flex-col justify-between gap-3.5">
          <div class="flex flex-wrap items-start justify-between gap-2">
            <div>
              <h3 class="text-sm sm:text-base font-bold flex items-center gap-1.5">${ic('flame', 'w-4 h-4 text-[#e11d48]')}心率區間百科計算機（Karvonen）</h3>
              <p class="text-xs text-[var(--muted-foreground)] mt-0.5">推估最大心率 <strong class="font-mono text-[var(--foreground)]">${hrData.maxHR} bpm</strong> · Z2–3 有氧 ${weeklyCardio.zone23Min}分 · HIIT ${weeklyCardio.hiitMin}分</p>
            </div>
            <div class="flex items-center gap-1.5 text-xs">
              <label class="flex items-center gap-1 px-2 py-1 rounded-lg bg-[var(--background)] border border-[var(--border)]">
                <span class="text-[var(--muted-foreground)]">年齡</span>
                <input id="hr-age-input" type="number" inputmode="numeric" min="14" max="85" value="${hrData.age}" class="ios-num-input w-11 bg-transparent font-mono font-bold text-center" />
              </label>
              <label class="flex items-center gap-1 px-2 py-1 rounded-lg bg-[var(--background)] border border-[var(--border)]">
                <span class="text-[var(--muted-foreground)]">靜息</span>
                <input id="hr-rest-input" type="number" inputmode="numeric" min="38" max="110" value="${hrData.restHR}" class="ios-num-input w-11 bg-transparent font-mono font-bold text-center" />
              </label>
              <button id="hr-save-btn" class="px-2.5 py-1.5 rounded-lg text-white font-semibold shrink-0" style="background:var(--accent)">計算</button>
            </div>
          </div>

          <div class="space-y-2 flex-1">
            ${hrData.zones.map(z => `
              <div class="p-2.5 rounded-xl bg-[var(--background)] border border-[var(--border)] space-y-1 text-xs" style="border-left: 3.5px solid ${z.color}">
                <div class="flex items-center justify-between gap-2">
                  <span class="font-bold" style="color:${z.color}">${z.name}</span>
                  <span class="font-mono font-bold px-2 py-0.5 rounded" style="background:color-mix(in srgb, ${z.color} 14%, transparent); color:${z.color}">${z.minBpm}–${z.maxBpm} bpm</span>
                </div>
                <div class="flex flex-wrap items-center justify-between gap-1 text-[var(--muted-foreground)]">
                  <span>${z.energy}</span>
                  <span class="font-mono">建議 ${z.recMin}</span>
                </div>
                <div class="text-[var(--muted-foreground)] opacity-90">體感：${z.talkTest}</div>
              </div>
            `).join('')}
          </div>
      </section>
      ` : ''}

      ${coachSub === 'strength' ? `
      <div class="space-y-5">
        <section class="surface-card rounded-2xl p-5 flex flex-col justify-between gap-3.5">
          ${(() => {
            const bm = computeBodyMetricsTrend();
            return `
            <div class="space-y-2.5">
              <div>
                <h3 class="text-sm sm:text-base font-bold flex items-center gap-1.5">${ic('award', 'w-4 h-4 text-[#d97706]')}體態追蹤與相對肌力基準</h3>
                <p class="text-xs text-[var(--muted-foreground)] mt-0.5">記錄體重／體脂／腰圍，自動連動自體重負荷、7 日均線與五大力量等級</p>
              </div>
              <div class="grid grid-cols-4 gap-1.5">
                <input id="coach-bw-input" type="number" inputmode="decimal" step="0.1" min="25" max="260" value="${latestBw ? fmtWeight(latestBw, state.volumeUnit) : ''}" placeholder="體重(${state.volumeUnit})" class="ios-num-input h-9 px-2 rounded-lg bg-[var(--background)] border border-[var(--border)] font-mono text-xs text-center" />
                <input id="coach-bf-input" type="number" inputmode="decimal" step="0.1" min="3" max="60" value="${bm.latestBf !== null ? bm.latestBf : ''}" placeholder="體脂%" class="ios-num-input h-9 px-2 rounded-lg bg-[var(--background)] border border-[var(--border)] font-mono text-xs text-center" />
                <input id="coach-waist-input" type="number" inputmode="decimal" step="0.5" min="45" max="180" value="${bm.latestWaist !== null ? bm.latestWaist : ''}" placeholder="腰圍cm" class="ios-num-input h-9 px-2 rounded-lg bg-[var(--background)] border border-[var(--border)] font-mono text-xs text-center" />
                <button id="coach-bw-save" class="h-9 px-2 rounded-lg text-white text-xs font-semibold" style="background:#d97706">記錄</button>
              </div>
              ${bm.hasData ? `
                <div class="grid grid-cols-3 gap-1.5 text-xs">
                  <div class="p-2 rounded-xl bg-[var(--background)] border border-[var(--border)]">
                    <div class="text-[11px] text-[var(--muted-foreground)]">7 日均線體重</div>
                    <div class="font-mono font-bold text-sm">${fmtWeight(bm.ma7Kg, state.volumeUnit)} ${state.volumeUnit}</div>
                  </div>
                  <div class="p-2 rounded-xl bg-[var(--background)] border border-[var(--border)]">
                    <div class="text-[11px] text-[var(--muted-foreground)]">${bm.latestBf !== null ? '體脂 / 瘦體重' : '體脂率'}</div>
                    <div class="font-mono font-bold text-sm">${bm.latestBf !== null ? `${bm.latestBf}% · ${fmtWeight(bm.leanMassKg, state.volumeUnit)}` : '未填'}</div>
                  </div>
                  <div class="p-2 rounded-xl bg-[var(--background)] border border-[var(--border)]">
                    <div class="text-[11px] text-[var(--muted-foreground)]">最新腰圍</div>
                    <div class="font-mono font-bold text-sm">${bm.latestWaist !== null ? `${bm.latestWaist} cm` : '未填'}</div>
                  </div>
                </div>
                ${renderBodyMetricsChartSVG(bm.entries, state.volumeUnit)}
                <div class="space-y-1">
                  ${[...bm.entries].reverse().slice(0, 4).map(e => `
                    <div class="px-2.5 py-1.5 rounded-lg bg-[var(--background)] border border-[var(--border)] flex items-center justify-between gap-2 text-xs">
                      <button data-bw-edit="${e.date}" class="flex items-center gap-2 font-mono text-left hover:underline truncate" title="點此帶入修改">
                        <span class="text-[var(--muted-foreground)]">${e.date.slice(5)}</span>
                        <span class="font-bold">${fmtWeight(e.weightKg, state.volumeUnit)}${state.volumeUnit}</span>
                        ${typeof e.bodyFatPct === 'number' ? `<span class="text-[#059669]">${e.bodyFatPct}%</span>` : ''}
                        ${typeof e.waistCm === 'number' ? `<span class="text-[var(--muted-foreground)]">${e.waistCm}cm</span>` : ''}
                      </button>
                      <button data-bw-del="${e.date}" class="text-[11px] text-[var(--muted-foreground)] hover:text-[#e11d48] px-1.5 py-0.5 rounded shrink-0">刪除</button>
                    </div>
                  `).join('')}
                </div>
              ` : ''}
            </div>`;
          })()}

          ${!relStrength.hasBodyweight ? `
            <div class="p-6 rounded-xl bg-[var(--background)] border border-[var(--border)] text-center space-y-1.5 text-xs flex-1 flex flex-col justify-center">
              <div class="font-bold">尚未登錄體態數據</div>
              <p class="text-[var(--muted-foreground)] leading-relaxed">在上方輸入目前體重（可選填體脂％與腰圍）並點擊「記錄」，即可立即計算 7 日均線、瘦體重、相對體重倍率（如臥推 1.0× 體重）並啟用引體上升／雙槓自體重負荷計算。</p>
            </div>
          ` : `
            <div class="space-y-2 flex-1">
              ${relStrength.items.map(it => {
                const col = !it.hasData ? '#64748b' : it.tierIdx >= 3 ? '#059669' : it.tierIdx >= 2 ? '#0284c7' : '#d97706';
                return `
                  <div class="p-2.5 rounded-xl bg-[var(--background)] border border-[var(--border)] space-y-1 text-xs">
                    <div class="flex items-center justify-between gap-2">
                      <span class="font-bold">${it.label} ${it.hasData ? `<span class="font-normal text-[var(--muted-foreground)]">(${fmtWeight(it.est1RMKg, state.volumeUnit)}${state.volumeUnit})</span>` : ''}</span>
                      <div class="flex items-center gap-1.5 font-mono">
                        <span class="font-bold">${it.hasData ? `${it.ratio}× 體重` : '尚無紀錄'}</span>
                        <span class="px-1.5 py-0.5 rounded font-sans font-bold" style="background:color-mix(in srgb, ${col} 14%, transparent); color:${col}">${it.tierName}</span>
                      </div>
                    </div>
                    <div class="w-full h-1.5 rounded-full bg-[var(--secondary)] overflow-hidden"><div class="h-full rounded-full" style="width:${it.pctToNext}%; background:${col}"></div></div>
                  </div>`;
              }).join('')}
            </div>
          `}
        </section>
      </div>

      <!-- Row 4: 1RM GROWTH CURVE + PR HALL OF FAME -->
      <div class="grid lg:grid-cols-12 gap-5 items-stretch">
        <section class="lg:col-span-7 surface-card rounded-2xl p-5 flex flex-col justify-between gap-3.5">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h3 class="text-sm sm:text-base font-bold flex items-center gap-1.5">${ic('trendingUp', 'w-4 h-4')}單動作 1RM 成長曲線</h3>
              <p class="text-xs text-[var(--muted-foreground)] mt-0.5">各場館器械獨立繪製，掌握雙重漸進升重時機</p>
            </div>
            ${chartOptions.length ? `
              <select id="coach-chart-select" class="px-2.5 py-1.5 rounded-xl bg-[var(--background)] border border-[var(--border)] text-xs font-semibold max-w-[200px] truncate">
                ${chartOptions.map(o => `<option value="${escapeHtml(o.key)}" ${activeOpt?.key === o.key ? 'selected' : ''}>${escapeHtml(o.label)}</option>`).join('')}
              </select>
            ` : ''}
          </div>
          ${chartProg ? `
            <div class="px-3 py-2 rounded-xl text-xs flex flex-wrap items-center justify-between gap-2" style="background:color-mix(in srgb, ${chartProg.color} 9%, var(--background)); border:1px solid color-mix(in srgb, ${chartProg.color} 30%, transparent)">
              <span class="font-bold" style="color:${chartProg.color}">${escapeHtml(chartProg.badge)}</span>
              <span class="text-[var(--muted-foreground)]">${escapeHtml(chartProg.detail)}</span>
            </div>
          ` : ''}
          <div class="rounded-xl bg-[var(--background)] border border-[var(--border)] p-3 flex-1 flex items-center">
            ${renderLineChartSVG(chartSeries, chartUnit, chartColor, 'est1RM', '完成任意負重動作訓練後，這裡將自動繪製 1RM 成長曲線')}
          </div>
        </section>

        <section class="lg:col-span-5 surface-card rounded-2xl p-5 space-y-3">
          <div class="flex items-center justify-between gap-2">
            <h3 class="text-sm sm:text-base font-bold flex items-center gap-1.5">${ic('trophy', 'w-4 h-4 text-[#d97706]')}個人最佳紀錄牆 PR Hall of Fame</h3>
            <span class="text-[11px] text-[var(--muted-foreground)]">點擊檢視動圖</span>
          </div>
          <div class="space-y-2">${prList.map((p, idx) => {
            const ex = EX_MAP[p.id], mc = ex ? MUSCLE_MAP[ex.muscle].color : '#d97706';
            const relStr = latestBw > 0 ? `${(p.est1RM / latestBw).toFixed(2)}×體重` : '';
            return `<button data-pr-inspect="${p.id}" class="w-full text-left p-2.5 rounded-xl bg-[var(--background)] border border-[var(--border)] hover:border-[var(--accent)] transition-all flex items-center justify-between gap-2 text-xs">
              <div class="min-w-0">
                <div class="font-bold truncate flex items-center gap-1.5"><span class="px-1.5 py-0.5 rounded text-[10px] font-mono font-bold text-white shrink-0" style="background:${idx < 3 ? '#d97706' : mc}">#${idx + 1}</span>${escapeHtml(p.name)}</div>
                <div class="text-[var(--muted-foreground)] font-mono mt-0.5">${p.date} · ${fmtWeight(p.maxWeight, p.unit)}${p.unit} × ${p.reps}${relStr ? ` · <span class="text-[#059669] font-semibold">${relStr}</span>` : ''}</div>
              </div>
              <div class="text-right shrink-0">
                <div class="font-mono font-bold text-sm text-[#d97706]">${fmtWeight(p.est1RM, p.unit)} ${p.unit}</div>
                <div class="text-[var(--muted-foreground)]">估算 1RM</div>
              </div>
            </button>`;
          }).join('') || '<div class="p-6 rounded-xl bg-[var(--background)] border border-[var(--border)] text-center text-xs text-[var(--muted-foreground)]">完成負重訓練或導入 Hevy 紀錄後將自動建立個人 PR 榮譽牆</div>'}</div>
        </section>
      </div>
      </div>
      ` : ''}

      ${coachSub === 'fitness' ? `
      <!-- Row 5: Weekly Sets Diagnostics -->
      <section class="surface-card rounded-2xl p-5 space-y-4">
        <h3 class="text-sm sm:text-base font-bold flex items-center gap-2">${ic('target', 'w-4 h-4 text-[#0284c7]')}近 7 日正式組數與週期診斷</h3>
        <div class="grid lg:grid-cols-12 gap-5 items-start">
          <div class="lg:col-span-5 space-y-2.5">
            ${insights.map(ins => {
              const col = ins.type === 'alert' ? '#e11d48' : ins.type === 'warning' ? '#d97706' : ins.type === 'success' ? '#059669' : '#0284c7';
              const iconName = ins.type === 'alert' || ins.type === 'warning' ? 'alert' : ins.type === 'success' ? 'check' : 'info';
              return `<div class="p-3.5 rounded-xl border border-[var(--border)] flex gap-3 items-start" style="border-left: 3px solid ${col}; background:color-mix(in srgb, ${col} 5%, var(--background))"><span class="mt-0.5 shrink-0" style="color:${col}">${ic(iconName, 'w-4 h-4')}</span><div><div class="text-xs sm:text-sm font-bold">${escapeHtml(ins.title)}</div><p class="text-xs text-[var(--muted-foreground)] mt-0.5 leading-relaxed">${escapeHtml(ins.detail)}</p></div></div>`;
            }).join('')}
          </div>
          <div class="lg:col-span-7 space-y-2">
            <p class="text-xs text-[var(--muted-foreground)] leading-relaxed">上條是本週正式組相對週期目標，滿格即達標，超出會另標。下條是恢復度，跟組數不是同一件事：近 5 日疲勞按恢復窗口消退，100% 代表目前沒有殘餘疲勞（包含還沒練過）。≥85% 可練、45–84% 恢復中、低於 45% 深度修復。部位順序固定。</p>
            ${['chest', 'back', 'shoulders', 'arms', 'legs', 'core'].map(id => {
              const d = deficits.find(x => x.id === id);
              if (!d) return '';
              const rec = Number.isFinite(recovery[id]) ? recovery[id] : 100;
              const days = lastTrainedDays[id];
              const setPct = Math.round(d.ratio * 100);
              const barW = d.done > 0 ? Math.max(4, Math.min(100, setPct)) : 0;
              const over = d.done > d.target;
              const recColor = rec >= 85 ? '#059669' : rec < 45 ? '#e11d48' : '#d97706';
              const recLabel = rec >= 85 ? '可練' : rec < 45 ? '深度修復' : '恢復中';
              const dayTxt = days >= 99 ? '近期未練' : days === 0 ? '今日練過' : `${days} 天前`;
              return `<div class="p-2.5 rounded-xl bg-[var(--background)] border border-[var(--border)] space-y-1.5">
                <div class="flex items-center justify-between gap-2 text-xs">
                  <span class="font-bold flex items-center gap-1.5"><span class="w-2.5 h-2.5 rounded-full shrink-0" style="background:${d.color}"></span>${d.name}</span>
                  <span class="text-[var(--muted-foreground)]">${dayTxt}</span>
                </div>
                <div class="space-y-0.5">
                  <div class="flex justify-between gap-2 text-[11px]"><span class="text-[var(--muted-foreground)]">本週正式組 / 目標</span><span class="font-mono font-bold">${d.done} / ${d.target}${over ? ' · 已超出' : (setPct > 0 ? ' · ' + setPct + '%' : '')}</span></div>
                  <div class="w-full h-2 rounded-full bg-[var(--secondary)] overflow-hidden"><div class="h-full rounded-full" style="width:${barW}%; background:${d.color}"></div></div>
                </div>
                <div class="space-y-0.5">
                  <div class="flex justify-between gap-2 text-[11px]"><span class="text-[var(--muted-foreground)]">恢復度</span><span class="font-mono font-bold" style="color:${recColor}">${rec}% ${recLabel}</span></div>
                  <div class="w-full h-2 rounded-full bg-[var(--secondary)] overflow-hidden"><div class="h-full rounded-full" style="width:${Math.max(0, Math.min(100, rec))}%; background:${recColor}"></div></div>
                </div>
              </div>`;
            }).join('')}
          </div>
        </div>
      </section>
      ` : ''}
    </div>
  `;
}

// =========================================================================
// TAB 4: WEEKLY / MONTHLY / ALL-TIME SUMMARY (+ STANDARD CSV EXPORT)
// =========================================================================
function getPeriodBounds() {
  const now = new Date(); now.setHours(12, 0, 0, 0);
  if (state.summaryPeriod === 'week') {
    const start = getStartOfWeek(now); start.setDate(start.getDate() + state.summaryOffset * 7);
    const end = new Date(start); end.setDate(end.getDate() + 6);
    return { startISO: formatDateISO(start), endISO: formatDateISO(end), start, end, label: state.summaryOffset === 0 ? `本週 (${formatDateISO(start).slice(5)} ~ ${formatDateISO(end).slice(5)})` : `${formatDateISO(start)} ~ ${formatDateISO(end)}` };
  }
  if (state.summaryPeriod === 'month') {
    const t = new Date(now.getFullYear(), now.getMonth() + state.summaryOffset, 1, 12, 0, 0);
    const start = new Date(t.getFullYear(), t.getMonth(), 1, 12, 0, 0);
    const end = new Date(t.getFullYear(), t.getMonth() + 1, 0, 12, 0, 0);
    return { startISO: formatDateISO(start), endISO: formatDateISO(end), start, end, label: `${start.getFullYear()} 年 ${start.getMonth() + 1} 月${state.summaryOffset === 0 ? '（當月）' : ''}` };
  }
  return { startISO: '1970-01-01', endISO: '2999-12-31', start: null, end: null, label: '全部累計紀錄' };
}

function renderWeeklyChart(logs, startDate) {
  const buckets = WEEKDAY_LABELS.map((label, i) => {
    const d = new Date(startDate); d.setDate(d.getDate() + i);
    const iso = formatDateISO(d), dl = logs.filter(l => l.date === iso);
    return { label, iso, sets: dl.reduce((s, l) => s + (l.effectiveSets ?? l.totalSets), 0), muscles: Array.from(new Set(dl.flatMap(l => l.muscles || []))) };
  });
  const maxSets = Math.max(12, ...buckets.map(b => b.sets));
  return `<div class="grid grid-cols-7 gap-2 items-end h-40 pt-4">${buckets.map(b => {
    const hPct = b.sets > 0 ? Math.max(14, Math.round((b.sets / maxSets) * 100)) : 4;
    const col = b.muscles[0] ? MUSCLE_MAP[b.muscles[0]]?.color || 'var(--accent)' : 'var(--border)';
    return `<div class="flex flex-col items-center justify-end h-full gap-1.5"><span class="text-xs font-mono font-bold ${b.sets ? '' : 'text-[var(--muted-foreground)]'}">${b.sets || '-'}</span><div class="w-full max-w-[40px] rounded-t-lg" style="height:${hPct}%; background:${col}; opacity:${b.sets ? '0.92' : '0.3'}"></div><span class="text-xs text-[var(--muted-foreground)]">${b.label}</span></div>`;
  }).join('')}</div>`;
}

function renderMonthlyCalendar(logs, stretchLogs, monthStart, monthEnd) {
  const firstDow = (monthStart.getDay() + 6) % 7, totalDays = monthEnd.getDate(), todayISO = formatDateISO(new Date());
  const highStepDates = new Set((state.healthLogs || []).filter(h => typeof h.steps === 'number' && h.steps >= HIGH_STEPS_THRESHOLD).map(h => h.date));
  const cells = [];
  for (let i = 0; i < firstDow; i++) cells.push(`<div class="h-12 sm:h-14"></div>`);
  for (let day = 1; day <= totalDays; day++) {
    const iso = formatDateISO(new Date(monthStart.getFullYear(), monthStart.getMonth(), day, 12, 0, 0));
    const dw = logs.filter(l => l.date === iso), ds = stretchLogs.filter(s => s.date === iso);
    const isHighSt = highStepDates.has(iso);
    const isToday = iso === todayISO, pm = dw[0]?.muscles?.[0], col = pm ? MUSCLE_MAP[pm]?.color : null;
    cells.push(`
      <button data-cal-backfill="${iso}" title="${iso <= todayISO ? `點擊補錄 ${iso} 訓練` : ''}" class="h-12 sm:h-14 rounded-xl border text-left ${isToday ? 'ring-2' : 'border-[var(--border)]'} bg-[var(--background)] p-1.5 flex flex-col justify-between transition-colors" style="${isToday ? 'border-color:var(--accent); --tw-ring-color:var(--accent);' : ''}${col ? `background:color-mix(in srgb, ${col} 15%, var(--background)); border-color:color-mix(in srgb, ${col} 45%, var(--border))` : ''}">
        <div class="flex items-center justify-between w-full"><span class="text-xs font-mono ${isToday ? 'font-bold' : 'text-[var(--muted-foreground)]'}" style="${isToday ? 'color:var(--accent)' : ''}">${day}</span><span class="flex items-center gap-0.5">${isHighSt ? `<span class="w-1.5 h-1.5 rounded-full" style="background:#f59e0b" title="高步數日 ≥13,500步"></span>` : ''}${ds.length ? `<span class="w-1.5 h-1.5 rounded-full" style="background:#059669" title="已完成拉筋"></span>` : ''}</span></div>
        ${dw.length ? `<div class="text-xs font-bold truncate leading-none" style="color:${col}">${MUSCLE_MAP[pm]?.name || ''}</div>` : ''}
      </button>`);
  }
  return `<div class="space-y-2"><div class="text-xs text-[var(--muted-foreground)]">點擊過往日期可補錄訓練 · 綠點＝已拉筋 · 琥珀點＝高步數日(≥13,500步)。</div><div class="grid grid-cols-7 gap-1.5 text-center text-xs text-[var(--muted-foreground)] font-semibold"><span>一</span><span>二</span><span>三</span><span>四</span><span>五</span><span>六</span><span>日</span></div><div class="grid grid-cols-7 gap-1.5">${cells.join('')}</div></div>`;
}

function renderAllTimeTrend(logs) {
  const recent = logs.slice(0, 8).reverse();
  if (!recent.length) return `<div class="py-8 text-center text-xs text-[var(--muted-foreground)]">尚無訓練紀錄</div>`;
  const maxVol = Math.max(1000, ...recent.map(r => r.totalVolume));
  return `<div class="grid grid-cols-8 gap-2 items-end h-40 pt-4">${recent.map(r => {
    const hPct = Math.max(15, Math.round((r.totalVolume / maxVol) * 100));
    const col = r.muscles[0] ? MUSCLE_MAP[r.muscles[0]]?.color || 'var(--accent)' : 'var(--accent)';
    return `<div class="flex flex-col items-center justify-end h-full gap-1.5"><span class="text-xs font-mono font-bold">${fmtVolume(r.totalVolume)}</span><div class="w-full max-w-[36px] rounded-t-lg" style="height:${hPct}%; background:${col}; opacity:0.88"></div><span class="text-xs font-mono text-[var(--muted-foreground)]">${r.date.slice(5)}</span></div>`;
  }).join('')}</div>`;
}

function renderFourWeekTrendHTML() {
  const weeks = getFourWeekMuscleTrends();
  const maxEff = Math.max(1, ...weeks.map(w => w.totalEff || 0));
  const maxVol = Math.max(1, ...weeks.map(w => w.totalVol || 0));
  const plot = 108;
  const any = weeks.some(w => (w.totalEff || 0) > 0 || (w.totalVol || 0) > 0);
  if (!any) return `<div class="py-8 text-center text-xs text-[var(--muted-foreground)]">近 4 週尚無訓練紀錄</div>`;
  return `
    <div class="space-y-2">
      <div class="flex flex-wrap items-center justify-between gap-1 text-[11px] text-[var(--muted-foreground)]">
        <div class="flex items-center gap-3">
          <span class="flex items-center gap-1"><span class="inline-block w-2.5 h-2.5 rounded-sm" style="background:#0284c7"></span>正式組</span>
          <span class="flex items-center gap-1"><span class="inline-block w-2.5 h-2.5 rounded-sm" style="background:#4f46e5"></span>容量（${state.volumeUnit}）</span>
        </div>
        <span>兩組柱各自對比，不共用刻度</span>
      </div>
      <div class="grid grid-cols-4 gap-1.5">
        ${weeks.map((w, idx) => {
          const effPx = w.totalEff > 0 ? Math.max(4, Math.round((w.totalEff / maxEff) * plot)) : 0;
          const volPx = w.totalVol > 0 ? Math.max(4, Math.round((w.totalVol / maxVol) * plot)) : 0;
          const isNow = idx === weeks.length - 1;
          const volStr = fmtVolume(w.totalVol);
          return `
            <div class="min-w-0" title="${escapeHtml(`${w.label} ${w.range} · ${w.workouts} 次訓練 · ${w.totalEff} 正式組 · ${volStr}${state.volumeUnit}${w.cardioMins ? ` · 有氧 ${w.cardioMins} 分` : ''}${w.incomplete ? ' · 本週尚未結束' : ''}`)}">
              <div class="flex items-end justify-center gap-1 border-b border-[var(--border)]" style="height:${plot + 18}px">
                <div class="flex flex-col items-center justify-end w-[46%] h-full">
                  <span class="text-[10px] font-mono font-bold leading-none mb-0.5" style="color:#0284c7">${w.totalEff}</span>
                  <div class="w-full rounded-t-md" style="height:${effPx}px; background:#0284c7; opacity:${w.totalEff ? (isNow ? 1 : 0.62) : 0.2}"></div>
                </div>
                <div class="flex flex-col items-center justify-end w-[46%] h-full">
                  <span class="text-[10px] font-mono font-bold leading-none mb-0.5 truncate max-w-full" style="color:#4f46e5">${volStr}</span>
                  <div class="w-full rounded-t-md" style="height:${volPx}px; background:#4f46e5; opacity:${w.totalVol ? (isNow ? 1 : 0.62) : 0.2}"></div>
                </div>
              </div>
              <div class="pt-1 text-center leading-tight">
                <div class="text-[11px] font-semibold" style="${isNow ? 'color:var(--accent)' : ''}">${w.label}<span class="text-[10px] font-mono font-normal text-[var(--muted-foreground)] ml-0.5">${w.workouts}次</span></div>
                <div class="text-[10px] font-mono text-[var(--muted-foreground)]">${w.range}${w.incomplete ? ' 未結束' : ''}</div>
              </div>
            </div>`;
        }).join('')}
      </div>
    </div>`;
}

function renderMuscleShareHTML(mEffSets, workoutCount) {
  const ids = ['chest', 'back', 'shoulders', 'arms', 'legs', 'core'];
  const rows = ids.map(mid => {
    const m = MUSCLE_MAP[mid];
    return { id: mid, name: m.name, color: m.color, val: Math.round(mEffSets[mid] || 0) };
  });
  const sum = rows.reduce((s, r) => s + r.val, 0);
  if (!workoutCount || sum <= 0) {
    return `<div class="py-6 text-center text-xs text-[var(--muted-foreground)]">此期間尚無正式組。有紀錄後會合成一條佔比橫條。</div>`;
  }
  const raw = rows.map(r => (r.val / sum) * 100);
  const pcts = raw.map(x => Math.floor(x));
  let remain = 100 - pcts.reduce((a, b) => a + b, 0);
  raw.map((x, i) => ({ i, frac: x - Math.floor(x) })).sort((a, b) => b.frac - a.frac).forEach(o => {
    if (remain > 0) { pcts[o.i]++; remain--; }
  });
  return `
    <div class="space-y-3">
      <div class="flex h-9 rounded-xl overflow-hidden border border-[var(--border)]" role="img" aria-label="各部位正式組佔比">
        ${rows.map((r, i) => r.val > 0 ? `<div class="h-full min-w-0 flex items-center justify-center text-[10px] font-bold text-white overflow-hidden" style="width:${(r.val / sum) * 100}%; background:${r.color}" title="${escapeHtml(r.name)} ${r.val} 組 · ${pcts[i]}%">${(r.val / sum) * 100 >= 6 ? pcts[i] + '%' : ''}</div>` : '').join('')}
      </div>
      <div class="grid grid-cols-2 sm:grid-cols-3 gap-2">
        ${rows.map((r, i) => `<div class="flex items-center justify-between gap-2 text-xs px-2 py-1.5 rounded-lg bg-[var(--background)] border border-[var(--border)]"><span class="flex items-center gap-1.5 font-semibold min-w-0"><span class="w-2.5 h-2.5 rounded-sm shrink-0" style="background:${r.color}"></span><span class="truncate">${r.name}</span></span><span class="font-mono text-[var(--muted-foreground)] shrink-0">${r.val} 組 · ${pcts[i]}%</span></div>`).join('')}
      </div>
    </div>`;
}

function renderSummaryTab() {
  const bounds = getPeriodBounds();
  const periodLogs = state.history.filter(h => h.date >= bounds.startISO && h.date <= bounds.endISO);
  const periodStretch = state.stretchLogs.filter(s => s.date >= bounds.startISO && s.date <= bounds.endISO);
  const workoutCount = periodLogs.length;
  const totalSets = periodLogs.reduce((s, h) => s + h.totalSets, 0);
  const effSets = periodLogs.reduce((s, h) => s + (h.effectiveSets ?? h.totalSets), 0);
  const totalVol = periodLogs.reduce((s, h) => s + (h.totalVolume || 0), 0);
  const periodCardioMins = periodLogs.reduce((s, h) => s + (h.cardioMins || 0), 0);
  const stretchMins = periodStretch.reduce((s, x) => s + x.minutes, 0);
  const stretchAdherence = workoutCount ? Math.round((periodLogs.filter(h => h.stretched).length / workoutCount) * 100) : 0;
  const { effectiveSets: mEffSets } = computeMuscleSets(periodLogs);
  const totalM = Object.values(mEffSets).reduce((a, b) => a + b, 0) || 1;
  const streakInfo = computeWeeklyStreak();
  const backupHealth = getBackupHealthStatus();
  const sumSub = state.summarySubTab || 'overview';
  const logLim = state.summaryLogLimit || 10;
  const visLogs = periodLogs.slice(0, logLim);

  let effSetsUnit = `/ ${totalSets} 總組`;
  if (state.summaryPeriod === 'week' && bounds.start && bounds.end) {
    const pStart = new Date(bounds.start); pStart.setDate(pStart.getDate() - 7);
    const pEnd = new Date(bounds.end); pEnd.setDate(pEnd.getDate() - 7);
    const pStartISO = formatDateISO(pStart), pEndISO = formatDateISO(pEnd);
    const prevEff = state.history
      .filter(h => h.date >= pStartISO && h.date <= pEndISO)
      .reduce((s, h) => s + (h.effectiveSets ?? h.totalSets ?? 0), 0);
    if (prevEff > 0) {
      if (state.summaryOffset === 0 && effSets === 0) {
        effSetsUnit = `本週待開練（上週 ${prevEff} 組）`;
      } else {
        const delta = Math.round(((effSets - prevEff) / prevEff) * 100);
        effSetsUnit = `${state.summaryOffset === 0 ? '較上週' : '較前週'} ${delta >= 0 ? '+' : ''}${delta}%`;
      }
    }
  } else if (state.summaryPeriod === 'month' && bounds.start) {
    const pStart = new Date(bounds.start.getFullYear(), bounds.start.getMonth() - 1, 1, 12, 0, 0);
    const pEnd = new Date(bounds.start.getFullYear(), bounds.start.getMonth(), 0, 12, 0, 0);
    const pStartISO = formatDateISO(pStart), pEndISO = formatDateISO(pEnd);
    const prevEff = state.history
      .filter(h => h.date >= pStartISO && h.date <= pEndISO)
      .reduce((s, h) => s + (h.effectiveSets ?? h.totalSets ?? 0), 0);
    if (prevEff > 0) {
      if (state.summaryOffset === 0 && effSets === 0) {
        effSetsUnit = `本月待開練（上月 ${prevEff} 組）`;
      } else {
        const delta = Math.round(((effSets - prevEff) / prevEff) * 100);
        effSetsUnit = `${state.summaryOffset === 0 ? '較上月' : '較前月'} ${delta >= 0 ? '+' : ''}${delta}%`;
      }
    }
  }

  return `
    <div class="space-y-4 fade-in">
      ${backupHealth.needsBackup ? `
        <section class="p-3.5 rounded-2xl border border-[#f59e0b]/45 flex flex-wrap items-center justify-between gap-2.5 text-xs" style="background:color-mix(in srgb, #f59e0b 10%, var(--card))">
          <div class="flex items-center gap-2 min-w-0">
            <span class="text-[#d97706] shrink-0">${ic('shieldAlert', 'w-4 h-4')}</span>
            <div class="min-w-0">
              <div class="font-bold text-[#b45309]">備份健康提醒</div>
              <div class="text-[var(--muted-foreground)]">${escapeHtml(backupHealth.reason)}，建議匯出 JSON 或複製同步碼防止本機資料遺失。</div>
            </div>
          </div>
          <div class="flex items-center gap-1.5 shrink-0">
            <button id="backup-banner-json" class="px-3 py-1.5 rounded-lg text-white font-semibold" style="background:#d97706">立即備份 JSON</button>
            <button id="backup-banner-sync" class="btn-ghost px-2.5 py-1.5 rounded-lg font-semibold">複製同步碼</button>
          </div>
        </section>
      ` : ''}

      <section class="surface-card rounded-2xl p-4 flex flex-wrap items-center justify-between gap-3">
        <div class="flex items-center gap-2 flex-wrap">
          <div class="inline-flex p-1 rounded-xl bg-[var(--background)] border border-[var(--border)]">
            <button data-sum-period="week" class="px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${state.summaryPeriod === 'week' ? 'bg-[var(--card)] text-[var(--foreground)] shadow-sm border border-[var(--border)]' : 'text-[var(--muted-foreground)] border border-transparent'}">當週</button>
            <button data-sum-period="month" class="px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${state.summaryPeriod === 'month' ? 'bg-[var(--card)] text-[var(--foreground)] shadow-sm border border-[var(--border)]' : 'text-[var(--muted-foreground)] border border-transparent'}">當月</button>
            <button data-sum-period="all" class="px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${state.summaryPeriod === 'all' ? 'bg-[var(--card)] text-[var(--foreground)] shadow-sm border border-[var(--border)]' : 'text-[var(--muted-foreground)] border border-transparent'}">全部</button>
          </div>
          ${state.summaryPeriod !== 'all' ? `<div class="flex items-center gap-1"><button id="sum-prev" class="btn-ghost p-1.5 rounded-lg">${ic('chevLeft', 'w-4 h-4')}</button><span class="text-xs sm:text-sm font-bold px-1.5 font-mono">${bounds.label}</span><button id="sum-next" class="btn-ghost p-1.5 rounded-lg ${state.summaryOffset >= 0 ? 'opacity-40 pointer-events-none' : ''}">${ic('chevRight', 'w-4 h-4')}</button></div>` : `<span class="text-sm font-bold px-2">${bounds.label}</span>`}
        </div>
        <div class="flex items-center gap-1.5 flex-wrap text-xs">
          <button id="sum-backfill-btn" class="px-3 py-1.5 rounded-xl text-white font-semibold flex items-center gap-1.5 shadow-sm" style="background:var(--accent)">${ic('calendar', 'w-3.5 h-3.5')}30秒快錄</button>
          <button data-open-health="1" class="px-3 py-1.5 rounded-xl font-bold border flex items-center gap-1.5 transition-colors" style="background:color-mix(in srgb, #e11d48 11%, var(--card)); color:#e11d48; border-color:color-mix(in srgb, #e11d48 35%, transparent)">${ic('heartPulse', 'w-3.5 h-3.5')}健康同步</button>
          <button id="sum-hevy-btn" class="px-3 py-1.5 rounded-xl font-bold border flex items-center gap-1.5 transition-colors" style="background:color-mix(in srgb, #0284c7 11%, var(--card)); color:#0284c7; border-color:color-mix(in srgb, #0284c7 35%, transparent)">${ic('upload', 'w-3.5 h-3.5')}Hevy 互通</button>
          <button id="export-hevy-strong-btn" title="匯出 Strong 格式英文 CSV (kg)，供 Hevy Import Strong CSV 匯入" class="btn-ghost px-2.5 py-1.5 rounded-xl font-semibold flex items-center gap-1">${ic('download', 'w-3.5 h-3.5')}匯出 Hevy</button>
          <button id="export-csv-btn" class="btn-ghost px-2.5 py-1.5 rounded-xl font-semibold flex items-center gap-1">${ic('fileSpreadsheet', 'w-3.5 h-3.5')}CSV</button>
          <button id="export-json-btn" class="btn-ghost px-2.5 py-1.5 rounded-xl font-semibold flex items-center gap-1">${ic('download', 'w-3.5 h-3.5')}備份</button>
          <label class="btn-ghost px-2.5 py-1.5 rounded-xl font-semibold cursor-pointer flex items-center gap-1">${ic('upload', 'w-3.5 h-3.5')}還原<input id="import-json-input" type="file" accept="application/json" class="hidden" /></label>
          <button id="sum-clear-data-btn" class="px-2.5 py-1.5 rounded-xl font-semibold border border-[#e11d48]/50 text-[#e11d48] hover:bg-[#e11d48]/10 flex items-center gap-1">${ic('x', 'w-3.5 h-3.5')}刪除數據</button>
        </div>
      </section>

      <!-- Summary 2-Subtab Switcher (Elevated Card Pills) -->
      <div class="p-1.5 rounded-2xl bg-[var(--background)] border border-[var(--border)] grid grid-cols-2 gap-1.5">
        <button data-sum-subtab="overview" class="py-2 rounded-xl text-xs sm:text-sm font-bold transition-all ${sumSub === 'overview' ? 'bg-[var(--card)] text-[var(--foreground)] shadow-sm border border-[var(--border)]' : 'text-[var(--muted-foreground)] border border-transparent'}">數據總覽與趨勢</button>
        <button data-sum-subtab="logs" class="py-2 rounded-xl text-xs sm:text-sm font-bold transition-all ${sumSub === 'logs' ? 'bg-[var(--card)] text-[var(--foreground)] shadow-sm border border-[var(--border)]' : 'text-[var(--muted-foreground)] border border-transparent'}">完整訓練日誌 (${periodLogs.length})</button>
      </div>

      ${sumSub === 'overview' ? `
      <div class="grid grid-cols-2 lg:grid-cols-6 gap-3">
        ${[
          { label: '連續達標週數', val: streakInfo.streak, unit: `週（目標 ${streakInfo.targetDays}日/週）`, col: '#f59e0b' },
          { label: '正式有效組', val: effSets, unit: effSetsUnit, col: '#0284c7' },
          { label: '訓練次數', val: workoutCount, unit: '次', col: 'var(--accent)' },
          { label: '重訓總容量', val: fmtVolume(totalVol), unit: state.volumeUnit, col: '#4f46e5' },
          { label: '心肺有氧', val: periodCardioMins, unit: '分鐘', col: '#06b6d4' },
          { label: '拉筋恢復', val: stretchMins, unit: `分 · ${stretchAdherence}%`, col: '#059669' }
        ].map(k => `<div class="surface-card rounded-2xl p-3.5" style="border-top: 3px solid ${k.col}"><div class="text-xs text-[var(--muted-foreground)] font-medium">${k.label}</div><div class="text-xl sm:text-2xl font-bold font-mono mt-1" style="color:${k.col}">${k.val} <span class="text-xs font-normal text-[var(--muted-foreground)]">${k.unit}</span></div></div>`).join('')}
      </div>

      ${(() => {
        const bm = computeBodyMetricsTrend();
        const hSnap = getLatestHealthSnapshot();
        const pHealth = (state.healthLogs || []).filter(h => h.date >= bounds.startISO && h.date <= bounds.endISO);
        const stepDays = pHealth.filter(h => typeof h.steps === 'number');
        const avgSteps = stepDays.length ? Math.round(stepDays.reduce((a, b) => a + b.steps, 0) / stepDays.length) : null;
        const highStepCnt = stepDays.filter(h => h.steps >= HIGH_STEPS_THRESHOLD).length;
        if (!bm.hasData && !hSnap.hasData) return '';
        return `
        <section class="surface-card rounded-2xl p-4 space-y-2.5" style="border-left: 3.5px solid #e11d48">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <div class="text-xs sm:text-sm font-bold flex items-center gap-1.5">${ic('heartPulse', 'w-4 h-4 text-[#e11d48]')}體態與生理健康摘要（與分析頁共用同步）</div>
            <div class="flex items-center gap-1.5 text-xs">
              <button data-sum-goto-coach="strength" class="btn-ghost px-2.5 py-1 rounded-lg font-semibold">體態曲線</button>
              <button data-sum-goto-coach="balance" class="btn-ghost px-2.5 py-1 rounded-lg font-semibold">生理儀表</button>
            </div>
          </div>
          <div class="grid grid-cols-3 gap-2 text-xs">
            <div class="p-2.5 rounded-xl bg-[var(--background)] border border-[var(--border)]">
              <div class="text-[11px] text-[var(--muted-foreground)]">7日均線體重</div>
              <div class="font-mono font-bold text-sm sm:text-base mt-0.5">${bm.hasData ? `${fmtWeight(bm.ma7Kg, state.volumeUnit)} ${state.volumeUnit}` : '—'}</div>
              ${bm.latestBf !== null ? `<div class="text-[10px] text-[#059669] font-mono">體脂 ${bm.latestBf}%</div>` : ''}
            </div>
            <div class="p-2.5 rounded-xl bg-[var(--background)] border border-[var(--border)]">
              <div class="text-[11px] text-[var(--muted-foreground)]">期間日均步數</div>
              <div class="font-mono font-bold text-sm sm:text-base mt-0.5">${avgSteps !== null ? avgSteps.toLocaleString() : (typeof hSnap.steps === 'number' ? hSnap.steps.toLocaleString() : '—')}</div>
              <div class="text-[10px] font-mono ${highStepCnt > 0 ? 'text-[#b45309] font-bold' : 'text-[var(--muted-foreground)]'}">${highStepCnt > 0 ? `高步數日 ${highStepCnt} 天` : '門檻 13,500 步'}</div>
            </div>
            <div class="p-2.5 rounded-xl bg-[var(--background)] border border-[var(--border)]">
              <div class="text-[11px] text-[var(--muted-foreground)]">靜息心率 / 血壓</div>
              <div class="font-mono font-bold text-sm sm:text-base mt-0.5 text-[#0284c7]">${hSnap.restingHR ? `${hSnap.restingHR} bpm` : '—'}</div>
              <div class="text-[10px] font-mono" style="${hSnap.bpClass ? `color:${hSnap.bpClass.color}` : 'color:var(--muted-foreground)'}">${hSnap.bpSys && hSnap.bpDia ? `${hSnap.bpSys}/${hSnap.bpDia} ${hSnap.bpClass?.label || ''}` : '尚無血壓'}</div>
            </div>
          </div>
        </section>`;
      })()}

      <div class="grid lg:grid-cols-12 gap-5 items-start">
        <section class="lg:col-span-7 surface-card rounded-2xl p-5 space-y-3">
          <h3 class="text-sm sm:text-base font-bold">${state.summaryPeriod === 'week' ? '當週每日正式組分布' : state.summaryPeriod === 'month' ? '當月訓練與拉筋月曆' : '近期容量趨勢'}</h3>
          ${state.summaryPeriod === 'week' ? renderWeeklyChart(periodLogs, bounds.start) : state.summaryPeriod === 'month' ? renderMonthlyCalendar(periodLogs, periodStretch, bounds.start, bounds.end) : renderAllTimeTrend(periodLogs)}
        </section>
        <section class="lg:col-span-5 surface-card rounded-2xl p-5 space-y-3">
          <h3 class="text-sm sm:text-base font-bold">近 4 週容量與正式組趨勢</h3>
          ${renderFourWeekTrendHTML()}
        </section>
      </div>

      <section class="surface-card rounded-2xl p-5 space-y-3.5">
        <div>
          <h3 class="text-sm sm:text-base font-bold">期間各部位正式組數佔比</h3>
          <p class="text-xs text-[var(--muted-foreground)] mt-0.5">六個部位合成同一條橫條，長度就是正式組佔比。</p>
        </div>
        ${renderMuscleShareHTML(mEffSets, workoutCount)}
      </section>
      ` : `
      <section class="surface-card rounded-2xl p-5 space-y-3">
        <h3 class="text-sm sm:text-base font-bold">完整訓練紀錄（顯示 ${visLogs.length} / ${periodLogs.length} 筆）</h3>
        ${periodLogs.length === 0 ? `
          <div class="py-10 text-center space-y-2.5">
            <div class="text-sm font-bold">此期間尚無訓練紀錄</div>
            <p class="text-xs text-[var(--muted-foreground)]">前往「訓練」挑選動作或套用課表，或點擊上方「30秒快錄 / 導入 Hevy」建立你的訓練資料庫。</p>
          </div>
        ` : `
          <div class="space-y-3">
            ${visLogs.map(log => {
              const feelLbl = log.feel === 'easy' ? '輕鬆' : log.feel === 'hard' ? '高強度' : '';
              return `
                <div class="p-3.5 rounded-xl bg-[var(--background)] border border-[var(--border)] space-y-2.5">
                  <div class="flex flex-wrap items-center justify-between gap-2">
                    <div class="flex items-center gap-1.5 flex-wrap">
                      <span class="text-xs font-mono font-bold">${log.date}</span>
                      ${log.gym ? `<span class="px-2 py-0.5 rounded text-xs font-semibold text-[#059669] flex items-center gap-1" style="background:color-mix(in srgb, #059669 12%, transparent)">${ic('building', 'w-3 h-3')}${escapeHtml(getGymPreset(log.gym)?.shortName || log.gym)}</span>` : ''}
                      ${log.source === 'hevy' ? `<span class="px-2 py-0.5 rounded text-xs font-bold text-white" style="background:#0284c7">Hevy</span>` : ''}
                      ${log.source === 'quick' ? `<span class="px-2 py-0.5 rounded text-xs font-semibold text-[#059669]" style="background:color-mix(in srgb, #059669 14%, transparent)">快錄</span>` : ''}
                      ${log.source === 'backfill' ? `<span class="px-2 py-0.5 rounded text-xs font-semibold text-[#4f46e5]" style="background:color-mix(in srgb, #4f46e5 14%, transparent)">補錄</span>` : ''}
                      ${(log.muscles || []).map(mid => `<span class="px-2 py-0.5 rounded text-xs font-semibold" style="background:color-mix(in srgb, ${MUSCLE_MAP[mid]?.color || '#475569'} 14%, transparent); color:${MUSCLE_MAP[mid]?.color || '#475569'}">${MUSCLE_MAP[mid]?.name || mid}</span>`).join('')}
                      <span class="px-2 py-0.5 rounded text-xs font-mono bg-[var(--secondary)]">正式 ${log.effectiveSets ?? log.totalSets} 組</span>
                      ${log.cardioMins ? `<span class="px-2 py-0.5 rounded text-xs font-mono font-semibold text-[#0891b2]" style="background:color-mix(in srgb, #06b6d4 14%, transparent)">有氧 ${log.cardioMins}分</span>` : ''}
                      ${feelLbl ? `<span class="px-2 py-0.5 rounded text-xs bg-[var(--secondary)] text-[var(--muted-foreground)]">${feelLbl}</span>` : ''}
                      ${log.stretched ? `<span class="px-2 py-0.5 rounded text-xs font-semibold text-[#059669]" style="background:color-mix(in srgb, #059669 12%, transparent)">已拉筋 ${log.stretchMins}分</span>` : ''}
                    </div>
                    <div class="flex items-center gap-2 text-xs">
                      <span class="font-mono text-[var(--muted-foreground)]">${log.totalVolume > 0 ? `${fmtVolume(log.totalVolume)}${state.volumeUnit} · ` : ''}${log.durationMin}分</span>
                      <button data-replay-log="${log.id}" class="btn-ghost px-2.5 py-1 rounded-lg font-semibold">再練一次</button>
                      <button data-del-log="${log.id}" class="px-2 py-1 rounded-lg border border-[#e11d48]/40 text-[#e11d48] hover:bg-[#e11d48]/10 font-semibold">刪除</button>
                    </div>
                  </div>
                  ${log.note ? `<div class="text-xs text-[var(--muted-foreground)]">${escapeHtml(log.note)}</div>` : ''}
                  <div class="grid sm:grid-cols-2 gap-2 text-xs">
                    ${(log.items || []).map(it => {
                      const ex = EX_MAP[it.id];
                      const isCardio = isCardioEx(ex);
                      const name = ex?.name || it.customName || it.id;
                      const u = it.weightUnit || 'kg';
                      let logWorkNum = 0;
                      return `<div class="p-2.5 rounded-lg bg-[var(--card)] border border-[var(--border)]"><div class="font-bold flex items-center justify-between gap-1"><span>${escapeHtml(name)}</span>${it.variantLabel ? `<span class="text-xs font-normal truncate" style="color:var(--accent)">${escapeHtml(it.variantLabel)}</span>` : ''}</div><div class="flex flex-wrap gap-1 mt-1 font-mono text-[var(--muted-foreground)]">${(it.sets || []).map(s => {
                        const lbl = isCardio ? `Z${s.zone || ex?.defaultZone || 2} · ${s.reps}分` : `${s.type === 'W' ? 'W' : s.type === 'D' ? 'D' : s.type === 'F' ? 'F' : '#' + (++logWorkNum)} ${s.weight !== 0 ? fmtWeight(s.weight, u) + u + '×' : ''}${s.reps}${s.unit || '下'}`;
                        return `<span class="px-1.5 py-0.5 rounded bg-[var(--background)]">${lbl}</span>`;
                      }).join('')}</div></div>`;
                    }).join('')}
                  </div>
                </div>`;
            }).join('')}
            ${periodLogs.length > logLim ? `<button id="sum-load-more" class="w-full py-2.5 rounded-xl border border-[var(--border)] bg-[var(--background)] text-xs font-bold text-[var(--muted-foreground)] hover:text-[var(--foreground)]">載入更多紀錄（還有 ${periodLogs.length - logLim} 筆）</button>` : ''}
          </div>
        `}
      </section>
      `}
    </div>
  `;
}

// =========================================================================
// TAB 5: STUDIO HUB (GYMS, CUSTOM EXERCISES, WEEKLY SPLIT, THEMES & SYNC)
// =========================================================================
function renderStudioTab() {
  const allMachineEntries = [];
  Object.entries(state.machineProfiles || {}).forEach(([exId, arr]) => {
    const ex = EX_MAP[exId]; if (!ex) return;
    (arr || []).forEach(v => allMachineEntries.push({ ex, v }));
  });
  const byGym = {};
  allMachineEntries.forEach(item => {
    const g = item.v.gym || '未分類場館';
    if (!byGym[g]) byGym[g] = [];
    byGym[g].push(item);
  });

  const sub = ['gyms', 'custom', 'sync'].includes(state.studioSubTab) ? state.studioSubTab : 'gyms';
  const notifState = (typeof Notification !== 'undefined') ? Notification.permission : 'unsupported';

  return `
    <div class="space-y-5 fade-in">
      <section class="hero-panel rounded-2xl p-4 sm:p-5 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 class="text-base sm:text-lg font-bold flex items-center gap-2">${ic('settings', 'w-5 h-5')}場館器械、自訂動作與同步設定</h2>
          <p class="text-xs sm:text-sm opacity-80 mt-0.5">管理多分館器械椅高照片、自訂小眾動作、3 種視覺風格與 FL7 跨裝置同步</p>
        </div>
        <div class="grid grid-cols-3 p-1 rounded-xl bg-black/25 border border-white/15 gap-1 w-full sm:w-auto">
          <button type="button" data-studio-sub="gyms" class="h-10 px-3 rounded-lg text-xs font-bold flex items-center justify-center transition-all ${sub === 'gyms' ? 'bg-white/20 text-white border border-white/35 shadow-sm' : 'text-white/75 hover:text-white border border-transparent'}">場館 (${allMachineEntries.length})</button>
          <button type="button" data-studio-sub="custom" class="h-10 px-3 rounded-lg text-xs font-bold flex items-center justify-center transition-all ${sub === 'custom' ? 'bg-white/20 text-white border border-white/35 shadow-sm' : 'text-white/75 hover:text-white border border-transparent'}">自訂 (${state.customExercises.length})</button>
          <button type="button" data-studio-sub="sync" class="h-10 px-3 rounded-lg text-xs font-bold flex items-center justify-center transition-all ${sub === 'sync' ? 'bg-white/20 text-white border border-white/35 shadow-sm' : 'text-white/75 hover:text-white border border-transparent'}">風格與同步</button>
        </div>
      </section>

      ${sub === 'gyms' ? `
        <!-- Built-in 24/7 Fitness Branch Equipment Directory -->
        ${GYM_PRESETS.map(preset => {
          const isAct = state.activeGym === preset.name;
          const cats = ['全部', '胸肌', '背肌', '肩部', '手臂', '腿部', '臀肌', '腹肌', '有氧器械', '多功能'];
          const brands = ['全部品牌', ...Array.from(new Set(preset.machines.map(m => m.brand)))];
          const curCat = state.studioGymCat || '全部';
          const curBrand = state.studioGymBrand || '全部品牌';
          const catToMuscle = { '胸肌': 'chest', '背肌': 'back', '肩部': 'shoulders', '手臂': 'arms', '腿部': 'legs', '臀肌': 'legs', '腹肌': 'core', '有氧器械': 'cardio' };
          const targetMuscleForCat = catToMuscle[curCat] || '';
          const visMachines = preset.machines.filter(m => {
            const catMatch = curCat === '全部' || curCat === 'all' || m.cat === curCat ||
              (m.cat === '多功能' && targetMuscleForCat && (m.exIds || []).some(id => EX_MAP[id]?.muscle === targetMuscleForCat));
            const brandMatch = curBrand === '全部品牌' || curBrand === 'all' || m.brand === curBrand;
            return catMatch && brandMatch;
          });
          return `
            <section class="surface-card rounded-2xl p-4 sm:p-5 space-y-3.5" style="border-top: 3px solid #059669">
              <div class="flex flex-wrap items-start justify-between gap-3">
                <div class="space-y-0.5 min-w-0">
                  <div class="flex items-center gap-2 flex-wrap">
                    <span class="px-2 py-0.5 rounded-md text-[11px] font-bold text-white" style="background:#059669">內建分店器械庫</span>
                    <h3 class="text-sm sm:text-base font-bold">${escapeHtml(preset.name)}</h3>
                    <span class="px-2 py-0.5 rounded-md text-xs font-mono bg-[var(--secondary)]">${preset.machines.length} 台器械</span>
                  </div>
                  <p class="text-xs text-[var(--muted-foreground)] leading-relaxed">${escapeHtml(preset.notes)}</p>
                </div>
                <div class="flex items-center gap-1.5 flex-wrap shrink-0">
                  <button data-set-active-gym="${escapeHtml(preset.name)}" class="px-3.5 py-1.5 rounded-xl text-xs font-bold border transition-colors ${isAct ? 'text-white border-[#059669]' : 'text-[#059669] border-[#059669]/50 hover:bg-[#059669]/10'}" style="${isAct ? 'background:#059669' : ''}">${isAct ? '✓ 目前使用中分店' : '設為目前訓練分店'}</button>
                </div>
              </div>

              <div class="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-[var(--border)]/70">
                <div class="flex flex-wrap gap-1">
                  ${cats.map(c => {
                    const active = (curCat === 'all' && c === '全部') || curCat === c;
                    return `<button data-studio-gym-cat="${c}" class="px-2.5 py-1 rounded-lg text-xs font-semibold border transition-all ${active ? 'text-white border-[#059669]' : 'bg-[var(--background)] border-[var(--border)] text-[var(--muted-foreground)] hover:text-[var(--foreground)]'}" style="${active ? 'background:#059669' : ''}">${c}</button>`;
                  }).join('')}
                </div>
                <select id="studio-gym-brand-sel" class="px-2.5 py-1 rounded-lg bg-[var(--background)] border border-[var(--border)] text-xs font-semibold cursor-pointer">
                  ${brands.map(b => `<option value="${escapeHtml(b)}" ${((curBrand === 'all' && b === '全部品牌') || curBrand === b) ? 'selected' : ''}>${escapeHtml(b)}</option>`).join('')}
                </select>
              </div>

              <div class="grid sm:grid-cols-2 lg:grid-cols-3 gap-2.5 max-h-[420px] overflow-y-auto pr-0.5">
                ${visMachines.map(m => {
                  const primaryExId = (m.exIds || [])[0] || '';
                  const primaryEx = primaryExId ? EX_MAP[primaryExId] : null;
                  return `
                    <div class="p-3 rounded-xl bg-[var(--background)] border border-[var(--border)] flex flex-col justify-between gap-2 text-xs">
                      <div class="space-y-1">
                        <div class="flex items-center justify-between gap-1.5">
                          <span class="px-1.5 py-0.5 rounded text-[10px] font-bold font-mono" style="background:color-mix(in srgb, #0284c7 14%, transparent); color:#0284c7">${escapeHtml(m.brand)}</span>
                          <span class="px-1.5 py-0.5 rounded text-[10px] font-semibold bg-[var(--secondary)] text-[var(--muted-foreground)]">${escapeHtml(m.cat)}</span>
                        </div>
                        <div class="font-bold text-[var(--foreground)] leading-snug">${escapeHtml(m.name)}</div>
                        ${primaryEx ? `<div class="text-[11px] text-[var(--muted-foreground)] truncate">對應動作：${escapeHtml(primaryEx.name)}${m.exIds.length > 1 ? ` 等 ${m.exIds.length} 項` : ''}</div>` : `<div class="text-[11px] text-[var(--muted-foreground)]">伸展／輔助器材</div>`}
                      </div>
                      ${primaryEx ? `
                        <div class="flex items-center justify-end gap-1.5 pt-1 border-t border-[var(--border)]/60">
                          <button data-preset-add-ex="${preset.name}||${m.id}||${primaryEx.id}" class="px-2.5 py-1 rounded-lg text-white font-semibold flex items-center gap-1 hover:opacity-90" style="background:var(--accent)">${ic('plus', 'w-3 h-3')}加入今日訓練</button>
                        </div>
                      ` : ''}
                    </div>`;
                }).join('')}
              </div>
            </section>`;
        }).join('')}

        <section class="surface-card rounded-2xl p-4 flex flex-wrap items-center justify-between gap-3">
          <div class="text-xs sm:text-sm font-bold flex items-center gap-2">${ic('building', 'w-4 h-4')}為任意動作新增自訂場館器械／椅高與照片</div>
          <div class="flex items-center gap-2 flex-wrap">
            <select id="studio-new-mp-ex" class="px-3 py-1.5 rounded-xl bg-[var(--background)] border border-[var(--border)] text-xs font-semibold max-w-xs">
              ${EXERCISES.filter(e => ['machine', 'cable', 'barbell', 'dumbbell'].includes(e.equipment)).map(e => `<option value="${e.id}">${escapeHtml(e.name)} (${EQUIP_MAP[e.equipment].name})</option>`).join('')}
            </select>
            <button id="studio-add-mp-btn" class="px-3.5 py-1.5 rounded-xl text-white text-xs font-semibold flex items-center gap-1" style="background:var(--accent)">${ic('plus', 'w-3.5 h-3.5')}新增器械調校</button>
          </div>
        </section>

        ${allMachineEntries.length === 0 ? `
          <div class="surface-card rounded-2xl p-10 text-center space-y-2 text-xs">
            <div class="text-sm font-bold">尚未建立任何個人器械椅高調校</div>
            <p class="text-[var(--muted-foreground)] max-w-md mx-auto leading-relaxed">切換上方「24/7 Fitness 灣仔分店」為目前訓練分店，或選擇任意動作點擊「新增器械調校」，即可記錄專屬椅高格數與實拍插銷照片。</p>
          </div>
        ` : `
          <div class="space-y-4">
            ${Object.entries(byGym).map(([gymName, list]) => `
              <section class="surface-card rounded-2xl p-5 space-y-3">
                <div class="flex flex-wrap items-center justify-between gap-2">
                  <h3 class="text-sm sm:text-base font-bold flex items-center gap-2">${ic('building', 'w-4 h-4 text-[#4f46e5]')}${escapeHtml(gymName)} <span class="px-2 py-0.5 rounded-md text-xs font-mono bg-[var(--secondary)]">${list.length} 台器械</span></h3>
                  <button data-set-active-gym="${escapeHtml(gymName)}" class="px-3 py-1 rounded-lg text-xs font-semibold border ${state.activeGym === gymName ? 'text-white border-[#059669]' : 'btn-ghost'}" style="${state.activeGym === gymName ? 'background:#059669' : ''}">${state.activeGym === gymName ? '目前使用中場館' : '設為目前所在場館'}</button>
                </div>
                <div class="grid sm:grid-cols-2 lg:grid-cols-3 gap-3 max-h-[460px] overflow-y-auto pr-0.5">
                  ${[...list].sort((a, b) => (Boolean(formatVariantSpecs(b.v) || b.v.photo) ? 1 : 0) - (Boolean(formatVariantSpecs(a.v) || a.v.photo) ? 1 : 0)).map(({ ex, v }) => {
                    const mc = MUSCLE_MAP[ex.muscle]?.color || '#4f46e5';
                    const useCompactIcon = list.length > 12 && !v.photo;
                    return `
                    <div class="p-3.5 rounded-xl bg-[var(--background)] border border-[var(--border)] flex flex-col justify-between gap-2.5 text-xs">
                      <div class="flex items-start gap-2.5">
                        ${v.photo ? `<img src="${v.photo}" alt="調校照片" class="w-12 h-12 rounded-lg object-cover border border-[var(--border)] shrink-0" />`
                          : useCompactIcon ? `<div class="w-10 h-10 rounded-lg border border-[var(--border)] shrink-0 flex items-center justify-center" style="background:color-mix(in srgb, ${mc} 12%, var(--card)); color:${mc}">${ic('sliders', 'w-4 h-4')}</div>`
                          : `<div class="w-12 h-12 rounded-lg pose-stage border border-[var(--border)] shrink-0 overflow-hidden">${renderItemThumbHTML(ex.id, ex.pose, 0.72, ex.equipment, mc)}</div>`}
                        <div class="min-w-0 flex-1">
                          <div class="font-bold truncate">${escapeHtml(ex.name)}</div>
                          <div class="font-semibold truncate" style="color:var(--accent)">${escapeHtml(v.brand)} · <span class="font-mono">${v.unit}</span></div>
                          <div class="text-[var(--muted-foreground)] mt-0.5">${escapeHtml(formatVariantSpecs(v) || '尚未填寫格數')}</div>
                        </div>
                      </div>
                      ${v.note ? `<div class="text-[var(--muted-foreground)] bg-[var(--card)] p-2 rounded-lg border border-[var(--border)]">${escapeHtml(v.note)}</div>` : ''}
                      <div class="flex justify-end"><button data-studio-edit-mp="${ex.id}:${v.id}" class="btn-ghost px-2.5 py-1 rounded-lg font-semibold flex items-center gap-1">${ic('sliders', 'w-3 h-3')}編輯調校／照片</button></div>
                    </div>`;
                  }).join('')}
                </div>
              </section>
            `).join('')}
          </div>
        `}
      ` : sub === 'custom' ? `
        <div class="grid lg:grid-cols-12 gap-5 items-start">
          <section class="lg:col-span-6 surface-card rounded-2xl p-5 space-y-3.5">
            <h3 class="text-sm sm:text-base font-bold flex items-center gap-1.5">${ic('plus', 'w-4 h-4 text-[#4f46e5]')}建立自訂專屬動作</h3>
            <div class="grid grid-cols-2 gap-2.5 text-xs">
              <label class="space-y-1"><span class="text-[var(--muted-foreground)] font-medium">中文動作名稱 *</span><input id="ce-name" type="text" placeholder="例：Pendulum 鐘擺深蹲機" class="w-full px-2.5 py-2 rounded-lg bg-[var(--background)] border border-[var(--border)]" /></label>
              <label class="space-y-1"><span class="text-[var(--muted-foreground)] font-medium">英文名稱（供搜尋／Hevy）</span><input id="ce-en" type="text" placeholder="例：Pendulum Squat Machine" class="w-full px-2.5 py-2 rounded-lg bg-[var(--background)] border border-[var(--border)]" /></label>
            </div>
            <div class="grid grid-cols-3 gap-2.5 text-xs">
              <label class="space-y-1"><span class="text-[var(--muted-foreground)] font-medium">主部位</span><select id="ce-muscle" class="w-full px-2 py-2 rounded-lg bg-[var(--background)] border border-[var(--border)]">${MUSCLES.filter(m => m.id !== 'all').map(m => `<option value="${m.id}">${m.name}</option>`).join('')}</select></label>
              <label class="space-y-1"><span class="text-[var(--muted-foreground)] font-medium">器材分類</span><select id="ce-equip" class="w-full px-2 py-2 rounded-lg bg-[var(--background)] border border-[var(--border)]">${EQUIPMENT.filter(e => e.id !== 'all').map(e => `<option value="${e.id}">${e.name}</option>`).join('')}</select></label>
              <label class="space-y-1"><span class="text-[var(--muted-foreground)] font-medium">動作類型</span><select id="ce-type" class="w-full px-2 py-2 rounded-lg bg-[var(--background)] border border-[var(--border)]"><option value="compound">複合多關節</option><option value="isolation">孤立單關節</option><option value="power">爆發速率</option><option value="cardio">心肺體能</option></select></label>
            </div>
            <div class="grid grid-cols-4 gap-2 text-xs">
              <label class="space-y-1"><span class="text-[var(--muted-foreground)]">預設組數</span><input id="ce-sets" type="number" inputmode="numeric" min="1" max="10" value="3" class="w-full px-2 py-2 rounded-lg bg-[var(--background)] border border-[var(--border)] font-mono" /></label>
              <label class="space-y-1"><span class="text-[var(--muted-foreground)]">目標下限</span><input id="ce-minrep" type="number" inputmode="numeric" min="1" max="50" value="8" class="w-full px-2 py-2 rounded-lg bg-[var(--background)] border border-[var(--border)] font-mono" /></label>
              <label class="space-y-1"><span class="text-[var(--muted-foreground)]">目標上限</span><input id="ce-maxrep" type="number" inputmode="numeric" min="1" max="60" value="12" class="w-full px-2 py-2 rounded-lg bg-[var(--background)] border border-[var(--border)] font-mono" /></label>
              <label class="space-y-1"><span class="text-[var(--muted-foreground)]">初始重(kg)</span><input id="ce-weight" type="number" inputmode="decimal" min="0" max="500" value="30" class="w-full px-2 py-2 rounded-lg bg-[var(--background)] border border-[var(--border)] font-mono" /></label>
            </div>
            <div class="grid grid-cols-2 gap-2.5 text-xs">
              <label class="space-y-1"><span class="text-[var(--muted-foreground)] font-medium">主要肌群（逗號分隔）</span><input id="ce-primary" type="text" value="股四頭肌, 臀大肌" class="w-full px-2.5 py-2 rounded-lg bg-[var(--background)] border border-[var(--border)]" /></label>
              <label class="space-y-1"><span class="text-[var(--muted-foreground)] font-medium">次要協同肌</span><input id="ce-secondary" type="text" value="核心肌群" class="w-full px-2.5 py-2 rounded-lg bg-[var(--background)] border border-[var(--border)]" /></label>
            </div>
            <div class="space-y-1.5 text-xs">
              <span class="text-[var(--muted-foreground)] font-medium">關節負荷標籤（接入疲勞鎖定與傷痛排除）</span>
              <div class="flex flex-wrap gap-2">
                ${[
                  { id: 'spinalLoad', l: '脊椎承重' }, { id: 'anteriorDelt', l: '肩前負荷' },
                  { id: 'gripHeavy', l: '高握力' }, { id: 'legCompound', l: '膝主導複合' },
                  { id: 'tricepsIsolation', l: '三頭孤立' }, { id: 'bicepsIsolation', l: '二頭孤立' },
                  { id: 'plyometric', l: '爆發跳躍' }, { id: 'hiit', l: '高強度間歇' }
                ].map(t => `<label class="px-2.5 py-1 rounded-lg bg-[var(--background)] border border-[var(--border)] flex items-center gap-1.5 cursor-pointer"><input type="checkbox" class="ce-tag accent-[#4f46e5]" value="${t.id}" /><span>${t.l}</span></label>`).join('')}
              </div>
            </div>
            <label class="block space-y-1 text-xs"><span class="text-[var(--muted-foreground)] font-medium">個人動作要領備註</span><input id="ce-cue" type="text" placeholder="例：保持下背貼緊背墊，慢放 3 秒到底端..." class="w-full px-2.5 py-2 rounded-lg bg-[var(--background)] border border-[var(--border)]" /></label>
            <button id="ce-create-btn" class="w-full py-2.5 rounded-xl text-white text-xs sm:text-sm font-semibold" style="background:#4f46e5">建立並加入動作庫</button>
          </section>

          <section class="lg:col-span-6 surface-card rounded-2xl p-5 space-y-3">
            <h3 class="text-sm sm:text-base font-bold">已建立的自訂動作（${state.customExercises.length}）</h3>
            ${state.customExercises.length === 0 ? `<div class="p-8 text-center text-xs text-[var(--muted-foreground)] bg-[var(--background)] rounded-xl border border-[var(--border)]">尚未建立自訂動作。你可以在左側快速新增健身房特殊器械（如鐘擺深蹲、坐姿划船機變體等）。</div>` : `
              <div class="space-y-2.5">
                ${state.customExercises.map(ce => {
                  const m = MUSCLE_MAP[ce.muscle] || MUSCLES[0], eq = EQUIP_MAP[ce.equipment] || EQUIPMENT[0];
                  return `<div class="p-3 rounded-xl bg-[var(--background)] border border-[var(--border)] flex items-center justify-between gap-2 text-xs">
                    <div class="min-w-0">
                      <div class="font-bold truncate">${escapeHtml(ce.name)} <span class="font-normal text-[var(--muted-foreground)]">${escapeHtml(ce.en)}</span></div>
                      <div class="flex items-center gap-1.5 mt-1"><span class="px-1.5 py-0.5 rounded font-semibold" style="background:color-mix(in srgb, ${m.color} 14%, transparent); color:${m.color}">${m.name}</span><span class="px-1.5 py-0.5 rounded bg-[var(--secondary)]">${eq.name}</span><span class="text-[var(--muted-foreground)]">${escapeHtml((ce.primaryMuscles || []).join('、'))}</span></div>
                    </div>
                    <div class="flex items-center gap-1.5 shrink-0">
                      <button data-ce-add="${ce.id}" class="px-2.5 py-1 rounded-lg text-white font-semibold" style="background:var(--accent)">加入日誌</button>
                      <button data-ce-del="${ce.id}" class="p-1.5 rounded-lg text-[var(--muted-foreground)] hover:text-[#e11d48]">${ic('trash', 'w-3.5 h-3.5')}</button>
                    </div>
                  </div>`;
                }).join('')}
              </div>
            `}
          </section>
        </div>
      ` : `
        <div class="space-y-5">
          <!-- 3-Theme Studio Style Picker -->
          <section class="surface-card rounded-2xl p-5 space-y-3.5">
            <div>
              <h3 class="text-sm sm:text-base font-bold flex items-center gap-2">${ic('palette', 'w-4 h-4')}介面視覺風格（3 種風格任意即時切換）</h3>
              <p class="text-xs text-[var(--muted-foreground)] mt-0.5">無須區分日夜模式，隨時一鍵切換至最符合當下訓練場域的質感風格</p>
            </div>
            <div class="grid sm:grid-cols-3 gap-3.5">
              ${THEMES.map(th => {
                const act = state.theme === th.id;
                return `
                  <button data-set-theme="${th.id}" class="text-left p-4 rounded-2xl border-2 transition-all space-y-3 ${act ? 'shadow-md' : 'border-[var(--border)] bg-[var(--background)] hover:border-[var(--foreground)]/30'}" style="${act ? `border-color:${th.accent}; background:color-mix(in srgb, ${th.accent} 8%, var(--card))` : ''}">
                    <div class="flex items-center justify-between gap-2">
                      <span class="text-sm font-bold">${th.name}</span>
                      ${act ? `<span class="px-2 py-0.5 rounded-md text-xs font-bold text-white" style="background:${th.accent}">使用中</span>` : ''}
                    </div>
                    <div class="flex items-center gap-1.5 h-8 rounded-xl overflow-hidden border border-black/10 p-1 bg-white/50">
                      ${th.preview.map(c => `<div class="flex-1 h-full rounded-lg" style="background:${c}"></div>`).join('')}
                    </div>
                    <p class="text-xs text-[var(--muted-foreground)] leading-relaxed">${th.desc}</p>
                  </button>`;
              }).join('')}
            </div>
          </section>

          <div class="grid lg:grid-cols-12 gap-5 items-start">
            <section class="lg:col-span-7 surface-card rounded-2xl p-5 space-y-4">
              <div>
                <h3 class="text-sm sm:text-base font-bold flex items-center gap-2">${ic('cloud', 'w-4 h-4')}跨裝置同步碼（手機與電腦免伺服器同步）</h3>
                <p class="text-xs text-[var(--muted-foreground)] mt-1 leading-relaxed">涵蓋所有訓練歷史、體重紀錄、動作口訣、週排程、場館器械照與自訂動作；貼上即可<strong>智慧合併</strong>，同時支援 iOS Safari 與主畫面獨立 App 之間互轉資料。</p>
              </div>
              <div class="flex flex-wrap gap-2">
                <button id="sync-copy-btn" class="px-4 py-2 rounded-xl text-white text-xs font-semibold flex items-center gap-1.5" style="background:var(--accent)">${ic('copy', 'w-3.5 h-3.5')}產生並複製同步碼</button>
                <button id="sync-dl-hevy-strong" class="px-3.5 py-2 rounded-xl text-xs font-bold border flex items-center gap-1.5 transition-colors" style="background:color-mix(in srgb, #0284c7 11%, var(--card)); color:#0284c7; border-color:color-mix(in srgb, #0284c7 35%, transparent)">${ic('download', 'w-3.5 h-3.5')}匯出 Hevy (Strong CSV)</button>
                <button id="sync-dl-csv" class="btn-ghost px-3.5 py-2 rounded-xl text-xs font-semibold flex items-center gap-1.5">${ic('fileSpreadsheet', 'w-3.5 h-3.5')}匯出標準 CSV</button>
                <button id="sync-dl-json" class="btn-ghost px-3.5 py-2 rounded-xl text-xs font-semibold flex items-center gap-1.5">${ic('download', 'w-3.5 h-3.5')}下載 JSON 備份</button>
                <button id="sync-open-hevy" class="btn-ghost px-3.5 py-2 rounded-xl text-xs font-semibold flex items-center gap-1.5">${ic('upload', 'w-3.5 h-3.5')}Hevy 雙向互通</button>
                <button data-open-health="1" class="px-3.5 py-2 rounded-xl text-xs font-bold border flex items-center gap-1.5 transition-colors" style="background:color-mix(in srgb, #e11d48 11%, var(--card)); color:#e11d48; border-color:color-mix(in srgb, #e11d48 35%, transparent)">${ic('heartPulse', 'w-3.5 h-3.5')}同步 iOS 健康 / Garmin</button>
              </div>
              <textarea id="sync-code-box" rows="4" placeholder="在此貼上另一台裝置產生的 FL7:... 同步碼" class="w-full p-3 rounded-xl bg-[var(--background)] border border-[var(--border)] font-mono text-xs"></textarea>
              <div class="flex flex-wrap items-center justify-end gap-2">
                <button id="sync-merge-btn" class="px-4 py-2 rounded-xl text-white text-xs font-semibold" style="background:#059669">智慧合併導入（保留雙方最新紀錄）</button>
                <button id="sync-replace-btn" class="btn-ghost px-3 py-2 rounded-xl text-xs font-semibold hover:text-[#e11d48]">完整覆寫還原</button>
              </div>
            </section>

            <section class="lg:col-span-5 surface-card rounded-2xl p-5 space-y-4">
              <h3 class="text-sm sm:text-base font-bold flex items-center gap-2">${ic('smartphone', 'w-4 h-4 text-[#059669]')}iOS 主畫面安裝與系統設定</h3>
              <div class="p-3.5 rounded-xl bg-[var(--background)] border border-[var(--border)] flex items-center justify-between gap-3 text-xs">
                <div class="min-w-0">
                  <div class="font-bold flex items-center gap-1.5">${ic('refresh', 'w-3.5 h-3.5 text-[#059669]')}目前版本 v${APP_VERSION}</div>
                  <div class="text-[var(--muted-foreground)] mt-0.5 truncate">主畫面 App 啟動與回前景時將自動檢查更新</div>
                </div>
                <button id="studio-check-update-btn" class="btn-ghost px-3 py-1.5 rounded-lg font-semibold shrink-0">檢查更新</button>
              </div>
              ${(() => {
                const bh = getBackupHealthStatus();
                const lastStr = state.lastBackupAt ? new Date(state.lastBackupAt).toLocaleString('zh-Hant', { month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit' }) : '尚未備份';
                return `
                  <div class="p-3.5 rounded-xl bg-[var(--background)] border ${bh.needsBackup ? 'border-[#f59e0b]/60' : 'border-[var(--border)]'} flex items-center justify-between gap-3 text-xs">
                    <div class="min-w-0">
                      <div class="font-bold flex items-center gap-1.5" style="color:${bh.needsBackup ? '#d97706' : '#059669'}">${ic(bh.needsBackup ? 'shieldAlert' : 'check', 'w-3.5 h-3.5')}本機備份狀態：${bh.needsBackup ? '建議備份' : '正常'}</div>
                      <div class="text-[var(--muted-foreground)] mt-0.5 truncate">上次備份：${escapeHtml(lastStr)} · 累計 ${state.history.length} 筆紀錄</div>
                    </div>
                  </div>`;
              })()}
              <div class="p-3.5 rounded-xl bg-[var(--background)] border border-[var(--border)] flex items-center justify-between gap-3 text-xs">
                <div>
                  <div class="font-bold flex items-center gap-1.5">${ic('bell', 'w-3.5 h-3.5 text-[#0284c7]')}組間休息結束通知</div>
                  <div class="text-[var(--muted-foreground)] mt-0.5">狀態：${notifState === 'granted' ? '已允許' : notifState === 'denied' ? '已被封鎖' : notifState === 'default' ? '尚未授權' : '目前環境不支援'}</div>
                </div>
                <button id="toggle-notif-btn" class="px-3 py-1.5 rounded-lg font-semibold shrink-0 ${state.notifyRestEnd ? 'text-white' : 'btn-ghost'}" style="${state.notifyRestEnd ? 'background:#0284c7' : ''}">${state.notifyRestEnd ? '已開啟' : '開啟通知'}</button>
              </div>

              <div class="p-3.5 rounded-xl bg-[var(--background)] border border-[var(--border)] text-xs space-y-1">
                <div class="font-bold flex items-center gap-1.5">${ic('book', 'w-3.5 h-3.5 text-[var(--accent)]')}關於與動作圖庫授權</div>
                <div class="text-[var(--muted-foreground)] leading-relaxed">
                  實拍圖庫：free-exercise-db（Unlicense 公有領域）。<br/>
                  部分動作插畫：Exercise data by <a href="https://repdb.co" target="_blank" rel="noopener noreferrer" class="underline font-semibold" style="color:var(--accent)">RepDB (repdb.co)</a>；另含 workout-guide / Open-Exercise-Art（CC BY-SA 4.0）與 Wikimedia Commons（CC BY-SA）。
                </div>
              </div>
              <div class="p-3.5 rounded-xl border border-[#e11d48]/35 flex items-center justify-between gap-3 text-xs" style="background:color-mix(in srgb, #e11d48 5%, var(--background))">
                <div>
                  <div class="font-bold text-[#e11d48]">清空本機所有資料</div>
                  <div class="text-[var(--muted-foreground)] mt-0.5">重置訓練紀錄、體重、場館與自訂動作</div>
                </div>
                <button id="wipe-all-data-btn" class="px-3 py-1.5 rounded-lg border border-[#e11d48] text-[#e11d48] font-semibold shrink-0 hover:bg-[#e11d48] hover:text-white transition-colors">全部清空</button>
              </div>
            </section>
          </div>
        </div>
      `}
    </div>
  `;
}

// =========================================================================
// MASTER RENDER, 5-TAB NATIVE MOBILE BOTTOM BAR & EVENT BINDING
// =========================================================================
function renderMobileBottomNav() {
  const nav = document.getElementById('mobile-bottom-nav');
  if (!nav) return;
  const items = [
    { id: 'train', label: '訓練', icon: 'dumbbell' },
    { id: 'plan', label: '排程', icon: 'calendarCheck' },
    { id: 'stretch', label: '拉筋', icon: 'stretch' },
    { id: 'coach', label: '分析', icon: 'target' },
    { id: 'summary', label: '總覽', icon: 'barChart' }
  ];
  nav.innerHTML = `
    <div class="grid grid-cols-5 gap-0.5 px-1 pt-1.5">
      ${items.map(it => {
        const active = state.tab === it.id;
        const col = TAB_COLORS[it.id] || 'var(--accent)';
        return `
          <button data-mob-tab="${it.id}" class="flex flex-col items-center justify-center py-1.5 rounded-xl transition-colors ${active ? 'font-bold' : 'text-[var(--muted-foreground)]'}" style="${active ? `color:${col}; background:color-mix(in srgb, ${col} 10%, transparent)` : ''}">
            ${ic(it.icon, 'w-5 h-5')}
            <span class="text-xs mt-0.5 leading-none">${it.label}</span>
          </button>`;
      }).join('')}
    </div>`;
}

function renderMobileQueueBar() {
  const bar = document.getElementById('mobile-queue-bar'); if (!bar) return;
  if (state.tab !== 'train' || state.queue.length === 0) { bar.classList.add('hidden'); return; }
  bar.classList.remove('hidden');
  const totalSets = state.queue.reduce((s, q) => s + q.sets.length, 0);
  const doneSets = state.queue.reduce((s, q) => s + q.sets.filter(x => x.done).length, 0);
  bar.innerHTML = `
    <div class="flex items-center justify-between gap-2.5 px-3.5 py-2 rounded-2xl surface-card shadow-lg" style="border-color:color-mix(in srgb, var(--accent) 40%, var(--border))">
      <button id="open-mobile-drawer" class="flex-1 text-left min-w-0">
        <div class="text-xs font-bold flex items-center gap-1.5">
          <span class="w-2 h-2 rounded-full shrink-0" style="background:#10b981"></span>
          <span>${state.sessionDate !== formatDateISO(new Date()) ? `補錄 ${state.sessionDate}` : '今日日誌'}</span>
          <span class="font-mono text-[var(--muted-foreground)]">${state.queue.length} 動作 · ${doneSets}/${totalSets} 組</span>
        </div>
      </button>
      <button id="mobile-open-btn" class="px-3.5 py-1.5 rounded-xl text-white text-xs font-bold shrink-0" style="background:var(--accent)">開啟紀錄</button>
    </div>`;
  document.getElementById('open-mobile-drawer').onclick = openMobileQueueSheet;
  document.getElementById('mobile-open-btn').onclick = openMobileQueueSheet;
}

function openMobileQueueSheet() {
  openModal(`<div id="mobile-sheet-container" class="w-full max-w-md mx-auto fade-in">${renderQueuePanelHTML(true)}</div>`, true);
  bindQueueEvents();
}

function bindQueueEvents() {
  document.querySelectorAll('[data-q-toggle-collapse]').forEach(b => b.onclick = () => {
    const idx = Number(b.dataset.qToggleCollapse);
    if (state.queue[idx]) {
      state.queue[idx].collapsed = !state.queue[idx].collapsed;
      render();
    }
  });
  document.querySelectorAll('[data-q-del]').forEach(b => b.onclick = () => removeFromQueue(Number(b.dataset.qDel)));
  document.querySelectorAll('[data-q-up]').forEach(b => b.onclick = () => moveQueueItem(Number(b.dataset.qUp), -1));
  document.querySelectorAll('[data-q-down]').forEach(b => b.onclick = () => moveQueueItem(Number(b.dataset.qDown), 1));
  document.querySelectorAll('[data-q-swap]').forEach(b => b.onclick = () => openSwapExerciseModal(Number(b.dataset.qSwap)));
  document.querySelectorAll('[data-open-plates]').forEach(b => b.onclick = () => openBarbellPlateModal(Number(b.dataset.openPlates)));
  document.querySelectorAll('[data-toggle-ss]').forEach(b => b.onclick = () => toggleSupersetWithNext(Number(b.dataset.toggleSs)));
  document.querySelectorAll('[data-apply-prog]').forEach(b => b.onclick = () => applyProgressionSuggestion(Number(b.dataset.applyProg)));
  document.querySelectorAll('[data-add-set]').forEach(b => b.onclick = () => addSetRow(Number(b.dataset.addSet)));
  document.querySelectorAll('[data-toggle-unit]').forEach(b => b.onclick = () => toggleExerciseRepUnit(Number(b.dataset.toggleUnit)));
  document.querySelectorAll('[data-ex-unit]').forEach(b => b.onclick = () => { const [q, u] = b.dataset.exUnit.split(':'); toggleExerciseWeightUnit(Number(q), u); });
  document.querySelectorAll('[data-variant-select]').forEach(sel => sel.onchange = () => switchQueueVariant(Number(sel.dataset.variantSelect), sel.value));
  document.querySelectorAll('[data-open-setup]').forEach(b => b.onclick = () => { const qIdx = Number(b.dataset.openSetup); openMachineSetupModal(qIdx, state.queue[qIdx]?.variantId || null, false); });
  document.querySelectorAll('[data-ex-cue]').forEach(inp => inp.onchange = () => { setExerciseNote(inp.dataset.exCue, inp.value); showToast('已更新動作備忘口訣', 'success'); });
  document.querySelectorAll('[data-set-del]').forEach(b => b.onclick = () => { const [q, s] = b.dataset.setDel.split(':').map(Number); removeSetRow(q, s); });
  document.querySelectorAll('[data-set-type]').forEach(b => b.onclick = () => { const [q, s] = b.dataset.setType.split(':').map(Number); toggleSetTypePicker(q, s); });
  document.querySelectorAll('[data-pick-set-type]').forEach(b => b.onclick = () => { const [q, s, t] = b.dataset.pickSetType.split(':'); setSetType(Number(q), Number(s), t); });
  document.querySelectorAll('[data-close-set-picker]').forEach(b => b.onclick = () => { state.openSetTypePicker = null; render(); });
  document.querySelectorAll('[data-set-done]').forEach(b => b.onclick = () => { const [q, s] = b.dataset.setDone.split(':').map(Number); toggleSetDone(q, s); });
  document.querySelectorAll('[data-set-weight]').forEach(inp => inp.onchange = () => { const [q, s] = inp.dataset.setWeight.split(':').map(Number); updateSetWeightCascade(q, s, inp.value, true); });
  document.querySelectorAll('[data-set-zone]').forEach(sel => sel.onchange = () => { const [q, s] = sel.dataset.setZone.split(':').map(Number); if (state.queue[q]?.sets?.[s]) { state.queue[q].sets[s].zone = Math.max(1, Math.min(5, Number(sel.value) || 2)); saveWorkoutDraft(); } });
  document.querySelectorAll('[data-set-reps]').forEach(inp => inp.onchange = () => { const [q, s] = inp.dataset.setReps.split(':').map(Number); if (state.queue[q]?.sets?.[s]) { state.queue[q].sets[s].reps = Math.max(1, Number(inp.value) || 1); saveWorkoutDraft(); syncQueueNumberInputs(q); } });
  document.querySelectorAll('[data-open-interval]').forEach(b => b.onclick = () => openIntervalTimerModal(b.dataset.openInterval || 'tabata'));
  document.querySelectorAll('[data-rest-preset]').forEach(b => b.onclick = () => startRestTimer(Number(b.dataset.restPreset)));
  document.querySelectorAll('[data-session-feel]').forEach(b => b.onclick = () => { state.sessionFeel = b.dataset.sessionFeel; render(); });
  document.querySelectorAll('[data-inspect]').forEach(b => b.onclick = () => openExerciseDetailModal(b.dataset.inspect));

  document.querySelectorAll('[data-q-role="toggle-all-collapse"]').forEach(b => b.onclick = () => {
    const allCollapsed = state.queue.every(q => q.collapsed);
    state.queue.forEach(q => { q.collapsed = !allCollapsed; });
    render();
  });
  document.querySelectorAll('[data-q-role="focus-current-ex"]').forEach(b => b.onclick = () => {
    const firstActive = state.queue.findIndex(q => {
      const ws = q.sets.filter(s => s.type !== 'W');
      return ws.length > 0 ? ws.some(s => !s.done) : q.sets.some(s => !s.done);
    });
    const targetIdx = firstActive >= 0 ? firstActive : (state.queue.length - 1);
    state.queue.forEach((q, i) => { q.collapsed = (i !== targetIdx); });
    render();
  });
  document.querySelectorAll('[data-q-role="close-mobile-drawer"]').forEach(b => b.onclick = closeModal);
  document.querySelectorAll('[data-q-role="queue-load-today"]').forEach(b => b.onclick = () => { closeModal(); loadTodaySplitWorkout(); });
  document.querySelectorAll('[data-q-role="auto-optimize-order"]').forEach(b => b.onclick = applyAutoOptimizeOrder);
  document.querySelectorAll('[data-q-role="session-date-input"]').forEach(el => el.onchange = () => { state.sessionDate = el.value || formatDateISO(new Date()); render(); });
  document.querySelectorAll('[data-q-role="reset-today-date"]').forEach(b => b.onclick = () => { state.sessionDate = formatDateISO(new Date()); render(); });
  document.querySelectorAll('[data-q-role="backfill-dur"]').forEach(el => el.oninput = () => { state.sessionDurationOverride = el.value; });
  document.querySelectorAll('[data-q-role="backfill-stretched"]').forEach(el => el.onchange = () => { state.sessionStretchedBackfill = el.checked; });
  document.querySelectorAll('[data-q-role="queue-open-hevy"]').forEach(b => b.onclick = () => { closeModal(); openHevyImportModal(); });
  document.querySelectorAll('[data-q-role="session-note"]').forEach(el => el.oninput = () => { state.sessionNote = el.value; });
  document.querySelectorAll('[data-step-weight]').forEach(b => b.onclick = (e) => {
    e.preventDefault();
    const [q, s, dir] = b.dataset.stepWeight.split(':').map(Number);
    const item = state.queue[q]; const st = item?.sets?.[s]; if (!st) return;
    const u = item.weightUnit || 'kg';
    const step = u === 'lbs' ? 5 : 2.5;
    const curDisp = Number(fmtWeight(st.weight, u)) || 0;
    const nextDisp = curDisp + dir * step;
    updateSetWeightCascade(q, s, String(nextDisp), true);
  });
  document.querySelectorAll('[data-step-reps]').forEach(b => b.onclick = (e) => {
    e.preventDefault();
    const [q, s, dir] = b.dataset.stepReps.split(':').map(Number);
    const st = state.queue[q]?.sets?.[s]; if (!st) return;
    st.reps = Math.max(1, (Number(st.reps) || 1) + dir);
    saveWorkoutDraft();
    syncQueueNumberInputs(q);
  });
  document.querySelectorAll('[data-q-role="save-custom-tpl"]').forEach(b => b.onclick = openSaveCustomTemplateModal);
  document.querySelectorAll('[data-q-role="clear-queue"]').forEach(b => b.onclick = abortActiveWorkout);
  document.querySelectorAll('[data-q-role="finish-workout"]').forEach(b => b.onclick = finishWorkout);
}

function abortActiveWorkout() {
  const doneSets = (state.queue || []).reduce((s, q) => s + (q.sets || []).filter(x => x.done).length, 0);
  const doAbort = () => {
    state.queue = [];
    state.openSetTypePicker = null;
    state.workoutStartTs = null;
    state.workoutElapsedSec = 0;
    state.sessionNote = '';
    state.sessionDate = formatDateISO(new Date());
    state.trainFocusMode = 'catalog';
    if (typeof stopRestTimer === 'function') stopRestTimer();
    if (typeof clearWorkoutDraft === 'function') clearWorkoutDraft();
    closeModal();
    showToast('已取消並清空本次課表');
    render();
  };
  if (doneSets === 0) {
    doAbort();
    return;
  }
  openModal(`
    <div class="bg-[var(--card)] border border-[#e11d48]/45 rounded-2xl max-w-sm w-full p-5 shadow-2xl fade-in space-y-4">
      <div class="text-base font-bold text-[#e11d48] flex items-center gap-2">${ic('alert', 'w-5 h-5')}放棄本次訓練？</div>
      <p class="text-xs text-[var(--muted-foreground)] leading-relaxed">你目前已勾選完成 <strong>${doneSets} 組</strong>，放棄將會清空目前清單與計時且不寫入歷史紀錄。</p>
      <div class="flex justify-end gap-2">
        <button id="abort-keep-btn" class="btn-ghost px-3.5 py-2 rounded-xl text-xs font-semibold">繼續訓練</button>
        <button id="abort-confirm-btn" class="px-4 py-2 rounded-xl text-white text-xs font-semibold" style="background:#e11d48">確認放棄</button>
      </div>
    </div>
  `);
  document.getElementById('abort-keep-btn').onclick = closeModal;
  document.getElementById('abort-confirm-btn').onclick = doAbort;
}

function renderHeaderGymSelector() {
  const wrap = document.getElementById('hdr-gym-wrap');
  if (!wrap) return;
  const gyms = getAllGyms();
  const gymKey = `${state.activeGym || ''}|${gyms.length}`;
  if (wrap.dataset.gymKey === gymKey) return;
  wrap.dataset.gymKey = gymKey;
  const isAct = Boolean(state.activeGym);
  const activeLabel = isAct ? (getGymPreset(state.activeGym)?.shortName || state.activeGym) : '分店：全部';
  wrap.innerHTML = `
    <div class="relative flex items-center justify-between gap-1.5 h-9 px-2.5 rounded-xl border transition-colors min-w-0 w-full overflow-hidden cursor-pointer ${isAct ? 'border-[#059669]/60 text-[#059669]' : 'btn-ghost'}" style="${isAct ? 'background:color-mix(in srgb, #059669 10%, var(--card))' : ''}" title="切換目前所在分店，全站自動依分店器械推薦與篩選">
      <span class="flex items-center gap-1.5 min-w-0">
        <span class="shrink-0 ${isAct ? 'text-[#059669]' : 'text-[var(--muted-foreground)]'}">${ic('building', 'w-3.5 h-3.5')}</span>
        <span class="font-bold text-xs truncate">${escapeHtml(activeLabel)}</span>
      </span>
      <span class="shrink-0 ${isAct ? 'text-[#059669]' : 'text-[var(--muted-foreground)]'}">${ic('chevDown', 'w-3.5 h-3.5')}</span>
      <select id="hdr-active-gym-select" data-gym-count="${gyms.length}" aria-label="切換訓練分店" class="absolute inset-0 w-full h-full opacity-0 cursor-pointer">
        <option value="" ${!isAct ? 'selected' : ''} style="color:#0f172a; background:#ffffff">分店：全部</option>
        ${gyms.map(g => {
          const preset = getGymPreset(g);
          const label = preset ? preset.shortName : g;
          return `<option value="${escapeHtml(g)}" ${state.activeGym === g ? 'selected' : ''} style="color:#0f172a; background:#ffffff">${escapeHtml(label)}</option>`;
        }).join('')}
      </select>
    </div>
  `;
  const sel = document.getElementById('hdr-active-gym-select');
  if (sel) sel.onchange = () => applyActiveGym(sel.value);
}

function renderThemeDropdown() {
  const wrap = document.getElementById('hdr-theme-wrap');
  if (!wrap) return;
  const cur = THEME_MAP[state.theme] || THEMES[0];
  wrap.innerHTML = `
    <button id="hdr-theme-btn" title="切換介面風格（目前：${cur.name}）" aria-label="切換介面風格" class="btn-ghost h-9 px-2.5 rounded-xl flex items-center gap-1.5 text-xs font-semibold">
      <span class="w-3.5 h-3.5 rounded-full border border-black/20 shrink-0" style="background:linear-gradient(135deg, ${cur.preview[0]} 45%, ${cur.preview[2]} 55%)"></span>
      ${ic('palette', 'w-4 h-4')}
    </button>
    <div id="hdr-theme-menu" class="hidden absolute right-0 mt-2 w-48 p-1.5 rounded-2xl surface-card shadow-xl z-50 space-y-1 fade-in">
      ${THEMES.map(th => {
        const act = th.id === state.theme;
        return `
          <button data-pick-theme="${th.id}" class="w-full px-2.5 py-2 rounded-xl flex items-center justify-between gap-2 text-xs font-semibold transition-colors ${act ? 'text-white' : 'hover:bg-[var(--secondary)]'}" style="${act ? `background:${th.accent}` : ''}">
            <span class="flex items-center gap-2">
              <span class="w-4 h-4 rounded-full border border-white/40 shrink-0" style="background:linear-gradient(135deg, ${th.preview[0]} 45%, ${th.preview[2]} 55%)"></span>
              <span>${th.name}</span>
            </span>
            ${act ? ic('check', 'w-3.5 h-3.5') : ''}
          </button>`;
      }).join('')}
    </div>
  `;
  const btn = document.getElementById('hdr-theme-btn');
  const menu = document.getElementById('hdr-theme-menu');
  if (btn && menu) {
    btn.onclick = (e) => { e.stopPropagation(); menu.classList.toggle('hidden'); };
    menu.querySelectorAll('[data-pick-theme]').forEach(opt => {
      opt.onclick = (e) => {
        e.stopPropagation();
        state.theme = applyTheme(opt.dataset.pickTheme);
        savePersisted();
        menu.classList.add('hidden');
        showToast(`已切換風格：${THEME_MAP[state.theme].name}`, 'success');
        render();
      };
    });
  }
}

if (typeof document !== 'undefined' && !window.__flGlobalNavBound) {
  window.__flGlobalNavBound = true;
  document.addEventListener('click', (e) => {
    const t = e.target;
    if (!t || typeof t.closest !== 'function') return;

    // Close theme menu when clicking outside
    const m = document.getElementById('hdr-theme-menu');
    if (m && !m.classList.contains('hidden') && !t.closest('#hdr-theme-wrap')) {
      m.classList.add('hidden');
    }

    // 1. Mobile Gear / Studio toggle (smart toggle back to prevTab when already on studio)
    if (t.closest('#hdr-studio-btn')) {
      if (m) m.classList.add('hidden');
      closeModal();
      if (state.tab === 'studio') {
        state.tab = (state.prevTab && state.prevTab !== 'studio') ? state.prevTab : 'train';
      } else {
        state.prevTab = state.tab || 'train';
        state.tab = 'studio';
      }
      state._resetScroll = true;
      render();
      return;
    }

    // 2. Studio subtabs (場館 / 自訂 / 風格與同步)
    const stSub = t.closest('[data-studio-sub]');
    if (stSub) {
      state.studioSubTab = stSub.dataset.studioSub;
      render();
      return;
    }

    // 3. Mobile bottom nav & Desktop top nav
    const mobTab = t.closest('[data-mob-tab]');
    if (mobTab) {
      const next = mobTab.dataset.mobTab;
      if (next && next !== 'studio') state.prevTab = next;
      state.tab = next;
      state._resetScroll = true;
      render();
      return;
    }
    const navBtn = t.closest('.nav-btn[data-tab]');
    if (navBtn) {
      const next = navBtn.dataset.tab;
      if (next && next !== 'studio') state.prevTab = next;
      state.tab = next;
      state._resetScroll = true;
      render();
      return;
    }

    // 4. All page subtab switchers (Plan / Coach / Summary / Stretch)
    const planSub = t.closest('[data-plan-subtab]');
    if (planSub) { state.planSubTab = planSub.dataset.planSubtab; render(); return; }
    const coachSub = t.closest('[data-coach-subtab]');
    if (coachSub) { state.coachSubTab = coachSub.dataset.coachSubtab; render(); return; }
    const sumSub = t.closest('[data-sum-subtab]');
    if (sumSub) { state.summarySubTab = sumSub.dataset.sumSubtab; render(); return; }
    const stretchSub = t.closest('[data-st-tab]');
    if (stretchSub) { state.stretchSubTab = stretchSub.dataset.stTab; state.stretchShowAll = false; render(); return; }

    // 5. Global Health & Warmup modals
    if (t.closest('[data-open-health]')) { openHealthImportModal(); return; }
    if (t.closest('[data-open-warmup]')) { openDynamicWarmupModal(); return; }
  });
}

function captureScrollState() {
  return {
    y: window.scrollY || document.documentElement.scrollTop || 0,
    panels: [...document.querySelectorAll('[data-keep-scroll]')].map(el => el.scrollTop)
  };
}
function restoreScrollState(snap) {
  if (!snap) return;
  const token = (state._scrollToken || 0) + 1;
  state._scrollToken = token;
  const drop = () => { if (state._scrollToken === token) state._scrollToken = 0; };
  window.addEventListener('touchstart', drop, { once: true, passive: true });
  window.addEventListener('wheel', drop, { once: true, passive: true });
  const apply = () => {
    if (state._scrollToken !== token) return;
    const y = window.scrollY || document.documentElement.scrollTop || 0;
    if (Math.abs(y - snap.y) > 1) window.scrollTo(0, snap.y);
    document.querySelectorAll('[data-keep-scroll]').forEach((el, i) => {
      if (typeof snap.panels[i] === 'number' && el.scrollTop !== snap.panels[i]) el.scrollTop = snap.panels[i];
    });
  };
  apply();
  requestAnimationFrame(apply);
  setTimeout(apply, 0);
  setTimeout(apply, 60);
  setTimeout(apply, 180);
}
function render() {
  const resetScroll = Boolean(state._resetScroll);
  state._resetScroll = false;
  const scrollSnap = resetScroll ? null : captureScrollState();
  let focusRestoreSel = null;
  if (typeof document !== 'undefined' && document.activeElement) {
    const ae = document.activeElement;
    if (ae.dataset?.setWeight) focusRestoreSel = `[data-set-weight="${ae.dataset.setWeight}"]`;
    else if (ae.dataset?.setReps) focusRestoreSel = `[data-set-reps="${ae.dataset.setReps}"]`;
  }

  applyTheme(state.theme);
  saveWorkoutDraft();

  const tabIcons = { train: 'dumbbell', plan: 'calendarCheck', stretch: 'stretch', coach: 'target', summary: 'barChart', studio: 'settings' };
  const tabLabels = { train: '訓練', plan: '排程', stretch: '拉筋', coach: '分析', summary: '總覽', studio: '場館' };
  document.querySelectorAll('.nav-btn').forEach(btn => {
    const t = btn.dataset.tab, active = t === state.tab, col = TAB_COLORS[t] || 'var(--accent)';
    btn.className = `nav-btn px-3 py-1.5 rounded-xl text-xs sm:text-sm font-semibold whitespace-nowrap transition-all flex items-center gap-1.5 ${active ? 'text-white shadow-sm' : 'text-[var(--muted-foreground)] hover:text-[var(--foreground)] hover:bg-[var(--secondary)]'}`;
    btn.style.background = active ? col : '';
    if (!btn.dataset.init) {
      btn.innerHTML = ic(tabIcons[t], 'w-3.5 h-3.5') + tabLabels[t];
      btn.dataset.init = '1';
    }
  });

  renderHeaderGymSelector();
  renderThemeDropdown();

  const unitBtn = document.getElementById('hdr-unit-btn');
  if (unitBtn) {
    unitBtn.textContent = state.volumeUnit;
    unitBtn.onclick = () => {
      state.volumeUnit = state.volumeUnit === 'kg' ? 'lbs' : 'kg';
      savePersisted();
      showToast(`統計與體重單位已切換為 ${state.volumeUnit.toUpperCase()}`);
      render();
    };
  }

  const studioBtn = document.getElementById('hdr-studio-btn');
  if (studioBtn) {
    const isStudio = state.tab === 'studio';
    studioBtn.className = `lg:hidden h-9 px-2.5 rounded-xl text-xs font-semibold flex items-center justify-center gap-1.5 transition-all ${isStudio ? 'text-white shadow-sm' : 'btn-ghost'}`;
    studioBtn.style.background = isStudio ? 'var(--accent)' : '';
    if (!studioBtn.firstElementChild) {
      studioBtn.innerHTML = ic('settings', 'w-4 h-4');
    }
  }

  updateRestTimerUI();

  const main = document.getElementById('main-content');
  if (state.tab === 'train') main.innerHTML = renderTrainTab();
  else if (state.tab === 'plan') main.innerHTML = renderPlanTab();
  else if (state.tab === 'stretch') main.innerHTML = renderStretchTab();
  else if (state.tab === 'coach') main.innerHTML = renderCoachTab();
  else if (state.tab === 'summary') main.innerHTML = renderSummaryTab();
  else if (state.tab === 'studio') main.innerHTML = renderStudioTab();

  if (state.mobileSheetOpen) {
    const ms = document.getElementById('mobile-sheet-container');
    if (ms) { ms.innerHTML = renderQueuePanelHTML(true); }
  }

  renderMobileBottomNav();
  renderMobileQueueBar();
  bindTabEvents();
  if (state.mobileSheetOpen && state.tab !== 'train') bindQueueEvents();

  if (focusRestoreSel) {
    const target = (state.mobileSheetOpen ? document.querySelector('#mobile-sheet-container ' + focusRestoreSel) : null) || document.querySelector(focusRestoreSel);
    if (target) target.focus({ preventScroll: true });
  }
  if (resetScroll) {
    state._scrollToken = 0;
    window.scrollTo(0, 0);
  } else {
    restoreScrollState(scrollSnap);
  }
}

function downloadJSONBackup() {
  markBackupCompleted();
  const blob = new Blob([JSON.stringify({
    v: 8, theme: state.theme,
    trainingGoal: state.trainingGoal || 'hypertrophy',
    customGoal: state.customGoal || { ...DEFAULT_CUSTOM_GOAL },
    hrProfile: state.hrProfile || { age: 30, restHR: 60 },
    volumeUnit: state.volumeUnit || 'kg',
    history: state.history, stretchLogs: state.stretchLogs, favorites: state.favorites,
    bodyweightLogs: state.bodyweightLogs, healthLogs: state.healthLogs || [], exerciseNotes: state.exerciseNotes, weeklySplit: state.weeklySplit,
    machineProfiles: state.machineProfiles, exerciseUnits: state.exerciseUnits, lastVariantByEx: state.lastVariantByEx || {},
    customExercises: state.customExercises, customTemplates: state.customTemplates || [], activeGym: state.activeGym,
    mesocycle: state.mesocycle, injuryShields: state.injuryShields, repRanges: state.repRanges,
    lastBackupAt: state.lastBackupAt || 0, lastBackupCount: state.lastBackupCount || 0
  }, null, 2)], { type: 'application/json' });
  const u = URL.createObjectURL(blob); const a = document.createElement('a');
  a.href = u; a.download = `fitlogic_pro_backup_${formatDateISO(new Date())}.json`; a.click(); URL.revokeObjectURL(u);
  showToast('已匯出完整 JSON 備份檔', 'success');
  render();
}

function bindTabEvents() {
  if (state.tab === 'train') {
    const loadSp = document.getElementById('hero-load-split'); if (loadSp) loadSp.onclick = loadTodaySplitWorkout;
    const abortBtn = document.getElementById('hero-abort-workout'); if (abortBtn) abortBtn.onclick = abortActiveWorkout;
    const heroDrawer = document.getElementById('hero-open-drawer'); if (heroDrawer) heroDrawer.onclick = openMobileQueueSheet;
    const toggleGymOnly = document.getElementById('toggle-gym-only-filter');
    if (toggleGymOnly) toggleGymOnly.onclick = () => { state.gymOnlyFilter = !state.gymOnlyFilter; render(); };
    const goPlan = () => { state.tab = 'plan'; state._resetScroll = true; render(); };
    const editSp = document.getElementById('hero-edit-split'); if (editSp) editSp.onclick = goPlan;
    const fDel = document.getElementById('focus-go-plan-deload'); if (fDel) fDel.onclick = goPlan;
    const fInj = document.getElementById('focus-go-plan-inj'); if (fInj) fInj.onclick = goPlan;
    document.querySelectorAll('[data-train-focus]').forEach(b => b.onclick = () => { state.trainFocusMode = b.dataset.trainFocus; render(); });
    const toggleGoalsBtn = document.getElementById('hero-toggle-goals');
    if (toggleGoalsBtn) toggleGoalsBtn.onclick = () => { state.goalDrawerOpen = !state.goalDrawerOpen; render(); };
    document.querySelectorAll('[data-set-goal]').forEach(b => b.onclick = () => {
      const gid = b.dataset.setGoal;
      state.goalDrawerOpen = false;
      if (gid === 'custom') {
        openCustomGoalModal();
        return;
      }
      setTrainingGoal(gid);
      const gm = getActiveGoalMeta(state.trainingGoal);
      showToast(`已切換目標：${gm.name}（${gm.desc}）`, 'success');
      render();
    });
    const editCg = document.getElementById('hero-edit-custom-goal');
    if (editCg) editCg.onclick = openCustomGoalModal;
    const trainIv = document.getElementById('train-open-interval'); if (trainIv) trainIv.onclick = () => openIntervalTimerModal('tabata');
    const eqSel = document.getElementById('equip-select');
    if (eqSel) eqSel.onchange = () => { state.filterEquip = eqSel.value; state.searchQuery = ''; state.conceptFilter = 'all'; state.trainShowLimit = 10; render(); };
    document.querySelectorAll('.muscle-btn').forEach(b => b.onclick = () => { state.filterMuscle = b.dataset.muscle; state.searchQuery = ''; state.conceptFilter = 'all'; state.trainShowLimit = 10; render(); });
    document.querySelectorAll('[data-concept-filter]').forEach(b => b.onclick = () => { state.conceptFilter = b.dataset.conceptFilter; render(); });
    const favOnly = document.getElementById('toggle-fav-only'); if (favOnly) favOnly.onclick = () => { state.onlyFavorites = !state.onlyFavorites; render(); };
    const searchEl = document.getElementById('ex-search');
    if (searchEl) {
      let isComposing = false;
      searchEl.addEventListener('compositionstart', () => { isComposing = true; });
      searchEl.addEventListener('compositionend', (e) => {
        isComposing = false;
        state.searchQuery = e.target.value;
        updateTrainCatalogResultsOnly();
      });
      searchEl.addEventListener('input', (e) => {
        state.searchQuery = e.target.value;
        if (isComposing || e.isComposing) return;
        updateTrainCatalogResultsOnly();
      });
    }
    const clrAnc = document.getElementById('clear-anchor-btn'); if (clrAnc) clrAnc.onclick = () => { state.selectedAnchorId = null; state.conceptFilter = 'all'; render(); };
    const resetAllFilters = () => { state.filterEquip = 'all'; state.filterMuscle = 'all'; state.searchQuery = ''; state.onlyFavorites = false; state.conceptFilter = 'all'; state.trainShowLimit = 10; render(); };
    const qRst = document.getElementById('quick-clear-filters'); if (qRst) qRst.onclick = resetAllFilters;
    document.querySelectorAll('[data-add]').forEach(b => b.onclick = () => addToQueue(b.dataset.add));
    document.querySelectorAll('[data-fav]').forEach(b => b.onclick = () => toggleFavorite(b.dataset.fav));
    bindTrainCatalogResultEvents();
    bindQueueEvents();
  }

  if (state.tab === 'plan') {
    const planIv = document.getElementById('plan-open-interval'); if (planIv) planIv.onclick = () => openIntervalTimerModal('tabata');
    document.querySelectorAll('[data-open-interval]').forEach(b => b.onclick = () => openIntervalTimerModal(b.dataset.openInterval || 'tabata'));
    document.querySelectorAll('[data-plan-tpl-cat]').forEach(b => b.onclick = () => { state.planTplCat = b.dataset.planTplCat; state.planShowAllTpls = false; render(); });
    document.querySelectorAll('[data-smart-today-pick]').forEach(b => b.onclick = () => {
      state.smartPickTodayId = b.dataset.smartTodayPick;
      render();
    });
    document.querySelectorAll('[data-smart-load-today]').forEach(b => b.onclick = () => {
      state.tab = 'train'; state.trainFocusMode = 'queue';
      loadTemplate(b.dataset.smartLoadToday);
    });
    const loadTd = document.getElementById('plan-load-today');
    if (loadTd) loadTd.onclick = () => {
      const today = getTodaySplitInfo();
      if (today.dayCode === 'rest') { state.tab = 'stretch'; render(); return; }
      state.tab = 'train'; state.trainFocusMode = 'queue';
      loadTodaySplitWorkout();
    };
    document.querySelectorAll('[data-split-preset]').forEach(b => b.onclick = () => {
      const p = WEEKLY_SPLIT_PRESETS.find(x => x.id === b.dataset.splitPreset);
      if (p) { state.weeklySplit = { presetId: p.id, days: [...p.days] }; savePersisted(); showToast(`已套用「${p.name}」週排程`, 'success'); render(); }
    });
    document.querySelectorAll('[data-split-day]').forEach(sel => sel.onchange = () => {
      const idx = Number(sel.dataset.splitDay);
      if (!state.weeklySplit || !Array.isArray(state.weeklySplit.days)) state.weeklySplit = getDefaultWeeklySplit();
      state.weeklySplit.days[idx] = sel.value;
      state.weeklySplit.presetId = 'custom';
      savePersisted(); showToast(`已更新${WEEKDAY_LABELS[idx]}排程`, 'success'); render();
    });
    const mesoLen = document.getElementById('meso-len-select');
    if (mesoLen) mesoLen.onchange = () => { state.mesocycle.totalWeeks = Number(mesoLen.value); state.mesocycle.currentWeek = Math.min(state.mesocycle.currentWeek, state.mesocycle.totalWeeks); savePersisted(); render(); };
    document.querySelectorAll('[data-meso-week]').forEach(b => b.onclick = () => { state.mesocycle.currentWeek = Number(b.dataset.mesoWeek); state.mesocycle.forceDeload = false; savePersisted(); render(); });
    const delBtn = document.getElementById('meso-deload-toggle');
    if (delBtn) delBtn.onclick = () => { state.mesocycle.forceDeload = !state.mesocycle.forceDeload; savePersisted(); showToast(state.mesocycle.forceDeload ? '已提前啟動減量週模式' : '已取消強制減量週', 'success'); render(); };
    const nextWk = document.getElementById('meso-next-week');
    if (nextWk) nextWk.onclick = () => {
      state.mesocycle.forceDeload = false;
      state.mesocycle.currentWeek = state.mesocycle.currentWeek >= state.mesocycle.totalWeeks ? 1 : state.mesocycle.currentWeek + 1;
      savePersisted(); showToast(`週期進度已更新為第 ${state.mesocycle.currentWeek}/${state.mesocycle.totalWeeks} 週`, 'success'); render();
    };
    document.querySelectorAll('[data-injury-toggle]').forEach(b => b.onclick = () => toggleInjuryShield(b.dataset.injuryToggle));
    const goRehab = document.getElementById('plan-go-rehab');
    if (goRehab) goRehab.onclick = () => { state.tab = 'stretch'; state._resetScroll = true; render(); };
    const clrInj = document.getElementById('plan-clear-injuries');
    if (clrInj) clrInj.onclick = () => { state.injuryShields = []; savePersisted(); showToast('已解除全部傷痛保護'); render(); };
    document.querySelectorAll('[data-plan-select-day]').forEach(b => b.onclick = () => {
      const idx = Number(b.dataset.planSelectDay);
      if (state.planDayDrawerOpen && state.selectedPlanDayIdx === idx) { state.planDayDrawerOpen = false; }
      else { state.selectedPlanDayIdx = idx; state.planDayDrawerOpen = true; }
      render();
    });
    const smartRebal = document.getElementById('plan-smart-rebalance');
    if (smartRebal) smartRebal.onclick = () => {
      applySmartWeekSchedule();
      showToast('已依本週實練紀錄智慧重排剩餘行程！', 'success');
      render();
    };
    document.querySelectorAll('[data-plan-subtab]').forEach(b => b.onclick = () => {
      state.planSubTab = b.dataset.planSubtab;
      render();
    });
    document.querySelectorAll('[data-plan-quick-backfill]').forEach(b => b.onclick = () => {
      openQuickBackfillModal(b.dataset.planQuickBackfill);
    });
    const toggleTpls = document.getElementById('plan-toggle-all-tpls');
    if (toggleTpls) toggleTpls.onclick = () => { state.planShowAllTpls = !state.planShowAllTpls; render(); };
    document.querySelectorAll('[data-load-custom-tpl]').forEach(b => b.onclick = () => {
      const ct = (state.customTemplates || []).find(t => t.id === b.dataset.loadCustomTpl);
      if (!ct) return;
      state.queue = (ct.ids || []).map(id => EX_MAP[id]).filter(Boolean).map(ex => createQueueEntry(ex));
      state.sessionDate = formatDateISO(new Date()); state.workoutStartTs = Date.now();
      state.tab = 'train'; state.trainFocusMode = 'queue';
      showToast(`已載入我的課表「${ct.name}」`, 'success'); render();
    });
    document.querySelectorAll('[data-del-custom-tpl]').forEach(b => b.onclick = () => {
      deleteCustomTemplate(b.dataset.delCustomTpl);
      showToast('已刪除常用課表'); render();
    });
    document.querySelectorAll('[data-del-log]').forEach(b => b.onclick = () => {
      state.history = state.history.filter(h => h.id !== b.dataset.delLog);
      savePersisted(); showToast('已刪除此筆訓練紀錄'); render();
    });
    document.querySelectorAll('[data-plan-load-tpl]').forEach(b => b.onclick = () => { state.tab = 'train'; state.trainFocusMode = 'queue'; loadTemplate(b.dataset.planLoadTpl); });
  }

  if (state.tab === 'stretch') {
    document.querySelectorAll('[data-st-tab]').forEach(b => b.onclick = () => { state.stretchSubTab = b.dataset.stTab; state.stretchShowAll = false; render(); });
    document.querySelectorAll('[data-st-dur]').forEach(b => b.onclick = () => { state.stretchDuration = b.dataset.stDur; state.stretchShowAll = false; render(); });
    document.querySelectorAll('[data-st-focus]').forEach(b => b.onclick = () => { state.stretchFocus = b.dataset.stFocus; state.stretchShowAll = false; render(); });
    document.querySelectorAll('[data-st-part]').forEach(b => b.onclick = () => { state.stretchPart = b.dataset.stPart; state.stretchShowAll = false; render(); });
    const stAll = document.getElementById('stretch-toggle-all');
    if (stAll) stAll.onclick = () => { state.stretchShowAll = !state.stretchShowAll; render(); };
    document.querySelectorAll('[data-plan-preview]').forEach(b => b.onclick = () => openPlanPreviewModal(b.dataset.planPreview));
    document.querySelectorAll('[data-plan-start]').forEach(b => b.onclick = () => { const p = STRETCH_PLANS.find(x => x.id === b.dataset.planStart); if (p) openGuidedStretchPlayer(p); });
    document.querySelectorAll('[data-st-detail]').forEach(b => b.onclick = () => openStretchDetailModal(b.dataset.stDetail));
    const rehabBtn = document.getElementById('start-rehab-player');
    if (rehabBtn) rehabBtn.onclick = () => {
      const list = getActiveRehabStretches();
      if (!list.length) return;
      const steps = list.map(st => ({ id: st.id, sec: st.sides ? st.duration * 2 : st.duration }));
      const mins = Math.max(1, Math.round(steps.reduce((a, b) => a + b.sec, 0) / 60));
      openGuidedStretchPlayer({ title: '傷痛保護專屬復健伸展', minutes: mins, steps });
    };
  }

  if (state.tab === 'coach') {
    document.querySelectorAll('[data-coach-subtab]').forEach(b => b.onclick = () => { state.coachSubTab = b.dataset.coachSubtab; render(); });
    const hmBox = document.getElementById('recovery-heatmap-box');
    if (hmBox) hmBox.querySelectorAll('[data-zone]').forEach(el => el.onclick = () => {
      const z = el.getAttribute('data-zone');
      state.focusedRecoveryZone = state.focusedRecoveryZone === z ? null : z;
      render();
    });
    const hrSave = document.getElementById('hr-save-btn');
    if (hrSave) hrSave.onclick = () => {
      const a = document.getElementById('hr-age-input')?.value;
      const r = document.getElementById('hr-rest-input')?.value;
      const calc = updateHRProfile(a, r);
      showToast(`已更新個人心率區間（最大心率 ${calc.maxHR} bpm · Zone 2: ${calc.zones[1].minBpm}–${calc.zones[1].maxBpm} bpm）`, 'success');
      render();
    };
    const bwBtn = document.getElementById('coach-bw-save');
    if (bwBtn) bwBtn.onclick = () => {
      const v = document.getElementById('coach-bw-input')?.value;
      const bf = document.getElementById('coach-bf-input')?.value;
      const waist = document.getElementById('coach-waist-input')?.value;
      const targetDate = bwBtn.dataset.editDate || formatDateISO(new Date());
      if (addBodyweightLog(v, state.volumeUnit, targetDate, { bodyFatPct: bf, waistCm: waist })) {
        delete bwBtn.dataset.editDate;
        showToast(`已記錄 ${targetDate} 體態數據（${v} ${state.volumeUnit}${bf ? ` · 體脂 ${bf}%` : ''}${waist ? ` · 腰圍 ${waist}cm` : ''}）`, 'success');
        render();
      } else showToast('請輸入有效體重數值', 'error');
    };
    document.querySelectorAll('[data-bw-del]').forEach(b => b.onclick = () => {
      const d = b.dataset.bwDel;
      if (deleteBodyweightLog(d)) { showToast(`已刪除 ${d} 體態紀錄`); render(); }
    });
    document.querySelectorAll('[data-bw-edit]').forEach(b => b.onclick = () => {
      const d = b.dataset.bwEdit;
      const rec = (state.bodyweightLogs || []).find(x => x.date === d);
      if (!rec) return;
      const bwIn = document.getElementById('coach-bw-input');
      const bfIn = document.getElementById('coach-bf-input');
      const wIn = document.getElementById('coach-waist-input');
      const saveB = document.getElementById('coach-bw-save');
      if (bwIn) bwIn.value = fmtWeight(rec.weightKg, state.volumeUnit);
      if (bfIn) bfIn.value = typeof rec.bodyFatPct === 'number' ? rec.bodyFatPct : '';
      if (wIn) wIn.value = typeof rec.waistCm === 'number' ? rec.waistCm : '';
      if (saveB) { saveB.dataset.editDate = d; saveB.textContent = '更新'; }
      showToast(`已帶入 ${d} 體態數據，修改後點擊「更新」`);
    });
    document.querySelectorAll('[data-radar-axis]').forEach(el => el.onclick = () => {
      const axis = el.getAttribute('data-radar-axis');
      if (axis === 'mobility') { openDynamicWarmupModal(); return; }
      if (axis === 'cardio') { state.filterMuscle = 'cardio'; state.filterEquip = 'all'; state.tab = 'train'; showToast('已切至心肺有氧動作庫，立即安排 Zone 2 或 HIIT', 'success'); render(); return; }
      if (axis === 'power') { setTrainingGoal('power'); state.filterMuscle = 'power'; state.filterEquip = 'all'; state.tab = 'train'; showToast('已切至爆發力模式與動作庫', 'success'); render(); return; }
      if (['strength', 'hypertrophy', 'endurance'].includes(axis)) {
        setTrainingGoal(axis);
        state.tab = 'plan';
        showToast(`已切至「${GOAL_MAP[axis]?.name || axis}」模式並前往排程挑選課表`, 'success');
        render();
      }
    });
    document.querySelectorAll('[data-pr-inspect]').forEach(b => b.onclick = () => openExerciseDetailModal(b.dataset.prInspect));
    const chartSel = document.getElementById('coach-chart-select');
    if (chartSel) chartSel.onchange = () => { state.coachChartKey = chartSel.value; render(); };
    const mesoLen = document.getElementById('meso-len-select');
    if (mesoLen) mesoLen.onchange = () => { state.mesocycle.totalWeeks = Number(mesoLen.value); state.mesocycle.currentWeek = Math.min(state.mesocycle.currentWeek, state.mesocycle.totalWeeks); savePersisted(); render(); };
    document.querySelectorAll('[data-meso-week]').forEach(b => b.onclick = () => { state.mesocycle.currentWeek = Number(b.dataset.mesoWeek); state.mesocycle.forceDeload = false; savePersisted(); render(); });
    const delBtn = document.getElementById('meso-deload-toggle');
    if (delBtn) delBtn.onclick = () => { state.mesocycle.forceDeload = !state.mesocycle.forceDeload; savePersisted(); showToast(state.mesocycle.forceDeload ? '已提前啟動減量週模式' : '已取消強制減量週', 'success'); render(); };
    const nextWk = document.getElementById('meso-next-week');
    if (nextWk) nextWk.onclick = () => {
      state.mesocycle.forceDeload = false;
      state.mesocycle.currentWeek = state.mesocycle.currentWeek >= state.mesocycle.totalWeeks ? 1 : state.mesocycle.currentWeek + 1;
      savePersisted(); showToast(`週期進度已更新為第 ${state.mesocycle.currentWeek}/${state.mesocycle.totalWeeks} 週`, 'success'); render();
    };
  }

  if (state.tab === 'summary') {
    document.querySelectorAll('[data-sum-subtab]').forEach(b => b.onclick = () => { state.summarySubTab = b.dataset.sumSubtab; render(); });
    document.querySelectorAll('[data-sum-goto-coach]').forEach(b => b.onclick = () => {
      state.coachSubTab = b.dataset.sumGotoCoach;
      state.tab = 'coach';
      state._resetScroll = true;
      render();
    });
    const moreLogsBtn = document.getElementById('sum-load-more');
    if (moreLogsBtn) moreLogsBtn.onclick = () => { state.summaryLogLimit = (state.summaryLogLimit || 10) + 10; render(); };
    const bkJson = document.getElementById('backup-banner-json'); if (bkJson) bkJson.onclick = downloadJSONBackup;
    const bkSync = document.getElementById('backup-banner-sync');
    if (bkSync) bkSync.onclick = () => {
      const code = exportSyncCode();
      navigator.clipboard?.writeText(code).then(() => { showToast('已複製跨裝置同步碼並更新備份狀態', 'success'); render(); }).catch(() => { showToast('已產生同步碼，請前往場館分頁複製', 'success'); render(); });
    };
    document.querySelectorAll('[data-sum-period]').forEach(b => b.onclick = () => { state.summaryPeriod = b.dataset.sumPeriod; state.summaryOffset = 0; state.summaryLogLimit = 10; render(); });
    const prev = document.getElementById('sum-prev'); if (prev) prev.onclick = () => { state.summaryOffset--; render(); };
    const next = document.getElementById('sum-next'); if (next) next.onclick = () => { if (state.summaryOffset < 0) { state.summaryOffset++; render(); } };
    const bfBtn = document.getElementById('sum-backfill-btn'); if (bfBtn) bfBtn.onclick = () => openQuickBackfillModal(formatDateISO(new Date()));
    const hvBtn = document.getElementById('sum-hevy-btn'); if (hvBtn) hvBtn.onclick = openHevyImportModal;
    const clrDataBtn = document.getElementById('sum-clear-data-btn');
    if (clrDataBtn) clrDataBtn.onclick = () => {
      const hevyCnt = state.history.filter(h => h.source === 'hevy').length;
      const totalCnt = state.history.length;
      const healthCnt = (state.healthLogs || []).length;
      openModal(`
        <div class="bg-[var(--card)] border border-[#e11d48]/45 rounded-2xl max-w-md w-full p-5 shadow-2xl fade-in space-y-4">
          <div class="flex items-start justify-between gap-2">
            <div>
              <div class="text-xs font-bold uppercase tracking-wider text-[#e11d48]">DATA MANAGEMENT</div>
              <h2 class="text-base font-bold mt-0.5">選擇要刪除的數據範圍</h2>
            </div>
            <button id="delm-close" class="p-1 rounded-lg hover:bg-[var(--secondary)] text-[var(--muted-foreground)]">${ic('x', 'w-4 h-4')}</button>
          </div>
          <div class="space-y-2.5 text-xs">
            <button id="delm-hevy" class="w-full p-3 rounded-xl border border-[var(--border)] bg-[var(--background)] hover:border-[#0284c7] text-left flex items-center justify-between gap-2 ${hevyCnt === 0 ? 'opacity-45 pointer-events-none' : ''}">
              <div>
                <div class="font-bold text-sm">只刪除 Hevy 匯入紀錄</div>
                <div class="text-[var(--muted-foreground)] mt-0.5">保留手動訓練、體重與場館器械設定</div>
              </div>
              <span class="px-2 py-0.5 rounded font-mono font-bold bg-[#0284c7]/15 text-[#0284c7] shrink-0">${hevyCnt} 筆</span>
            </button>
            <button id="delm-health" class="w-full p-3 rounded-xl border border-[var(--border)] bg-[var(--background)] hover:border-[#e11d48] text-left flex items-center justify-between gap-2 ${healthCnt === 0 ? 'opacity-45 pointer-events-none' : ''}">
              <div>
                <div class="font-bold text-sm text-[#e11d48]">只清空 iOS 健康 / Garmin 同步紀錄</div>
                <div class="text-[var(--muted-foreground)] mt-0.5">清除步數、血壓與心率同步資料，保留訓練與體重</div>
              </div>
              <span class="px-2 py-0.5 rounded font-mono font-bold bg-[#e11d48]/15 text-[#e11d48] shrink-0">${healthCnt} 天</span>
            </button>
            <button id="delm-workouts" class="w-full p-3 rounded-xl border border-[var(--border)] bg-[var(--background)] hover:border-[#f59e0b] text-left flex items-center justify-between gap-2 ${totalCnt === 0 && state.stretchLogs.length === 0 ? 'opacity-45 pointer-events-none' : ''}">
              <div>
                <div class="font-bold text-sm text-[#d97706]">清空全部訓練與暖身拉筋紀錄</div>
                <div class="text-[var(--muted-foreground)] mt-0.5">保留體態紀錄、場館器械設定與自訂動作</div>
              </div>
              <span class="px-2 py-0.5 rounded font-mono font-bold bg-[#f59e0b]/15 text-[#d97706] shrink-0">${totalCnt} 筆</span>
            </button>
            <button id="delm-all" class="w-full p-3 rounded-xl border border-[#e11d48]/45 text-left flex items-center justify-between gap-2 hover:bg-[#e11d48]/10" style="background:color-mix(in srgb, #e11d48 6%, var(--card))">
              <div>
                <div class="font-bold text-sm text-[#e11d48]">清空本機全部資料（完整重置）</div>
                <div class="text-[var(--muted-foreground)] mt-0.5">永久清除所有訓練、體態、健康、草稿與設定</div>
              </div>
              <span class="px-2 py-0.5 rounded font-bold bg-[#e11d48] text-white shrink-0">全部清空</span>
            </button>
          </div>
          <div class="flex justify-end"><button id="delm-cancel" class="btn-ghost px-3.5 py-1.5 rounded-xl text-xs font-semibold">取消</button></div>
        </div>
      `);
      document.getElementById('delm-close').onclick = closeModal;
      document.getElementById('delm-cancel').onclick = closeModal;
      document.getElementById('delm-hevy').onclick = () => { const n = deleteHevyImportedLogs(); closeModal(); showToast(`已刪除 ${n} 筆 Hevy 匯入紀錄`, 'success'); render(); };
      document.getElementById('delm-health').onclick = () => { const n = deleteAllHealthLogs(); closeModal(); showToast(`已清空 ${n} 天健康同步紀錄`, 'success'); render(); };
      document.getElementById('delm-workouts').onclick = () => { const n = deleteAllWorkoutHistory(); closeModal(); showToast(`已清空 ${n} 筆訓練與伸展紀錄`, 'success'); render(); };
      document.getElementById('delm-all').onclick = () => { clearAllUserData(); closeModal(); showToast('已清空本機全部資料', 'success'); render(); };
    };
    document.querySelectorAll('[data-cal-backfill]').forEach(b => b.onclick = () => { const d = b.dataset.calBackfill; if (d <= formatDateISO(new Date())) startBackfillMode(d); });
    const hvStrongBtn = document.getElementById('export-hevy-strong-btn'); if (hvStrongBtn) hvStrongBtn.onclick = exportHevyStrongCSV;
    const csvBtn = document.getElementById('export-csv-btn'); if (csvBtn) csvBtn.onclick = exportWorkoutsCSV;
    const expBtn = document.getElementById('export-json-btn'); if (expBtn) expBtn.onclick = downloadJSONBackup;
    const impIn = document.getElementById('import-json-input');
    if (impIn) impIn.onchange = (e) => {
      const f = e.target.files?.[0]; if (!f) return;
      const rd = new FileReader();
      rd.onload = () => {
        try {
          const data = JSON.parse(rd.result); if (!Array.isArray(data.history)) throw new Error();
          state.history = data.history.filter(h => !h.isDemo);
          if (Array.isArray(data.stretchLogs)) state.stretchLogs = data.stretchLogs;
          if (Array.isArray(data.favorites)) state.favorites = data.favorites;
          if (Array.isArray(data.bodyweightLogs)) state.bodyweightLogs = data.bodyweightLogs;
          if (Array.isArray(data.healthLogs)) state.healthLogs = data.healthLogs;
          if (data.exerciseNotes) state.exerciseNotes = data.exerciseNotes;
          if (data.weeklySplit) state.weeklySplit = data.weeklySplit;
          if (data.machineProfiles) state.machineProfiles = data.machineProfiles;
          if (data.exerciseUnits) state.exerciseUnits = data.exerciseUnits;
          if (data.lastVariantByEx) state.lastVariantByEx = data.lastVariantByEx;
          if (data.repRanges) state.repRanges = data.repRanges;
          if (data.volumeUnit === 'kg' || data.volumeUnit === 'lbs') state.volumeUnit = data.volumeUnit;
          if (Array.isArray(data.customExercises)) { state.customExercises = data.customExercises; syncExerciseRegistry(); }
          if (Array.isArray(data.customTemplates)) state.customTemplates = data.customTemplates;
          if (typeof data.activeGym === 'string') {
            state.activeGym = data.activeGym;
            if (state.activeGym && getGymPreset(state.activeGym)) seedGymPresetProfiles(state.activeGym, true);
          }
          if (data.mesocycle) state.mesocycle = data.mesocycle;
          if (Array.isArray(data.injuryShields)) state.injuryShields = data.injuryShields;
          if (data.theme && THEME_MAP[data.theme]) state.theme = applyTheme(data.theme);
          if (data.trainingGoal && GOAL_MAP[data.trainingGoal]) state.trainingGoal = data.trainingGoal;
          if (data.customGoal && typeof data.customGoal === 'object') state.customGoal = { ...DEFAULT_CUSTOM_GOAL, ...data.customGoal };
          if (data.hrProfile && data.hrProfile.age) state.hrProfile = data.hrProfile;
          if (data.lastBackupAt) state.lastBackupAt = Number(data.lastBackupAt);
          if (data.lastBackupCount != null) state.lastBackupCount = Number(data.lastBackupCount);
          else state.lastBackupCount = (state.history || []).length;
          repairLegacyHevyData();
          markBackupCompleted(); // reset reminder after successful restore
          savePersisted(); showToast(`成功還原 ${state.history.length} 筆紀錄`, 'success'); render();
        } catch { showToast('JSON 格式無效', 'error'); }
      };
      rd.readAsText(f);
    };
    document.querySelectorAll('[data-replay-log]').forEach(b => b.onclick = () => {
      const log = state.history.find(h => h.id === b.dataset.replayLog); if (!log) return;
      state.queue = log.items.filter(it => EX_MAP[it.id]).map(it => ({
        id: it.id, variantId: it.variantId || null, weightUnit: it.weightUnit || getPreferredUnit(it.id, it.variantId),
        unit: it.sets?.[0]?.unit || EX_MAP[it.id]?.unit || '下', supersetNext: false,
        sets: (it.sets || []).map(s => ({ weight: s.weight, reps: s.reps, zone: s.zone, type: s.type || 'N', done: false }))
      }));
      state.sessionDate = formatDateISO(new Date()); state.workoutStartTs = Date.now();
      state.tab = 'train'; state.trainFocusMode = 'queue'; showToast('已載入歷史課表至今日日誌', 'success'); render();
    });
    document.querySelectorAll('[data-del-log]').forEach(b => b.onclick = () => { state.history = state.history.filter(h => h.id !== b.dataset.delLog); savePersisted(); showToast('已刪除該筆紀錄'); render(); });
  }

  if (state.tab === 'studio') {
    document.querySelectorAll('[data-studio-sub]').forEach(b => b.onclick = () => { state.studioSubTab = b.dataset.studioSub; render(); });
    document.querySelectorAll('[data-studio-gym-cat]').forEach(b => b.onclick = () => { state.studioGymCat = b.dataset.studioGymCat; render(); });
    const brandSel = document.getElementById('studio-gym-brand-sel');
    if (brandSel) brandSel.onchange = () => { state.studioGymBrand = brandSel.value; render(); };
    document.querySelectorAll('[data-preset-add-ex]').forEach(b => b.onclick = () => {
      const [gymName, machineId, exId] = b.dataset.presetAddEx.split('||');
      if (gymName && state.activeGym !== gymName) {
        state.activeGym = gymName;
        state.gymOnlyFilter = true;
      }
      if (gymName) seedGymPresetProfiles(gymName, true);
      const ex = EX_MAP[exId];
      if (!ex) return;
      const v = ensurePresetMachineVariant(gymName, machineId, exId);
      if (v) state.lastVariantByEx[exId] = v.id;
      savePersisted();
      const existingIdx = state.queue.findIndex(q => q.id === exId);
      state.tab = 'train';
      state.trainFocusMode = 'queue';
      state._resetScroll = true;
      if (existingIdx >= 0 && v) {
        switchQueueVariant(existingIdx, v.id);
        return;
      }
      addToQueue(exId, false, v ? v.id : undefined);
    });
    const addMp = document.getElementById('studio-add-mp-btn');
    if (addMp) addMp.onclick = () => { const exId = document.getElementById('studio-new-mp-ex')?.value; if (exId) openMachineSetupModal(exId, null, true); };
    document.querySelectorAll('[data-studio-edit-mp]').forEach(b => b.onclick = () => { const [exId, vId] = b.dataset.studioEditMp.split(':'); openMachineSetupModal(exId, vId, true); });
    document.querySelectorAll('[data-set-active-gym]').forEach(b => b.onclick = () => applyActiveGym(state.activeGym === b.dataset.setActiveGym ? '' : b.dataset.setActiveGym));
    const sHevy = document.getElementById('sync-open-hevy'); if (sHevy) sHevy.onclick = openHevyImportModal;
    const dlHevyStrong = document.getElementById('sync-dl-hevy-strong'); if (dlHevyStrong) dlHevyStrong.onclick = exportHevyStrongCSV;

    // Custom Exercise Creator
    const ceBtn = document.getElementById('ce-create-btn');
    if (ceBtn) ceBtn.onclick = () => {
      const name = document.getElementById('ce-name').value.trim();
      if (!name) { showToast('請輸入自訂動作名稱', 'error'); return; }
      const muscle = document.getElementById('ce-muscle').value;
      const equipment = document.getElementById('ce-equip').value;
      const type = document.getElementById('ce-type').value;
      const defaultSets = Math.max(1, Number(document.getElementById('ce-sets').value) || 3);
      const minR = Math.max(1, Number(document.getElementById('ce-minrep').value) || 8);
      const maxR = Math.max(minR, Number(document.getElementById('ce-maxrep').value) || 12);
      const defaultWeight = Math.max(0, Number(document.getElementById('ce-weight').value) || 0);
      const primary = document.getElementById('ce-primary').value.split(/[,，、]/).map(s => s.trim()).filter(Boolean);
      const secondary = document.getElementById('ce-secondary').value.split(/[,，、]/).map(s => s.trim()).filter(Boolean);
      const tags = Array.from(document.querySelectorAll('.ce-tag:checked')).map(c => c.value);
      const cue = document.getElementById('ce-cue').value.trim() || '保持核心收緊與動作軌道平穩，離心控制 2–3 秒。';
      const defaultPoseByMuscle = { chest: 'machine_chest_press', back: 'machine_row', shoulders: 'ohp_seated', arms: 'bicep_curl', legs: 'hack_squat', core: 'cable_crunch', power: 'plyo_box_jump', cardio: 'cardio_run' };
      const isCardioNew = muscle === 'cardio';
      const id = 'custom_' + Date.now();
      const newEx = {
        id, name, en: document.getElementById('ce-en').value.trim() || name,
        muscle, secondary: [], equipment, type: isCardioNew ? 'cardio' : (muscle === 'power' ? 'power' : type), mode: isCardioNew ? 'cardio' : undefined, defaultZone: isCardioNew ? 2 : undefined,
        difficulty: '自訂', pose: defaultPoseByMuscle[muscle] || 'back_squat',
        defaultSets, defaultReps: Math.round((minR + maxR) / 2), defaultWeight: isCardioNew ? 0 : defaultWeight, unit: isCardioNew ? '分' : '下',
        primaryMuscles: primary.length ? primary : [MUSCLE_MAP[muscle].name],
        secondaryMuscles: secondary.length ? secondary : ['核心穩定'],
        tags: tags.length ? tags : [type === 'compound' ? (muscle === 'back' ? 'pull' : 'push') : 'coreStability'],
        breathing: '離心吸氣 · 用力呼氣',
        guide: { setup: cue, concentric: '穩定發力至頂峰收縮停留 1 秒。', eccentric: '控制 2–3 秒慢放回起始位置。' },
        mistakes: ['避免重量過重導致身體代償借力。', '保持呼吸節奏切勿憋氣過久。', '維持關節對位與全程張力控制。'],
        concepts: { antagonist: [], surrounding: ['cable_face_pull', 'bw_plank'], multiAngle: [] },
        stretches: ['st_child_pose'], isCustom: true
      };
      state.customExercises.push(newEx);
      state.repRanges[id] = [minR, maxR];
      syncExerciseRegistry(); savePersisted();
      showToast(`已建立自訂動作「${name}」並同步至動作庫`, 'success'); render();
    };
    document.querySelectorAll('[data-ce-add]').forEach(b => b.onclick = () => { state.tab = 'train'; addToQueue(b.dataset.ceAdd); });
    document.querySelectorAll('[data-ce-del]').forEach(b => b.onclick = () => {
      state.customExercises = state.customExercises.filter(c => c.id !== b.dataset.ceDel);
      syncExerciseRegistry(); savePersisted(); showToast('已刪除自訂動作'); render();
    });

    // 3-Theme Studio Switcher Cards
    document.querySelectorAll('[data-set-theme]').forEach(b => b.onclick = () => {
      state.theme = applyTheme(b.dataset.setTheme);
      savePersisted();
      showToast(`已切換介面風格：${THEME_MAP[state.theme].name}`, 'success');
      render();
    });

    // Sync, CSV, JSON, Notification & Wipe Data
    const copyBtn = document.getElementById('sync-copy-btn');
    if (copyBtn) copyBtn.onclick = () => {
      const code = exportSyncCode();
      const box = document.getElementById('sync-code-box'); if (box) box.value = code;
      if (navigator.clipboard?.writeText) navigator.clipboard.writeText(code).then(() => showToast('FL7 同步碼已複製至剪貼簿！', 'success')).catch(() => showToast('已產生同步碼，請手動全選複製', 'success'));
      else showToast('已產生同步碼，請手動全選複製', 'success');
    };
    const dlCsv = document.getElementById('sync-dl-csv'); if (dlCsv) dlCsv.onclick = exportWorkoutsCSV;
    const dlJson = document.getElementById('sync-dl-json'); if (dlJson) dlJson.onclick = downloadJSONBackup;
    const doSyncImport = (mode) => {
      const txt = document.getElementById('sync-code-box')?.value || '';
      try {
        const res = importSyncCode(txt, mode);
        showToast(mode === 'merge' ? `智慧合併成功：新增 ${res.mergedLogs} 筆訓練（總計 ${res.totalHistory} 筆）` : `已完整還原 ${res.totalHistory} 筆紀錄`, 'success');
        render();
      } catch (err) { showToast('同步碼無效：' + err.message, 'error'); }
    };
    const mergeBtn = document.getElementById('sync-merge-btn'); if (mergeBtn) mergeBtn.onclick = () => doSyncImport('merge');
    const repBtn = document.getElementById('sync-replace-btn'); if (repBtn) repBtn.onclick = () => doSyncImport('replace');
    const chkUpdBtn = document.getElementById('studio-check-update-btn');
    if (chkUpdBtn) chkUpdBtn.onclick = async () => {
      if (typeof window.__flCheckForAppUpdate === 'function') {
        chkUpdBtn.textContent = '檢查中…';
        const res = await window.__flCheckForAppUpdate(true);
        chkUpdBtn.textContent = '檢查更新';
        if (res && res.hasUpdate) showToast(`發現新版本 ${res.remoteVersion ? 'v' + res.remoteVersion : ''}，請點擊上方更新列立即升級！`, 'success');
        else if (res && res.offline) showToast('目前離線或無法連線，請連線後再試', 'error');
        else showToast(`目前已是最新版本（v${APP_VERSION}）`, 'success');
      } else {
        showToast(`目前版本 v${APP_VERSION}`, 'default');
      }
    };
    const notifBtn = document.getElementById('toggle-notif-btn');
    if (notifBtn) notifBtn.onclick = async () => {
      if (typeof Notification === 'undefined') { showToast('目前瀏覽器不支援系統通知', 'error'); return; }
      if (state.notifyRestEnd) { state.notifyRestEnd = false; savePersisted(); showToast('已關閉組間休息通知'); render(); return; }
      try {
        const perm = await Notification.requestPermission();
        if (perm === 'granted') { state.notifyRestEnd = true; savePersisted(); showToast('已開啟組間休息系統通知', 'success'); }
        else showToast('通知權限未允許', 'error');
      } catch { showToast('此預覽環境暫不允許彈出系統通知權限', 'error'); }
      render();
    };
    const wipeBtn = document.getElementById('wipe-all-data-btn');
    if (wipeBtn) wipeBtn.onclick = () => {
      openModal(`
        <div class="bg-[var(--card)] border border-[#e11d48]/50 rounded-2xl max-w-sm w-full p-5 shadow-2xl fade-in space-y-4">
          <div class="text-base font-bold text-[#e11d48] flex items-center gap-2">${ic('alert', 'w-5 h-5')}確認清空本機所有資料？</div>
          <p class="text-xs text-[var(--muted-foreground)] leading-relaxed">此操作將永久清除所有訓練紀錄、體重、場館器械設定與自訂動作。建議先匯出 JSON 備份或複製同步碼。</p>
          <div class="flex justify-end gap-2">
            <button id="wipe-cancel" class="btn-ghost px-3.5 py-2 rounded-xl text-xs font-semibold">取消</button>
            <button id="wipe-confirm" class="px-4 py-2 rounded-xl text-white text-xs font-semibold" style="background:#e11d48">確認全部清空</button>
          </div>
        </div>
      `);
      document.getElementById('wipe-cancel').onclick = closeModal;
      document.getElementById('wipe-confirm').onclick = () => { clearAllUserData(); closeModal(); showToast('已清空本機所有資料'); render(); };
    };
  }
}

// Initial boot (with automatic draft restoration & iPhone Shortcuts health receiver)
(() => {
  const syncedHealth = typeof parseHealthShortcutURL === 'function' ? parseHealthShortcutURL() : null;
  const draft = loadWorkoutDraft();
  if (draft && state.queue.length === 0) {
    state.queue = draft.queue;
    if (draft.sessionDate) state.sessionDate = draft.sessionDate;
    if (draft.sessionNote) state.sessionNote = draft.sessionNote;
    if (draft.sessionFeel) state.sessionFeel = draft.sessionFeel;
    if (draft.workoutStartTs) state.workoutStartTs = draft.workoutStartTs;
    if (draft.workoutElapsedSec) state.workoutElapsedSec = draft.workoutElapsedSec;
    render();
    showToast(`已自動還原上次未完成課表（${draft.queue.length} 個動作）`, 'success');
  } else {
    render();
  }
  if (syncedHealth) {
    const parts = [];
    if (typeof syncedHealth.steps === 'number') parts.push(`${syncedHealth.steps.toLocaleString()}步`);
    if (typeof syncedHealth.restingHR === 'number') parts.push(`靜息心率 ${syncedHealth.restingHR}`);
    if (syncedHealth.bpSys && syncedHealth.bpDia) parts.push(`血壓 ${syncedHealth.bpSys}/${syncedHealth.bpDia}`);
    if (typeof syncedHealth.weightKg === 'number') parts.push(`體重 ${syncedHealth.weightKg}kg`);
    if (typeof syncedHealth.age === 'number') parts.push(`${syncedHealth.age}歲`);
    showToast(`已透過 iPhone 捷徑自動同步健康數據${parts.length ? '：' + parts.join(' · ') : ''}`, 'success');
  }
})();

})();
