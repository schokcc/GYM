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

// High-Detail 18-Zone Sculpted Front & Back Anatomical Human Body Map
function renderAnatomicalBodyMap(primaryZones = [], secondaryZones = [], focusedZone = null, compact = false, zoneColors = null) {
  const pSet = new Set(primaryZones);
  const sSet = new Set(secondaryZones);

  function zStyle(id) {
    const isFocus = focusedZone && focusedZone === id;
    if (zoneColors && zoneColors[id]) {
      const zc = zoneColors[id];
      return `fill="${zc.fill}" stroke="${isFocus ? '#ffffff' : (zc.stroke || 'var(--card)')}" stroke-width="${isFocus ? '1.8' : '0.85'}" opacity="${isFocus ? '1' : (zc.opacity || '0.92')}" class="muscle-zone cursor-pointer"`;
    }
    const isP = pSet.has(id);
    const isS = !isP && sSet.has(id);
    if (isFocus) return `fill="#e11d48" stroke="#ffffff" stroke-width="1.6" opacity="1" class="muscle-zone cursor-pointer"`;
    if (isP) return `fill="#f43f5e" stroke="#be123c" stroke-width="0.9" opacity="0.95" class="muscle-zone cursor-pointer"`;
    if (isS) return `fill="#f59e0b" stroke="#b45309" stroke-width="0.8" opacity="0.85" class="muscle-zone cursor-pointer"`;
    return `fill="#94a3b8" stroke="var(--card)" stroke-width="0.7" opacity="0.32" class="muscle-zone cursor-pointer"`;
  }

  const hClass = compact ? 'h-48 sm:h-52' : 'h-56 sm:h-64';

  return `
    <svg viewBox="0 0 340 235" class="w-full ${hClass} mx-auto select-none" role="img" aria-label="前後視圖解剖肌肉分布圖">
      <!-- Column Headers -->
      <text x="85" y="15" text-anchor="middle" fill="var(--muted-foreground)" font-size="12" font-weight="700">正面 Front</text>
      <text x="255" y="15" text-anchor="middle" fill="var(--muted-foreground)" font-size="12" font-weight="700">背面 Back</text>

      <!-- ================= FRONT BODY (cx = 85) ================= -->
      <g>
        <!-- Head & Neck base -->
        <ellipse cx="85" cy="36" rx="11" ry="13" fill="#94a3b8" opacity="0.35" />
        <rect x="80" y="48" width="10" height="8" rx="3" fill="#94a3b8" opacity="0.35" />
        <!-- Traps front upper -->
        <path data-zone="traps" d="M67,56 L80,50 L80,58 L66,60 Z M103,56 L90,50 L90,58 L104,60 Z" ${zStyle('traps')}><title>斜方肌</title></path>
        <!-- Front & Side Delts -->
        <ellipse data-zone="side_delt" cx="58" cy="64" rx="6" ry="8" ${zStyle('side_delt')}><title>中束三角肌</title></ellipse>
        <ellipse data-zone="side_delt" cx="112" cy="64" rx="6" ry="8" ${zStyle('side_delt')}><title>中束三角肌</title></ellipse>
        <ellipse data-zone="front_delt" cx="63" cy="63" rx="5.5" ry="7" ${zStyle('front_delt')}><title>前束三角肌</title></ellipse>
        <ellipse data-zone="front_delt" cx="107" cy="63" rx="5.5" ry="7" ${zStyle('front_delt')}><title>前束三角肌</title></ellipse>
        <!-- Chest (Pecs L & R) -->
        <path data-zone="chest" d="M67,59 Q76,57 84,61 L84,78 Q73,80 66,73 Z" ${zStyle('chest')}><title>胸大肌</title></path>
        <path data-zone="chest" d="M103,59 Q94,57 86,61 L86,78 Q97,80 104,73 Z" ${zStyle('chest')}><title>胸大肌</title></path>
        <!-- Biceps -->
        <rect data-zone="biceps" x="52" y="72" width="10" height="24" rx="5" ${zStyle('biceps')}><title>肱二頭肌</title></rect>
        <rect data-zone="biceps" x="108" y="72" width="10" height="24" rx="5" ${zStyle('biceps')}><title>肱二頭肌</title></rect>
        <!-- Forearms -->
        <path data-zone="forearms" d="M52,97 L61,97 L57,124 L50,124 Z" ${zStyle('forearms')}><title>前臂肌群</title></path>
        <path data-zone="forearms" d="M109,97 L118,97 L120,124 L113,124 Z" ${zStyle('forearms')}><title>前臂肌群</title></path>
        <!-- Abs (6-pack segmented) -->
        <rect data-zone="abs" x="76" y="81" width="8.5" height="9" rx="2.5" ${zStyle('abs')}><title>腹直肌 / 核心</title></rect>
        <rect data-zone="abs" x="85.5" y="81" width="8.5" height="9" rx="2.5" ${zStyle('abs')}><title>腹直肌 / 核心</title></rect>
        <rect data-zone="abs" x="76" y="92" width="8.5" height="9" rx="2.5" ${zStyle('abs')}><title>腹直肌 / 核心</title></rect>
        <rect data-zone="abs" x="85.5" y="92" width="8.5" height="9" rx="2.5" ${zStyle('abs')}><title>腹直肌 / 核心</title></rect>
        <rect data-zone="abs" x="77" y="103" width="16" height="12" rx="4" ${zStyle('abs')}><title>腹直肌下段</title></rect>
        <!-- Obliques -->
        <path data-zone="obliques" d="M67,78 L74,82 L75,112 L68,108 Z" ${zStyle('obliques')}><title>腹斜肌</title></path>
        <path data-zone="obliques" d="M103,78 L96,82 L95,112 L102,108 Z" ${zStyle('obliques')}><title>腹斜肌</title></path>
        <!-- Pelvis base -->
        <path d="M68,115 L102,115 L98,128 L72,128 Z" fill="#94a3b8" opacity="0.22" />
        <!-- Adductors (Inner Thigh) -->
        <path data-zone="adductors" d="M77,127 L84,129 L82,160 L77,156 Z" ${zStyle('adductors')}><title>大腿內收肌</title></path>
        <path data-zone="adductors" d="M93,127 L86,129 L88,160 L93,156 Z" ${zStyle('adductors')}><title>大腿內收肌</title></path>
        <!-- Quads -->
        <path data-zone="quads" d="M66,124 Q63,146 69,169 L79,169 Q78,145 77,126 Z" ${zStyle('quads')}><title>股四頭肌</title></path>
        <path data-zone="quads" d="M104,124 Q107,146 101,169 L91,169 Q92,145 93,126 Z" ${zStyle('quads')}><title>股四頭肌</title></path>
        <!-- Shins / Lower Legs -->
        <path data-zone="calves" d="M69,173 L79,173 L77,214 L70,214 Z" ${zStyle('calves')}><title>小腿肌群</title></path>
        <path data-zone="calves" d="M91,173 L101,173 L100,214 L93,214 Z" ${zStyle('calves')}><title>小腿肌群</title></path>
        <!-- Feet -->
        <ellipse cx="73" cy="220" rx="6" ry="3.5" fill="#94a3b8" opacity="0.35" />
        <ellipse cx="97" cy="220" rx="6" ry="3.5" fill="#94a3b8" opacity="0.35" />
      </g>

      <!-- Center Divider -->
      <line x1="170" y1="26" x2="170" y2="222" stroke="var(--border)" stroke-width="1" stroke-dasharray="3 3" />

      <!-- ================= BACK BODY (cx = 255) ================= -->
      <g>
        <!-- Head & Neck -->
        <ellipse cx="255" cy="36" rx="11" ry="13" fill="#94a3b8" opacity="0.35" />
        <rect x="250" y="48" width="10" height="7" rx="3" fill="#94a3b8" opacity="0.35" />
        <!-- Traps (Upper & Mid Diamond) -->
        <path data-zone="traps" d="M249,51 L261,51 L274,60 L255,74 L236,60 Z" ${zStyle('traps')}><title>斜方肌</title></path>
        <!-- Side & Rear Delts -->
        <ellipse data-zone="side_delt" cx="228" cy="64" rx="5.5" ry="7.5" ${zStyle('side_delt')}><title>中束三角肌</title></ellipse>
        <ellipse data-zone="side_delt" cx="282" cy="64" rx="5.5" ry="7.5" ${zStyle('side_delt')}><title>中束三角肌</title></ellipse>
        <ellipse data-zone="rear_delt" cx="234" cy="63" rx="6" ry="7" ${zStyle('rear_delt')}><title>後束三角肌 / 肩袖</title></ellipse>
        <ellipse data-zone="rear_delt" cx="276" cy="63" rx="6" ry="7" ${zStyle('rear_delt')}><title>後束三角肌 / 肩袖</title></ellipse>
        <!-- Mid Back (Rhomboids / Mid-Lower Traps) -->
        <path data-zone="mid_back" d="M244,68 L266,68 L263,90 L247,90 Z" ${zStyle('mid_back')}><title>菱形肌 / 中背</title></path>
        <!-- Lats (Broad V-Taper Wing L & R) -->
        <path data-zone="lats" d="M236,71 L244,72 L246,104 L238,98 Z" ${zStyle('lats')}><title>背闊肌 / 大圓肌</title></path>
        <path data-zone="lats" d="M274,71 L266,72 L264,104 L272,98 Z" ${zStyle('lats')}><title>背闊肌 / 大圓肌</title></path>
        <!-- Lower Back (Erector Spinae) -->
        <path data-zone="lower_back" d="M246,92 L264,92 L266,113 L244,113 Z" ${zStyle('lower_back')}><title>豎脊肌 / 下背</title></path>
        <!-- Triceps -->
        <rect data-zone="triceps" x="222" y="72" width="10" height="25" rx="5" ${zStyle('triceps')}><title>肱三頭肌</title></rect>
        <rect data-zone="triceps" x="278" y="72" width="10" height="25" rx="5" ${zStyle('triceps')}><title>肱三頭肌</title></rect>
        <!-- Forearms Back -->
        <path data-zone="forearms" d="M222,98 L231,98 L227,124 L220,124 Z" ${zStyle('forearms')}><title>前臂肌群</title></path>
        <path data-zone="forearms" d="M279,98 L288,98 L290,124 L283,124 Z" ${zStyle('forearms')}><title>前臂肌群</title></path>
        <!-- Glutes (L & R rounded sculpted) -->
        <path data-zone="glutes" d="M238,114 Q246,112 254,117 L254,138 Q242,140 237,130 Z" ${zStyle('glutes')}><title>臀大肌 / 臀中肌</title></path>
        <path data-zone="glutes" d="M272,114 Q264,112 256,117 L256,138 Q268,140 273,130 Z" ${zStyle('glutes')}><title>臀大肌 / 臀中肌</title></path>
        <!-- Hamstrings -->
        <path data-zone="hamstrings" d="M238,138 L253,139 L251,170 L240,170 Z" ${zStyle('hamstrings')}><title>腿後側膕繩肌</title></path>
        <path data-zone="hamstrings" d="M272,138 L257,139 L259,170 L270,170 Z" ${zStyle('hamstrings')}><title>腿後側膕繩肌</title></path>
        <!-- Calves (Gastroc + Soleus) -->
        <path data-zone="calves" d="M239,174 Q236,188 242,214 L249,214 Q253,188 250,174 Z" ${zStyle('calves')}><title>小腿肌群</title></path>
        <path data-zone="calves" d="M271,174 Q274,188 268,214 L261,214 Q257,188 260,174 Z" ${zStyle('calves')}><title>小腿肌群</title></path>
        <!-- Feet -->
        <ellipse cx="245" cy="220" rx="5.5" ry="3.5" fill="#94a3b8" opacity="0.35" />
        <ellipse cx="265" cy="220" rx="5.5" ry="3.5" fill="#94a3b8" opacity="0.35" />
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
