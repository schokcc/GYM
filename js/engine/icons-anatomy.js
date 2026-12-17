// =========================================================================
// FITLOGIC PRO v9.0 — VECTOR ICONS & SVG/3D POSE FALLBACK ENGINE
// Used for icons and as fallback for ~14 movements not in external photo DBs
// =========================================================================
'use strict';

function escapeHtml(str) {
  return String(str == null ? '' : str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}


// =========================================================================
// FITLOGIC PRO VECTOR ICON SYSTEM (ZERO EMOJI — 100% CRISP SVG ICONS)
// Uniform 1.75px stroke Lucide-inspired inline SVG icons
// =========================================================================
const ICONS = {
  dumbbell: '<path d="M6.5 6.5l11 11"/><path d="M21 21l-1-1"/><path d="M3 3l1 1"/><path d="M18 22l4-4"/><path d="M2 6l4-4"/><path d="M3 10l7-7"/><path d="M14 21l7-7"/>',
  activity: '<polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/>',
  target: '<circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/>',
  barChart: '<line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/>',
  stretch: '<circle cx="12" cy="5" r="2"/><path d="M4 20l4-6 4 2 4-5 4 4"/><path d="M8 14l-2-5 6-1 4 3"/>',
  search: '<circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>',
  star: '<polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>',
  clock: '<circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>',
  calendar: '<rect x="3" y="4" width="18" height="18" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/>',
  upload: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/>',
  download: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/>',
  trophy: '<path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6"/><path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18"/><path d="M4 22h16"/><path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22"/><path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22"/><path d="M18 2H6v7a6 6 0 0 0 12 0V2Z"/>',
  check: '<polyline points="20 6 9 17 4 12"/>',
  x: '<line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>',
  plus: '<line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/>',
  minus: '<line x1="5" y1="12" x2="19" y2="12"/>',
  sliders: '<line x1="4" y1="21" x2="4" y2="14"/><line x1="4" y1="10" x2="4" y2="3"/><line x1="12" y1="21" x2="12" y2="12"/><line x1="12" y1="8" x2="12" y2="3"/><line x1="20" y1="21" x2="20" y2="16"/><line x1="20" y1="12" x2="20" y2="3"/><line x1="1" y1="14" x2="7" y2="14"/><line x1="9" y1="8" x2="15" y2="8"/><line x1="17" y1="16" x2="23" y2="16"/>',
  shield: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>',
  refresh: '<polyline points="23 4 23 10 17 10"/><polyline points="1 20 1 14 7 14"/><path d="M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15"/>',
  layers: '<polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/>',
  ban: '<circle cx="12" cy="12" r="10"/><line x1="4.93" y1="4.93" x2="19.07" y2="19.07"/>',
  alert: '<path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/>',
  play: '<polygon points="5 3 19 12 5 21 5 3"/>',
  pause: '<rect x="6" y="4" width="4" height="16"/><rect x="14" y="4" width="4" height="16"/>',
  arrowUp: '<polyline points="18 15 12 9 6 15"/>',
  arrowDown: '<polyline points="6 9 12 15 18 9"/>',
  chevLeft: '<polyline points="15 18 9 12 15 6"/>',
  chevRight: '<polyline points="9 18 15 12 9 6"/>',
  chevDown: '<polyline points="6 9 12 15 18 9"/>',
  building: '<rect x="4" y="2" width="16" height="20" rx="2" ry="2"/><path d="M9 22v-4h6v4"/><path d="M8 6h.01"/><path d="M16 6h.01"/><path d="M12 6h.01"/><path d="M12 10h.01"/><path d="M12 14h.01"/><path d="M16 10h.01"/><path d="M16 14h.01"/><path d="M8 10h.01"/><path d="M8 14h.01"/>',
  wind: '<path d="M9.59 4.59A2 2 0 1 1 11 8H2m10.59 11.41A2 2 0 1 0 14 16H2m15.73-8.27A2.5 2.5 0 1 1 19.5 12H2"/>',
  info: '<circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/>',
  zap: '<polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/>',
  history: '<path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/><path d="M12 7v5l4 2"/>',
  edit: '<path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/>',
  swap: '<polyline points="17 1 21 5 17 9"/><path d="M3 11V9a4 4 0 0 1 4-4h14"/><polyline points="7 23 3 19 7 15"/><path d="M21 13v2a4 4 0 0 1-4 4H3"/>',
  link: '<path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/>',
  disc: '<circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="3"/>',
  sparkles: '<path d="M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9L12 3z"/><path d="M19 3l.7 1.8L21.5 5.5l-1.8.7L19 8l-.7-1.8-1.8-.7 1.8-.7L19 3z"/>',
  flame: '<path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z"/>',
  trendingUp: '<polyline points="23 6 13.5 15.5 8.5 10.5 1 18"/><polyline points="17 6 23 6 23 12"/>',
  shieldAlert: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/>',
  copy: '<rect x="9" y="9" width="13" height="13" rx="2" ry="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>',
  smartphone: '<rect x="5" y="2" width="14" height="20" rx="2" ry="2"/><line x1="12" y1="18" x2="12.01" y2="18"/>',
  camera: '<path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/><circle cx="12" cy="13" r="4"/>',
  trash: '<polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/>',
  bell: '<path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/>',
  settings: '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/>',
  cloud: '<path d="M18 10h-1.26A8 8 0 1 0 9 20h9a5 5 0 0 0 0-10z"/>',
  award: '<circle cx="12" cy="8" r="7"/><polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88"/>',
  palette: '<circle cx="13.5" cy="6.5" r=".5" fill="currentColor"/><circle cx="17.5" cy="10.5" r=".5" fill="currentColor"/><circle cx="8.5" cy="7.5" r=".5" fill="currentColor"/><circle cx="6.5" cy="12.5" r=".5" fill="currentColor"/><path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.554C21.965 6.012 17.461 2 12 2z"/>',
  scale: '<path d="M12 3v18"/><path d="M5 7h14"/><path d="M3 14l2-7 2 7a3 3 0 0 1-4 0z"/><path d="M17 14l2-7 2 7a3 3 0 0 1-4 0z"/>',
  heartPulse: '<path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/><path d="M3.22 12H9.5l.5-1 2 4.5 2-7 1.5 3.5h5.27"/>',
  bookmark: '<path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/>',
  fileSpreadsheet: '<path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z"/><polyline points="14 2 14 8 20 8"/><path d="M8 13h2"/><path d="M8 17h2"/><path d="M14 13h2"/><path d="M14 17h2"/>',
  calendarCheck: '<rect x="3" y="4" width="18" height="18" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/><path d="M9 16l2 2 4-4"/>'
};

function ic(name, cls = 'w-3.5 h-3.5', fill = 'none') {
  const path = ICONS[name] || ICONS.info;
  return `<svg viewBox="0 0 24 24" fill="${fill}" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" class="inline-block shrink-0 ${cls}" aria-hidden="true">${path}</svg>`;
}


// =========================================================================
// FITLOGIC 3.0 HEVY-INSPIRED ANATOMICAL POSE & 18-ZONE BODY MAP ENGINE
// Supports:
//  - Symmetrical FRONT / BACK views (Pull-up, Pulldown, OHP, Lateral Raise,
//    Cable Flies, Pec Deck, Bicep Curl, Shrug, Sumo Squat, Hip Abduction...)
//  - Anatomically verified SIDE-PROFILE views with directional head, tapered
//    athletic mannequin body, shorts, realistic benches/machines/cables &
//    vivid Hevy-style red target muscle highlighting!
//  - 18-zone interactive Front & Back Human Anatomy SVG Map!
// =========================================================================

// Map Chinese anatomical muscle names to 18 precise Front/Back SVG zone IDs
const MUSCLE_ZONE_RULES = [
  { zone: 'chest', kw: ['胸大肌', '上胸', '下胸', '胸肌', '胸背'] },
  { zone: 'front_delt', kw: ['前束三角', '三角肌前束', '前三角', '肩前', '三角肌', '肩部三角'] },
  { zone: 'side_delt', kw: ['中束三角', '三角肌中束', '中三角', '岡上肌', '肩部三角', '肩帶穩定'] },
  { zone: 'rear_delt', kw: ['後束三角', '三角肌後束', '後三角', '肩袖', '岡下肌', '小圓肌', '旋轉肌', '肩部穩定', '肩帶穩定'] },
  { zone: 'traps', kw: ['斜方肌', '上斜方', '提肩胛'] },
  { zone: 'lats', kw: ['背闊肌', '大圓肌', '胸背'] },
  { zone: 'mid_back', kw: ['菱形肌', '中背', '胸椎伸肌', '中下斜方', '上背', '肩胛穩定'] },
  { zone: 'lower_back', kw: ['豎脊肌', '下背', '多裂肌', '腰方肌'] },
  { zone: 'biceps', kw: ['肱二頭', '肱肌', '二頭'] },
  { zone: 'triceps', kw: ['肱三頭', '三頭'] },
  { zone: 'forearms', kw: ['前臂', '肱橈肌', '握力'] },
  { zone: 'abs', kw: ['腹直肌', '腹橫肌', '前側核心', '核心', '前鋸肌', '骨盆底'] },
  { zone: 'obliques', kw: ['腹斜肌', '腹外斜', '腹內斜', '腹內外斜', '抗旋轉', '抗側屈'] },
  { zone: 'glutes', kw: ['臀大肌', '臀中肌', '臀小肌', '臀肌', '臀部', '闊筋膜張肌', '臀外展', '外展肌', '髖伸', '臀腿'] },
  { zone: 'quads', kw: ['股四頭', '股直肌', '髖屈肌', '髂腰肌', '臀腿'] },
  { zone: 'adductors', kw: ['內收肌', '內收'] },
  { zone: 'hamstrings', kw: ['腿後側', '膕繩肌', '股二頭', '髖伸'] },
  { zone: 'calves', kw: ['腓腸肌', '比目魚', '小腿', '足底', '脛前肌', '踝'] }
];

const ZONE_META = {
  chest:      { name: '胸大肌', side: 'front' },
  front_delt: { name: '前束三角肌', side: 'front' },
  side_delt:  { name: '中束三角肌', side: 'both' },
  rear_delt:  { name: '後束三角肌 / 肩袖', side: 'back' },
  traps:      { name: '斜方肌', side: 'back' },
  lats:       { name: '背闊肌 / 大圓肌', side: 'back' },
  mid_back:   { name: '菱形肌 / 中背', side: 'back' },
  lower_back: { name: '豎脊肌 / 下背', side: 'back' },
  biceps:     { name: '肱二頭肌 / 肱肌', side: 'front' },
  triceps:    { name: '肱三頭肌', side: 'back' },
  forearms:   { name: '前臂肌群', side: 'both' },
  abs:        { name: '腹直肌 / 核心', side: 'front' },
  obliques:   { name: '腹斜肌', side: 'front' },
  glutes:     { name: '臀大肌 / 臀中肌', side: 'back' },
  quads:      { name: '股四頭肌', side: 'front' },
  adductors:  { name: '大腿內收肌', side: 'front' },
  hamstrings: { name: '腿後側膕繩肌', side: 'back' },
  calves:     { name: '小腿肌群', side: 'back' }
};

function mapMuscleNamesToZones(names) {
  const zones = new Set();
  (names || []).forEach(n => {
    const str = String(n);
    MUSCLE_ZONE_RULES.forEach(rule => {
      if (rule.kw.some(k => str.includes(k))) zones.add(rule.zone);
    });
  });
  return Array.from(zones);
}

// High-Detail 18-Zone Sculpted Front & Back Anatomical Human Body Map (v10.7 Lab Edition)
let __flAnatUid = 0;
function renderAnatomicalBodyMap(primaryZones = [], secondaryZones = [], focusedZone = null, compact = false, zoneColors = null) {
  const uid = 'anat' + (++__flAnatUid);
  const pSet = new Set(primaryZones);
  const sSet = new Set(secondaryZones);

  function zStyle(id) {
    const isFocus = focusedZone && focusedZone === id;
    if (zoneColors && zoneColors[id]) {
      const zc = zoneColors[id];
      return `fill="${zc.fill}" stroke="${isFocus ? '#ffffff' : (zc.stroke || 'rgba(15,23,42,0.45)')}" stroke-width="${isFocus ? '1.6' : '0.75'}" opacity="${isFocus ? '1' : (zc.opacity || '0.94')}" ${isFocus ? `filter="url(#${uid}-glow)"` : ''} class="muscle-zone cursor-pointer transition-opacity"`;
    }
    const isP = pSet.has(id);
    const isS = !isP && sSet.has(id);
    if (isFocus) return `fill="url(#${uid}-focus)" stroke="#ffffff" stroke-width="1.5" opacity="1" filter="url(#${uid}-glow)" class="muscle-zone cursor-pointer"`;
    if (isP) return `fill="url(#${uid}-prim)" stroke="#ff8fa3" stroke-width="0.65" opacity="0.98" filter="url(#${uid}-glow)" class="muscle-zone cursor-pointer"`;
    if (isS) return `fill="url(#${uid}-sec)" stroke="#fcd34d" stroke-width="0.55" opacity="0.9" class="muscle-zone cursor-pointer"`;
    return `fill="url(#${uid}-idle)" stroke="rgba(148,163,184,0.32)" stroke-width="0.55" opacity="0.72" class="muscle-zone cursor-pointer hover:opacity-95"`;
  }

  const hClass = compact ? 'h-52 sm:h-56' : 'h-60 sm:h-72';
  // Sculpted athletic human body silhouette path (centered at x=95 for Front; mirrored/translated +190 for Back)
  const frontSilhouette = `
    M 95,25
    C 103,25 107,31 107,39 C 107,46 103,51 100,53 L 100,59
    C 108,61 118,63 125,68 C 131,72 134,80 135,91
    C 136,104 139,117 143,131 C 145,137 147,143 146,149
    C 145,153 141,154 139,151 C 137,147 136,141 134,134
    C 130,121 126,109 124,96 L 122,90
    C 120,104 117,118 115,131 C 118,142 121,155 120,171
    C 119,185 116,197 114,209 C 116,222 117,237 114,251
    C 113,260 112,268 113,273 C 117,276 119,280 115,282
    C 110,284 103,282 101,277 C 100,271 101,262 100,252
    C 98,237 97,223 99,209 C 98,197 97,183 96,166 L 95,163 L 94,166
    C 93,183 92,197 91,209 C 93,223 92,237 90,252
    C 89,262 90,271 89,277 C 87,282 80,284 75,282
    C 71,280 73,276 77,273 C 78,268 77,260 76,251
    C 73,237 74,222 76,209 C 74,197 71,185 70,171
    C 69,155 72,142 75,131 C 73,118 70,104 68,90 L 66,96
    C 64,109 60,121 56,134 C 54,141 53,147 51,151
    C 49,154 45,153 44,149 C 43,143 45,137 47,131
    C 51,117 54,104 55,91 C 56,80 59,72 65,68
    C 72,63 82,61 90,59 L 90,53
    C 87,51 83,46 83,39 C 83,31 87,25 95,25 Z`;

  return `
    <svg viewBox="0 0 380 296" class="w-full ${hClass} mx-auto select-none" role="img" aria-label="前後視圖解剖肌肉分布圖">
      <defs>
        <linearGradient id="${uid}-body" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#94a3b8" stop-opacity="0.22" />
          <stop offset="50%" stop-color="#64748b" stop-opacity="0.16" />
          <stop offset="100%" stop-color="#475569" stop-opacity="0.24" />
        </linearGradient>
        <linearGradient id="${uid}-idle" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#94a3b8" stop-opacity="0.40" />
          <stop offset="100%" stop-color="#64748b" stop-opacity="0.28" />
        </linearGradient>
        <linearGradient id="${uid}-prim" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#ff5c7c" />
          <stop offset="100%" stop-color="#e11d48" />
        </linearGradient>
        <linearGradient id="${uid}-sec" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#fbbf24" />
          <stop offset="100%" stop-color="#d97706" />
        </linearGradient>
        <linearGradient id="${uid}-focus" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#ff2e63" />
          <stop offset="100%" stop-color="#be123c" />
        </linearGradient>
        <filter id="${uid}-glow" x="-20%" y="-20%" width="140%" height="140%">
          <feDropShadow dx="0" dy="0" stdDeviation="2.2" flood-color="#f43f5e" flood-opacity="0.45" />
        </filter>
      </defs>

      <!-- Subtle Lab Stage Headers -->
      <g>
        <rect x="61" y="4" width="68" height="16" rx="8" fill="var(--secondary)" opacity="0.85" />
        <text x="95" y="15" text-anchor="middle" fill="var(--muted-foreground)" font-size="9.5" font-weight="700" letter-spacing="0.04em">正面 FRONT</text>
        <rect x="251" y="4" width="68" height="16" rx="8" fill="var(--secondary)" opacity="0.85" />
        <text x="285" y="15" text-anchor="middle" fill="var(--muted-foreground)" font-size="9.5" font-weight="700" letter-spacing="0.04em">背面 BACK</text>
      </g>

      <!-- ================= FRONT BODY (cx = 95) ================= -->
      <g>
        <!-- Athletic Silhouette Base -->
        <path d="${frontSilhouette}" fill="url(#${uid}-body)" stroke="var(--muted-foreground)" stroke-opacity="0.32" stroke-width="1" stroke-linejoin="round" />
        <!-- Subtle Clavicle & Knee Landmarks -->
        <path d="M 75,67 Q 85,69 95,67 Q 105,69 115,67" fill="none" stroke="var(--muted-foreground)" stroke-opacity="0.22" stroke-width="0.9" stroke-linecap="round" />
        <path d="M 80,206 Q 84,210 88,206 M 102,206 Q 106,210 110,206" fill="none" stroke="var(--muted-foreground)" stroke-opacity="0.25" stroke-width="0.9" stroke-linecap="round" />

        <!-- Upper Traps (Front) -->
        <path data-zone="traps" d="M 72,66 Q 82,61 90,57 L 91,64 Q 82,67 72,68 Z" ${zStyle('traps')}><title>斜方肌</title></path>
        <path data-zone="traps" d="M 118,66 Q 108,61 100,57 L 99,64 Q 108,67 118,68 Z" ${zStyle('traps')}><title>斜方肌</title></path>

        <!-- Lateral & Anterior Deltoids -->
        <path data-zone="side_delt" d="M 65,69 C 58,72 56,81 58,89 C 61,87 64,82 66,75 Z" ${zStyle('side_delt')}><title>中束三角肌</title></path>
        <path data-zone="side_delt" d="M 125,69 C 132,72 134,81 132,89 C 129,87 126,82 124,75 Z" ${zStyle('side_delt')}><title>中束三角肌</title></path>
        <path data-zone="front_delt" d="M 66,68 C 72,68 74,74 72,82 C 68,85 63,86 60,84 C 60,77 62,71 66,68 Z" ${zStyle('front_delt')}><title>前束三角肌</title></path>
        <path data-zone="front_delt" d="M 124,68 C 118,68 116,74 118,82 C 122,85 127,86 130,84 C 130,77 128,71 124,68 Z" ${zStyle('front_delt')}><title>前束三角肌</title></path>

        <!-- Sculpted Pectorals (L & R) -->
        <path data-zone="chest" d="M 73,69 C 81,67 89,69 94,73 L 94,91 C 85,93 74,90 71,82 C 70,76 71,71 73,69 Z" ${zStyle('chest')}><title>胸大肌</title></path>
        <path data-zone="chest" d="M 117,69 C 109,67 101,69 96,73 L 96,91 C 105,93 116,90 119,82 C 120,76 119,71 117,69 Z" ${zStyle('chest')}><title>胸大肌</title></path>

        <!-- Biceps -->
        <path data-zone="biceps" d="M 59,87 C 64,86 67,90 67,98 C 66,106 62,113 58,113 C 55,108 55,95 59,87 Z" ${zStyle('biceps')}><title>肱二頭肌 / 肱肌</title></path>
        <path data-zone="biceps" d="M 131,87 C 126,86 123,90 123,98 C 124,106 128,113 132,113 C 135,108 135,95 131,87 Z" ${zStyle('biceps')}><title>肱二頭肌 / 肱肌</title></path>

        <!-- Forearms -->
        <path data-zone="forearms" d="M 55,114 C 60,113 62,117 60,126 C 58,133 55,139 52,141 C 49,138 49,129 51,122 Z" ${zStyle('forearms')}><title>前臂肌群</title></path>
        <path data-zone="forearms" d="M 135,114 C 130,113 128,117 130,126 C 132,133 135,139 138,141 C 141,138 141,129 139,122 Z" ${zStyle('forearms')}><title>前臂肌群</title></path>

        <!-- Sculpted Abs (Segmented Tapered 6-Pack + Lower) -->
        <path data-zone="abs" d="M 85,95 C 88,94 92,94 94,95 L 94,105 C 91,106 87,106 85,104 Z" ${zStyle('abs')}><title>腹直肌 / 核心</title></path>
        <path data-zone="abs" d="M 105,95 C 102,94 98,94 96,95 L 96,105 C 99,106 103,106 105,104 Z" ${zStyle('abs')}><title>腹直肌 / 核心</title></path>
        <path data-zone="abs" d="M 85,108 C 88,107 92,107 94,108 L 94,118 C 91,119 88,119 86,117 Z" ${zStyle('abs')}><title>腹直肌 / 核心</title></path>
        <path data-zone="abs" d="M 105,108 C 102,107 98,107 96,108 L 96,118 C 99,119 102,119 104,117 Z" ${zStyle('abs')}><title>腹直肌 / 核心</title></path>
        <path data-zone="abs" d="M 86,121 C 89,120 92,120 94,121 L 94,132 C 91,133 88,132 87,129 Z" ${zStyle('abs')}><title>腹直肌 / 核心</title></path>
        <path data-zone="abs" d="M 104,121 C 101,120 98,120 96,121 L 96,132 C 99,133 102,132 103,129 Z" ${zStyle('abs')}><title>腹直肌 / 核心</title></path>
        <path data-zone="abs" d="M 88,134 L 102,134 L 99,147 Q 95,150 91,147 Z" ${zStyle('abs')}><title>腹直肌下段</title></path>

        <!-- Obliques -->
        <path data-zone="obliques" d="M 73,93 C 77,94 82,96 83,100 L 84,133 C 80,136 76,133 75,127 C 74,115 72,104 73,93 Z" ${zStyle('obliques')}><title>腹斜肌</title></path>
        <path data-zone="obliques" d="M 117,93 C 113,94 108,96 107,100 L 106,133 C 110,136 114,133 115,127 C 116,115 118,104 117,93 Z" ${zStyle('obliques')}><title>腹斜肌</title></path>

        <!-- Inner Thigh Adductors -->
        <path data-zone="adductors" d="M 86,154 L 93,157 C 93,172 91,185 88,195 C 85,187 84,172 86,154 Z" ${zStyle('adductors')}><title>大腿內收肌</title></path>
        <path data-zone="adductors" d="M 104,154 L 97,157 C 97,172 99,185 102,195 C 105,187 106,172 104,154 Z" ${zStyle('adductors')}><title>大腿內收肌</title></path>

        <!-- Sculpted Quadriceps (Teardrop sweep) -->
        <path data-zone="quads" d="M 75,148 C 70,162 71,184 77,202 C 81,204 86,202 87,196 C 84,182 85,164 85,151 Z" ${zStyle('quads')}><title>股四頭肌</title></path>
        <path data-zone="quads" d="M 115,148 C 120,162 119,184 113,202 C 109,204 104,202 103,196 C 106,182 105,164 105,151 Z" ${zStyle('quads')}><title>股四頭肌</title></path>

        <!-- Front Calves / Shins -->
        <path data-zone="calves" d="M 78,215 C 74,228 76,246 80,263 L 86,263 C 89,246 90,228 87,215 Z" ${zStyle('calves')}><title>小腿肌群</title></path>
        <path data-zone="calves" d="M 112,215 C 116,228 114,246 110,263 L 104,263 C 101,246 100,228 103,215 Z" ${zStyle('calves')}><title>小腿肌群</title></path>
      </g>

      <!-- Subtle Lab Center Divider -->
      <line x1="190" y1="26" x2="190" y2="282" stroke="var(--border)" stroke-width="1" stroke-dasharray="3 4" opacity="0.7" />

      <!-- ================= BACK BODY (cx = 285, translated +190) ================= -->
      <g transform="translate(190, 0)">
        <!-- Athletic Silhouette Base -->
        <path d="${frontSilhouette}" fill="url(#${uid}-body)" stroke="var(--muted-foreground)" stroke-opacity="0.32" stroke-width="1" stroke-linejoin="round" />

        <!-- Sculpted Kite Traps (Upper & Mid) -->
        <path data-zone="traps" d="M 88,56 L 102,56 C 109,62 117,65 120,69 L 104,88 L 95,97 L 86,88 L 70,69 C 73,65 81,62 88,56 Z" ${zStyle('traps')}><title>斜方肌</title></path>

        <!-- Lateral & Rear Deltoids -->
        <path data-zone="side_delt" d="M 65,69 C 58,72 56,81 58,89 C 61,87 63,82 65,75 Z" ${zStyle('side_delt')}><title>中束三角肌</title></path>
        <path data-zone="side_delt" d="M 125,69 C 132,72 134,81 132,89 C 129,87 127,82 125,75 Z" ${zStyle('side_delt')}><title>中束三角肌</title></path>
        <path data-zone="rear_delt" d="M 66,69 C 72,70 76,76 74,84 C 70,87 64,87 60,84 C 61,77 63,72 66,69 Z" ${zStyle('rear_delt')}><title>後束三角肌 / 肩袖</title></path>
        <path data-zone="rear_delt" d="M 124,69 C 118,70 114,76 116,84 C 120,87 126,87 130,84 C 129,77 127,72 124,69 Z" ${zStyle('rear_delt')}><title>後束三角肌 / 肩袖</title></path>

        <!-- Mid Back (Rhomboids / Infraspinatus / Mid-Lower Traps) -->
        <path data-zone="mid_back" d="M 79,84 L 94,97 L 94,114 L 82,110 C 79,102 78,92 79,84 Z" ${zStyle('mid_back')}><title>菱形肌 / 中背</title></path>
        <path data-zone="mid_back" d="M 111,84 L 96,97 L 96,114 L 108,110 C 111,102 112,92 111,84 Z" ${zStyle('mid_back')}><title>菱形肌 / 中背</title></path>

        <!-- Broad V-Taper Latissimus Dorsi Wings -->
        <path data-zone="lats" d="M 71,86 C 74,85 77,86 78,89 C 78,101 80,111 85,123 L 82,130 C 75,122 71,106 71,86 Z" ${zStyle('lats')}><title>背闊肌 / 大圓肌</title></path>
        <path data-zone="lats" d="M 119,86 C 116,85 113,86 112,89 C 112,101 110,111 105,123 L 108,130 C 115,122 119,106 119,86 Z" ${zStyle('lats')}><title>背闊肌 / 大圓肌</title></path>

        <!-- Lower Back (Erector Spinae Columns) -->
        <path data-zone="lower_back" d="M 85,115 L 94,117 L 94,140 L 82,137 C 83,129 84,122 85,115 Z" ${zStyle('lower_back')}><title>豎脊肌 / 下背</title></path>
        <path data-zone="lower_back" d="M 105,115 L 96,117 L 96,140 L 108,137 C 107,129 106,122 105,115 Z" ${zStyle('lower_back')}><title>豎脊肌 / 下背</title></path>

        <!-- Horseshoe Triceps -->
        <path data-zone="triceps" d="M 59,87 C 64,86 68,90 67,99 C 66,107 62,114 58,114 C 54,108 55,95 59,87 Z" ${zStyle('triceps')}><title>肱三頭肌</title></path>
        <path data-zone="triceps" d="M 131,87 C 126,86 122,90 123,99 C 124,107 128,114 132,114 C 136,108 135,95 131,87 Z" ${zStyle('triceps')}><title>肱三頭肌</title></path>

        <!-- Dorsal Forearms -->
        <path data-zone="forearms" d="M 55,115 C 60,114 62,118 60,127 C 58,134 55,140 52,141 C 49,138 49,129 51,122 Z" ${zStyle('forearms')}><title>前臂肌群</title></path>
        <path data-zone="forearms" d="M 135,115 C 130,114 128,118 130,127 C 132,134 135,140 138,141 C 141,138 141,129 139,122 Z" ${zStyle('forearms')}><title>前臂肌群</title></path>

        <!-- Sculpted Glutes (Maximus + Medius) -->
        <path data-zone="glutes" d="M 76,140 C 82,138 89,140 94,144 L 94,167 C 85,171 75,167 73,157 C 72,150 74,144 76,140 Z" ${zStyle('glutes')}><title>臀大肌 / 臀中肌</title></path>
        <path data-zone="glutes" d="M 114,140 C 108,138 101,140 96,144 L 96,167 C 105,171 115,167 117,157 C 118,150 116,144 114,140 Z" ${zStyle('glutes')}><title>臀大肌 / 臀中肌</title></path>

        <!-- Hamstrings -->
        <path data-zone="hamstrings" d="M 74,168 C 80,171 87,171 92,169 L 90,203 C 85,205 79,204 76,199 C 73,189 73,178 74,168 Z" ${zStyle('hamstrings')}><title>腿後側膕繩肌</title></path>
        <path data-zone="hamstrings" d="M 116,168 C 110,171 103,171 98,169 L 100,203 C 105,205 111,204 114,199 C 117,189 117,178 116,168 Z" ${zStyle('hamstrings')}><title>腿後側膕繩肌</title></path>

        <!-- Dual-Head Gastrocnemius & Soleus Calves -->
        <path data-zone="calves" d="M 77,214 C 81,211 86,211 89,215 C 92,226 91,240 87,254 L 84,264 L 80,264 L 78,252 C 74,239 74,225 77,214 Z" ${zStyle('calves')}><title>小腿肌群</title></path>
        <path data-zone="calves" d="M 113,214 C 109,211 104,211 101,215 C 98,226 99,240 103,254 L 106,264 L 110,264 L 112,252 C 116,239 116,225 113,214 Z" ${zStyle('calves')}><title>小腿肌群</title></path>
      </g>
    </svg>
  `;
}

// =========================================================================
// HEVY-STYLE DUAL-PHASE POSE TEMPLATES (FRONT/BACK SYMMETRICAL + VERIFIED SIDE)
// ViewBox: 0 0 220 140
// mode: 'sym' (Front/Back symmetrical 2-arm + 2-leg) OR 'side' (Anatomical side profile)
// =========================================================================

// Lightweight stubs kept for backward compatibility (all 246 built-in items now use real media)
const POSE_TEMPLATES = {};
function getPoseViewMeta() { return { hasAlt: false, primaryLabel: '標準示範', altLabel: '' }; }
function evalAnimTempo(u) { return { t: u, label: '', fast: false, breathPulse: 0 }; }
function renderPoseSVG(poseKey, t = 0.5, itemEquip = 'bodyweight', accentColor = '#2563eb') {
  return `<div class="w-full h-full flex items-center justify-center" style="background:color-mix(in srgb, ${accentColor} 10%, var(--card)); color:${accentColor}">${ic('dumbbell', 'w-5 h-5')}</div>`;
}
