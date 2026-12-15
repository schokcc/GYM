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
const POSE_TEMPLATES = {
  // ================= SYMMETRICAL FRONT / BACK POSES (HEVY-CLEAN!) =================
  pullup: {
    mode: 'sym', view: 'back', equip: 'pullup_bar_wide',
    // Hands locked firmly on bar (x=68,152 y=18). Body rises smoothly, natural ~25px upper arms!
    musclePart: 'lats', arrow: [110, 66, 110, 32],
    a: { headY:46, shY:60, shW:18, waistY:88, waistW:12, el:[72,40], wr:[68,18], kn:[103,110], an:[108,128], barY:18 },
    b: { headY:12, shY:28, shW:19, waistY:56, waistW:12, el:[68,42], wr:[68,18], kn:[103,80], an:[108,100], barY:18 }
  },
  lat_pulldown: {
    mode: 'sym', view: 'back', equip: 'pulldown_sym',
    musclePart: 'lats', arrow: [110, 18, 110, 48],
    a: { headY:50, shY:64, shW:18, waistY:94, waistW:13, el:[76,40], wr:[64,18], kn:[88,96], an:[88,126], barY:18 },
    b: { headY:50, shY:64, shW:18, waistY:94, waistW:13, el:[68,78], wr:[70,52], kn:[88,96], an:[88,126], barY:52 }
  },
  ohp_seated: {
    mode: 'sym', view: 'front', equip: 'bench_sym_seat', handEquip: true,
    musclePart: 'delts', arrow: [168, 52, 168, 18],
    a: { headY:36, shY:52, shW:18, waistY:86, waistW:13, el:[72,60], wr:[72,40], kn:[88,92], an:[88,126] },
    b: { headY:36, shY:52, shW:18, waistY:86, waistW:13, el:[84,32], wr:[86,12], kn:[88,92], an:[88,126] }
  },
  ohp_standing: {
    mode: 'sym', view: 'front', equip: 'floor_sym', handEquip: true,
    musclePart: 'delts', arrow: [178, 52, 178, 16],
    a: { headY:34, shY:50, shW:18, waistY:82, waistW:13, el:[74,58], wr:[74,38], kn:[100,104], an:[98,128] },
    b: { headY:34, shY:50, shW:18, waistY:82, waistW:13, el:[86,30], wr:[88,12], kn:[100,104], an:[98,128] }
  },
  lat_raise: {
    mode: 'sym', view: 'front', equip: 'floor_sym', handEquip: true,
    musclePart: 'delts', arrow: [150, 80, 174, 48],
    a: { headY:28, shY:44, shW:18, waistY:78, waistW:13, el:[84,64], wr:[82,84], kn:[100,104], an:[98,128] },
    b: { headY:28, shY:44, shW:18, waistY:78, waistW:13, el:[64,46], wr:[42,46], kn:[100,104], an:[98,128] }
  },
  cable_lat_raise: {
    mode: 'sym', view: 'front', equip: 'cable_left_low',
    musclePart: 'delts_right', arrow: [148, 80, 178, 44],
    a: { headY:28, shY:44, shW:18, waistY:78, waistW:13, el:[80,66], wr:[94,82], elR:[132,66], wrR:[116,84], kn:[100,104], an:[98,128] },
    b: { headY:28, shY:44, shW:18, waistY:78, waistW:13, el:[80,66], wr:[94,82], elR:[154,46], wrR:[176,46], kn:[100,104], an:[98,128] }
  },
  upright_row: {
    mode: 'sym', view: 'front', equip: 'floor_sym', handEquip: true,
    musclePart: 'delts', arrow: [148, 80, 148, 46],
    a: { headY:28, shY:44, shW:18, waistY:78, waistW:13, el:[86,64], wr:[92,84], kn:[100,104], an:[98,128] },
    b: { headY:28, shY:44, shW:18, waistY:78, waistW:13, el:[70,40], wr:[90,54], kn:[100,104], an:[98,128] }
  },
  shrug: {
    mode: 'sym', view: 'front', equip: 'floor_sym', handEquip: true,
    musclePart: 'traps', arrow: [142, 48, 142, 32],
    a: { headY:28, shY:48, shW:18, waistY:80, waistW:13, el:[86,68], wr:[84,88], kn:[100,104], an:[98,128] },
    b: { headY:28, shY:38, shW:18, waistY:80, waistW:13, el:[86,58], wr:[84,78], kn:[100,104], an:[98,128] }
  },
  bicep_curl: {
    mode: 'sym', view: 'front', equip: 'floor_sym', handEquip: true,
    musclePart: 'biceps', arrow: [144, 82, 144, 52],
    a: { headY:28, shY:44, shW:18, waistY:78, waistW:13, el:[86,66], wr:[84,88], kn:[100,104], an:[98,128] },
    b: { headY:28, shY:44, shW:18, waistY:78, waistW:13, el:[86,66], wr:[88,48], kn:[100,104], an:[98,128] }
  },
  cable_fly_high: {
    mode: 'sym', view: 'front', equip: 'cable_sym_high',
    musclePart: 'chest', arrow: [172, 34, 134, 76],
    a: { headY:30, shY:46, shW:18, waistY:80, waistW:13, el:[66,38], wr:[44,28], kn:[98,104], an:[94,128] },
    b: { headY:30, shY:46, shW:18, waistY:80, waistW:13, el:[84,66], wr:[104,76], kn:[98,104], an:[94,128] }
  },
  cable_fly_mid: {
    mode: 'sym', view: 'front', equip: 'cable_sym_mid',
    musclePart: 'chest', arrow: [172, 36, 134, 36],
    a: { headY:30, shY:46, shW:18, waistY:80, waistW:13, el:[68,50], wr:[46,50], kn:[98,104], an:[94,128] },
    b: { headY:30, shY:46, shW:18, waistY:80, waistW:13, el:[82,58], wr:[104,56], kn:[98,104], an:[94,128] }
  },
  cable_fly_low: {
    mode: 'sym', view: 'front', equip: 'cable_sym_low',
    musclePart: 'chest', arrow: [172, 88, 138, 48],
    a: { headY:30, shY:46, shW:18, waistY:80, waistW:13, el:[70,68], wr:[52,86], kn:[98,104], an:[94,128] },
    b: { headY:30, shY:46, shW:18, waistY:80, waistW:13, el:[82,56], wr:[104,48], kn:[98,104], an:[94,128] }
  },
  pec_deck_fly: {
    mode: 'sym', view: 'front', equip: 'pec_deck_mach',
    musclePart: 'chest', arrow: [170, 32, 130, 32],
    a: { headY:34, shY:50, shW:18, waistY:86, waistW:13, el:[64,56], wr:[60,40], kn:[88,92], an:[88,126] },
    b: { headY:34, shY:50, shW:18, waistY:86, waistW:13, el:[84,58], wr:[100,46], kn:[88,92], an:[88,126] }
  },
  reverse_pec_deck: {
    mode: 'sym', view: 'back', equip: 'bench_sym_seat',
    musclePart: 'rear_delts', arrow: [130, 36, 172, 36],
    a: { headY:34, shY:50, shW:18, waistY:86, waistW:13, el:[84,60], wr:[98,52], kn:[88,92], an:[88,126] },
    b: { headY:34, shY:50, shW:18, waistY:86, waistW:13, el:[68,52], wr:[46,52], kn:[88,92], an:[88,126] }
  },
  band_pull_apart: {
    mode: 'sym', view: 'back', equip: 'band_sym',
    musclePart: 'rear_delts', arrow: [132, 34, 172, 34],
    a: { headY:28, shY:44, shW:18, waistY:78, waistW:13, el:[84,54], wr:[98,48], kn:[100,104], an:[98,128] },
    b: { headY:28, shY:44, shW:18, waistY:78, waistW:13, el:[68,48], wr:[46,48], kn:[100,104], an:[98,128] }
  },
  sumo_squat: {
    mode: 'sym', view: 'front', equip: 'floor_sym', handEquip: true, handSide: 'center', dbOrient: 'vert',
    musclePart: 'quads', arrow: [152, 54, 152, 84],
    a: { headY:26, shY:42, shW:18, waistY:74, waistW:13, el:[96,62], wr:[106,80], kn:[82,98], an:[72,128] },
    b: { headY:48, shY:64, shW:18, waistY:94, waistW:13, el:[96,82], wr:[106,102], kn:[68,98], an:[72,128] }
  },
  chinup: {
    mode: 'sym', view: 'back', equip: 'pullup_bar_wide',
    musclePart: 'lats_biceps', arrow: [110, 66, 110, 30],
    a: { headY:46, shY:60, shW:18, waistY:88, waistW:12, el:[86,39], wr:[84,18], kn:[103,110], an:[108,128], barY:18 },
    b: { headY:12, shY:28, shW:19, waistY:56, waistW:12, el:[78,41], wr:[84,18], kn:[103,80], an:[108,100], barY:18 }
  },
  close_pulldown: {
    mode: 'sym', view: 'back', equip: 'pulldown_sym',
    musclePart: 'lats', arrow: [110, 22, 110, 56],
    a: { headY:50, shY:64, shW:18, waistY:94, waistW:13, el:[86,44], wr:[98,22], kn:[88,96], an:[88,126], barY:22 },
    b: { headY:50, shY:64, shW:18, waistY:94, waistW:13, el:[82,82], wr:[96,59], kn:[88,96], an:[88,126], barY:59 }
  },
  cable_rear_cross: {
    mode: 'sym', view: 'back', equip: 'cable_sym_mid',
    musclePart: 'rear_delts', arrow: [130, 36, 170, 36],
    a: { headY:30, shY:46, shW:18, waistY:80, waistW:13, el:[88,66], wr:[104,54], kn:[98,104], an:[94,128] },
    b: { headY:30, shY:46, shW:18, waistY:80, waistW:13, el:[70,48], wr:[48,48], kn:[98,104], an:[94,128] }
  },
  sumo_deadlift: {
    mode: 'sym', view: 'front', equip: 'floor_sym', handEquip: true,
    musclePart: 'glutes_quads', arrow: [158, 96, 158, 62],
    a: { headY:42, shY:58, shW:18, waistY:88, waistW:13, el:[95,83], wr:[98,108], kn:[70,96], an:[66,128] },
    b: { headY:22, shY:38, shW:18, waistY:70, waistW:13, el:[95,62], wr:[98,86], kn:[78,96], an:[66,128] }
  },
  hip_abduction: {
    mode: 'sym', view: 'front', equip: 'hip_abduction_machine',
    musclePart: 'glutes', arrow: [130, 96, 166, 96],
    a: { headY:32, shY:48, shW:18, waistY:84, waistW:13, el:[84,70], wr:[82,88], kn:[98,94], an:[96,126] },
    b: { headY:32, shY:48, shW:18, waistY:84, waistW:13, el:[84,70], wr:[82,88], kn:[68,94], an:[66,126] }
  },
  st_neck: {
    mode: 'sym', view: 'front', equip: 'floor_sym',
    musclePart: 'traps', arrow: [110, 16, 134, 24],
    a: { headY:28, headX:110, shY:46, shW:18, waistY:80, waistW:13, el:[88,68], wr:[86,90], elR:[142,32], wrR:[114,22], kn:[100,104], an:[98,128] },
    b: { headY:32, headX:124, shY:46, shW:18, waistY:80, waistW:13, el:[88,70], wr:[86,94], elR:[146,36], wrR:[124,24], kn:[100,104], an:[98,128] }
  },
  st_levator_scap: {
    mode: 'side', faceDir: 1, equip: 'floor',
    highlight: [100, 38, 10, 10], arrow: [118, 28, 134, 48],
    a: { head:[116,30], neck:[108,38], sh:[102,46], el:[126,38], wr:[110,24], hip:[102,80], kn:[102,102], an:[102,124] },
    b: { head:[126,42], neck:[114,44], sh:[102,46], el:[134,44], wr:[118,32], hip:[102,80], kn:[102,102], an:[102,124] }
  },
  st_chin_tuck: {
    mode: 'side', faceDir: 1, equip: 'floor',
    highlight: [100, 34, 9, 10], arrow: [126, 30, 104, 30],
    a: { head:[116,28], neck:[110,38], sh:[106,46], el:[126,50], wr:[126,34], hip:[106,80], kn:[106,102], an:[106,124] },
    b: { head:[104,27], neck:[104,38], sh:[106,46], el:[122,50], wr:[114,32], hip:[106,80], kn:[106,102], an:[106,124] }
  },
  st_neck_chest_open: {
    mode: 'side', faceDir: 1, equip: 'floor',
    highlight: [114, 44, 12, 11], arrow: [116, 26, 98, 16],
    a: { head:[108,28], neck:[106,38], sh:[106,46], el:[92,64], wr:[84,80], hip:[106,80], kn:[106,102], an:[106,124] },
    b: { head:[96,24], neck:[102,36], sh:[108,46], el:[88,64], wr:[78,78], hip:[108,80], kn:[106,102], an:[106,124] }
  },
  st_tricep: {
    mode: 'sym', view: 'back', equip: 'floor_sym',
    musclePart: 'triceps_right', arrow: [130, 14, 110, 18],
    a: { headY:30, shY:46, shW:18, waistY:80, waistW:13, el:[90,26], wr:[120,22], elR:[126,20], wrR:[114,40], kn:[100,104], an:[98,128] },
    b: { headY:30, shY:46, shW:18, waistY:80, waistW:13, el:[88,24], wr:[114,18], elR:[118,18], wrR:[108,42], kn:[100,104], an:[98,128] }
  },
  // True Lateral Side Bend (frontal view: upright -> leaning sideways with top arm arching overhead!)
  st_side_bend: {
    mode: 'sym', view: 'front', equip: 'floor_sym',
    musclePart: 'oblique_left', arrow: [112, 16, 146, 30],
    a: { headY:28, headX:110, shY:46, shW:18, shShift:0, waistY:80, waistW:13, el:[94,24], wr:[108,12], elR:[132,66], wrR:[132,88], kn:[99,104], an:[98,128] },
    b: { headY:34, headX:130, shY:50, shW:18, shShift:12, waistY:80, waistW:13, el:[116,22], wr:[144,24], elR:[138,72], wrR:[136,96], kn:[99,104], an:[98,128] }
  },

  // ================= VERIFIED ANATOMICAL SIDE-PROFILE POSES =================
  // faceDir: +1 means facing RIGHT, -1 means facing LEFT, 'up' lying face-up, 'down' lying face-down
  bench_flat_press: {
    mode: 'side', faceDir: 'up', equip: 'bench_flat', barPos: 'wr',
    highlight: [118, 76, 15, 7], arrow: [124, 62, 124, 24],
    a: { head:[160,78], neck:[144,80], sh:[134,80], el:[120,89], wr:[124,65], hip:[88,82], kn:[60,84], an:[56,118] },
    b: { head:[160,78], neck:[144,80], sh:[134,80], el:[130,54], wr:[128,28], hip:[88,82], kn:[60,84], an:[56,118] }
  },
  bench_incline_press: {
    mode: 'side', faceDir: 'up', equip: 'bench_incline', barPos: 'wr',
    highlight: [130, 62, 14, 7], arrow: [132, 46, 132, 16],
    a: { head:[158,44], neck:[145,54], sh:[136,60], el:[124,72], wr:[132,48], hip:[96,86], kn:[66,88], an:[62,118] },
    b: { head:[158,44], neck:[145,54], sh:[136,60], el:[136,38], wr:[136,18], hip:[96,86], kn:[66,88], an:[62,118] }
  },
  bench_decline_press: {
    mode: 'side', faceDir: 'up', equip: 'bench_decline', barPos: 'wr',
    highlight: [122, 90, 15, 7], arrow: [130, 76, 130, 42],
    a: { head:[164,100], neck:[148,96], sh:[138,94], el:[124,104], wr:[130,80], hip:[92,76], kn:[64,72], an:[54,94] },
    b: { head:[164,100], neck:[148,96], sh:[138,94], el:[134,70], wr:[132,46], hip:[92,76], kn:[64,72], an:[54,94] }
  },
  bench_flat_fly: {
    mode: 'sym', view: 'front', equip: 'bench_flat_sym', handEquip: true,
    musclePart: 'chest', arrow: [44, 62, 94, 54],
    a: { headY:34, shY:50, shW:18, waistY:86, waistW:13, el:[66,58], wr:[44,62], kn:[84,96], an:[84,126] },
    b: { headY:34, shY:50, shW:18, waistY:86, waistW:13, el:[84,56], wr:[98,52], kn:[84,96], an:[84,126] }
  },
  bench_incline_fly: {
    mode: 'sym', view: 'front', equip: 'bench_incline_sym', handEquip: true,
    musclePart: 'chest', arrow: [46, 54, 94, 28],
    a: { headY:24, shY:40, shW:18, waistY:76, waistW:13, el:[68,50], wr:[46,54], kn:[88,92], an:[88,126] },
    b: { headY:24, shY:40, shW:18, waistY:76, waistW:13, el:[86,40], wr:[98,30], kn:[88,92], an:[88,126] }
  },
  floor_press: {
    mode: 'side', faceDir: 'up', equip: 'mat', barPos: 'wr',
    highlight: [118, 102, 15, 6], arrow: [128, 86, 128, 52],
    a: { head:[162,104], neck:[146,108], sh:[136,108], el:[116,114], wr:[120,90], hip:[90,110], kn:[66,86], an:[52,118] },
    b: { head:[162,104], neck:[146,108], sh:[136,108], el:[134,85], wr:[132,60], hip:[90,110], kn:[66,86], an:[52,118] }
  },
  pushup_flat: {
    mode: 'side', faceDir: 'down', equip: 'mat',
    highlight: [134, 82, 15, 7], arrow: [144, 96, 144, 62],
    a: { head:[174,98], neck:[158,100], sh:[148,102], el:[128,96], wr:[148,118], hip:[98,106], kn:[66,112], an:[40,118] },
    b: { head:[174,64], neck:[158,68], sh:[148,72], el:[148,96], wr:[148,118], hip:[98,88], kn:[66,104], an:[40,118] }
  },
  pushup_incline: {
    mode: 'side', faceDir: 'down', equip: 'bench_front',
    highlight: [128, 68, 14, 7], arrow: [140, 78, 140, 52],
    a: { head:[164,62], neck:[150,70], sh:[142,74], el:[126,80], wr:[148,86], hip:[96,92], kn:[68,106], an:[42,118] },
    b: { head:[160,42], neck:[146,50], sh:[138,56], el:[142,72], wr:[148,86], hip:[94,80], kn:[68,100], an:[42,118] }
  },
  pushup_decline: {
    mode: 'side', faceDir: 'down', equip: 'step_rear',
    highlight: [134, 84, 15, 7], arrow: [148, 96, 148, 64],
    a: { head:[172,94], neck:[158,96], sh:[148,96], el:[128,104], wr:[148,118], hip:[98,90], kn:[70,88], an:[42,88] },
    b: { head:[172,70], neck:[158,72], sh:[148,74], el:[148,96], wr:[148,118], hip:[98,78], kn:[70,83], an:[42,88] }
  },
  dip_chest: {
    mode: 'side', faceDir: 1, equip: 'dip_bars',
    highlight: [114, 56, 14, 9], arrow: [110, 68, 110, 34],
    a: { head:[128,50], neck:[120,58], sh:[114,64], el:[90,58], wr:[104,78], hip:[102,92], kn:[96,112], an:[82,110] },
    b: { head:[122,26], neck:[114,34], sh:[108,42], el:[106,60], wr:[104,78], hip:[106,74], kn:[102,98], an:[90,106] }
  },
  machine_chest_press: {
    mode: 'side', faceDir: 1, equip: 'machine_press', noFK: true,
    highlight: [104, 56, 14, 8], arrow: [108, 56, 148, 56],
    a: { head:[94,34], neck:[94,44], sh:[94,52], el:[76,66], wr:[100,56], hip:[94,92], kn:[128,94], an:[128,124] },
    b: { head:[94,34], neck:[94,44], sh:[94,52], el:[118,54], wr:[144,56], hip:[94,92], kn:[128,94], an:[128,124] }
  },
  band_chest_press: {
    mode: 'side', faceDir: 1, equip: 'band_wall', noFK: true,
    highlight: [114, 52, 14, 8], arrow: [114, 52, 160, 52],
    a: { head:[110,28], neck:[108,38], sh:[106,46], el:[88,54], wr:[112,52], hip:[104,78], kn:[118,100], an:[116,124], kn2:[90,100], an2:[84,124] },
    b: { head:[112,28], neck:[110,38], sh:[108,46], el:[134,50], wr:[160,52], hip:[104,78], kn:[118,100], an:[116,124], kn2:[90,100], an2:[84,124] }
  },
  one_arm_row: {
    mode: 'side', faceDir: 1, equip: 'bench_row', barPos: 'wr',
    highlight: [116, 60, 16, 8], arrow: [134, 108, 114, 74],
    a: { head:[160,56], neck:[144,60], sh:[134,62], el:[134,86], wr:[134,110], hip:[88,68], kn:[90,90], an:[64,90], kn2:[108,100], an2:[110,124] },
    b: { head:[160,56], neck:[144,60], sh:[134,62], el:[112,56], wr:[114,80], hip:[88,68], kn:[90,90], an:[64,90], kn2:[108,100], an2:[110,124] }
  },
  bent_row: {
    mode: 'side', faceDir: 1, equip: 'floor', barPos: 'wr',
    highlight: [118, 56, 17, 8], arrow: [136, 102, 116, 72],
    a: { head:[162,46], neck:[146,52], sh:[134,58], el:[136,84], wr:[136,108], hip:[88,70], kn:[102,96], an:[96,124] },
    b: { head:[162,46], neck:[146,52], sh:[134,58], el:[112,54], wr:[116,78], hip:[88,70], kn:[102,96], an:[96,124] }
  },
  chest_supported_row: {
    mode: 'side', faceDir: 1, equip: 'bench_incline_prone', barPos: 'wr',
    highlight: [124, 56, 16, 8], arrow: [138, 102, 118, 72],
    a: { head:[158,40], neck:[144,50], sh:[136,56], el:[138,82], wr:[138,106], hip:[96,84], kn:[72,102], an:[52,122] },
    b: { head:[158,40], neck:[144,50], sh:[136,56], el:[114,54], wr:[122,78], hip:[96,84], kn:[72,102], an:[52,122] }
  },
  pullover: {
    mode: 'side', faceDir: 'up', equip: 'bench_flat', barPos: 'wr', dbOrient: 'vert',
    highlight: [118, 76, 16, 7], arrow: [180, 62, 130, 32],
    a: { head:[156,78], neck:[140,80], sh:[132,80], el:[158,70], wr:[180,64], hip:[88,82], kn:[60,84], an:[56,118] },
    b: { head:[156,78], neck:[140,80], sh:[132,80], el:[132,54], wr:[128,30], hip:[88,82], kn:[60,84], an:[56,118] }
  },
  inverted_row: {
    mode: 'side', faceDir: 'up', equip: 'inverted_bar',
    highlight: [104, 84, 16, 8], arrow: [110, 98, 110, 64],
    a: { head:[72,94], neck:[86,96], sh:[94,98], el:[97,78], wr:[106,56], hip:[136,106], kn:[162,114], an:[184,122] },
    b: { head:[76,62], neck:[90,66], sh:[98,70], el:[92,84], wr:[106,56], hip:[138,88], kn:[162,104], an:[184,122] }
  },
  straight_arm_pulldown: {
    mode: 'side', faceDir: 1, equip: 'cable_top',
    highlight: [96, 56, 14, 12], arrow: [148, 40, 104, 86],
    a: { head:[104,30], neck:[98,40], sh:[96,48], el:[126,42], wr:[152,36], hip:[84,80], kn:[92,102], an:[88,124] },
    b: { head:[104,30], neck:[98,40], sh:[96,48], el:[94,70], wr:[92,90], hip:[84,80], kn:[92,102], an:[88,124] }
  },
  seated_row: {
    mode: 'side', faceDir: 1, equip: 'cable_row_seat', noFK: true,
    highlight: [90, 64, 14, 11], arrow: [152, 70, 104, 70],
    a: { head:[94,40], neck:[92,50], sh:[92,60], el:[124,66], wr:[154,68], hip:[88,96], kn:[128,96], an:[160,114] },
    b: { head:[94,40], neck:[92,50], sh:[92,60], el:[68,72], wr:[104,70], hip:[88,96], kn:[128,96], an:[160,114] }
  },
  machine_row: {
    mode: 'side', faceDir: 1, equip: 'machine_row', noFK: true,
    highlight: [92, 58, 15, 10], arrow: [150, 60, 104, 66],
    a: { head:[104,34], neck:[100,46], sh:[98,52], el:[128,56], wr:[152,58], hip:[92,92], kn:[124,96], an:[122,124] },
    b: { head:[104,34], neck:[100,46], sh:[98,52], el:[74,64], wr:[106,66], hip:[92,92], kn:[124,96], an:[122,124] }
  },
  superman: {
    mode: 'side', faceDir: 'down', equip: 'mat',
    highlight: [108, 106, 22, 6], arrow: [164, 112, 164, 88],
    a: { head:[166,112], neck:[150,114], sh:[138,114], el:[162,114], wr:[184,114], hip:[94,114], kn:[66,116], an:[40,118] },
    b: { head:[166,90], neck:[150,100], sh:[138,104], el:[162,96], wr:[184,86], hip:[94,114], kn:[66,108], an:[40,94] }
  },
  front_raise: {
    mode: 'side', faceDir: 1, equip: 'floor', barPos: 'wr',
    highlight: [112, 46, 12, 8], arrow: [120, 82, 146, 44],
    a: { head:[104,26], neck:[104,36], sh:[104,44], el:[110,64], wr:[116,84], hip:[104,80], kn:[104,102], an:[104,124] },
    b: { head:[104,26], neck:[104,36], sh:[104,44], el:[125,44], wr:[146,43], hip:[104,80], kn:[104,102], an:[104,124] }
  },
  rear_delt_fly: {
    mode: 'side', faceDir: 1, equip: 'floor', barPos: 'wr',
    highlight: [130, 58, 12, 9], arrow: [132, 98, 112, 42],
    a: { head:[156,54], neck:[144,58], sh:[134,62], el:[132,84], wr:[130,104], hip:[86,78], kn:[102,100], an:[96,124] },
    b: { head:[156,54], neck:[144,58], sh:[134,62], el:[124,44], wr:[108,34], hip:[86,78], kn:[102,100], an:[96,124] }
  },
  face_pull: {
    mode: 'side', faceDir: 1, equip: 'cable_mid', noFK: true,
    highlight: [98, 46, 13, 8], arrow: [148, 50, 108, 32],
    a: { head:[100,28], neck:[100,38], sh:[100,46], el:[124,48], wr:[148,50], hip:[98,80], kn:[108,102], an:[104,124] },
    b: { head:[100,28], neck:[100,38], sh:[100,46], el:[78,38], wr:[100,26], hip:[98,80], kn:[108,102], an:[104,124] }
  },
  pike_pushup: {
    mode: 'side', faceDir: 'down', equip: 'mat',
    highlight: [136, 74, 13, 8], arrow: [148, 82, 148, 108],
    a: { head:[150,86], neck:[142,78], sh:[136,70], el:[142,94], wr:[152,118], hip:[100,44], kn:[76,80], an:[52,118] },
    b: { head:[158,106], neck:[150,96], sh:[140,86], el:[128,102], wr:[152,118], hip:[100,52], kn:[76,86], an:[52,118] }
  },
  incline_curl: {
    mode: 'side', faceDir: -1, equip: 'bench_incline', barPos: 'wr',
    highlight: [136, 74, 8, 12], arrow: [140, 100, 122, 70],
    a: { head:[158,44], neck:[145,54], sh:[136,60], el:[140,82], wr:[140,104], hip:[96,86], kn:[66,88], an:[62,118] },
    b: { head:[158,44], neck:[145,54], sh:[136,60], el:[138,82], wr:[118,68], hip:[96,86], kn:[66,88], an:[62,118] }
  },
  preacher_curl: {
    mode: 'side', faceDir: 1, equip: 'bench_preacher', barPos: 'wr',
    highlight: [113, 66, 9, 10], arrow: [148, 86, 122, 50],
    a: { head:[100,40], neck:[100,50], sh:[102,56], el:[124,78], wr:[148,90], hip:[84,94], kn:[116,96], an:[116,124] },
    b: { head:[100,40], neck:[100,50], sh:[102,56], el:[124,78], wr:[122,52], hip:[84,94], kn:[116,96], an:[116,124] }
  },
  cable_bicep_curl: {
    mode: 'side', faceDir: 1, equip: 'cable_low',
    highlight: [104, 58, 9, 12], arrow: [134, 88, 124, 50],
    a: { head:[96,26], neck:[96,36], sh:[96,44], el:[104,66], wr:[128,88], hip:[96,80], kn:[96,102], an:[96,124] },
    b: { head:[96,26], neck:[96,36], sh:[96,44], el:[104,66], wr:[122,48], hip:[96,80], kn:[96,102], an:[96,124] }
  },
  tricep_overhead: {
    mode: 'side', faceDir: 1, equip: 'floor', barPos: 'wr', dbOrient: 'vert',
    highlight: [104, 34, 9, 12], arrow: [88, 40, 108, 12],
    a: { head:[112,30], neck:[110,40], sh:[110,48], el:[106,26], wr:[90,42], hip:[110,80], kn:[110,102], an:[110,124] },
    b: { head:[112,30], neck:[110,40], sh:[110,48], el:[108,26], wr:[110,10], hip:[110,80], kn:[110,102], an:[110,124] }
  },
  skullcrusher: {
    mode: 'side', faceDir: 'up', equip: 'bench_flat', barPos: 'wr',
    highlight: [134, 64, 9, 12], arrow: [156, 64, 134, 32],
    a: { head:[160,78], neck:[144,80], sh:[134,80], el:[138,54], wr:[160,64], hip:[88,82], kn:[60,84], an:[56,118] },
    b: { head:[160,78], neck:[144,80], sh:[134,80], el:[136,54], wr:[136,30], hip:[88,82], kn:[60,84], an:[56,118] }
  },
  tricep_kickback: {
    mode: 'side', faceDir: 1, equip: 'floor', barPos: 'wr',
    highlight: [122, 60, 12, 7], arrow: [114, 86, 84, 62],
    a: { head:[162,50], neck:[146,56], sh:[134,62], el:[114,64], wr:[114,88], hip:[88,70], kn:[102,96], an:[96,124] },
    b: { head:[162,50], neck:[146,56], sh:[134,62], el:[114,64], wr:[84,62], hip:[88,70], kn:[102,96], an:[96,124] }
  },
  cable_pushdown: {
    mode: 'side', faceDir: 1, equip: 'cable_top',
    highlight: [108, 60, 9, 12], arrow: [132, 52, 124, 90],
    a: { head:[102,28], neck:[102,38], sh:[102,46], el:[110,68], wr:[134,54], hip:[98,80], kn:[104,102], an:[102,124] },
    b: { head:[102,28], neck:[102,38], sh:[102,46], el:[110,68], wr:[122,92], hip:[98,80], kn:[104,102], an:[102,124] }
  },
  cable_overhead_tricep: {
    mode: 'side', faceDir: 1, equip: 'cable_back_low',
    highlight: [120, 38, 11, 10], arrow: [106, 36, 162, 22],
    a: { head:[130,36], neck:[120,46], sh:[116,52], el:[136,36], wr:[110,38], hip:[98,84], kn:[116,102], an:[114,124], kn2:[88,102], an2:[78,124] },
    b: { head:[130,36], neck:[120,46], sh:[116,52], el:[140,38], wr:[164,24], hip:[98,84], kn:[116,102], an:[114,124], kn2:[88,102], an2:[78,124] }
  },
  bench_dip: {
    mode: 'side', faceDir: 1, equip: 'bench_rear',
    highlight: [98, 72, 9, 11], arrow: [114, 94, 114, 66],
    a: { head:[116,56], neck:[112,68], sh:[108,74], el:[84,74], wr:[84,88], hip:[110,102], kn:[142,106], an:[172,118] },
    b: { head:[116,40], neck:[112,50], sh:[108,58], el:[92,72], wr:[84,88], hip:[110,88], kn:[142,98], an:[172,118] }
  },
  farmer_walk: {
    mode: 'side', faceDir: 1, equip: 'floor', barPos: 'wr',
    highlight: [114, 78, 10, 12], arrow: [124, 100, 158, 100],
    a: { head:[110,26], neck:[110,36], sh:[110,44], el:[112,66], wr:[114,88], hip:[110,78], kn:[124,100], an:[130,124], kn2:[96,100], an2:[88,124] },
    b: { head:[112,26], neck:[112,36], sh:[112,44], el:[110,66], wr:[110,88], hip:[112,78], kn:[98,100], an:[92,124], kn2:[126,100], an2:[134,124] }
  },
  back_squat: {
    mode: 'side', faceDir: 1, equip: 'floor', barPos: 'sh',
    highlight: [106, 90, 17, 14], arrow: [88, 60, 88, 94],
    a: { head:[112,24], neck:[110,34], sh:[110,42], el:[98,56], wr:[104,40], hip:[108,70], kn:[112,98], an:[110,124] },
    b: { head:[126,50], neck:[116,60], sh:[112,66], el:[102,78], wr:[106,64], hip:[90,96], kn:[122,94], an:[110,124] }
  },
  front_squat: {
    mode: 'side', faceDir: 1, equip: 'floor', barPos: 'front_sh',
    highlight: [114, 92, 17, 14], arrow: [90, 60, 90, 94],
    a: { head:[110,24], neck:[110,34], sh:[110,42], el:[136,44], wr:[118,40], hip:[108,70], kn:[112,98], an:[110,124] },
    b: { head:[116,50], neck:[114,60], sh:[112,66], el:[138,68], wr:[120,64], hip:[90,96], kn:[122,94], an:[110,124] }
  },
  goblet_squat: {
    mode: 'side', faceDir: 1, equip: 'floor', barPos: 'wr', dbOrient: 'vert',
    highlight: [110, 92, 17, 14], arrow: [88, 62, 88, 94],
    a: { head:[112,24], neck:[110,34], sh:[110,42], el:[120,56], wr:[128,46], hip:[108,70], kn:[112,98], an:[110,124] },
    b: { head:[122,50], neck:[114,60], sh:[112,66], el:[122,80], wr:[130,70], hip:[90,96], kn:[122,94], an:[110,124] }
  },
  conv_deadlift: {
    mode: 'side', faceDir: 1, equip: 'floor', barPos: 'wr',
    highlight: [96, 84, 16, 18], arrow: [130, 106, 130, 72],
    a: { head:[152,56], neck:[136,66], sh:[128,72], el:[128,92], wr:[128,112], hip:[84,86], kn:[116,98], an:[106,124] },
    b: { head:[110,26], neck:[110,36], sh:[110,44], el:[112,64], wr:[114,84], hip:[110,76], kn:[110,100], an:[110,124] }
  },
  rdl: {
    mode: 'side', faceDir: 1, equip: 'floor', barPos: 'wr',
    highlight: [92, 90, 14, 16], arrow: [130, 82, 130, 108],
    a: { head:[110,24], neck:[110,34], sh:[110,42], el:[112,64], wr:[114,84], hip:[108,76], kn:[110,100], an:[110,124] },
    b: { head:[138,58], neck:[128,64], sh:[118,68], el:[118,90], wr:[118,110], hip:[84,78], kn:[100,100], an:[100,124] }
  },
  good_morning: {
    mode: 'side', faceDir: 1, equip: 'floor', barPos: 'sh',
    highlight: [92, 86, 15, 16], arrow: [134, 40, 146, 66],
    a: { head:[110,24], neck:[110,34], sh:[110,42], el:[98,56], wr:[104,40], hip:[108,76], kn:[110,100], an:[110,124] },
    b: { head:[140,66], neck:[128,68], sh:[118,70], el:[110,82], wr:[114,68], hip:[84,78], kn:[100,100], an:[100,124] }
  },
  lunge: {
    mode: 'side', faceDir: 1, equip: 'floor', barPos: 'wr',
    highlight: [120, 92, 17, 13], arrow: [114, 66, 114, 94],
    a: { head:[112,26], neck:[110,36], sh:[110,44], el:[110,64], wr:[110,84], hip:[108,76], kn:[130,98], an:[136,124], kn2:[90,100], an2:[80,124] },
    b: { head:[114,46], neck:[112,56], sh:[112,64], el:[110,84], wr:[110,102], hip:[108,92], kn:[140,94], an:[140,124], kn2:[84,118], an2:[62,122] }
  },
  bulgarian_split: {
    mode: 'side', faceDir: 1, equip: 'step_rear', barPos: 'wr',
    highlight: [124, 92, 17, 13], arrow: [118, 66, 118, 94],
    a: { head:[118,28], neck:[116,38], sh:[116,46], el:[116,66], wr:[116,86], hip:[112,76], kn:[132,98], an:[138,124], kn2:[86,94], an2:[56,90] },
    b: { head:[122,48], neck:[118,58], sh:[116,66], el:[116,86], wr:[116,104], hip:[108,94], kn:[140,96], an:[138,124], kn2:[86,114], an2:[56,90] }
  },
  step_up: {
    mode: 'side', faceDir: 1, equip: 'step_front', barPos: 'wr',
    highlight: [124, 80, 16, 13], arrow: [116, 88, 138, 50],
    a: { head:[106,38], neck:[104,48], sh:[104,54], el:[104,74], wr:[104,94], hip:[100,86], kn:[130,84], an:[136,102], kn2:[94,106], an2:[88,124] },
    b: { head:[136,18], neck:[136,28], sh:[136,36], el:[136,54], wr:[136,74], hip:[136,64], kn:[136,86], an:[136,102], kn2:[120,82], an2:[110,100] }
  },
  hip_thrust: {
    mode: 'side', faceDir: 'up', equip: 'bench_hip', barPos: 'hip',
    highlight: [104, 88, 17, 11], arrow: [108, 110, 108, 78],
    a: { head:[72,76], neck:[82,86], sh:[88,90], el:[98,100], wr:[108,104], hip:[114,112], kn:[148,90], an:[154,122] },
    b: { head:[72,70], neck:[82,78], sh:[88,82], el:[100,84], wr:[114,84], hip:[118,84], kn:[152,84], an:[154,122] }
  },
  glute_bridge: {
    mode: 'side', faceDir: 'up', equip: 'mat',
    highlight: [92, 94, 17, 10], arrow: [96, 112, 96, 84],
    a: { head:[168,110], neck:[152,112], sh:[142,114], el:[128,117], wr:[110,118], hip:[100,114], kn:[72,88], an:[60,118] },
    b: { head:[168,110], neck:[152,112], sh:[142,114], el:[128,117], wr:[110,118], hip:[98,86], kn:[68,80], an:[60,118] }
  },
  leg_press: {
    mode: 'side', faceDir: 'up', equip: 'machine_legpress',
    highlight: [118, 86, 17, 13], arrow: [134, 74, 162, 50],
    a: { head:[66,78], neck:[74,88], sh:[82,94], el:[90,106], wr:[104,108], hip:[100,110], kn:[96,80], an:[126,82] },
    b: { head:[66,78], neck:[74,88], sh:[82,94], el:[90,106], wr:[104,108], hip:[100,110], kn:[124,90], an:[148,68] }
  },
  leg_extension: {
    mode: 'side', faceDir: 1, equip: 'machine_legext',
    highlight: [118, 88, 18, 9], arrow: [134, 116, 168, 90],
    a: { head:[88,34], neck:[88,46], sh:[88,52], el:[90,72], wr:[98,90], hip:[92,90], kn:[130,90], an:[130,120] },
    b: { head:[88,34], neck:[88,46], sh:[88,52], el:[90,72], wr:[98,90], hip:[92,90], kn:[130,90], an:[168,90] }
  },
  leg_curl: {
    mode: 'side', faceDir: 'down', equip: 'machine_legcurl',
    highlight: [90, 80, 18, 9], arrow: [50, 88, 86, 56],
    a: { head:[168,78], neck:[152,82], sh:[142,86], el:[150,100], wr:[160,104], hip:[106,86], kn:[74,86], an:[46,88] },
    b: { head:[168,78], neck:[152,82], sh:[142,86], el:[150,100], wr:[160,104], hip:[106,86], kn:[74,86], an:[90,56] }
  },
  calf_raise: {
    mode: 'side', faceDir: 1, equip: 'calf_block', barPos: 'wr',
    highlight: [108, 102, 10, 12], arrow: [134, 114, 134, 92],
    a: { head:[110,25], neck:[110,35], sh:[110,43], el:[110,63], wr:[110,83], hip:[110,75], kn:[110,97], an:[110,117] },
    b: { head:[110,17], neck:[110,27], sh:[110,35], el:[110,55], wr:[110,75], hip:[110,67], kn:[110,89], an:[110,109] }
  },
  seated_calf: {
    mode: 'side', faceDir: 1, equip: 'machine_calf',
    highlight: [132, 106, 10, 12], arrow: [152, 94, 152, 76],
    a: { head:[90,34], neck:[90,46], sh:[90,52], el:[102,68], wr:[118,82], hip:[92,92], kn:[132,94], an:[132,117] },
    b: { head:[90,34], neck:[90,46], sh:[90,52], el:[102,68], wr:[118,74], hip:[92,92], kn:[132,86], an:[132,109] }
  },
  kb_swing: {
    mode: 'side', faceDir: 1, equip: 'floor', barPos: 'wr',
    highlight: [90, 84, 16, 14], arrow: [126, 102, 164, 52],
    a: { head:[140,52], neck:[130,60], sh:[122,66], el:[114,88], wr:[106,108], hip:[86,78], kn:[104,100], an:[102,124] },
    b: { head:[110,26], neck:[110,36], sh:[110,44], el:[134,48], wr:[158,50], hip:[112,78], kn:[110,100], an:[108,124] }
  },
  jump_squat: {
    mode: 'side', faceDir: 1, equip: 'floor',
    highlight: [110, 86, 16, 14], arrow: [112, 82, 112, 24],
    a: { head:[124,52], neck:[116,62], sh:[114,68], el:[118,84], wr:[128,88], hip:[90,96], kn:[122,94], an:[110,124] },
    b: { head:[112,20], neck:[112,29], sh:[112,38], el:[116,24], wr:[118,12], hip:[110,66], kn:[112,88], an:[110,114] }
  },
  plank: {
    mode: 'side', faceDir: 'down', equip: 'mat',
    highlight: [116, 94, 24, 8], arrow: [116, 86, 116, 100],
    a: { head:[174,86], neck:[158,90], sh:[150,92], el:[150,116], wr:[166,117], hip:[100,96], kn:[68,106], an:[40,118] },
    b: { head:[174,84], neck:[158,88], sh:[150,90], el:[150,116], wr:[166,117], hip:[100,94], kn:[68,105], an:[40,118] }
  },
  side_plank: {
    mode: 'side', faceDir: 1, equip: 'mat',
    highlight: [108, 96, 22, 8], arrow: [104, 108, 104, 78],
    a: { head:[166,84], neck:[152,88], sh:[142,92], el:[144,116], wr:[160,116], el2:[142,70], wr2:[142,48], hip:[102,102], kn:[72,109], an:[42,116] },
    b: { head:[166,78], neck:[152,82], sh:[142,88], el:[144,116], wr:[160,116], el2:[142,66], wr2:[142,44], hip:[102,92], kn:[72,104], an:[42,116] }
  },
  dead_bug: {
    mode: 'side', faceDir: 'up', equip: 'mat',
    highlight: [114, 108, 22, 7], arrow: [74, 88, 42, 108],
    a: { head:[166,108], neck:[150,112], sh:[140,112], el:[140,92], wr:[140,72], hip:[94,112], kn:[92,88], an:[66,88] },
    b: { head:[166,108], neck:[150,112], sh:[140,112], el:[162,104], wr:[184,102], hip:[94,112], kn:[68,106], an:[42,108] }
  },
  bird_dog: {
    mode: 'side', faceDir: 'down', equip: 'mat',
    highlight: [110, 78, 20, 8], arrow: [162, 78, 190, 74],
    a: { head:[156,70], neck:[142,76], sh:[134,80], el:[134,100], wr:[134,118], hip:[86,80], kn:[86,116], an:[56,118], el2:[130,100], wr2:[130,118], kn2:[90,116], an2:[60,118] },
    b: { head:[156,70], neck:[142,76], sh:[134,80], el:[156,78], wr:[178,76], hip:[86,80], kn:[56,80], an:[26,80], el2:[130,100], wr2:[130,118], kn2:[90,116], an2:[60,118] }
  },
  crunch: {
    mode: 'side', faceDir: 'up', equip: 'mat',
    highlight: [118, 102, 20, 8], arrow: [156, 100, 130, 76],
    a: { head:[168,106], neck:[152,110], sh:[142,112], el:[154,98], wr:[164,102], hip:[96,112], kn:[70,86], an:[52,118] },
    b: { head:[144,80], neck:[134,90], sh:[128,96], el:[124,80], wr:[136,80], hip:[96,112], kn:[78,86], an:[56,112] }
  },
  reverse_crunch: {
    mode: 'side', faceDir: 'up', equip: 'mat',
    highlight: [108, 106, 18, 8], arrow: [70, 104, 108, 72],
    a: { head:[166,108], neck:[152,112], sh:[142,112], el:[126,116], wr:[108,117], hip:[94,112], kn:[66,100], an:[44,110] },
    b: { head:[166,108], neck:[152,112], sh:[142,112], el:[126,116], wr:[108,117], hip:[100,94], kn:[116,74], an:[96,68] }
  },
  russian_twist: {
    mode: 'sym', view: 'front', equip: 'mat_twist',
    musclePart: 'core', arrow: [64, 96, 156, 96],
    a: { headY:50, headX:100, shY:66, shW:17, shShift:-8, waistY:104, waistW:14, el:[74,82], wr:[64,100], elR:[102,84], wrR:[76,100], kn:[96,86], an:[98,108], knR:[124,86], anR:[122,108] },
    b: { headY:50, headX:120, shY:66, shW:17, shShift:8, waistY:104, waistW:14, el:[118,84], wr:[144,100], elR:[146,82], wrR:[156,100], kn:[96,86], an:[98,108], knR:[124,86], anR:[122,108] }
  },
  v_up: {
    mode: 'side', faceDir: 'up', equip: 'mat',
    highlight: [110, 100, 20, 9], arrow: [168, 100, 118, 50],
    a: { head:[170,108], neck:[156,112], sh:[146,112], el:[168,110], wr:[188,108], hip:[106,112], kn:[72,112], an:[42,112] },
    b: { head:[134,70], neck:[128,80], sh:[124,88], el:[118,66], wr:[110,48], hip:[106,112], kn:[96,80], an:[92,50] }
  },
  hollow_hold: {
    mode: 'side', faceDir: 'up', equip: 'mat',
    highlight: [110, 106, 22, 7], arrow: [110, 114, 110, 102],
    a: { head:[160,96], neck:[150,104], sh:[140,108], el:[162,98], wr:[184,92], hip:[104,112], kn:[70,106], an:[40,98] },
    b: { head:[158,94], neck:[148,102], sh:[138,106], el:[160,96], wr:[182,90], hip:[104,112], kn:[70,104], an:[40,96] }
  },
  mountain_climber: {
    mode: 'side', faceDir: 'down', equip: 'mat', noFK: true,
    highlight: [116, 88, 20, 8], arrow: [64, 110, 116, 94],
    a: { head:[172,66], neck:[158,70], sh:[148,74], el:[148,98], wr:[148,118], hip:[96,88], kn:[68,104], an:[42,118], kn2:[118,98], an2:[106,114] },
    b: { head:[172,66], neck:[158,70], sh:[148,74], el:[148,98], wr:[148,118], hip:[96,88], kn:[122,96], an:[108,114], kn2:[68,104], an2:[42,118] }
  },
  ab_wheel: {
    mode: 'side', faceDir: 'down', equip: 'ab_wheel',
    highlight: [118, 88, 22, 8], arrow: [134, 114, 182, 114],
    a: { head:[130,56], neck:[118,68], sh:[112,74], el:[120,96], wr:[130,114], hip:[84,86], kn:[82,116], an:[50,118] },
    b: { head:[162,92], neck:[148,94], sh:[140,96], el:[162,104], wr:[182,114], hip:[104,98], kn:[82,116], an:[50,118] }
  },
  hanging_leg_raise: {
    mode: 'side', faceDir: 1, equip: 'pullup_bar',
    highlight: [110, 80, 14, 12], arrow: [116, 116, 154, 82],
    a: { head:[110,48], neck:[110,58], sh:[110,64], el:[110,42], wr:[110,18], hip:[110,92], kn:[110,112], an:[110,128] },
    b: { head:[110,48], neck:[110,58], sh:[110,64], el:[110,42], wr:[110,18], hip:[110,92], kn:[136,84], an:[160,78] }
  },
  hanging_knee_raise: {
    mode: 'side', faceDir: 1, equip: 'pullup_bar',
    highlight: [110, 80, 14, 12], arrow: [114, 114, 138, 78],
    a: { head:[110,44], neck:[110,54], sh:[110,60], el:[110,40], wr:[110,18], hip:[110,88], kn:[110,108], an:[110,126] },
    b: { head:[110,44], neck:[110,54], sh:[110,60], el:[110,40], wr:[110,18], hip:[110,86], kn:[136,76], an:[126,96] }
  },
  cable_crunch: {
    mode: 'side', faceDir: 1, equip: 'cable_top',
    highlight: [104, 74, 15, 12], arrow: [110, 52, 128, 90],
    a: { head:[106,42], neck:[102,52], sh:[100,58], el:[116,52], wr:[122,40], hip:[92,92], kn:[92,118], an:[62,120] },
    b: { head:[132,76], neck:[122,76], sh:[114,76], el:[128,84], wr:[134,70], hip:[92,92], kn:[92,118], an:[62,120] }
  },
  woodchop: {
    mode: 'side', faceDir: 1, equip: 'cable_top',
    highlight: [110, 66, 16, 11], arrow: [152, 34, 82, 90],
    a: { head:[110,26], neck:[110,36], sh:[110,44], el:[134,40], wr:[154,32], hip:[110,80], kn:[112,102], an:[110,124] },
    b: { head:[108,30], neck:[108,40], sh:[108,48], el:[92,70], wr:[80,90], hip:[108,80], kn:[118,102], an:[110,124] }
  },
  pallof_press: {
    mode: 'sym', view: 'front', equip: 'cable_left_mid',
    musclePart: 'core', arrow: [144, 58, 168, 58],
    a: { headY:28, shY:44, shW:18, waistY:78, waistW:13, el:[84,62], wr:[104,58], elR:[136,62], wrR:[116,58], kn:[98,104], an:[96,128] },
    b: { headY:28, shY:44, shW:18, waistY:78, waistW:13, el:[94,58], wr:[106,58], elR:[126,58], wrR:[114,58], kn:[98,104], an:[96,128] }
  },

  // --- STRETCH SIDE POSES ---
  st_door_chest: {
    mode: 'side', faceDir: 1, equip: 'wall_right',
    highlight: [122, 50, 14, 8], arrow: [114, 50, 140, 50],
    a: { head:[108,26], neck:[108,36], sh:[110,44], el:[138,44], wr:[148,24], hip:[108,80], kn:[116,102], an:[114,124] },
    b: { head:[120,26], neck:[120,36], sh:[122,44], el:[142,46], wr:[148,24], hip:[116,80], kn:[128,102], an:[120,124] }
  },
  st_child: {
    mode: 'side', faceDir: 'down', equip: 'mat',
    highlight: [116, 96, 22, 8], arrow: [148, 106, 180, 114],
    a: { head:[140,86], neck:[130,88], sh:[118,94], el:[144,102], wr:[168,114], hip:[78,98], kn:[92,116], an:[56,118] },
    b: { head:[150,104], neck:[134,104], sh:[124,104], el:[154,112], wr:[182,116], hip:[72,102], kn:[92,116], an:[56,118] }
  },
  st_cat_cow: {
    mode: 'side', faceDir: 'down', equip: 'mat', keepJoints: true,
    highlight: [112, 82, 26, 9], arrow: [112, 96, 112, 66],
    a: { head:[162,68], neck:[148,78], sh:[138,88], el:[138,104], wr:[138,118], hip:[84,84], kn:[84,116], an:[56,118] },
    b: { head:[152,96], neck:[140,80], sh:[134,74], el:[136,96], wr:[138,118], hip:[84,74], kn:[84,116], an:[56,118] }
  },
  st_cobra: {
    mode: 'side', faceDir: 1, equip: 'mat',
    highlight: [120, 104, 16, 10], arrow: [152, 86, 152, 54],
    a: { head:[164,104], neck:[150,108], sh:[140,110], el:[126,116], wr:[148,118], hip:[96,114], kn:[68,116], an:[42,118] },
    b: { head:[144,58], neck:[138,70], sh:[132,82], el:[140,100], wr:[148,118], hip:[98,112], kn:[68,116], an:[42,118] }
  },
  st_pigeon: {
    mode: 'side', faceDir: 1, equip: 'mat',
    highlight: [106, 102, 18, 10], arrow: [130, 74, 162, 98],
    a: { head:[126,56], neck:[122,68], sh:[118,76], el:[126,96], wr:[136,116], hip:[104,108], kn:[134,114], an:[116,118], kn2:[72,114], an2:[38,118] },
    b: { head:[166,96], neck:[154,100], sh:[144,104], el:[162,114], wr:[182,116], hip:[102,108], kn:[134,114], an:[116,118], kn2:[72,114], an2:[38,118] }
  },
  st_90_90: {
    mode: 'side', faceDir: 1, equip: 'mat', keepJoints: true,
    highlight: [106, 102, 18, 10], arrow: [118, 62, 150, 76],
    a: { head:[104,48], neck:[104,58], sh:[104,68], el:[118,86], wr:[128,104], hip:[104,108], kn:[136,104], an:[142,118], kn2:[82,112], an2:[56,118] },
    b: { head:[142,66], neck:[134,74], sh:[126,82], el:[144,96], wr:[160,110], hip:[104,108], kn:[136,104], an:[142,118], kn2:[82,112], an2:[56,118] }
  },
  st_hip_flexor: {
    mode: 'side', faceDir: 1, equip: 'mat',
    highlight: [106, 92, 14, 11], arrow: [108, 84, 132, 88],
    a: { head:[106,32], neck:[106,44], sh:[106,50], el:[110,68], wr:[114,84], hip:[104,84], kn:[136,88], an:[136,118], kn2:[84,116], an2:[56,118] },
    b: { head:[116,34], neck:[116,46], sh:[116,52], el:[118,32], wr:[120,14], hip:[116,88], kn:[148,90], an:[140,118], kn2:[84,116], an2:[56,118] }
  },
  st_hamstring: {
    mode: 'side', faceDir: 1, equip: 'mat',
    highlight: [126, 112, 22, 7], arrow: [126, 78, 154, 98],
    a: { head:[92,52], neck:[92,66], sh:[94,74], el:[112,86], wr:[132,96], hip:[92,112], kn:[132,114], an:[170,112] },
    b: { head:[128,74], neck:[118,82], sh:[114,88], el:[138,98], wr:[164,106], hip:[92,112], kn:[132,114], an:[170,112] }
  },
  st_quad: {
    mode: 'side', faceDir: 1, equip: 'wall_right', keepJoints: true,
    highlight: [106, 88, 12, 15], arrow: [80, 106, 84, 76],
    a: { head:[108,26], neck:[108,36], sh:[108,44], el:[94,68], wr:[82,92], el2:[128,48], wr2:[148,48], hip:[108,76], kn:[104,100], an:[82,102], kn2:[110,100], an2:[110,124] },
    b: { head:[108,26], neck:[108,36], sh:[108,44], el:[90,62], wr:[86,80], el2:[128,48], wr2:[148,48], hip:[108,76], kn:[104,100], an:[86,80], kn2:[110,100], an2:[110,124] }
  },
  st_calf_wall: {
    mode: 'side', faceDir: 1, equip: 'wall_right',
    highlight: [72, 104, 12, 13], arrow: [108, 70, 132, 70],
    a: { head:[114,32], neck:[112,44], sh:[114,50], el:[132,52], wr:[148,48], hip:[100,82], kn:[82,102], an:[62,124], kn2:[120,100], an2:[122,124] },
    b: { head:[124,34], neck:[122,46], sh:[122,52], el:[136,56], wr:[148,48], hip:[110,82], kn:[86,102], an:[62,124], kn2:[130,100], an2:[122,124] }
  },
  st_supine_twist: {
    mode: 'side', faceDir: 'up', equip: 'mat',
    highlight: [104, 104, 20, 10], arrow: [94, 74, 72, 106],
    a: { head:[166,108], neck:[154,112], sh:[142,112], el:[124,98], wr:[104,84], el2:[158,110], wr2:[178,112], hip:[96,112], kn:[96,80], an:[70,92], kn2:[64,114], an2:[34,116] },
    b: { head:[166,108], neck:[154,112], sh:[142,112], el:[120,104], wr:[96,102], el2:[158,110], wr2:[178,112], hip:[96,110], kn:[76,104], an:[54,114], kn2:[64,114], an2:[34,116] }
  },
  st_wrist: {
    mode: 'side', faceDir: 1, equip: 'floor',
    highlight: [140, 48, 15, 7], arrow: [160, 44, 146, 58],
    a: { head:[102,26], neck:[102,36], sh:[102,44], el:[128,46], wr:[154,46], el2:[124,58], wr2:[154,50], hip:[102,80], kn:[102,102], an:[102,124] },
    b: { head:[102,26], neck:[102,36], sh:[102,44], el:[128,46], wr:[150,54], el2:[122,58], wr2:[148,56], hip:[102,80], kn:[102,102], an:[102,124] }
  },
  // Front Seated Concentration Curl (wide knees, right elbow braced FIRMLY against INNER right thigh, curling between legs!)
  concentration_curl: {
    mode: 'sym', view: 'front', equip: 'bench_sym_seat', handEquip: true, handSide: 'right',
    musclePart: 'biceps_right', arrow: [122, 114, 122, 68],
    a: { headY:40, shY:56, shW:18, waistY:88, waistW:13, el:[80,76], wr:[70,94], elR:[130,96], wrR:[122,118], kn:[68,96], an:[66,126], knR:[152,96], anR:[154,126] },
    b: { headY:40, shY:56, shW:18, waistY:88, waistW:13, el:[80,76], wr:[70,94], elR:[130,96], wrR:[124,68], kn:[68,96], an:[66,126], knR:[152,96], anR:[154,126] }
  },
  close_bench_press: {
    mode: 'side', faceDir: 'up', equip: 'bench_flat', barPos: 'wr',
    highlight: [126, 70, 10, 14], arrow: [110, 62, 110, 26],
    a: { head:[160,78], neck:[144,80], sh:[134,80], el:[116,90], wr:[120,66], hip:[88,82], kn:[60,84], an:[56,118] },
    b: { head:[160,78], neck:[144,80], sh:[134,80], el:[130,55], wr:[128,27], hip:[88,82], kn:[60,84], an:[56,118] }
  },
  hack_squat: {
    mode: 'side', faceDir: 1, equip: 'machine_hack',
    highlight: [104, 96, 16, 8], arrow: [100, 44, 82, 70],
    a: { head:[90,26], neck:[84,36], sh:[80,44], el:[92,50], wr:[88,38], hip:[94,76], kn:[122,94], an:[146,116] },
    b: { head:[80,54], neck:[74,64], sh:[70,72], el:[82,78], wr:[78,66], hip:[84,104], kn:[116,96], an:[146,116] }
  },
  cable_glute_kickback: {
    mode: 'side', faceDir: -1, equip: 'cable_ankle_low',
    highlight: [112, 80, 12, 9], arrow: [118, 118, 152, 96],
    a: { head:[88,30], neck:[88,40], sh:[92,48], el:[72,56], wr:[56,56], hip:[104,80], kn:[104,102], an:[106,124], kn2:[100,102], an2:[98,124] },
    b: { head:[88,30], neck:[88,40], sh:[92,48], el:[72,56], wr:[56,56], hip:[104,80], kn:[126,90], an:[148,96], kn2:[100,102], an2:[98,124] }
  },
  seated_tricep_dip: {
    mode: 'side', faceDir: 1, equip: 'machine_dip',
    highlight: [94, 62, 9, 13], arrow: [124, 62, 124, 96],
    a: { head:[96,26], neck:[94,36], sh:[94,44], el:[80,62], wr:[108,64], hip:[94,84], kn:[130,86], an:[128,122] },
    b: { head:[96,26], neck:[94,36], sh:[94,44], el:[100,70], wr:[108,96], hip:[94,84], kn:[130,86], an:[128,122] }
  },
  seated_ab_crunch: {
    mode: 'side', faceDir: 1, equip: 'machine_press',
    highlight: [106, 70, 13, 12], arrow: [112, 34, 140, 62],
    a: { head:[94,26], neck:[92,36], sh:[92,44], el:[106,42], wr:[102,32], hip:[94,84], kn:[132,86], an:[128,122] },
    b: { head:[128,44], neck:[118,52], sh:[112,56], el:[126,56], wr:[124,44], hip:[94,84], kn:[132,86], an:[128,122] }
  },
  st_wall_angel: {
    mode: 'sym', view: 'front', equip: 'floor_sym',
    musclePart: 'delts', arrow: [62, 58, 62, 22],
    a: { headY: 24, shY: 42, shW: 19, waistY: 78, waistW: 13, el: [72, 56], wr: [66, 36], kn: [99, 102], an: [98, 124] },
    b: { headY: 24, shY: 42, shW: 19, waistY: 78, waistW: 13, el: [80, 26], wr: [74, 10], kn: [99, 102], an: [98, 124] }
  },
  st_cross_shoulder: {
    mode: 'sym', view: 'front', equip: 'floor_sym',
    musclePart: 'delts_right', arrow: [112, 38, 78, 38],
    a: { headY:24, shY:42, shW:18, waistY:78, waistW:13, el:[88,64], wr:[102,48], elR:[114,48], wrR:[92,48], kn:[99,102], an:[98,124] },
    b: { headY:24, shY:42, shW:18, waistY:78, waistW:13, el:[84,62], wr:[94,44], elR:[104,46], wrR:[76,46], kn:[99,102], an:[98,124] }
  },
  st_supine_hamstring: {
    mode: 'side', faceDir: 'up', equip: 'mat',
    highlight: [106, 86, 10, 18], arrow: [72, 74, 112, 42],
    a: { head:[166,108], neck:[152,112], sh:[142,112], el:[126,100], wr:[112,84], hip:[98,112], kn:[80,82], an:[64,54], kn2:[66,112], an2:[38,112] },
    b: { head:[166,108], neck:[152,112], sh:[142,112], el:[128,88], wr:[114,68], hip:[98,112], kn:[104,76], an:[108,42], kn2:[66,112], an2:[38,112] }
  }
};

// Global Rigid-Bone Kinematic Normalizer (Eliminates rubber-arm / rubber-leg stretching across all side-view poses)
function normalizeRigidPoseBones(tpls) {
  const dist = (p1, p2) => Math.hypot(p1[0] - p2[0], p1[1] - p2[1]);
  const setBoneLen = (root, child, targetLen) => {
    const d = dist(root, child);
    if (d < 0.01) return [child[0], child[1]];
    return [root[0] + ((child[0] - root[0]) / d) * targetLen, root[1] + ((child[1] - root[1]) / d) * targetLen];
  };
  Object.values(tpls).forEach(tpl => {
    if (tpl.mode === 'sym' || tpl.frames || tpl.keepJoints || !tpl.a || !tpl.b) return;
    const torso = (dist(tpl.a.sh, tpl.a.hip) + dist(tpl.b.sh, tpl.b.hip)) / 2;
    // 1. Normalize FREE arms (sh -> el -> wr) when wrist is not pinned to floor/bar/bench
    const wrDisp = dist(tpl.a.wr, tpl.b.wr);
    const isPinnedEquip = /pushup|dip|pullup|chinup|hanging|ab_wheel|plank/i.test(tpl.equip || '');
    if (wrDisp >= 5 && !isPinnedEquip) {
      const l1A = dist(tpl.a.sh, tpl.a.el), l1B = dist(tpl.b.sh, tpl.b.el);
      const l2A = dist(tpl.a.el, tpl.a.wr), l2B = dist(tpl.b.el, tpl.b.wr);
      const maxUa = Math.max(22, torso * 0.66), maxFa = Math.max(21, torso * 0.64);
      const L1 = Math.max(15, Math.min(maxUa, (l1A + l1B) / 2));
      const L2 = Math.max(15, Math.min(maxFa, (l2A + l2B) / 2));
      const newAEl = setBoneLen(tpl.a.sh, tpl.a.el, L1);
      const newAWr = setBoneLen(newAEl, [newAEl[0] + (tpl.a.wr[0] - tpl.a.el[0]), newAEl[1] + (tpl.a.wr[1] - tpl.a.el[1])], L2);
      const newBEl = setBoneLen(tpl.b.sh, tpl.b.el, L1);
      const newBWr = setBoneLen(newBEl, [newBEl[0] + (tpl.b.wr[0] - tpl.b.el[0]), newBEl[1] + (tpl.b.wr[1] - tpl.b.el[1])], L2);
      tpl.a.el = newAEl; tpl.a.wr = newAWr;
      tpl.b.el = newBEl; tpl.b.wr = newBWr;
    }
    // 2. Normalize FREE legs (hip -> kn -> an) when ankle is not planted on floor
    const anDisp = dist(tpl.a.an, tpl.b.an);
    if (anDisp >= 6) {
      const tA = dist(tpl.a.hip, tpl.a.kn), tB = dist(tpl.b.hip, tpl.b.kn);
      const cA = dist(tpl.a.kn, tpl.a.an), cB = dist(tpl.b.kn, tpl.b.an);
      const Lt = Math.max(20, (tA + tB) / 2);
      const Lc = Math.max(18, (cA + cB) / 2);
      const newAKn = setBoneLen(tpl.a.hip, tpl.a.kn, Lt);
      const newAAn = setBoneLen(newAKn, [newAKn[0] + (tpl.a.an[0] - tpl.a.kn[0]), newAKn[1] + (tpl.a.an[1] - tpl.a.kn[1])], Lc);
      const newBKn = setBoneLen(tpl.b.hip, tpl.b.kn, Lt);
      const newBAn = setBoneLen(newBKn, [newBKn[0] + (tpl.b.an[0] - tpl.b.kn[0]), newBKn[1] + (tpl.b.an[1] - tpl.b.kn[1])], Lc);
      tpl.a.kn = newAKn; tpl.a.an = newAAn;
      tpl.b.kn = newBKn; tpl.b.an = newBAn;
    }
    // 3. Normalize NECK/HEAD length (sh -> head) to realistic human proportion [15, 20.5]px (eliminates all giraffe necks!)
    for (const ph of ['a', 'b']) {
      const q = tpl[ph];
      const nh = dist(q.sh, q.head);
      if (nh > 20.5 || nh < 14.5) {
        const clamped = Math.max(14.5, Math.min(20.5, nh));
        q.head = setBoneLen(q.sh, q.head, clamped);
      }
      q.neck = [q.sh[0] + (q.head[0] - q.sh[0]) * 0.48, q.sh[1] + (q.head[1] - q.sh[1]) * 0.48];
    }
  });
}
normalizeRigidPoseBones(POSE_TEMPLATES);

function lerp(a, b, t) { return a + (b - a) * t; }
function lerpPt(pa, pb, t) { return [lerp(pa[0], pb[0], t), lerp(pa[1], pb[1], t)]; }
function lerpBone(root, aRoot, aChild, bRoot, bChild, t) {
  const angA = Math.atan2(aChild[1] - aRoot[1], aChild[0] - aRoot[0]);
  const angB = Math.atan2(bChild[1] - bRoot[1], bChild[0] - bRoot[0]);
  const lenA = Math.hypot(aChild[0] - aRoot[0], aChild[1] - aRoot[1]);
  const lenB = Math.hypot(bChild[0] - bRoot[0], bChild[1] - bRoot[1]);
  let diff = angB - angA;
  while (diff > Math.PI) diff -= Math.PI * 2;
  while (diff < -Math.PI) diff += Math.PI * 2;
  const ang = angA + diff * t;
  const len = lerp(lenA, lenB, t);
  return [root[0] + Math.cos(ang) * len, root[1] + Math.sin(ang) * len];
}
function solve2BoneIK(root, target, l1, l2, bendSign) {
  const dx = target[0] - root[0], dy = target[1] - root[1];
  const d = Math.max(0.001, Math.min(l1 + l2 - 0.01, Math.hypot(dx, dy)));
  const a = (l1 * l1 - l2 * l2 + d * d) / (2 * d);
  const h = Math.sqrt(Math.max(0, l1 * l1 - a * a));
  const ux = dx / d, uy = dy / d;
  return [root[0] + ux * a - uy * h * bendSign, root[1] + uy * a + ux * h * bendSign];
}
function interpLimbChain(rootCurr, aR, aM, aE, bR, bM, bE, t, pinEnd) {
  if (t <= 0.001) return [aM, aE];
  if (t >= 0.999) return [bM, bE];
  const linM = lerpPt(aM, bM, t), linE = lerpPt(aE, bE, t);
  const l1A = Math.hypot(aM[0] - aR[0], aM[1] - aR[1]), l1B = Math.hypot(bM[0] - bR[0], bM[1] - bR[1]);
  const l2A = Math.hypot(aE[0] - aM[0], aE[1] - aM[1]), l2B = Math.hypot(bE[0] - bM[0], bE[1] - bM[1]);
  const lin1 = Math.hypot(linM[0] - rootCurr[0], linM[1] - rootCurr[1]);
  const lin2 = Math.hypot(linE[0] - linM[0], linE[1] - linM[1]);
  const drop1 = lin1 / Math.max(1, lerp(l1A, l1B, t));
  const drop2 = lin2 / Math.max(1, lerp(l2A, l2B, t));
  if (drop1 >= 0.95 && drop2 >= 0.95) return [linM, linE];
  if (pinEnd) {
    const crossA = (aM[0] - aR[0]) * (aE[1] - aR[1]) - (aM[1] - aR[1]) * (aE[0] - aR[0]);
    const crossB = (bM[0] - bR[0]) * (bE[1] - bR[1]) - (bM[1] - bR[1]) * (bE[0] - bR[0]);
    const sign = (Math.abs(crossA) >= Math.abs(crossB) ? crossA : crossB) >= 0 ? -1 : 1;
    return [solve2BoneIK(rootCurr, linE, lerp(l1A, l1B, t), lerp(l2A, l2B, t), sign), linE];
  }
  const fkM = lerpBone(rootCurr, aR, aM, bR, bM, t);
  const fkE = lerpBone(fkM, aM, aE, bM, bE, t);
  return [fkM, fkE];
}

// ---------- SVG 3.0 FLAGSHIP ANATOMICAL ENGINE (OPTION A++) ----------
const A3_UTILS = {
  getTheme() {
    try { return (typeof document !== 'undefined' && document.documentElement && document.documentElement.getAttribute('data-theme')) || 'studio'; }
    catch (_) { return 'studio'; }
  },
  palette(theme, accent) {
    const isDark = theme === 'titanium';
    const isEd = theme === 'editorial';
    return {
      isDark, isEd,
      bgTop: isDark ? '#182234' : (isEd ? '#f4eee3' : '#f8fafc'),
      bgBot: isDark ? '#0f172a' : (isEd ? '#e7dfd0' : '#e2e8f0'),
      floorTop: isDark ? '#1e293b' : (isEd ? '#dfd6c5' : '#e2e8f0'),
      floorBot: isDark ? '#0b1120' : (isEd ? '#d0c5b0' : '#cbd5e1'),
      skin1: isDark ? '#e2e8f0' : '#f1f5f9',
      skin2: isDark ? '#94a3b8' : '#cbd5e1',
      skin3: isDark ? '#64748b' : '#94a3b8',
      farCol: isDark ? '#475569' : '#94a3b8',
      tank1: isDark ? '#334155' : '#475569',
      tank2: isDark ? '#1e293b' : '#334155',
      shorts1: '#1e293b',
      shorts2: isDark ? '#090d16' : '#0f172a',
      stroke: isDark ? '#0f172a' : '#1e293b',
      hair: isDark ? '#1e293b' : '#334155',
      accent
    };
  },
  defsSVG(uid, pal) {
    return `<defs>
      <radialGradient id="${uid}_spot" cx="50%" cy="42%" r="65%">
        <stop offset="0%" stop-color="${pal.bgTop}"/>
        <stop offset="100%" stop-color="${pal.bgBot}"/>
      </radialGradient>
      <linearGradient id="${uid}_floor" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="${pal.floorTop}"/>
        <stop offset="100%" stop-color="${pal.floorBot}"/>
      </linearGradient>
      <linearGradient id="${uid}_skin" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="${pal.skin1}"/>
        <stop offset="55%" stop-color="${pal.skin2}"/>
        <stop offset="100%" stop-color="${pal.skin3}"/>
      </linearGradient>
      <linearGradient id="${uid}_tank" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="${pal.tank1}"/>
        <stop offset="100%" stop-color="${pal.tank2}"/>
      </linearGradient>
      <linearGradient id="${uid}_shorts" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="${pal.shorts1}"/>
        <stop offset="100%" stop-color="${pal.shorts2}"/>
      </linearGradient>
      <linearGradient id="${uid}_metal" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="220" y2="140">
        <stop offset="0%" stop-color="#64748b"/>
        <stop offset="50%" stop-color="#334155"/>
        <stop offset="100%" stop-color="#1e293b"/>
      </linearGradient>
      <linearGradient id="${uid}_plate" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="${pal.accent}"/>
        <stop offset="65%" stop-color="${pal.accent}"/>
        <stop offset="100%" stop-color="#0f172a"/>
      </linearGradient>
      <linearGradient id="${uid}_mPri" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="${pal.accent}" stop-opacity="0.96"/>
        <stop offset="100%" stop-color="${pal.accent}" stop-opacity="0.58"/>
      </linearGradient>
      <radialGradient id="${uid}_shadow" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stop-color="#020617" stop-opacity="${pal.isDark ? 0.62 : 0.25}"/>
        <stop offset="100%" stop-color="#020617" stop-opacity="0"/>
      </radialGradient>
      <filter id="${uid}_glow" x="-30%" y="-30%" width="160%" height="160%">
        <feGaussianBlur stdDeviation="1.6" result="b"/>
        <feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge>
      </filter>
      <marker id="${uid}" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="5.2" markerHeight="5.2" orient="auto-start-reverse">
        <path d="M 1 1.5 L 8.5 5 L 1 8.5 z" fill="${pal.accent}"/>
      </marker>
    </defs>`;
  },
  limb(p1, p2, r1, rMid, r2, bulge = 0, belly = 0.40) {
    const dx = p2[0] - p1[0], dy = p2[1] - p1[1];
    const len = Math.hypot(dx, dy);
    if (len < 2.5) {
      const r = (r1 + r2) * 0.5;
      return {
        d: `M ${(p1[0]-r).toFixed(1)},${p1[1].toFixed(1)} a ${r.toFixed(1)},${r.toFixed(1)} 0 1,0 ${(r*2).toFixed(1)},0 a ${r.toFixed(1)},${r.toFixed(1)} 0 1,0 ${(-r*2).toFixed(1)},0`,
        hl: ''
      };
    }
    const ux = dx / len, uy = dy / len;
    const nx = -uy, ny = ux;
    const mx = p1[0] + dx * belly, my = p1[1] + dy * belly;
    const rP = rMid + (bulge > 0 ? bulge : 0);
    const rN = rMid + (bulge < 0 ? -bulge : 0);
    const f = (x, y) => `${x.toFixed(1)},${y.toFixed(1)}`;
    const a1 = f(p1[0] + nx * r1, p1[1] + ny * r1);
    const a2 = f(p2[0] + nx * r2, p2[1] + ny * r2);
    const b2 = f(p2[0] - nx * r2, p2[1] - ny * r2);
    const b1 = f(p1[0] - nx * r1, p1[1] - ny * r1);
    const cA = f(mx + nx * rP, my + ny * rP);
    const cB = f(mx - nx * rN, my - ny * rN);
    const cap1 = f(p1[0] - ux * r1 * 0.88, p1[1] - uy * r1 * 0.88);
    const cap2 = f(p2[0] + ux * r2 * 0.88, p2[1] + uy * r2 * 0.88);
    const hl1 = f(p1[0] + dx * 0.18 + nx * (r1 * 0.52), p1[1] + dy * 0.18 + ny * (r1 * 0.52));
    const hlM = f(mx + nx * (rP * 0.52), my + ny * (rP * 0.52));
    const hl2 = f(p1[0] + dx * 0.78 + nx * (r2 * 0.52), p1[1] + dy * 0.78 + ny * (r2 * 0.52));
    return {
      d: `M ${a1} Q ${cA} ${a2} Q ${cap2} ${b2} Q ${cB} ${b1} Q ${cap1} ${a1} Z`,
      hl: `M ${hl1} Q ${hlM} ${hl2}`
    };
  },
  sideTorso(sh, hip, kn, faceDir) {
    const dx = hip[0] - sh[0], dy = hip[1] - sh[1];
    const len = Math.hypot(dx, dy) || 1;
    const ux = dx / len, uy = dy / len;
    let nx = -uy, ny = ux;
    if (faceDir === 1 && nx < 0) { nx = -nx; ny = -ny; }
    else if (faceDir === -1 && nx > 0) { nx = -nx; ny = -ny; }
    else if (faceDir === 'up' && ny > 0) { nx = -nx; ny = -ny; }
    else if (faceDir === 'down' && ny < 0) { nx = -nx; ny = -ny; }
    const pt = (x, y) => `${x.toFixed(1)},${y.toFixed(1)}`;
    const fSh = pt(sh[0] + nx * 6.4 - ux * 2, sh[1] + ny * 6.4 - uy * 2);
    const bSh = pt(sh[0] - nx * 7.0 - ux * 2, sh[1] - ny * 7.0 - uy * 2);
    const chest = pt(sh[0] + dx * 0.30 + nx * 9.4, sh[1] + dy * 0.30 + ny * 9.4);
    const waistF = pt(sh[0] + dx * 0.76 + nx * 5.8, sh[1] + dy * 0.76 + ny * 5.8);
    const fHip = pt(hip[0] + nx * 6.8 + ux * 3.5, hip[1] + ny * 6.8 + uy * 3.5);
    const bHip = pt(hip[0] - nx * 8.0 + ux * 3.5, hip[1] - ny * 8.0 + uy * 3.5);
    const uBack = pt(sh[0] + dx * 0.28 - nx * 8.4, sh[1] + dy * 0.28 - ny * 8.4);
    const lBack = pt(sh[0] + dx * 0.74 - nx * 5.4, sh[1] + dy * 0.74 - ny * 5.4);
    const wF = pt(sh[0] + dx * 0.78 + nx * 6.2, sh[1] + dy * 0.78 + ny * 6.2);
    const wB = pt(sh[0] + dx * 0.78 - nx * 6.2, sh[1] + dy * 0.78 - ny * 6.2);
    const torsoPath = `M ${fSh} C ${chest} ${waistF} ${wF} L ${wB} C ${lBack} ${uBack} ${bSh} Z`;
    const tankPath = torsoPath;
    // Smooth shorts wrap onto upper thigh (invariant anatomical handedness + direct wF->hF hip crease — 0 self-intersections at any angle!)
    const tdx = kn[0] - hip[0], tdy = kn[1] - hip[1];
    const tlen = Math.hypot(tdx, tdy) || 1;
    const tnx = -tdy / tlen, tny = tdx / tlen;
    const hemDist = Math.min(12, tlen * 0.36);
    const hemX = hip[0] + (tdx / tlen) * hemDist, hemY = hip[1] + (tdy / tlen) * hemDist;
    const hand = (nx * (-uy) + ny * ux) >= 0 ? 1 : -1;
    let pHF = [hemX + tnx * hand * 6.4, hemY + tny * hand * 6.4];
    let pHB = [hemX - tnx * hand * 6.6, hemY - tny * hand * 6.6];
    const pWF = [sh[0] + dx * 0.78 + nx * 6.2, sh[1] + dy * 0.78 + ny * 6.2];
    const pWB = [sh[0] + dx * 0.78 - nx * 6.2, sh[1] + dy * 0.78 - ny * 6.2];
    const ccw = (a, b, c) => (c[1] - a[1]) * (b[0] - a[0]) > (b[1] - a[1]) * (c[0] - a[0]);
    if (ccw(pWF, pHB, pWB) !== ccw(pHF, pHB, pWB) && ccw(pWF, pHF, pHB) !== ccw(pWF, pHF, pWB)) {
      const tmp = pHF; pHF = pHB; pHB = tmp;
    }
    const hF = pt(pHF[0], pHF[1]);
    const hB = pt(pHB[0], pHB[1]);
    const gCtrl = pt(hip[0] - nx * 11.2 + ux * 5.5, hip[1] - ny * 11.2 + uy * 5.5);
    const shortsPath = `M ${wF} L ${hF} L ${hB} Q ${gCtrl} ${wB} Z`;
    return { torsoPath, tankPath, shortsPath, waistband: `M ${wF} L ${wB}`, nx, ny };
  },
  drawHeadSide(head, faceDir, uid, pal) {
    const [hx, hy] = head;
    let tf = `translate(${hx.toFixed(1)},${hy.toFixed(1)})`;
    if (faceDir === -1) tf += ' scale(-1,1)';
    else if (faceDir === 'up') tf += ' rotate(-90)';
    else if (faceDir === 'down') tf += ' rotate(78)';
    return `<g transform="${tf}">
      <path d="M -6.6,-4.2 C -7.0,-9.6 6.4,-9.8 7.4,-2.8 C 8.0,-0.2 8.2,1.2 7.4,2.4 C 6.8,4.2 6.0,6.4 3.8,7.2 C 1.0,8.0 -3.0,7.4 -5.4,5.4 C -7.2,3.6 -7.4,-0.4 -6.6,-4.2 Z" fill="url(#${uid}_skin)" stroke="${pal.stroke}" stroke-width="1.35" stroke-linejoin="round"/>
      <path d="M -6.8,-2.6 C -7.2,-9.6 5.2,-10.0 7.2,-4.6 C 4.4,-5.6 -1.2,-5.8 -3.6,-2.0 C -4.4,-0.2 -5.0,1.8 -6.4,1.2 C -7.0,0.2 -7.0,-1.2 -6.8,-2.6 Z" fill="${pal.hair}" stroke="${pal.stroke}" stroke-width="0.8"/>
      <path d="M -1.8,0.4 C -3.0,0.4 -3.0,2.8 -1.6,2.8" fill="none" stroke="${pal.stroke}" stroke-width="0.85" opacity="0.5" stroke-linecap="round"/>
    </g>`;
  },
  drawSneaker(an, faceDir, isFar, pal, kn, calfT, poseKey, head) {
    const [x, y] = an;
    const upper = isFar ? '#475569' : '#1e293b';
    const sole = isFar ? '#cbd5e1' : '#f8fafc';
    const isAllInstepDown = /^(superman|st_child|st_cat_cow|bird_dog|ab_wheel|st_cobra|st_thread_needle|cable_crunch)$/.test(poseKey || '');
    const isRearInstepDown = /^(st_pigeon|st_hip_flexor|st_90_90)$/.test(poseKey || '') && Boolean(kn && x < kn[0] - 6);
    const instepDown = isAllInstepDown || isRearInstepDown;
    let dir = (faceDir === -1 || faceDir === 'up') ? -1 : 1;
    // Supine: point the toe away from the head; sole stays on the floor when planted.
    if (faceDir === 'up' && head && typeof head[0] === 'number') {
      dir = head[0] < x - 4 ? 1 : -1;
    }
    let rot = 0;
    let yOff = 0;
    if (calfT !== null && calfT !== undefined) {
      rot = (-10 + 50 * calfT) * dir;
    } else if (instepDown) {
      dir = -1;
      rot = 0;
    } else if (kn && poseKey !== 'cable_glute_kickback') {
      const dx = x - kn[0], dy = y - kn[1];
      const shinLen = Math.hypot(dx, dy);
      const shinAng = Math.atan2(dy, dx) * 180 / Math.PI;
      if (faceDir === 'down') {
        // Prone push-up / decline push-up / plank / pike / mountain climber / leg curl:
        // Foot is perpendicular to shin so toes plant down on floor/box and heel lifts up!
        dir = 1;
        rot = shinAng - 90;
        if (rot > 55 && rot < 120) yOff = -4.5;
      } else if (faceDir === 'up') {
        // Supine: planted feet stay flat. Raised feet stay perpendicular to the shin.
        const planted = (y >= 112 && dy > 14);
        if (!planted && shinLen > 12) rot = shinAng - 90;
      } else if (faceDir === 1 || faceDir === -1) {
        // Standing/seated/dip: when shin is tucked horizontal/backward or extended horizontal
        if (shinLen > 12 && (dy < 12 || (faceDir === 1 && dx < -12 && y < 118))) {
          rot = faceDir === 1 ? (shinAng - 90) : (shinAng + 90);
        }
      }
    }
    if (poseKey === 'leg_press') {
      // 45° plate is (an-8,an-14)→(an+14,an+10). Toes go to the high end; sole into the plate.
      dir = 1;
      rot = Math.atan2(-24, -22) * 180 / Math.PI;
      yOff = 0;
    } else if (poseKey === 'hack_squat') {
      // Hack squat angled footplate (132,124)→(164,108) slopes up-right at -26.6°; sole sits flush.
      dir = 1;
      rot = -26.5;
      yOff = 0;
    } else if (poseKey === 'st_quad' && !isFar && kn) {
      // Raised rear foot held by hand: plantarflexed smoothly behind glute, toes pointing back-down/back.
      const shinAng = Math.atan2(y - kn[1], x - kn[0]) * 180 / Math.PI;
      dir = 1;
      rot = shinAng - 45;
      yOff = 0;
    } else if (poseKey === 'st_world_greatest' && isFar) {
      // Runner's lunge rear foot: ball of foot / toes planted on mat with heel lifted.
      dir = 1;
      rot = 62;
      yOff = -4;
    }
    const ay = y + yOff;
    const toe = x + dir * 10.5, heel = x - dir * 4.4;
    const rotAttr = Math.abs(rot) > 0.5 ? ` transform="rotate(${rot.toFixed(1)},${x.toFixed(1)},${ay.toFixed(1)})"` : '';
    if (instepDown) {
      // Top of foot (upper/laces) rests flat on the floor/mat; white sole faces UP!
      return `<g opacity="${isFar ? 0.78 : 1}"${rotAttr}>
        <path d="M ${heel.toFixed(1)},${(ay+2.4).toFixed(1)} L ${(x+dir*2.6).toFixed(1)},${(ay+2.6).toFixed(1)} Q ${(x+dir*8.6).toFixed(1)},${(ay+1.2).toFixed(1)} ${toe.toFixed(1)},${(ay-1.6).toFixed(1)} L ${heel.toFixed(1)},${(ay-1.8).toFixed(1)} Z" fill="${upper}" stroke="${pal.stroke}" stroke-width="1.05" stroke-linejoin="round"/>
        <path d="M ${(heel-dir*0.4).toFixed(1)},${(ay-1.6).toFixed(1)} L ${(toe+dir*0.4).toFixed(1)},${(ay-1.6).toFixed(1)} Q ${(toe+dir*0.1).toFixed(1)},${(ay-3.5).toFixed(1)} ${(toe-dir*1.2).toFixed(1)},${(ay-3.5).toFixed(1)} L ${heel.toFixed(1)},${(ay-3.3).toFixed(1)} Z" fill="${sole}" stroke="${pal.stroke}" stroke-width="0.85" stroke-linejoin="round"/>
        <line x1="${(x-dir*0.8).toFixed(1)}" y1="${(ay+0.5).toFixed(1)}" x2="${(x+dir*4.4).toFixed(1)}" y2="${(ay-0.4).toFixed(1)}" stroke="${pal.accent}" stroke-width="1.2" stroke-linecap="round" opacity="0.85"/>
      </g>`;
    }
    return `<g opacity="${isFar ? 0.78 : 1}"${rotAttr}>
      <path d="M ${heel.toFixed(1)},${(ay-2.6).toFixed(1)} L ${(x+dir*2.6).toFixed(1)},${(ay-2.8).toFixed(1)} Q ${(x+dir*8.6).toFixed(1)},${(ay-1.2).toFixed(1)} ${toe.toFixed(1)},${(ay+1.8).toFixed(1)} L ${heel.toFixed(1)},${(ay+2.0).toFixed(1)} Z" fill="${upper}" stroke="${pal.stroke}" stroke-width="1.05" stroke-linejoin="round"/>
      <path d="M ${(heel-dir*0.4).toFixed(1)},${(ay+1.8).toFixed(1)} L ${(toe+dir*0.4).toFixed(1)},${(ay+1.8).toFixed(1)} Q ${(toe+dir*0.1).toFixed(1)},${(ay+3.8).toFixed(1)} ${(toe-dir*1.2).toFixed(1)},${(ay+3.8).toFixed(1)} L ${heel.toFixed(1)},${(ay+3.6).toFixed(1)} Z" fill="${sole}" stroke="${pal.stroke}" stroke-width="0.85" stroke-linejoin="round"/>
      <line x1="${(x-dir*0.8).toFixed(1)}" y1="${(ay-0.4).toFixed(1)}" x2="${(x+dir*4.4).toFixed(1)}" y2="${(ay+0.6).toFixed(1)}" stroke="${pal.accent}" stroke-width="1.2" stroke-linecap="round" opacity="0.85"/>
    </g>`;
  },
  drawHand(pt, uid, pal) {
    return `<g transform="translate(${pt[0].toFixed(1)},${pt[1].toFixed(1)})">
      <rect x="-3.3" y="-2.8" width="6.6" height="5.6" rx="2.4" fill="url(#${uid}_skin)" stroke="${pal.stroke}" stroke-width="1.05"/>
      <line x1="-1.0" y1="-2.2" x2="-1.0" y2="2.2" stroke="${pal.stroke}" stroke-width="0.6" opacity="0.45"/>
      <line x1="1.1" y1="-2.2" x2="1.1" y2="2.2" stroke="${pal.stroke}" stroke-width="0.6" opacity="0.45"/>
    </g>`;
  },
  phasePill(label, pal) {
    if (!label) return '';
    return `<g transform="translate(6,6)">
      <rect x="0" y="0" width="84" height="15.5" rx="7.7" fill="${pal.isDark ? '#0f172a' : '#ffffff'}" fill-opacity="0.90" stroke="${pal.accent}" stroke-opacity="0.42" stroke-width="0.9"/>
      <circle cx="7.8" cy="7.8" r="2.4" fill="${pal.accent}"/>
      <text x="13.5" y="10.6" font-size="6.9" font-weight="700" fill="${pal.isDark ? '#f1f5f9' : '#0f172a'}" font-family="system-ui,sans-serif">${label}</text>
    </g>`;
  },
  tempoBar(opts, accentColor, pal) {
    if (!opts || typeof opts.uCycle !== 'number') return '';
    const pct = Math.max(0, Math.min(1, opts.uCycle));
    const lbl = String(opts.phaseLabel || '');
    const barCol = /停留|頂峰/.test(lbl) ? '#10b981' : /離心|慢放|回正/.test(lbl) ? '#0ea5e9' : accentColor;
    const x0 = 8, w = 204, fillW = Math.max(3, w * pct);
    return `<g opacity="0.92">
      <rect x="${x0}" y="135.2" width="${w}" height="2.6" rx="1.3" fill="${pal.isDark ? '#334155' : '#cbd5e1'}" fill-opacity="0.55"/>
      <rect x="${x0}" y="135.2" width="${fillW.toFixed(1)}" height="2.6" rx="1.3" fill="${barCol}"/>
      <circle cx="${(x0 + fillW).toFixed(1)}" cy="136.5" r="2.6" fill="${barCol}" stroke="${pal.isDark ? '#0f172a' : '#ffffff'}" stroke-width="0.9"/>
    </g>`;
  }
};

// Tempo Physics Evaluator (Strength / Plyo / Cardio Cycle / Stretch Hold)
function evalAnimTempo(u, style, cycle = 0) {
  const easeInOutCubic = x => x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
  const easeOutExpo = x => x === 1 ? 1 : 1 - Math.pow(2, -10 * x);
  const easeInOutQuad = x => x < 0.5 ? 2 * x * x : 1 - Math.pow(-2 * x + 2, 2) / 2;
  if (style === 'stretch_flow') {
    const t = (1 - Math.cos(u * Math.PI * 2)) / 2;
    const opening = u < 0.5;
    return {
      t, uCycle: u,
      label: opening ? '流動打開 · 吸氣' : '流動收回 · 呼氣',
      fast: false,
      breathPulse: opening ? Math.sin(u * Math.PI) : Math.sin((u - 0.5) * Math.PI)
    };
  }
  if (style === 'stretch') {
    if ((cycle || 0) === 0 && u < 0.42) {
      return { t: easeInOutQuad(u / 0.42), label: '緩慢進入 · 吸氣', fast: false, breathPulse: 0, uCycle: u };
    }
    const breath = Math.sin(u * Math.PI * 2);
    const t = 0.88 + 0.12 * (0.5 - 0.5 * breath);
    return {
      t, uCycle: u,
      label: breath >= 0 ? '停留 · 鼻吸' : '停留 · 慢呼加深',
      fast: false,
      breathPulse: Math.max(0, -breath)
    };
  }
  if (style === 'plyo') {
    if (u < 0.22) return { t: easeOutExpo(u / 0.22), label: '爆發加速 · 呼氣', fast: true, breathPulse: 0 };
    if (u < 0.36) return { t: 1, label: '最高點鎖定', fast: false, breathPulse: 0 };
    return { t: 1 - easeInOutQuad((u - 0.36) / 0.64), label: '緩衝落地 · 蓄力', fast: false, breathPulse: 0 };
  }
  if (style === 'cardio') {
    const t = (1 - Math.cos(u * Math.PI * 2)) / 2;
    return { t, uCycle: u, label: '穩定節奏 · 均勻呼吸', fast: true, breathPulse: 0 };
  }
  // Default: strength / hypertrophy tempo
  if (u < 0.30) return { t: easeInOutCubic(u / 0.30), label: '向心發力 · 呼氣', fast: true, breathPulse: 0 };
  if (u < 0.43) return { t: 1, label: '頂峰收縮 · 停頓', fast: false, breathPulse: 0 };
  if (u < 0.90) return { t: 1 - easeInOutQuad((u - 0.43) / 0.47), label: '離心慢控 · 吸氣', fast: false, breathPulse: 0 };
  return { t: 0, label: '底端蓄力', fast: false, breathPulse: 0 };
}

// ---------- SYMMETRICAL FRONT / BACK SVG 3.0 FLAGSHIP RENDERER ----------
function renderSymPoseSVG(tpl, t, itemEquip, accentColor, opts = null) {
  const cx = 110;
  const headX = lerp(tpl.a.headX ?? cx, tpl.b.headX ?? cx, t);
  const headY = lerp(tpl.a.headY, tpl.b.headY, t);
  const shY = lerp(tpl.a.shY, tpl.b.shY, t);
  const shW = lerp(tpl.a.shW, tpl.b.shW, t);
  const waistY = lerp(tpl.a.waistY, tpl.b.waistY, t);
  const waistW = lerp(tpl.a.waistW, tpl.b.waistW, t);
  const elL = lerpPt(tpl.a.el, tpl.b.el, t);
  const wrL = lerpPt(tpl.a.wr, tpl.b.wr, t);
  const knL = lerpPt(tpl.a.kn, tpl.b.kn, t);
  const anL = lerpPt(tpl.a.an, tpl.b.an, t);
  const shShift = lerp(tpl.a.shShift ?? 0, tpl.b.shShift ?? 0, t);
  const shL = [cx - shW + shShift, shY], shR = [cx + shW + shShift, shY];
  const elR = (tpl.a.elR && tpl.b.elR) ? lerpPt(tpl.a.elR, tpl.b.elR, t) : [cx * 2 - elL[0], elL[1]];
  const wrR = (tpl.a.wrR && tpl.b.wrR) ? lerpPt(tpl.a.wrR, tpl.b.wrR, t) : [cx * 2 - wrL[0], wrL[1]];
  const knR = (tpl.a.knR && tpl.b.knR) ? lerpPt(tpl.a.knR, tpl.b.knR, t) : [cx * 2 - knL[0], knL[1]];
  const anR = (tpl.a.anR && tpl.b.anR) ? lerpPt(tpl.a.anR, tpl.b.anR, t) : [cx * 2 - anL[0], anL[1]];
  const hipL = [cx - waistW + 3, waistY + 4], hipR = [cx + waistW - 3, waistY + 4];
  const barY = tpl.a.barY !== undefined ? lerp(tpl.a.barY, tpl.b.barY, t) : null;

  const uid = 'sa_' + Math.floor(Math.random() * 99999);
  const pal = A3_UTILS.palette(A3_UTILS.getTheme(), accentColor);
  const [ax1, ay1, ax2, ay2] = tpl.arrow;

  // Equipment backdrop
  let eqBg = '';
  if (tpl.equip === 'pullup_bar_wide') {
    eqBg = `<line x1="36" y1="18" x2="184" y2="18" stroke="url(#${uid}_metal)" stroke-width="5.5" stroke-linecap="round" />
            <line x1="44" y1="18" x2="44" y2="132" stroke="#64748b" stroke-width="3" opacity="0.45" />
            <line x1="176" y1="18" x2="176" y2="132" stroke="#64748b" stroke-width="3" opacity="0.45" />`;
  } else if (tpl.equip === 'assisted_pullup_pad') {
    const padY = knL[1] + 2;
    eqBg = `<line x1="36" y1="18" x2="184" y2="18" stroke="url(#${uid}_metal)" stroke-width="5.5" stroke-linecap="round" />
            <line x1="44" y1="18" x2="44" y2="132" stroke="#64748b" stroke-width="3" opacity="0.45" />
            <line x1="176" y1="18" x2="176" y2="132" stroke="#64748b" stroke-width="3" opacity="0.45" />
            <line x1="110" y1="${padY + 6}" x2="110" y2="130" stroke="#64748b" stroke-width="3.5" stroke-dasharray="4 2" />
            <rect x="82" y="${padY}" width="56" height="8" rx="4" fill="url(#${uid}_plate)" opacity="0.9" />`;
  } else if (tpl.equip === 'pulldown_sym') {
    eqBg = `<line x1="110" y1="4" x2="110" y2="${barY}" stroke="#64748b" stroke-width="2" stroke-dasharray="3 2" />
            <line x1="${wrL[0]-10}" y1="${barY}" x2="${wrR[0]+10}" y2="${barY}" stroke="url(#${uid}_metal)" stroke-width="4.5" stroke-linecap="round" />
            <rect x="82" y="96" width="56" height="8" rx="4" fill="#334155" opacity="0.75" />`;
  } else if (tpl.equip === 'bench_sym_seat') {
    eqBg = `<rect x="92" y="42" width="36" height="48" rx="6" fill="#334155" opacity="0.42" />
            <rect x="84" y="90" width="52" height="8" rx="4" fill="#334155" opacity="0.8" />`;
  } else if (tpl.equip === 'bench_flat_sym') {
    eqBg = `<rect x="86" y="46" width="48" height="46" rx="5" fill="#475569" opacity="0.34" />
            <rect x="68" y="92" width="84" height="8" rx="4" fill="#334155" opacity="0.85" />
            <line x1="78" y1="100" x2="78" y2="126" stroke="#64748b" stroke-width="4" opacity="0.7" />
            <line x1="142" y1="100" x2="142" y2="126" stroke="#64748b" stroke-width="4" opacity="0.7" />`;
  } else if (tpl.equip === 'bench_incline_sym') {
    eqBg = `<polygon points="94,14 126,14 134,88 86,88" fill="#334155" opacity="0.46" />
            <line x1="94" y1="14" x2="126" y2="14" stroke="#64748b" stroke-width="3" stroke-linecap="round" />
            <rect x="82" y="88" width="56" height="8" rx="4" fill="#334155" opacity="0.85" />
            <line x1="110" y1="96" x2="110" y2="126" stroke="#64748b" stroke-width="4.5" opacity="0.7" />`;
  } else if (tpl.equip === 'pec_deck_mach') {
    eqBg = `<rect x="92" y="42" width="36" height="48" rx="6" fill="#334155" opacity="0.42" />
            <rect x="84" y="90" width="52" height="8" rx="4" fill="#334155" opacity="0.8" />
            <line x1="56" y1="22" x2="164" y2="22" stroke="#64748b" stroke-width="3.5" stroke-linecap="round" opacity="0.65" />
            <line x1="${wrL[0]}" y1="22" x2="${wrL[0]}" y2="${wrL[1]}" stroke="#64748b" stroke-width="2.5" />
            <line x1="${wrR[0]}" y1="22" x2="${wrR[0]}" y2="${wrR[1]}" stroke="#64748b" stroke-width="2.5" />
            <rect x="${wrL[0]-7}" y="${wrL[1]-2}" width="6" height="22" rx="2.5" fill="url(#${uid}_plate)" opacity="0.88" />
            <rect x="${wrR[0]+1}" y="${wrR[1]-2}" width="6" height="22" rx="2.5" fill="url(#${uid}_plate)" opacity="0.88" />`;
  } else if (tpl.equip === 'cable_sym_high' || tpl.equip === 'cable_sym_mid' || tpl.equip === 'cable_sym_low') {
    const py = tpl.equip === 'cable_sym_high' ? 24 : tpl.equip === 'cable_sym_mid' ? 52 : 118;
    eqBg = `<line x1="24" y1="14" x2="24" y2="128" stroke="#64748b" stroke-width="4" opacity="0.55" />
            <line x1="196" y1="14" x2="196" y2="128" stroke="#64748b" stroke-width="4" opacity="0.55" />
            <line x1="26" y1="${py}" x2="${wrL[0]}" y2="${wrL[1]}" stroke="#64748b" stroke-width="1.8" stroke-dasharray="3 2" />
            <line x1="194" y1="${py}" x2="${wrR[0]}" y2="${wrR[1]}" stroke="#64748b" stroke-width="1.8" stroke-dasharray="3 2" />`;
  } else if (tpl.equip === 'cable_left_low') {
    eqBg = `<line x1="26" y1="14" x2="26" y2="128" stroke="#64748b" stroke-width="4.5" opacity="0.65" />
            <circle cx="32" cy="118" r="4.5" fill="none" stroke="#475569" stroke-width="2" />`;
  } else if (tpl.equip === 'cable_left_mid') {
    eqBg = `<line x1="26" y1="14" x2="26" y2="128" stroke="#64748b" stroke-width="4.5" opacity="0.65" />
            <circle cx="32" cy="58" r="4.5" fill="none" stroke="#475569" stroke-width="2" />`;
  } else if (tpl.equip === 'hip_abduction_machine') {
    eqBg = `<rect x="92" y="42" width="36" height="44" rx="6" fill="#334155" opacity="0.4" />
            <rect x="82" y="86" width="56" height="8" rx="4" fill="#334155" opacity="0.8" />
            <rect x="${knL[0]-12}" y="86" width="8" height="18" rx="3" fill="url(#${uid}_plate)" opacity="0.9" />
            <rect x="${knR[0]+4}" y="86" width="8" height="18" rx="3" fill="url(#${uid}_plate)" opacity="0.9" />`;
  } else if (tpl.equip === 'seated_mach') {
    eqBg = `<rect x="92" y="44" width="36" height="42" rx="6" fill="#334155" opacity="0.4" />
            <rect x="82" y="86" width="56" height="8" rx="4" fill="#334155" opacity="0.8" />
            <rect x="${knL[0]+4}" y="86" width="7" height="18" rx="3" fill="url(#${uid}_plate)" opacity="0.9" />
            <rect x="${knR[0]-11}" y="86" width="7" height="18" rx="3" fill="url(#${uid}_plate)" opacity="0.9" />`;
  } else if (tpl.equip === 'butterfly_mat' || tpl.equip === 'mat_twist') {
    eqBg = `<line x1="24" y1="120" x2="196" y2="120" stroke="#475569" stroke-width="5.5" stroke-linecap="round" opacity="0.65" />`;
  }

  // Dynamic contact shadow
  const airGap = Math.max(0, 126 - Math.max(anL[1], anR[1]));
  const shScale = Math.max(0.42, 1 - airGap / 44);
  const shadowSVG = `<ellipse cx="${cx}" cy="129" rx="${(40 * shScale).toFixed(1)}" ry="5.2" fill="url(#${uid}_shadow)" opacity="${(shScale * 0.95).toFixed(2)}"/>`;

  // Handheld equipment (Metallic Gradients + Pro Plates/Hex DBs)
  let handEq = '';
  if (tpl.equip === 'band_sym') {
    handEq += `<line x1="${wrL[0]}" y1="${wrL[1]}" x2="${wrR[0]}" y2="${wrR[1]}" stroke="#f59e0b" stroke-width="3.8" stroke-linecap="round" />`;
  } else if (tpl.equip === 'mat_twist') {
    const bx = ((wrL[0] + wrR[0]) / 2).toFixed(1), by = ((wrL[1] + wrR[1]) / 2).toFixed(1);
    handEq += `<circle cx="${bx}" cy="${by}" r="8.2" fill="url(#${uid}_plate)" stroke="${pal.stroke}" stroke-width="1.3" />
               <circle cx="${bx}" cy="${by}" r="3.2" fill="none" stroke="${accentColor}" stroke-width="1.4" opacity="0.9" />`;
  } else if (tpl.equip === 'cable_left_low') {
    handEq += `<line x1="34" y1="118" x2="${wrR[0]}" y2="${wrR[1]}" stroke="#64748b" stroke-width="2" stroke-dasharray="3 2" />
               <circle cx="${wrR[0]}" cy="${wrR[1]}" r="4.2" fill="${accentColor}" stroke="${pal.stroke}" stroke-width="1" />`;
  } else if (tpl.equip === 'cable_left_mid') {
    const midWrX = (wrL[0] + wrR[0]) / 2, midWrY = (wrL[1] + wrR[1]) / 2;
    const gripR = (3.8 + 2.4 * t).toFixed(1);
    handEq += `<line x1="34" y1="58" x2="${midWrX}" y2="${midWrY}" stroke="#64748b" stroke-width="2.2" stroke-dasharray="3 2" />
               <circle cx="${midWrX}" cy="${midWrY}" r="${gripR}" fill="${accentColor}" stroke="${pal.stroke}" stroke-width="1.4" />`;
  } else if (tpl.equip === 'jump_rope') {
    const ropeApex = lerp(184, -48, t);
    handEq += `<path d="M${wrL[0]},${wrL[1]} Q110,${ropeApex.toFixed(1)} ${wrR[0]},${wrR[1]}" fill="none" stroke="${accentColor}" stroke-width="2.4" stroke-dasharray="4 2" opacity="0.9" />
               <line x1="${wrL[0]-5}" y1="${wrL[1]}" x2="${wrL[0]+3}" y2="${wrL[1]}" stroke="#334155" stroke-width="3.5" stroke-linecap="round" />
               <line x1="${wrR[0]-3}" y1="${wrR[1]}" x2="${wrR[0]+5}" y2="${wrR[1]}" stroke="#334155" stroke-width="3.5" stroke-linecap="round" />`;
  }
  if (tpl.handEquip) {
    const handTargets = tpl.handSide === 'right' ? [wrR]
      : tpl.handSide === 'left' ? [wrL]
      : tpl.handSide === 'center' ? [[cx, (wrL[1] + wrR[1]) / 2 + 5]]
      : [wrL, wrR];
    if (itemEquip === 'barbell') {
      if (tpl.ezBar) {
        const y = wrL[1];
        handEq += `<path d="M${wrL[0]-20},${y} L${wrL[0]-4},${y} L${wrL[0]+8},${y-4} L110,${y+3} L${wrR[0]-8},${y-4} L${wrR[0]+4},${y} L${wrR[0]+20},${y}" fill="none" stroke="url(#${uid}_metal)" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round" />
                   <rect x="${wrL[0]-22}" y="${y-9.5}" width="6.5" height="19" rx="2.2" fill="url(#${uid}_plate)" stroke="${pal.stroke}" stroke-width="0.9" />
                   <rect x="${wrR[0]+15.5}" y="${y-9.5}" width="6.5" height="19" rx="2.2" fill="url(#${uid}_plate)" stroke="${pal.stroke}" stroke-width="0.9" />`;
      } else {
        handEq += `<line x1="${wrL[0]-22}" y1="${wrL[1]}" x2="${wrR[0]+22}" y2="${wrR[1]}" stroke="url(#${uid}_metal)" stroke-width="3.4" stroke-linecap="round" />
                  <rect x="${wrL[0]-22}" y="${wrL[1]-9.5}" width="6.5" height="19" rx="2.2" fill="url(#${uid}_plate)" stroke="${pal.stroke}" stroke-width="0.9" />
                  <rect x="${wrR[0]+15.5}" y="${wrR[1]-9.5}" width="6.5" height="19" rx="2.2" fill="url(#${uid}_plate)" stroke="${pal.stroke}" stroke-width="0.9" />`;
      }
    } else if (itemEquip === 'dumbbell') {
      handTargets.forEach(w => {
        const useVert = tpl.dbOrient === 'vert' || (tpl.dbOrient === 'arnold' && t < 0.45);
        if (useVert) {
          handEq += `<g transform="translate(${w[0].toFixed(1)},${w[1].toFixed(1)})">
            <rect x="-2.4" y="-8.5" width="4.8" height="17" rx="1.4" fill="url(#${uid}_metal)" />
            <rect x="-6.0" y="-11.5" width="12" height="4.8" rx="1.6" fill="url(#${uid}_plate)" stroke="${pal.stroke}" stroke-width="0.8" />
            <rect x="-6.0" y="6.7" width="12" height="4.8" rx="1.6" fill="url(#${uid}_plate)" stroke="${pal.stroke}" stroke-width="0.8" />
          </g>`;
        } else {
          handEq += `<g transform="translate(${w[0].toFixed(1)},${w[1].toFixed(1)})">
            <rect x="-8.5" y="-2.4" width="17" height="4.8" rx="1.5" fill="url(#${uid}_metal)" />
            <rect x="-11.2" y="-5.8" width="4.6" height="11.6" rx="1.6" fill="url(#${uid}_plate)" stroke="${pal.stroke}" stroke-width="0.8" />
            <rect x="6.6" y="-5.8" width="4.6" height="11.6" rx="1.6" fill="url(#${uid}_plate)" stroke="${pal.stroke}" stroke-width="0.8" />
          </g>`;
        }
      });
    } else if (itemEquip === 'kettlebell') {
      handTargets.forEach(w => {
        handEq += `<g transform="translate(${w[0].toFixed(1)},${(w[1]+6).toFixed(1)})">
          <path d="M-4.2,-5 C-4.2,-10.5 4.2,-10.5 4.2,-5" fill="none" stroke="url(#${uid}_metal)" stroke-width="2.4"/>
          <circle cx="0" cy="2" r="6.4" fill="url(#${uid}_plate)" stroke="${pal.stroke}" stroke-width="0.9"/>
          <path d="M-2.5,-1 Q0,-2.5 2.5,-1" fill="none" stroke="#ffffff" stroke-width="0.9" opacity="0.4"/>
        </g>`;
      });
    } else if (itemEquip === 'machine') {
      handEq += `<line x1="50" y1="10" x2="50" y2="128" stroke="#64748b" stroke-width="3" opacity="0.5" />
                <line x1="170" y1="10" x2="170" y2="128" stroke="#64748b" stroke-width="3" opacity="0.5" />
                <line x1="50" y1="${wrL[1]}" x2="${wrL[0]+6}" y2="${wrL[1]}" stroke="url(#${uid}_metal)" stroke-width="3.6" stroke-linecap="round" />
                <line x1="170" y1="${wrR[1]}" x2="${wrR[0]-6}" y2="${wrR[1]}" stroke="url(#${uid}_metal)" stroke-width="3.6" stroke-linecap="round" />
                <line x1="${wrL[0]-7}" y1="${wrL[1]}" x2="${wrL[0]+7}" y2="${wrL[1]}" stroke="${accentColor}" stroke-width="4.2" stroke-linecap="round" />
                <line x1="${wrR[0]-7}" y1="${wrR[1]}" x2="${wrR[0]+7}" y2="${wrR[1]}" stroke="${accentColor}" stroke-width="4.2" stroke-linecap="round" />`;
    } else if (itemEquip === 'band') {
      handEq += `<line x1="${wrL[0]}" y1="${wrL[1]}" x2="${anL[0]}" y2="${anL[1]}" stroke="#f59e0b" stroke-width="2.6" stroke-dasharray="4 2" />
                <line x1="${wrR[0]}" y1="${wrR[1]}" x2="${anR[0]}" y2="${anR[1]}" stroke="#f59e0b" stroke-width="2.6" stroke-dasharray="4 2" />`;
    }
  }

  // Striated Glowing Muscle Overlay (MuscleWiki style!)
  const glowOp = (0.58 + 0.36 * t).toFixed(2);
  let muscleOverlay = '';
  const mGlow = `fill="url(#${uid}_mPri)" opacity="${glowOp}" filter="url(#${uid}_glow)"`;
  const mLine = (a, b, w) => `<line x1="${a[0].toFixed(1)}" y1="${a[1].toFixed(1)}" x2="${b[0].toFixed(1)}" y2="${b[1].toFixed(1)}" stroke="${accentColor}" stroke-width="${w}" stroke-linecap="round" opacity="${glowOp}" filter="url(#${uid}_glow)" /><line x1="${a[0].toFixed(1)}" y1="${a[1].toFixed(1)}" x2="${b[0].toFixed(1)}" y2="${b[1].toFixed(1)}" stroke="#ffffff" stroke-width="0.7" opacity="0.45" stroke-linecap="round" />`;
  if (tpl.musclePart === 'lats') {
    muscleOverlay = `<path d="M${shL[0]+2},${shY+4} L${cx-3},${shY+10} L${cx-4},${waistY-2} L${cx-waistW-1},${waistY-7} Z" ${mGlow} />
                     <path d="M${shR[0]-2},${shY+4} L${cx+3},${shY+10} L${cx+4},${waistY-2} L${cx+waistW+1},${waistY-7} Z" ${mGlow} />`;
  } else if (tpl.musclePart === 'lats_biceps') {
    muscleOverlay = `<path d="M${shL[0]+2},${shY+4} L${cx-3},${shY+10} L${cx-4},${waistY-2} L${cx-waistW-1},${waistY-7} Z" ${mGlow} />
                     <path d="M${shR[0]-2},${shY+4} L${cx+3},${shY+10} L${cx+4},${waistY-2} L${cx+waistW+1},${waistY-7} Z" ${mGlow} />
                     ${mLine([shL[0],shY+2], elL, 6.2)}${mLine([shR[0],shY+2], elR, 6.2)}`;
  } else if (tpl.musclePart === 'chest') {
    muscleOverlay = `<ellipse cx="${cx-8}" cy="${shY+10}" rx="8.5" ry="6.2" ${mGlow} />
                     <ellipse cx="${cx+8}" cy="${shY+10}" rx="8.5" ry="6.2" ${mGlow} />
                     <path d="M${cx-14},${shY+8} Q${cx-8},${shY+11} ${cx-2},${shY+9} M${cx+14},${shY+8} Q${cx+8},${shY+11} ${cx+2},${shY+9}" fill="none" stroke="#ffffff" stroke-width="0.7" opacity="0.5"/>`;
  } else if (tpl.musclePart === 'delts' || tpl.musclePart === 'rear_delts') {
    muscleOverlay = `<circle cx="${shL[0]}" cy="${shY+2}" r="6.8" ${mGlow} />
                     <circle cx="${shR[0]}" cy="${shY+2}" r="6.8" ${mGlow} />`;
  } else if (tpl.musclePart === 'delts_right') {
    muscleOverlay = `<circle cx="${shR[0]}" cy="${shY+2}" r="7.2" ${mGlow} />`;
  } else if (tpl.musclePart === 'traps') {
    muscleOverlay = `<path d="M${cx-6},${shY-7} L${cx+6},${shY-7} L${shR[0]-2},${shY+2} L${cx},${shY+10} L${shL[0]+2},${shY+2} Z" ${mGlow} />`;
  } else if (tpl.musclePart === 'biceps' || tpl.musclePart === 'triceps') {
    muscleOverlay = mLine([shL[0],shY+2], elL, 6.8) + mLine([shR[0],shY+2], elR, 6.8);
  } else if (tpl.musclePart === 'biceps_right' || tpl.musclePart === 'triceps_right') {
    muscleOverlay = mLine([shR[0],shY+2], elR, 7.2);
  } else if (tpl.musclePart === 'oblique_left') {
    muscleOverlay = `<ellipse cx="${cx-waistW+1}" cy="${(shY+waistY)/2+4}" rx="5.8" ry="12.5" ${mGlow} />`;
  } else if (tpl.musclePart === 'core') {
    muscleOverlay = `<rect x="${cx-9}" y="${shY+12}" width="18" height="${Math.max(14, waistY - shY - 12)}" rx="6" ${mGlow} />`;
  } else if (tpl.musclePart === 'quads') {
    muscleOverlay = mLine([hipL[0],hipL[1]+2], knL, 8.6) + mLine([hipR[0],hipR[1]+2], knR, 8.6);
  } else if (tpl.musclePart === 'adductors') {
    muscleOverlay = mLine([hipL[0]+4,hipL[1]+3], [knL[0]+4,knL[1]], 6.8) + mLine([hipR[0]-4,hipR[1]+3], [knR[0]-4,knR[1]], 6.8);
  } else if (tpl.musclePart === 'calves') {
    muscleOverlay = mLine([knL[0],knL[1]+2], [anL[0],anL[1]-2], 6.8) + mLine([knR[0],knR[1]+2], [anR[0],anR[1]-2], 6.8);
  } else if (tpl.musclePart === 'glutes') {
    muscleOverlay = `<ellipse cx="${hipL[0]-4}" cy="${hipL[1]+4}" rx="6.8" ry="9.2" ${mGlow} />
                     <ellipse cx="${hipR[0]+4}" cy="${hipR[1]+4}" rx="6.8" ry="9.2" ${mGlow} />`;
  } else if (tpl.musclePart === 'glutes_quads') {
    muscleOverlay = `<ellipse cx="${hipL[0]-2}" cy="${hipL[1]+3}" rx="6.2" ry="7.2" ${mGlow} />
                     <ellipse cx="${hipR[0]+2}" cy="${hipR[1]+3}" rx="6.2" ry="7.2" ${mGlow} />
                     ${mLine([hipL[0],hipL[1]+2], knL, 8.2)}${mLine([hipR[0],hipR[1]+2], knR, 8.2)}`;
  }

  // Sculpted organic limbs (Left & Right)
  const thL = A3_UTILS.limb(hipL, knL, 6.2, 6.8, 4.6, -1.0, 0.44);
  const thR = A3_UTILS.limb(hipR, knR, 6.2, 6.8, 4.6, 1.0, 0.44);
  const cfL = A3_UTILS.limb(knL, anL, 4.5, 5.1, 3.0, -0.9, 0.34);
  const cfR = A3_UTILS.limb(knR, anR, 4.5, 5.1, 3.0, 0.9, 0.34);
  const isCurl = tpl.musclePart === 'biceps' || tpl.musclePart === 'biceps_right';
  const bBulge = isCurl ? (1.2 + 1.8 * t) : 0.7;
  const uaL = A3_UTILS.limb([shL[0], shY+1], elL, 4.9, 4.7, 3.6, bBulge, 0.46);
  const uaR = A3_UTILS.limb([shR[0], shY+1], elR, 4.9, 4.7, 3.6, -bBulge, 0.46);
  const faL = A3_UTILS.limb(elL, wrL, 3.6, 3.5, 2.5, 0.5, 0.34);
  const faR = A3_UTILS.limb(elR, wrR, 3.6, 3.5, 2.5, -0.5, 0.34);

  const stageBg = `<rect x="0" y="0" width="220" height="140" fill="url(#${uid}_spot)"/>
    <rect x="0" y="124" width="220" height="16" fill="url(#${uid}_floor)" opacity="0.82"/>
    <line x1="12" y1="124" x2="208" y2="124" stroke="${pal.isDark ? '#334155' : '#94a3b8'}" stroke-width="0.9" opacity="0.45"/>`;
  const mirrored = Boolean(opts && opts.mirror);
  const breathRing = (opts && opts.breathPulse > 0)
    ? `<circle cx="${cx}" cy="${((shY + waistY) / 2).toFixed(1)}" r="${(11 + 10 * opts.breathPulse).toFixed(1)}" fill="none" stroke="${accentColor}" stroke-width="1.6" opacity="${(0.42 * (1 - opts.breathPulse * 0.55)).toFixed(2)}"/>`
    : '';

  return `<svg viewBox="0 0 220 140" class="pose-svg" role="img" aria-label="標準正面／背面動作示範圖">
    ${A3_UTILS.defsSVG(uid, pal)}
    ${stageBg}
    ${mirrored ? '<g transform="translate(220,0) scale(-1,1)">' : ''}
    ${shadowSVG}
    ${eqBg}
    <!-- Sculpted Legs + 2-Tone Sneakers -->
    <path d="${thL.d}" fill="url(#${uid}_skin)" stroke="${pal.stroke}" stroke-width="1.35"/>${thL.hl ? `<path d="${thL.hl}" fill="none" stroke="#fff" stroke-width="0.95" opacity="0.32"/>` : ''}
    <path d="${cfL.d}" fill="url(#${uid}_skin)" stroke="${pal.stroke}" stroke-width="1.35"/>
    <path d="${thR.d}" fill="url(#${uid}_skin)" stroke="${pal.stroke}" stroke-width="1.35"/>${thR.hl ? `<path d="${thR.hl}" fill="none" stroke="#fff" stroke-width="0.95" opacity="0.32"/>` : ''}
    <path d="${cfR.d}" fill="url(#${uid}_skin)" stroke="${pal.stroke}" stroke-width="1.35"/>
    <ellipse cx="${(anL[0]-1.5).toFixed(1)}" cy="${(anL[1]+1.5).toFixed(1)}" rx="6.2" ry="2.8" fill="#1e293b" stroke="${pal.stroke}" stroke-width="1"/>
    <line x1="${(anL[0]-7).toFixed(1)}" y1="${(anL[1]+2.8).toFixed(1)}" x2="${(anL[0]+4).toFixed(1)}" y2="${(anL[1]+2.8).toFixed(1)}" stroke="#f8fafc" stroke-width="1.6" stroke-linecap="round"/>
    <ellipse cx="${(anR[0]+1.5).toFixed(1)}" cy="${(anR[1]+1.5).toFixed(1)}" rx="6.2" ry="2.8" fill="#1e293b" stroke="${pal.stroke}" stroke-width="1"/>
    <line x1="${(anR[0]-4).toFixed(1)}" y1="${(anR[1]+2.8).toFixed(1)}" x2="${(anR[0]+7).toFixed(1)}" y2="${(anR[1]+2.8).toFixed(1)}" stroke="#f8fafc" stroke-width="1.6" stroke-linecap="round"/>

    <!-- Fitted Compression Tank Top + Performance Shorts -->
    <path d="M${shL[0]},${shY} Q${(cx+shShift).toFixed(1)},${shY-3.5} ${shR[0]},${shY} L${cx+waistW},${waistY} L${cx-waistW},${waistY} Z" fill="url(#${uid}_tank)" stroke="${pal.stroke}" stroke-width="1.45" stroke-linejoin="round" />
    ${tpl.view !== 'back' ? `<path d="M${(cx+shShift-6).toFixed(1)},${shY-1.2} Q${(cx+shShift).toFixed(1)},${shY+4.5} ${(cx+shShift+6).toFixed(1)},${shY-1.2}" fill="url(#${uid}_skin)" stroke="${pal.stroke}" stroke-width="0.9"/>` : `<path d="M${(cx+shShift).toFixed(1)},${shY+5} L${cx},${waistY-5}" stroke="#ffffff" stroke-width="0.8" opacity="0.18"/>`}
    <path d="M${cx-waistW},${waistY-2} L${cx+waistW},${waistY-2} L${cx+waistW+3},${waistY+13} L${cx+2},${waistY+13} L${cx},${waistY+7} L${cx-2},${waistY+13} L${cx-waistW-3},${waistY+13} Z" fill="url(#${uid}_shorts)" stroke="${pal.stroke}" stroke-width="1.15" stroke-linejoin="round" />
    <line x1="${cx-waistW}" y1="${waistY}" x2="${cx+waistW}" y2="${waistY}" stroke="${accentColor}" stroke-width="1.4" opacity="0.72" />

    <!-- Sculpted Arms -->
    <path d="${uaL.d}" fill="url(#${uid}_skin)" stroke="${pal.stroke}" stroke-width="1.35"/>
    <path d="${faL.d}" fill="url(#${uid}_skin)" stroke="${pal.stroke}" stroke-width="1.3"/>
    <path d="${uaR.d}" fill="url(#${uid}_skin)" stroke="${pal.stroke}" stroke-width="1.35"/>
    <path d="${faR.d}" fill="url(#${uid}_skin)" stroke="${pal.stroke}" stroke-width="1.3"/>

    <!-- Striated Active Muscle Overlay -->
    ${muscleOverlay}

    <!-- Neck & Sculpted Athletic Head -->
    <path d="${A3_UTILS.limb([cx + shShift, shY + 1], [headX, headY + 5], 3.7, 3.5, 3.4, 0, 0.5).d}" fill="url(#${uid}_skin)" stroke="${pal.stroke}" stroke-width="1.1"/>
    <ellipse cx="${headX.toFixed(1)}" cy="${headY.toFixed(1)}" rx="8.4" ry="9.4" fill="url(#${uid}_skin)" stroke="${pal.stroke}" stroke-width="1.4" />
    ${tpl.view === 'back'
      ? `<path d="M${(headX-7.8).toFixed(1)},${(headY-1).toFixed(1)} C${(headX-8).toFixed(1)},${(headY-11).toFixed(1)} ${(headX+8).toFixed(1)},${(headY-11).toFixed(1)} ${(headX+7.8).toFixed(1)},${(headY-1).toFixed(1)} Q${headX.toFixed(1)},${(headY+2).toFixed(1)} ${(headX-7.8).toFixed(1)},${(headY-1).toFixed(1)} Z" fill="${pal.hair}" opacity="0.92" />`
      : `<path d="M${(headX-7.8).toFixed(1)},${(headY-2.2).toFixed(1)} C${(headX-7.8).toFixed(1)},${(headY-10.2).toFixed(1)} ${(headX+7.8).toFixed(1)},${(headY-10.2).toFixed(1)} ${(headX+7.8).toFixed(1)},${(headY-2.2).toFixed(1)} C${(headX+4.5).toFixed(1)},${(headY-5.6).toFixed(1)} ${(headX-4.5).toFixed(1)},${(headY-5.6).toFixed(1)} ${(headX-7.8).toFixed(1)},${(headY-2.2).toFixed(1)} Z" fill="${pal.hair}" opacity="0.9" />`}

    <!-- Equipment + Gripping Hands -->
    ${handEq}
    ${A3_UTILS.drawHand(wrL, uid, pal)}
    ${A3_UTILS.drawHand(wrR, uid, pal)}

    <!-- Trajectory Arrow + Live Tempo Bar -->
    <line x1="${ax1}" y1="${ay1}" x2="${ax2}" y2="${ay2}" stroke="${accentColor}" stroke-width="2.0" stroke-dasharray="3.5 3" stroke-linecap="round" marker-end="url(#${uid})" opacity="0.88" />
    ${breathRing}
    ${mirrored ? '</g>' : ''}
    ${opts && opts.phaseLabel ? A3_UTILS.phasePill(opts.phaseLabel, pal) : ''}
    ${A3_UTILS.tempoBar(opts, accentColor, pal)}
  </svg>`;
}

// ---------- SIDE-PROFILE HEVY-STYLE RENDERER ----------
function renderSideEquipSVG(equipType, p, itemEquip, barPos, accentColor, dbOrient) {
  let s = '';
  const floorLine = `<line x1="22" y1="126" x2="198" y2="126" stroke="var(--border)" stroke-width="2" stroke-linecap="round" />`;
  if (equipType === 'mat') {
    s += `<line x1="18" y1="120" x2="202" y2="120" stroke="#64748b" stroke-width="5" stroke-linecap="round" opacity="0.55" />`;
  } else if (equipType === 'floor') {
    s += floorLine;
  } else if (equipType === 'bench_flat') {
    s += `<rect x="70" y="86" width="96" height="9" rx="3.5" fill="#475569" />
          <line x1="84" y1="95" x2="84" y2="124" stroke="#64748b" stroke-width="5" stroke-linecap="round" />
          <line x1="152" y1="95" x2="152" y2="124" stroke="#64748b" stroke-width="5" stroke-linecap="round" />${floorLine}`;
  } else if (equipType === 'bench_incline') {
    s += `<line x1="96" y1="92" x2="156" y2="54" stroke="#475569" stroke-width="9" stroke-linecap="round" />
          <line x1="72" y1="92" x2="100" y2="92" stroke="#475569" stroke-width="9" stroke-linecap="round" />
          <line x1="86" y1="92" x2="86" y2="125" stroke="#64748b" stroke-width="5" />
          <line x1="142" y1="64" x2="142" y2="125" stroke="#64748b" stroke-width="5" />${floorLine}`;
  } else if (equipType === 'bench_incline_prone') {
    s += `<line x1="100" y1="90" x2="156" y2="52" stroke="#475569" stroke-width="9" stroke-linecap="round" />
          <line x1="126" y1="74" x2="126" y2="125" stroke="#64748b" stroke-width="5" />${floorLine}`;
  } else if (equipType === 'bench_decline') {
    s += `<line x1="74" y1="78" x2="158" y2="104" stroke="#475569" stroke-width="9" stroke-linecap="round" />
          <line x1="76" y1="78" x2="58" y2="94" stroke="#64748b" stroke-width="4.5" stroke-linecap="round" />
          <circle cx="56" cy="92" r="5" fill="#334155" stroke="#94a3b8" stroke-width="1.2" />
          <line x1="80" y1="80" x2="80" y2="125" stroke="#64748b" stroke-width="5" />
          <line x1="146" y1="100" x2="146" y2="125" stroke="#64748b" stroke-width="5" />${floorLine}`;
  } else if (equipType === 'bench_row') {
    s += `<rect x="62" y="92" width="88" height="9" rx="3.5" fill="#475569" />
          <line x1="72" y1="101" x2="72" y2="125" stroke="#64748b" stroke-width="5" />
          <line x1="138" y1="101" x2="138" y2="125" stroke="#64748b" stroke-width="5" />${floorLine}`;
  } else if (equipType === 'bench_preacher') {
    s += `<rect x="66" y="98" width="38" height="8" rx="3" fill="#475569" />
          <line x1="84" y1="106" x2="84" y2="125" stroke="#64748b" stroke-width="5" />
          <line x1="99" y1="63" x2="127" y2="87" stroke="#475569" stroke-width="10" stroke-linecap="round" />
          <line x1="118" y1="82" x2="118" y2="125" stroke="#64748b" stroke-width="5" />
          ${itemEquip === 'machine' ? `<line x1="128" y1="86" x2="${p.wr[0]}" y2="${p.wr[1]}" stroke="#334155" stroke-width="3.5" stroke-linecap="round" /><circle cx="${p.wr[0]}" cy="${p.wr[1]}" r="4.5" fill="${accentColor}" />` : ''}${floorLine}`;
  } else if (equipType === 'bench_hip') {
    s += `<rect x="36" y="82" width="52" height="42" rx="5" fill="#475569" opacity="0.55" />${floorLine}`;
  } else if (equipType === 'bench_front') {
    s += `<rect x="140" y="88" width="46" height="9" rx="3" fill="#475569" />
          <line x1="152" y1="97" x2="152" y2="125" stroke="#64748b" stroke-width="5" />
          <line x1="178" y1="97" x2="178" y2="125" stroke="#64748b" stroke-width="5" />${floorLine}`;
  } else if (equipType === 'bench_rear') {
    s += `<rect x="48" y="88" width="46" height="9" rx="3" fill="#475569" />
          <line x1="58" y1="97" x2="58" y2="124" stroke="#64748b" stroke-width="5" />
          <line x1="84" y1="97" x2="84" y2="124" stroke="#64748b" stroke-width="5" />${floorLine}`;
  } else if (equipType === 'step_rear') {
    s += `<rect x="30" y="90" width="40" height="34" rx="4" fill="#475569" opacity="0.55" />${floorLine}`;
  } else if (equipType === 'step_front') {
    s += `<rect x="118" y="102" width="50" height="22" rx="4" fill="#475569" opacity="0.55" />${floorLine}`;
  } else if (equipType === 'calf_block') {
    s += `<rect x="112" y="118" width="24" height="8" rx="2" fill="#475569" />${floorLine}`;
  } else if (equipType === 'pullup_bar') {
    s += `<line x1="48" y1="16" x2="172" y2="16" stroke="#475569" stroke-width="5" stroke-linecap="round" />
          <line x1="56" y1="16" x2="56" y2="128" stroke="var(--border)" stroke-width="3" />
          <line x1="164" y1="16" x2="164" y2="128" stroke="var(--border)" stroke-width="3" />`;
  } else if (equipType === 'inverted_bar') {
    s += `<line x1="78" y1="54" x2="134" y2="54" stroke="#475569" stroke-width="5" stroke-linecap="round" />
          <line x1="84" y1="54" x2="84" y2="125" stroke="var(--border)" stroke-width="3.5" />
          <line x1="128" y1="54" x2="128" y2="125" stroke="var(--border)" stroke-width="3.5" />${floorLine}`;
  } else if (equipType === 'dip_bars') {
    s += `<line x1="66" y1="80" x2="146" y2="80" stroke="#475569" stroke-width="5" stroke-linecap="round" />
          <line x1="76" y1="80" x2="76" y2="125" stroke="var(--border)" stroke-width="4" />
          <line x1="134" y1="80" x2="134" y2="125" stroke="var(--border)" stroke-width="4" />`;
  } else if (equipType === 'ab_wheel') {
    s += `<line x1="18" y1="120" x2="202" y2="120" stroke="#64748b" stroke-width="4" stroke-linecap="round" opacity="0.55" />
          <circle cx="${p.wr[0]}" cy="${p.wr[1]}" r="8" fill="none" stroke="${accentColor}" stroke-width="3.8" />
          <circle cx="${p.wr[0]}" cy="${p.wr[1]}" r="2.5" fill="#334155" />`;
  } else if (equipType === 'cable_top') {
    s += `<line x1="164" y1="12" x2="164" y2="126" stroke="#64748b" stroke-width="5" />
          <circle cx="154" cy="18" r="5" fill="none" stroke="#475569" stroke-width="2" />
          <line x1="152" y1="20" x2="${p.wr[0]}" y2="${p.wr[1]}" stroke="#64748b" stroke-width="2" stroke-dasharray="3 2" />`;
  } else if (equipType === 'cable_mid') {
    s += `<line x1="182" y1="16" x2="182" y2="126" stroke="#64748b" stroke-width="5" />
          <circle cx="176" cy="64" r="4.5" fill="none" stroke="#475569" stroke-width="2" />
          <line x1="174" y1="64" x2="${p.wr[0]}" y2="${p.wr[1]}" stroke="#64748b" stroke-width="2" stroke-dasharray="3 2" />`;
  } else if (equipType === 'cable_row_seat') {
    s += `<line x1="182" y1="16" x2="182" y2="126" stroke="#64748b" stroke-width="5" />
          <circle cx="176" cy="68" r="4.5" fill="none" stroke="#475569" stroke-width="2" />
          <line x1="174" y1="68" x2="${p.wr[0]}" y2="${p.wr[1]}" stroke="#64748b" stroke-width="2" stroke-dasharray="3 2" />
          <rect x="64" y="100" width="66" height="8" rx="3" fill="#475569" />
          <line x1="78" y1="108" x2="78" y2="125" stroke="#64748b" stroke-width="4.5" />
          <line x1="118" y1="108" x2="118" y2="125" stroke="#64748b" stroke-width="4.5" />
          <line x1="162" y1="104" x2="174" y2="124" stroke="#475569" stroke-width="6" stroke-linecap="round" />${floorLine}`;
  } else if (equipType === 'cable_low') {
    s += `<line x1="182" y1="16" x2="182" y2="126" stroke="#64748b" stroke-width="5" />
          <circle cx="176" cy="118" r="4.5" fill="none" stroke="#475569" stroke-width="2" />
          <line x1="174" y1="118" x2="${p.wr[0]}" y2="${p.wr[1]}" stroke="#64748b" stroke-width="2" stroke-dasharray="3 2" />${floorLine}`;
  } else if (equipType === 'machine_press') {
    s += `<rect x="82" y="36" width="8" height="62" rx="3" fill="#475569" />
          <rect x="82" y="96" width="46" height="8" rx="3" fill="#475569" />
          <line x1="100" y1="104" x2="100" y2="125" stroke="#64748b" stroke-width="5" />
          <line x1="${p.wr[0]}" y1="22" x2="${p.wr[0]}" y2="${p.wr[1]}" stroke="#334155" stroke-width="3.5" stroke-linecap="round" />${floorLine}`;
  } else if (equipType === 'machine_row') {
    s += `<rect x="110" y="46" width="8" height="44" rx="3" fill="#475569" />
          <rect x="78" y="96" width="44" height="8" rx="3" fill="#475569" />
          <line x1="98" y1="104" x2="98" y2="125" stroke="#64748b" stroke-width="5" />
          <line x1="170" y1="62" x2="${p.wr[0]}" y2="${p.wr[1]}" stroke="#334155" stroke-width="3.5" stroke-linecap="round" />${floorLine}`;
  } else if (equipType === 'machine_legpress') {
    s += `<line x1="62" y1="92" x2="104" y2="118" stroke="#475569" stroke-width="10" stroke-linecap="round" />
          <line x1="116" y1="92" x2="180" y2="30" stroke="#64748b" stroke-width="3.5" stroke-dasharray="4 3" />
          <line x1="${p.an[0]-8}" y1="${p.an[1]-14}" x2="${p.an[0]+14}" y2="${p.an[1]+10}" stroke="${accentColor}" stroke-width="6.5" stroke-linecap="round" />${floorLine}`;
  } else if (equipType === 'machine_legext') {
    s += `<rect x="74" y="36" width="8" height="60" rx="3" fill="#475569" />
          <rect x="74" y="94" width="58" height="8" rx="3" fill="#475569" />
          <circle cx="${p.an[0]}" cy="${p.an[1]}" r="6" fill="${accentColor}" />${floorLine}`;
  } else if (equipType === 'machine_legcurl') {
    s += `<rect x="72" y="90" width="92" height="9" rx="3" fill="#475569" />
          <line x1="88" y1="99" x2="88" y2="125" stroke="#64748b" stroke-width="5" />
          <line x1="152" y1="99" x2="152" y2="125" stroke="#64748b" stroke-width="5" />
          <circle cx="${p.an[0]}" cy="${p.an[1]}" r="6" fill="${accentColor}" />${floorLine}`;
  } else if (equipType === 'machine_calf') {
    s += `<rect x="76" y="96" width="38" height="8" rx="3" fill="#475569" />
          <line x1="94" y1="104" x2="94" y2="125" stroke="#64748b" stroke-width="5" />
          <rect x="120" y="${p.kn[1]-9}" width="26" height="8" rx="3" fill="${accentColor}" />
          <rect x="134" y="118" width="22" height="8" rx="2" fill="#475569" />${floorLine}`;
  } else if (equipType === 'machine_hack') {
    s += `<line x1="48" y1="120" x2="100" y2="26" stroke="#64748b" stroke-width="3.5" stroke-dasharray="4 3" />
          <line x1="${p.hip[0]-10}" y1="${p.hip[1]}" x2="${p.sh[0]-10}" y2="${p.sh[1]}" stroke="#475569" stroke-width="10" stroke-linecap="round" />
          <circle cx="${p.sh[0]}" cy="${p.sh[1]-6}" r="5.5" fill="${accentColor}" />
          <line x1="132" y1="124" x2="164" y2="108" stroke="#475569" stroke-width="7" stroke-linecap="round" />${floorLine}`;
  } else if (equipType === 'cable_ankle_low') {
    s += `<line x1="46" y1="16" x2="46" y2="126" stroke="#64748b" stroke-width="5" />
          <circle cx="52" cy="118" r="4.5" fill="none" stroke="#475569" stroke-width="2" />
          <line x1="54" y1="118" x2="${p.an[0]}" y2="${p.an[1]}" stroke="#64748b" stroke-width="2" stroke-dasharray="3 2" />
          <circle cx="${p.an[0]}" cy="${p.an[1]}" r="4.5" fill="${accentColor}" />${floorLine}`;
  } else if (equipType === 'band_wall') {
    s += `<line x1="44" y1="16" x2="44" y2="126" stroke="#64748b" stroke-width="5" />
          <line x1="46" y1="52" x2="${p.wr[0]}" y2="${p.wr[1]}" stroke="#f59e0b" stroke-width="3.2" stroke-linecap="round" />${floorLine}`;
  } else if (equipType === 'wall_right') {
    s += `<line x1="152" y1="14" x2="152" y2="124" stroke="#64748b" stroke-width="6" stroke-linecap="round" />${floorLine}`;
  } else if (equipType === 'plyo_box') {
    s += `<rect x="118" y="88" width="54" height="38" rx="4" fill="#475569" opacity="0.88" />
          <rect x="122" y="92" width="46" height="6" rx="2" fill="#94a3b8" opacity="0.55" />${floorLine}`;
  } else if (equipType === 'med_ball') {
    s += `<circle cx="${p.wr[0]}" cy="${p.wr[1]}" r="9.5" fill="${accentColor}" stroke="#334155" stroke-width="2" />
          <path d="M${p.wr[0]-6},${p.wr[1]-3} Q${p.wr[0]},${p.wr[1]+2} ${p.wr[0]+6},${p.wr[1]-3}" fill="none" stroke="#ffffff" stroke-width="1.4" opacity="0.7" />${floorLine}`;
  } else if (equipType === 'sled') {
    s += `<rect x="${p.wr[0]-2}" y="116" width="42" height="8" rx="2.5" fill="#475569" />
          <line x1="${p.wr[0]+4}" y1="68" x2="${p.wr[0]+4}" y2="118" stroke="#334155" stroke-width="4.5" stroke-linecap="round" />
          <line x1="${p.wr[0]+28}" y1="74" x2="${p.wr[0]+28}" y2="118" stroke="#64748b" stroke-width="3.5" stroke-linecap="round" />
          <rect x="${p.wr[0]+10}" y="102" width="18" height="14" rx="2" fill="${accentColor}" opacity="0.85" />${floorLine}`;
  } else if (equipType === 'treadmill') {
    s += `<line x1="48" y1="124" x2="168" y2="114" stroke="#475569" stroke-width="7" stroke-linecap="round" />
          <line x1="160" y1="115" x2="174" y2="54" stroke="#64748b" stroke-width="4.5" stroke-linecap="round" />
          <rect x="156" y="46" width="24" height="10" rx="3" fill="#334155" />${floorLine}`;
  } else if (equipType === 'row_erg') {
    s += `<line x1="46" y1="116" x2="168" y2="116" stroke="#64748b" stroke-width="5" stroke-linecap="round" />
          <rect x="${p.hip[0]-10}" y="108" width="20" height="7" rx="2.5" fill="#334155" />
          <circle cx="164" cy="90" r="16" fill="none" stroke="#475569" stroke-width="4" />
          <circle cx="164" cy="90" r="5" fill="${accentColor}" />
          <line x1="152" y1="88" x2="${p.wr[0]}" y2="${p.wr[1]}" stroke="#64748b" stroke-width="2.4" stroke-dasharray="3 2" />${floorLine}`;
  } else if (equipType === 'air_bike') {
    s += `<circle cx="152" cy="100" r="18" fill="none" stroke="#475569" stroke-width="4" />
          <circle cx="152" cy="100" r="4" fill="${accentColor}" />
          <line x1="88" y1="90" x2="152" y2="100" stroke="#64748b" stroke-width="4.5" />
          <line x1="88" y1="90" x2="88" y2="124" stroke="#64748b" stroke-width="4" />
          <rect x="78" y="84" width="20" height="6" rx="2.5" fill="#334155" />
          <line x1="146" y1="92" x2="${p.wr[0]}" y2="${p.wr[1]}" stroke="#334155" stroke-width="3.8" stroke-linecap="round" />${floorLine}`;
  } else if (equipType === 'stair_climber') {
    s += `<path d="M58 124 L86 124 L86 108 L114 108 L114 92 L142 92 L142 76 L168 76 L168 124 Z" fill="#475569" opacity="0.35" stroke="#475569" stroke-width="2.2" />
          <line x1="158" y1="76" x2="158" y2="42" stroke="#64748b" stroke-width="4" stroke-linecap="round" />
          <rect x="148" y="38" width="20" height="8" rx="2.5" fill="#334155" />${floorLine}`;
  } else if (equipType === 'battle_rope') {
    const waveY = p.wr[1] < 78 ? 64 : 96;
    s += `<path d="M${p.wr[0]},${p.wr[1]} Q${p.wr[0]+22},${waveY} ${p.wr[0]+44},86 T194,116" fill="none" stroke="${accentColor}" stroke-width="4.5" stroke-linecap="round" />
          <circle cx="194" cy="118" r="5" fill="#475569" />${floorLine}`;
  } else if (equipType === 'water_pool') {
    s += `<path d="M18 96 Q42 90 66 96 T114 96 T162 96 T204 96" fill="none" stroke="#06b6d4" stroke-width="3" opacity="0.65" />
          <path d="M18 108 Q42 102 66 108 T114 108 T162 108 T204 108" fill="none" stroke="#06b6d4" stroke-width="2.2" opacity="0.4" />`;
  } else if (equipType === 'sled_rope') {
    s += `<rect x="148" y="116" width="44" height="8" rx="2.5" fill="#475569" />
          <rect x="156" y="102" width="24" height="14" rx="2" fill="${accentColor}" opacity="0.85" />
          <line x1="152" y1="112" x2="${p.wr[0]}" y2="${p.wr[1]}" stroke="#f59e0b" stroke-width="2.8" stroke-dasharray="5 2.5" />${floorLine}`;
  } else if (equipType === 'elliptical') {
    s += `<ellipse cx="114" cy="116" rx="44" ry="8" fill="none" stroke="#64748b" stroke-width="2.8" opacity="0.6" />
          <circle cx="154" cy="110" r="13" fill="none" stroke="#475569" stroke-width="3.5" />
          <line x1="154" y1="110" x2="154" y2="48" stroke="#64748b" stroke-width="4" stroke-linecap="round" />
          <rect x="144" y="42" width="20" height="8" rx="2.5" fill="#334155" />
          <line x1="146" y1="106" x2="${p.wr[0]}" y2="${p.wr[1]}" stroke="#334155" stroke-width="3.4" stroke-linecap="round" />${floorLine}`;
  } else if (equipType === 'outdoor_bike') {
    s += `<circle cx="72" cy="110" r="18" fill="none" stroke="#475569" stroke-width="3.2" />
          <circle cx="156" cy="110" r="18" fill="none" stroke="#475569" stroke-width="3.2" />
          <path d="M72 110 L108 110 L138 74 L94 78 Z M138 74 L156 110 M138 74 L144 60 L152 60" fill="none" stroke="${accentColor}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" />
          <rect x="82" y="74" width="18" height="5" rx="2" fill="#334155" />${floorLine}`;
  } else if (equipType === 'trail_slope') {
    s += `<path d="M22 132 L198 92 L198 134 L22 134 Z" fill="#64748b" opacity="0.18" />
          <line x1="22" y1="132" x2="198" y2="92" stroke="#64748b" stroke-width="3" stroke-linecap="round" />`;
  } else if (equipType === 'wall_prop') {
    s += `<rect x="52" y="18" width="12" height="108" rx="2" fill="#64748b" opacity="0.35" stroke="#475569" stroke-width="2" />${floorLine}`;
  } else if (equipType === 'roman_chair') {
    s += `<line x1="56" y1="124" x2="108" y2="86" stroke="#64748b" stroke-width="4.5" stroke-linecap="round" />
          <line x1="108" y1="86" x2="118" y2="124" stroke="#64748b" stroke-width="4" stroke-linecap="round" />
          <rect x="96" y="76" width="22" height="12" rx="4" fill="#334155" />
          <circle cx="62" cy="116" r="6" fill="#334155" />${floorLine}`;
  } else if (equipType === 'seated_curl_mach') {
    s += `<rect x="64" y="84" width="44" height="10" rx="3" fill="#475569" />
          <rect x="64" y="48" width="10" height="42" rx="3" fill="#475569" />
          <line x1="86" y1="94" x2="86" y2="124" stroke="#64748b" stroke-width="4" />
          <circle cx="${p.an[0]}" cy="${p.an[1]}" r="5.5" fill="${accentColor}" />${floorLine}`;
  } else if (equipType === 'smith_rack_incline') {
    s += `<line x1="122" y1="8" x2="122" y2="125" stroke="var(--border)" stroke-width="3" />
          <line x1="130" y1="8" x2="130" y2="125" stroke="var(--border)" stroke-width="3" />
          <line x1="94" y1="96" x2="152" y2="58" stroke="#475569" stroke-width="9" stroke-linecap="round" />
          <line x1="72" y1="96" x2="98" y2="96" stroke="#475569" stroke-width="9" stroke-linecap="round" />
          <line x1="84" y1="96" x2="84" y2="125" stroke="#64748b" stroke-width="5" />
          <line x1="140" y1="68" x2="140" y2="125" stroke="#64748b" stroke-width="5" />
          <g transform="translate(${p.wr[0]},${p.wr[1]})">
            <line x1="-16" y1="0" x2="16" y2="0" stroke="#334155" stroke-width="3" stroke-linecap="round" />
            <circle cx="0" cy="0" r="9.5" fill="none" stroke="${accentColor}" stroke-width="3.8" />
            <circle cx="0" cy="0" r="2.8" fill="#334155" />
          </g>${floorLine}`;
  } else if (equipType === 'smith_rack_squat') {
    const bx = p.sh[0] - 3, by = p.sh[1] - 4;
    s += `<line x1="94" y1="8" x2="94" y2="125" stroke="var(--border)" stroke-width="3" />
          <line x1="102" y1="8" x2="102" y2="125" stroke="var(--border)" stroke-width="3" />
          <g transform="translate(${bx},${by})">
            <line x1="-16" y1="0" x2="16" y2="0" stroke="#334155" stroke-width="3" stroke-linecap="round" />
            <circle cx="0" cy="0" r="9.5" fill="none" stroke="${accentColor}" stroke-width="3.8" />
            <circle cx="0" cy="0" r="2.8" fill="#334155" />
          </g>${floorLine}`;
  } else if (equipType === 'seated_incline_mach') {
    s += `<line x1="86" y1="90" x2="74" y2="40" stroke="#475569" stroke-width="9" stroke-linecap="round" />
          <rect x="82" y="88" width="40" height="8" rx="3" fill="#475569" />
          <line x1="98" y1="96" x2="98" y2="125" stroke="#64748b" stroke-width="5" />
          <line x1="164" y1="16" x2="${p.wr[0]}" y2="${p.wr[1]}" stroke="#334155" stroke-width="3.5" stroke-linecap="round" />
          <circle cx="${p.wr[0]}" cy="${p.wr[1]}" r="4.5" fill="${accentColor}" />${floorLine}`;
  } else if (equipType === 'landmine_bar') {
    s += `<rect x="34" y="117" width="16" height="8" rx="2.5" fill="#475569" />
          <line x1="42" y1="120" x2="${p.wr[0]+8}" y2="${p.wr[1]-5}" stroke="#334155" stroke-width="3.6" stroke-linecap="round" />
          <circle cx="${p.wr[0]-6}" cy="${p.wr[1]+4}" r="9" fill="none" stroke="${accentColor}" stroke-width="3.6" />${floorLine}`;
  } else if (equipType === 'bench_seat') {
    s += `<rect x="64" y="88" width="54" height="9" rx="3.5" fill="#475569" />
          <line x1="74" y1="97" x2="74" y2="125" stroke="#64748b" stroke-width="5" />
          <line x1="108" y1="97" x2="108" y2="125" stroke="#64748b" stroke-width="5" />${floorLine}`;
  } else if (equipType === 'trap_bar_side') {
    s += `<polygon points="${p.wr[0]-22},${p.wr[1]+6} ${p.wr[0]-10},${p.wr[1]-2} ${p.wr[0]+10},${p.wr[1]-2} ${p.wr[0]+22},${p.wr[1]+6} ${p.wr[0]+10},${p.wr[1]+10} ${p.wr[0]-10},${p.wr[1]+10}" fill="none" stroke="#334155" stroke-width="2.8" stroke-linejoin="round" />
          <circle cx="${p.wr[0]}" cy="${p.wr[1]+4}" r="10.5" fill="none" stroke="${accentColor}" stroke-width="4" />
          <circle cx="${p.wr[0]}" cy="${p.wr[1]+4}" r="2.8" fill="#334155" />${floorLine}`;
  } else if (equipType === 'treadmill_steep') {
    s += `<polygon points="44,126 168,126 168,98" fill="#64748b" opacity="0.16" />
          <line x1="44" y1="126" x2="168" y2="98" stroke="#475569" stroke-width="7.5" stroke-linecap="round" />
          <line x1="160" y1="100" x2="174" y2="44" stroke="#64748b" stroke-width="4.5" stroke-linecap="round" />
          <rect x="156" y="36" width="24" height="10" rx="3" fill="#334155" />${floorLine}`;
  } else if (equipType === 'cable_back_low') {
    s += `<line x1="34" y1="14" x2="34" y2="126" stroke="#64748b" stroke-width="5" />
          <circle cx="40" cy="108" r="4.5" fill="none" stroke="#475569" stroke-width="2" />
          <line x1="42" y1="108" x2="${p.wr[0]}" y2="${p.wr[1]}" stroke="#64748b" stroke-width="2" stroke-dasharray="3 2" />${floorLine}`;
  } else if (equipType === 'band_top') {
    s += `<line x1="82" y1="14" x2="158" y2="14" stroke="#475569" stroke-width="5" stroke-linecap="round" />
          <line x1="126" y1="16" x2="${p.wr[0]}" y2="${p.wr[1]}" stroke="#f59e0b" stroke-width="3.6" stroke-linecap="round" />
          <circle cx="126" cy="16" r="3.2" fill="#f59e0b" />${floorLine}`;
  } else if (equipType === 'cable_low_rope') {
    s += `<line x1="182" y1="16" x2="182" y2="126" stroke="#64748b" stroke-width="5" />
          <circle cx="176" cy="118" r="4.5" fill="none" stroke="#475569" stroke-width="2" />
          <line x1="174" y1="118" x2="${p.wr[0]}" y2="${p.wr[1]}" stroke="#64748b" stroke-width="2" stroke-dasharray="3 2" />
          <line x1="${p.wr[0]}" y1="${p.wr[1]-7}" x2="${p.wr[0]}" y2="${p.wr[1]+7}" stroke="#334155" stroke-width="4.2" stroke-linecap="round" />
          <circle cx="${p.wr[0]}" cy="${p.wr[1]-7}" r="3.2" fill="${accentColor}" />
          <circle cx="${p.wr[0]}" cy="${p.wr[1]+7}" r="3.2" fill="${accentColor}" />${floorLine}`;
  } else if (equipType === 'machine_dip') {
    s += `<rect x="78" y="34" width="9" height="58" rx="3" fill="#475569" />
          <rect x="78" y="88" width="46" height="8" rx="3" fill="#475569" />
          <line x1="98" y1="96" x2="98" y2="125" stroke="#64748b" stroke-width="5" />
          <line x1="74" y1="62" x2="${p.wr[0]}" y2="${p.wr[1]}" stroke="#334155" stroke-width="3.5" stroke-linecap="round" />
          <circle cx="${p.wr[0]}" cy="${p.wr[1]}" r="4.5" fill="${accentColor}" />${floorLine}`;
  } else if (equipType === 'wall_left') {
    s += `<line x1="56" y1="14" x2="56" y2="124" stroke="#64748b" stroke-width="6" stroke-linecap="round" />${floorLine}`;
  } else if (equipType === 'spin_bike') {
    s += `<circle cx="152" cy="102" r="17" fill="#334155" opacity="0.18" stroke="#475569" stroke-width="4" />
          <circle cx="152" cy="102" r="4.5" fill="${accentColor}" />
          <line x1="84" y1="84" x2="152" y2="102" stroke="#64748b" stroke-width="4.5" />
          <line x1="84" y1="84" x2="84" y2="124" stroke="#64748b" stroke-width="4" />
          <rect x="74" y="78" width="20" height="6" rx="2.5" fill="#334155" />
          <line x1="146" y1="92" x2="152" y2="62" stroke="#475569" stroke-width="4" stroke-linecap="round" />
          <path d="M144,62 L160,62" stroke="#334155" stroke-width="4.5" stroke-linecap="round" />${floorLine}`;
  } else if (equipType === 'shuttle_cones') {
    s += `<polygon points="44,126 52,110 60,126" fill="${accentColor}" opacity="0.9" />
          <polygon points="164,126 172,110 180,126" fill="${accentColor}" opacity="0.9" />${floorLine}`;
  }

  const anchor = barPos === 'sh' ? [p.sh[0] - 5, p.sh[1] - 5]
    : barPos === 'front_sh' ? [p.sh[0] + 7, p.sh[1] - 2]
    : barPos === 'hip' ? [p.hip[0], p.hip[1] - 6]
    : p.wr;
  const hasCustomBar = equipType === 'smith_rack_incline' || equipType === 'smith_rack_squat' || equipType === 'landmine_bar' || equipType === 'trap_bar_side';

  if (itemEquip === 'barbell' && !hasCustomBar) {
    // Subtle far-side bumper plate silhouette behind athlete for authentic 2.5D depth
    const r = (barPos === 'hip' || equipType === 'floor') ? 12.2 : 10.6;
    s += `<g transform="translate(${(anchor[0] - 3.5).toFixed(1)},${(anchor[1] - 1.5).toFixed(1)})" opacity="0.34">
            <circle cx="0" cy="0" r="${r}" fill="#1e293b" stroke="#0f172a" stroke-width="1.2" />
            <circle cx="0" cy="0" r="${(r - 3.2).toFixed(1)}" fill="none" stroke="${accentColor}" stroke-width="1.6" />
          </g>`;
  } else if (itemEquip === 'band' && equipType !== 'band_wall' && equipType !== 'band_top') {
    s += `<line x1="${p.wr[0]}" y1="${p.wr[1]}" x2="${p.an[0]}" y2="${p.an[1]}" stroke="#f59e0b" stroke-width="3" stroke-dasharray="5 2.5" />`;
  }
  return s;
}

function renderSideForeEquipSVG(equipType, p, itemEquip, barPos, accentColor, dbOrient) {
  const anchor = barPos === 'sh' ? [p.sh[0] - 5, p.sh[1] - 5]
    : barPos === 'front_sh' ? [p.sh[0] + 7, p.sh[1] - 2]
    : barPos === 'hip' ? [p.hip[0], p.hip[1] - 6]
    : p.wr;
  const hasCustomBar = equipType === 'smith_rack_incline' || equipType === 'smith_rack_squat' || equipType === 'landmine_bar' || equipType === 'trap_bar_side';

  if (itemEquip === 'dumbbell') {
    if (dbOrient === 'vert') {
      return `<g transform="translate(${anchor[0].toFixed(1)},${anchor[1].toFixed(1)})">
                <rect x="-2.8" y="-9" width="5.6" height="18" rx="1.6" fill="#334155" stroke="#0f172a" stroke-width="0.7" />
                <rect x="-6.5" y="-12" width="13" height="5" rx="1.6" fill="${accentColor}" stroke="#0f172a" stroke-width="0.7" />
                <rect x="-6.5" y="7" width="13" height="5" rx="1.6" fill="${accentColor}" stroke="#0f172a" stroke-width="0.7" />
              </g>`;
    }
    return `<g transform="translate(${anchor[0].toFixed(1)},${anchor[1].toFixed(1)})">
              <rect x="-10" y="-3" width="20" height="6" rx="2" fill="#334155" stroke="#0f172a" stroke-width="0.7" />
              <rect x="-12" y="-7" width="5" height="14" rx="1.8" fill="${accentColor}" stroke="#0f172a" stroke-width="0.7" />
              <rect x="7" y="-7" width="5" height="14" rx="1.8" fill="${accentColor}" stroke="#0f172a" stroke-width="0.7" />
            </g>`;
  }
  if (itemEquip === 'barbell' && !hasCustomBar) {
    // Realistic side-view Olympic barbell: beveled bumper plate + colored ring + metallic sleeve & bolt (rendered IN FRONT of near arm/hand!)
    const r = (barPos === 'hip' || equipType === 'floor') ? 12.2 : 10.6;
    return `<g transform="translate(${anchor[0].toFixed(1)},${anchor[1].toFixed(1)})">
              <circle cx="0" cy="0" r="${r}" fill="#1e293b" stroke="#0f172a" stroke-width="1.35" />
              <circle cx="0" cy="0" r="${(r - 2.3).toFixed(1)}" fill="none" stroke="${accentColor}" stroke-width="2.4" />
              <circle cx="0" cy="0" r="${(r - 5.0).toFixed(1)}" fill="#334155" stroke="#475569" stroke-width="0.8" />
              <circle cx="0" cy="0" r="3.4" fill="#cbd5e1" stroke="#475569" stroke-width="0.9" />
              <circle cx="0" cy="0" r="1.4" fill="#334155" />
              <path d="M ${(-r*0.55).toFixed(1)},${(-r*0.58).toFixed(1)} A ${r} ${r} 0 0 1 ${(r*0.55).toFixed(1)},${(-r*0.58).toFixed(1)}" fill="none" stroke="#ffffff" stroke-width="1.0" opacity="0.32" stroke-linecap="round" />
            </g>`;
  }
  if (itemEquip === 'kettlebell') {
    return `<g transform="translate(${anchor[0].toFixed(1)},${(anchor[1]+7).toFixed(1)})">
              <path d="M-4.5,-6 C-4.5,-12 4.5,-12 4.5,-6" fill="none" stroke="#334155" stroke-width="2.4" />
              <circle cx="0" cy="2" r="7.5" fill="${accentColor}" stroke="#0f172a" stroke-width="0.9" />
            </g>`;
  }
  return '';
}

// =========================================================================
// RIG3D: LIGHTWEIGHT TRUE-3D SKELETON + 2-BONE IK + Z-SORTED MULTI-CAMERA ENGINE
// World axes (cm): +X = Athlete Left (screen-right in Front view), +Y = Up (0 = floor), +Z = Forward
// =========================================================================
const RIG3D = (() => {
  const add = (a, b) => [a[0] + b[0], a[1] + b[1], a[2] + b[2]];
  const sub = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
  const mul = (a, s) => [a[0] * s, a[1] * s, a[2] * s];
  const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
  const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
  const len = (a) => Math.hypot(a[0], a[1], a[2]) || 1e-6;
  const norm = (a) => { const l = len(a); return [a[0] / l, a[1] / l, a[2] / l]; };
  const lerp3 = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t];
  const ease = (x) => (x < 0.5 ? 2 * x * x : 1 - Math.pow(-2 * x + 2, 2) / 2);

  // Exact 2-bone 3D analytic IK: guarantees constant bone lengths and physically valid bend plane
  function solveIK(root, target, L1, L2, poleDir) {
    const dVec = sub(target, root);
    const dist = Math.max(2, Math.min(L1 + L2 - 0.25, len(dVec)));
    const fwd = norm(dVec);
    let perp = sub(poleDir, mul(fwd, dot(poleDir, fwd)));
    if (len(perp) < 1e-4) perp = cross(fwd, Math.abs(fwd[1]) < 0.9 ? [0, 1, 0] : [1, 0, 0]);
    perp = norm(perp);
    const cosA = Math.max(-1, Math.min(1, (L1 * L1 + dist * dist - L2 * L2) / (2 * L1 * dist)));
    const sinA = Math.sqrt(Math.max(0, 1 - cosA * cosA));
    const mid = add(root, add(mul(fwd, L1 * cosA), mul(perp, L1 * sinA)));
    const end = add(root, mul(fwd, dist));
    return [mid, end];
  }

  // Build local orthonormal frame from torso spine + right-to-left shoulder vector
  function buildBody(cfg) {
    const pel = cfg.pelvis;
    const ch = cfg.chest;
    const up = norm(sub(ch, pel));
    // Shoulder axis (+X = athlete left): start from desired leftDir, orthogonalize to spine
    let leftAxis = cfg.leftDir ? norm(cfg.leftDir) : [1, 0, 0];
    leftAxis = sub(leftAxis, mul(up, dot(leftAxis, up)));
    if (len(leftAxis) < 1e-4) leftAxis = [1, 0, 0];
    leftAxis = norm(leftAxis);
    const fwdAxis = norm(cross(leftAxis, up));

    // Optional thoracic twist (deg around spine axis: positive turns chest toward athlete's left/+X)
    const twistRad = ((cfg.twist || 0) * Math.PI) / 180;
    const ct = Math.cos(twistRad), st = Math.sin(twistRad);
    const shLeft = add(mul(leftAxis, ct), mul(fwdAxis, -st));
    const shFwd = add(mul(fwdAxis, ct), mul(leftAxis, st));

    const shW = cfg.shW || 19;
    const hipW = cfg.hipW || 11.5;
    const shL = add(ch, mul(shLeft, shW));
    const shR = add(ch, mul(shLeft, -shW));
    const hipL = add(pel, mul(leftAxis, hipW));
    const hipR = add(pel, mul(leftAxis, -hipW));
    const neck = add(ch, mul(up, 8));
    const head = cfg.head || add(ch, add(mul(up, 20), mul(shFwd, cfg.headFwd || 2)));

    // Limbs via 3D IK (or direct joint overrides)
    const [elL, wrL] = cfg.elL && cfg.wrL
      ? [cfg.elL, cfg.wrL]
      : solveIK(shL, cfg.wrL, 29, 26, cfg.elPoleL || add(mul(shLeft, 0.7), mul(shFwd, -0.7)));
    const [elR, wrR] = cfg.elR && cfg.wrR
      ? [cfg.elR, cfg.wrR]
      : solveIK(shR, cfg.wrR, 29, 26, cfg.elPoleR || add(mul(shLeft, -0.7), mul(shFwd, -0.7)));
    const [knL, anL] = cfg.knL && cfg.anL
      ? [cfg.knL, cfg.anL]
      : solveIK(hipL, cfg.anL, 42, 40, cfg.knPoleL || fwdAxis);
    const [knR, anR] = cfg.knR && cfg.anR
      ? [cfg.knR, cfg.anR]
      : solveIK(hipR, cfg.anR, 42, 40, cfg.knPoleR || fwdAxis);

    const toeL = cfg.toeL || add(anL, add(mul(fwdAxis, 14), [0, -2, 0]));
    const toeR = cfg.toeR || add(anR, add(mul(fwdAxis, 14), [0, -2, 0]));

    return {
      pel, ch, neck, head, shL, shR, hipL, hipR,
      elL, elR, wrL, wrR, knL, knR, anL, anR, toeL, toeR,
      shFwd, shLeft, up, leftAxis, fwdAxis,
      highlight: cfg.highlight || null
    };
  }

  function interpCfg(a, b, t) {
    const out = {};
    const keys = new Set([...Object.keys(a), ...Object.keys(b)]);
    keys.forEach(k => {
      const va = a[k], vb = b[k];
      if (Array.isArray(va) && Array.isArray(vb) && va.length === 3) out[k] = lerp3(va, vb, t);
      else if (typeof va === 'number' && typeof vb === 'number') out[k] = va + (vb - va) * t;
      else out[k] = va !== undefined ? va : vb;
    });
    return out;
  }

  // Perspective 3D camera projection into 220x140 SVG viewport
  function makeCamera(cam) {
    const yaw = ((cam.yaw || 0) * Math.PI) / 180;
    const pitch = ((cam.pitch || 10) * Math.PI) / 180;
    const dist = cam.dist || 360;
    const target = cam.target || [0, 68, 0];
    const cp = Math.cos(pitch), sp = Math.sin(pitch);
    const sy = Math.sin(yaw), cy = Math.cos(yaw);
    const pos = [target[0] + dist * sy * cp, target[1] + dist * sp, target[2] + dist * cy * cp];
    const fwd = norm(sub(target, pos));
    let upRef = [0, 1, 0];
    if (Math.abs(dot(fwd, upRef)) > 0.985) upRef = [0, 0, -1];
    const right = norm(cross(fwd, upRef));
    const up = cross(right, fwd);
    const fov = cam.fov || 310;
    const cx = cam.cx ?? 110;
    const cy2 = cam.cy ?? 74;

    return {
      pos, fwd, right, up, fov,
      project(pt) {
        const rel = sub(pt, pos);
        const z = Math.max(25, dot(rel, fwd));
        const x = dot(rel, right);
        const y = dot(rel, up);
        const s = fov / z;
        return { x: cx + x * s, y: cy2 - y * s, z, s };
      }
    };
  }

  function mirrorX(pt) { return [-pt[0], pt[1], pt[2]]; }
  function mirrorBody(b) {
    const swap = (k1, k2) => { const t1 = mirrorX(b[k1]), t2 = mirrorX(b[k2]); b[k1] = t2; b[k2] = t1; };
    b.pel = mirrorX(b.pel); b.ch = mirrorX(b.ch); b.neck = mirrorX(b.neck); b.head = mirrorX(b.head);
    b.shFwd = mirrorX(b.shFwd); b.shLeft = mirrorX(b.shLeft);
    if (b.highlight) b.highlight = mirrorX(b.highlight);
    swap('shL', 'shR'); swap('hipL', 'hipR'); swap('elL', 'elR'); swap('wrL', 'wrR');
    swap('knL', 'knR'); swap('anL', 'anR'); swap('toeL', 'toeR');
    return b;
  }

  function polySVG(pts3, cam, fill, stroke, sw = 1.2, op = 1) {
    const pr = pts3.map(p => cam.project(p));
    const z = pr.reduce((s, p) => s + p.z, 0) / pr.length;
    const d = pr.map((p, i) => `${i === 0 ? 'M' : 'L'}${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(' ') + ' Z';
    return { z, svg: `<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}" stroke-linejoin="round" opacity="${op}"/>` };
  }

  function capsuleSVG(p1, p2, r1, r2, cam, fill, stroke, sw = 1.25, zBias = 0) {
    const a = cam.project(p1), b = cam.project(p2);
    const z = (a.z + b.z) * 0.5 + zBias;
    const ra = Math.max(1.4, r1 * a.s), rb = Math.max(1.4, r2 * b.s);
    const dx = b.x - a.x, dy = b.y - a.y;
    const d = Math.hypot(dx, dy);
    if (d < 1.2) {
      const r = Math.max(ra, rb);
      return { z, svg: `<circle cx="${a.x.toFixed(1)}" cy="${a.y.toFixed(1)}" r="${r.toFixed(1)}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>` };
    }
    const nx = -dy / d, ny = dx / d;
    const p1L = [a.x + nx * ra, a.y + ny * ra], p1R = [a.x - nx * ra, a.y - ny * ra];
    const p2L = [b.x + nx * rb, b.y + ny * rb], p2R = [b.x - nx * rb, b.y - ny * rb];
    const path = `M${p1L[0].toFixed(1)},${p1L[1].toFixed(1)} L${p2L[0].toFixed(1)},${p2L[1].toFixed(1)} A${rb.toFixed(1)},${rb.toFixed(1)} 0 0,0 ${p2R[0].toFixed(1)},${p2R[1].toFixed(1)} L${p1R[0].toFixed(1)},${p1R[1].toFixed(1)} A${ra.toFixed(1)},${ra.toFixed(1)} 0 0,0 ${p1L[0].toFixed(1)},${p1L[1].toFixed(1)} Z`;
    return { z, svg: `<path d="${path}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}" stroke-linejoin="round"/>` };
  }

  function sneakerSVG(an, toe, cam, pal) {
    const a = cam.project(an), b = cam.project(toe);
    const z = (a.z + b.z) * 0.5 - 1;
    const ra = Math.max(2.2, 4.4 * a.s), rb = Math.max(1.8, 3.3 * b.s);
    const dx = b.x - a.x, dy = b.y - a.y, d = Math.hypot(dx, dy);
    if (d < 2.2) {
      return {
        z,
        svg: `<ellipse cx="${a.x.toFixed(1)}" cy="${(a.y + 1).toFixed(1)}" rx="${(ra * 1.35).toFixed(1)}" ry="${(ra * 0.85).toFixed(1)}" fill="#1e293b" stroke="${pal.stroke}" stroke-width="1.05"/>`
      };
    }
    const nx = -dy / d, ny = dx / d;
    const p1L = [a.x + nx * ra, a.y + ny * ra], p1R = [a.x - nx * ra, a.y - ny * ra];
    const p2L = [b.x + nx * rb, b.y + ny * rb], p2R = [b.x - nx * rb, b.y - ny * rb];
    const body = `M${p1L[0].toFixed(1)},${p1L[1].toFixed(1)} L${p2L[0].toFixed(1)},${p2L[1].toFixed(1)} A${rb.toFixed(1)},${rb.toFixed(1)} 0 0,0 ${p2R[0].toFixed(1)},${p2R[1].toFixed(1)} L${p1R[0].toFixed(1)},${p1R[1].toFixed(1)} A${ra.toFixed(1)},${ra.toFixed(1)} 0 0,0 ${p1L[0].toFixed(1)},${p1L[1].toFixed(1)} Z`;
    return {
      z,
      svg: `<g><path d="${body}" fill="#1e293b" stroke="${pal.stroke}" stroke-width="1.05"/><line x1="${a.x.toFixed(1)}" y1="${(a.y + ra * 0.55).toFixed(1)}" x2="${b.x.toFixed(1)}" y2="${(b.y + rb * 0.55).toFixed(1)}" stroke="#f8fafc" stroke-width="1.4" stroke-linecap="round"/></g>`
    };
  }

  function addEquipment(items, poseDef, body, itemEquip, cam, uid, pal, accentColor) {
    const eq = poseDef.equip || 'floor';
    const isMat = eq === 'mat';
    // 3D Floor or Exercise Mat (always rendered at bottom layer)
    const floorSizeX = isMat ? 64 : 84, floorSizeZ = isMat ? 94 : 84;
    const fCorners = [
      [-floorSizeX, 0, -floorSizeZ], [floorSizeX, 0, -floorSizeZ],
      [floorSizeX, 0, floorSizeZ], [-floorSizeX, 0, floorSizeZ]
    ];
    const floorItem = polySVG(
      fCorners, cam,
      isMat ? (pal.isDark ? '#1e293b' : '#e2e8f0') : (pal.isDark ? '#0f172a' : '#f1f5f9'),
      pal.isDark ? '#334155' : '#cbd5e1', 1.1, isMat ? 0.92 : 0.72
    );
    floorItem.z = 9999;
    items.push(floorItem);

    // Subtle 3D ground contact shadow projected directly onto Y = 0
    const shPts = [body.pel, body.ch, body.anL, body.anR];
    const shCenter = [
      shPts.reduce((s, p) => s + p[0], 0) / shPts.length,
      0.2,
      shPts.reduce((s, p) => s + p[2], 0) / shPts.length
    ];
    const shP = cam.project(shCenter);
    items.push({
      z: 9998,
      svg: `<ellipse cx="${shP.x.toFixed(1)}" cy="${shP.y.toFixed(1)}" rx="${(34 * shP.s).toFixed(1)}" ry="${(12 * shP.s).toFixed(1)}" fill="url(#${uid}_shadow)" opacity="0.55"/>`
    });

    // Bench / Rack / Pull-up Bar / Cable Tower
    if (eq === 'bench_flat') {
      items.push(polySVG([[-15, 42, -52], [15, 42, -52], [15, 42, 30], [-15, 42, 30]], cam, '#334155', pal.stroke, 1.1, 0.92));
      items.push(polySVG([[-15, 36, -52], [15, 36, -52], [15, 42, -52], [-15, 42, -52]], cam, '#1e293b', pal.stroke, 0.9, 0.9));
      items.push(polySVG([[15, 36, -52], [15, 36, 30], [15, 42, 30], [15, 42, -52]], cam, '#1e293b', pal.stroke, 0.9, 0.9));
      [[-10, -42], [10, -42], [-10, 22], [10, 22]].forEach(([lx, lz]) => {
        items.push(capsuleSVG([lx, 0, lz], [lx, 38, lz], 2.5, 2.5, cam, '#475569', pal.stroke, 0.9));
      });
    } else if (eq === 'bench_incline') {
      items.push(polySVG([[-15, 38, 0], [15, 38, 0], [15, 38, 30], [-15, 38, 30]], cam, '#334155', pal.stroke, 1.1, 0.92));
      items.push(polySVG([[-15, 38, 0], [15, 38, 0], [15, 76, -52], [-15, 76, -52]], cam, '#334155', pal.stroke, 1.1, 0.92));
      [[-10, 24], [10, 24], [-10, -44], [10, -44]].forEach(([lx, lz]) => {
        items.push(capsuleSVG([lx, 0, lz], [lx, lz < 0 ? 68 : 38, lz], 2.5, 2.5, cam, '#475569', pal.stroke, 0.9));
      });
    } else if (eq === 'rear_bench') {
      items.push(polySVG([[-24, 42, -72], [24, 42, -72], [24, 42, -44], [-24, 42, -44]], cam, '#334155', pal.stroke, 1.1, 0.9));
      [[-18, -66], [18, -66], [-18, -48], [18, -48]].forEach(([lx, lz]) => {
        items.push(capsuleSVG([lx, 0, lz], [lx, 42, lz], 2.4, 2.4, cam, '#475569', pal.stroke, 0.9));
      });
    } else if (eq === 'pullup_bar') {
      items.push(capsuleSVG([-52, 0, 0], [-52, 174, 0], 2.8, 2.8, cam, '#64748b', pal.stroke, 0.9));
      items.push(capsuleSVG([52, 0, 0], [52, 174, 0], 2.8, 2.8, cam, '#64748b', pal.stroke, 0.9));
      items.push(capsuleSVG([-54, 174, 0], [54, 174, 0], 3.4, 3.4, cam, `url(#${uid}_metal)`, pal.stroke, 1.0));
    } else if (eq === 'lat_pulldown_mach') {
      items.push(polySVG([[-18, 44, -18], [18, 44, -18], [18, 44, 18], [-18, 44, 18]], cam, '#334155', pal.stroke, 1.0, 0.9));
      items.push(capsuleSVG([0, 0, 0], [0, 44, 0], 4, 4, cam, '#475569', pal.stroke, 0.9));
      items.push(capsuleSVG([-18, 56, 26], [18, 56, 26], 4.2, 4.2, cam, '#1e293b', pal.stroke, 1.0));
      items.push(capsuleSVG([0, 0, 56], [0, 176, 56], 3.8, 3.8, cam, '#475569', pal.stroke, 1.0));
      const barMid = lerp3(body.wrL, body.wrR, 0.5);
      const pTop = cam.project([0, 176, 12]), pBar = cam.project(barMid);
      items.push({ z: (pTop.z + pBar.z) * 0.5, svg: `<line x1="${pTop.x.toFixed(1)}" y1="${pTop.y.toFixed(1)}" x2="${pBar.x.toFixed(1)}" y2="${pBar.y.toFixed(1)}" stroke="#64748b" stroke-width="1.8" stroke-dasharray="3 2"/>` });
      items.push(capsuleSVG(add(body.wrL, [10, 0, 0]), add(body.wrR, [-10, 0, 0]), 2.6, 2.6, cam, `url(#${uid}_metal)`, pal.stroke, 1.0, -2));
    } else if (eq === 'cable_high_front') {
      items.push(capsuleSVG([0, 0, 82], [0, 168, 82], 4.0, 4.0, cam, '#475569', pal.stroke, 1.0));
      const pAnc = cam.project([0, 138, 80]);
      [body.wrL, body.wrR].forEach(w => {
        const pw = cam.project(w);
        items.push({ z: (pAnc.z + pw.z) * 0.5, svg: `<line x1="${pAnc.x.toFixed(1)}" y1="${pAnc.y.toFixed(1)}" x2="${pw.x.toFixed(1)}" y2="${pw.y.toFixed(1)}" stroke="#64748b" stroke-width="1.8" stroke-dasharray="3 2"/>` });
      });
    }

    // Handheld 3D Barbell / Dumbbells / Kettlebell (projected through exact 3D camera!)
    const useHand = poseDef.handEquip;
    if (useHand) {
      const effectiveEq = itemEquip === 'barbell' || poseDef.forceEquip === 'barbell' ? 'barbell'
        : itemEquip === 'kettlebell' ? 'kettlebell'
        : (itemEquip === 'dumbbell' || poseDef.forceEquip === 'dumbbell' ? 'dumbbell' : itemEquip);
      if (effectiveEq === 'barbell') {
        const axis = norm(sub(body.wrL, body.wrR));
        const endL = add(body.wrL, mul(axis, 28));
        const endR = add(body.wrR, mul(axis, -28));
        items.push(capsuleSVG(endR, endL, 2.3, 2.3, cam, `url(#${uid}_metal)`, pal.stroke, 1.0, -2));
        // 3D Olympic bumper plates (true perspective disc orientation!)
        [add(body.wrL, mul(axis, 18)), add(body.wrR, mul(axis, -18))].forEach(plateC => {
          let u1 = cross(axis, [0, 1, 0]);
          if (len(u1) < 1e-3) u1 = cross(axis, [0, 0, 1]);
          u1 = norm(u1);
          const u2 = norm(cross(axis, u1));
          const R = 13.5;
          const ring = [];
          for (let i = 0; i < 12; i++) {
            const ang = (i / 12) * Math.PI * 2;
            ring.push(add(plateC, add(mul(u1, Math.cos(ang) * R), mul(u2, Math.sin(ang) * R))));
          }
          const platePoly = polySVG(ring, cam, `url(#${uid}_plate)`, pal.stroke, 1.2, 0.94);
          platePoly.z -= 2.5;
          items.push(platePoly);
        });
      } else if (effectiveEq === 'dumbbell') {
        [body.wrL, body.wrR].forEach(w => {
          const dAxis = poseDef.dbAxis || [1, 0, 0];
          const pA = add(w, mul(dAxis, -10)), pB = add(w, mul(dAxis, 10));
          items.push(capsuleSVG(pA, pB, 2.2, 2.2, cam, `url(#${uid}_metal)`, pal.stroke, 0.9, -2));
          items.push(capsuleSVG(add(w, mul(dAxis, -11)), add(w, mul(dAxis, -6)), 5.8, 5.8, cam, `url(#${uid}_plate)`, pal.stroke, 1.0, -2.5));
          items.push(capsuleSVG(add(w, mul(dAxis, 6)), add(w, mul(dAxis, 11)), 5.8, 5.8, cam, `url(#${uid}_plate)`, pal.stroke, 1.0, -2.5));
        });
      } else if (effectiveEq === 'kettlebell') {
        const mid = lerp3(body.wrL, body.wrR, 0.5);
        const pK = cam.project(add(mid, [0, -7, 0]));
        items.push({ z: pK.z - 2, svg: `<circle cx="${pK.x.toFixed(1)}" cy="${pK.y.toFixed(1)}" r="${(7.5 * pK.s).toFixed(1)}" fill="url(#${uid}_plate)" stroke="${pal.stroke}" stroke-width="1.1"/>` });
      }
    }
  }

  function render(poseKey, t = 0.5, itemEquip = 'bodyweight', accentColor = '#2563eb', opts = null) {
    const poseDef = POSES_3D[poseKey];
    if (!poseDef) return null;
    const camDef = (opts && opts.useAltView && poseDef.cams[1]) ? poseDef.cams[1] : poseDef.cams[0];
    const cam = makeCamera(camDef);

    // Evaluate keyframe(s)
    let bodyCfg;
    if (typeof poseDef.eval === 'function') {
      bodyCfg = poseDef.eval(t, opts, itemEquip, ease);
    } else {
      bodyCfg = interpCfg(poseDef.a, poseDef.b, Math.max(0, Math.min(1, Number(t) || 0)));
    }
    const body = buildBody(bodyCfg);
    if (opts && opts.mirror) mirrorBody(body);

    const uid = 'r3_' + Math.floor(Math.random() * 99999);
    const pal = A3_UTILS.palette(A3_UTILS.getTheme(), accentColor);
    const items = [];

    addEquipment(items, poseDef, body, itemEquip, cam, uid, pal, accentColor);

    // Torso (3D core volume cylinder + sculpted front/back tank quad)
    items.push(capsuleSVG(body.pel, body.ch, 9.2, 11.4, cam, `url(#${uid}_tank)`, pal.stroke, 1.15, 0.6));
    const torsoPoly = polySVG([body.shL, body.shR, body.hipR, body.hipL], cam, `url(#${uid}_tank)`, pal.stroke, 1.35, 1);
    items.push(torsoPoly);

    // 3D Wrapped Athletic Shorts (pelvis band + left/right thigh sleeves so top-down & side views always look fully clothed!)
    const shortL = lerp3(body.hipL, body.knL, 0.34);
    const shortR = lerp3(body.hipR, body.knR, 0.34);
    items.push(capsuleSVG(body.hipL, body.hipR, 8.0, 8.0, cam, `url(#${uid}_shorts)`, pal.stroke, 1.1, -0.6));
    items.push(capsuleSVG(body.hipL, shortL, 7.6, 6.4, cam, `url(#${uid}_shorts)`, pal.stroke, 1.1, -0.8));
    items.push(capsuleSVG(body.hipR, shortR, 7.6, 6.4, cam, `url(#${uid}_shorts)`, pal.stroke, 1.1, -0.8));
    const shortsPoly = polySVG([body.hipL, body.hipR, shortR, shortL], cam, `url(#${uid}_shorts)`, pal.stroke, 1.0, 1);
    shortsPoly.z -= 0.7;
    items.push(shortsPoly);

    // Neck + Clean Athletic Head Sphere + 2 Crisp Eyes on Front Face (unmistakable 3D facing direction!)
    items.push(capsuleSVG(body.ch, body.head, 4.0, 3.6, cam, `url(#${uid}_skin)`, pal.stroke, 1.1));
    const hp = cam.project(body.head);
    const hr = Math.max(5.5, 10.2 * hp.s);
    const toCam = norm(sub(cam.pos, body.head));
    const faceDot = dot(body.shFwd, toCam);
    let faceDetail = '';
    if (faceDot > 0.12) {
      const eyeBase = add(body.head, add(mul(body.shFwd, 8.6), mul(body.up, 1.2)));
      const eLp = cam.project(add(eyeBase, mul(body.shLeft, 3.6)));
      const eRp = cam.project(add(eyeBase, mul(body.shLeft, -3.6)));
      const er = Math.max(1.05, 1.55 * hp.s);
      faceDetail = `<circle cx="${eLp.x.toFixed(1)}" cy="${eLp.y.toFixed(1)}" r="${er.toFixed(1)}" fill="#0f172a"/>
        <circle cx="${eRp.x.toFixed(1)}" cy="${eRp.y.toFixed(1)}" r="${er.toFixed(1)}" fill="#0f172a"/>`;
    } else if (faceDot < -0.15) {
      // Back of head subtle indicator
      faceDetail = `<circle cx="${hp.x.toFixed(1)}" cy="${hp.y.toFixed(1)}" r="${(hr * 0.86).toFixed(1)}" fill="${pal.hair}" opacity="0.22"/>`;
    }
    items.push({
      z: hp.z - 1.5,
      svg: `<g>
        <circle cx="${hp.x.toFixed(1)}" cy="${hp.y.toFixed(1)}" r="${hr.toFixed(1)}" fill="url(#${uid}_skin)" stroke="${pal.stroke}" stroke-width="1.3"/>
        ${faceDetail}
      </g>`
    });

    // Legs + Sneakers
    items.push(capsuleSVG(body.hipL, body.knL, 6.8, 5.1, cam, `url(#${uid}_skin)`, pal.stroke, 1.25));
    items.push(capsuleSVG(body.knL, body.anL, 4.9, 3.3, cam, `url(#${uid}_skin)`, pal.stroke, 1.25));
    items.push(sneakerSVG(body.anL, body.toeL, cam, pal));
    items.push(capsuleSVG(body.hipR, body.knR, 6.8, 5.1, cam, `url(#${uid}_skin)`, pal.stroke, 1.25));
    items.push(capsuleSVG(body.knR, body.anR, 4.9, 3.3, cam, `url(#${uid}_skin)`, pal.stroke, 1.25));
    items.push(sneakerSVG(body.anR, body.toeR, cam, pal));

    // Arms + Hands
    items.push(capsuleSVG(body.shL, body.elL, 5.1, 3.9, cam, `url(#${uid}_skin)`, pal.stroke, 1.2));
    items.push(capsuleSVG(body.elL, body.wrL, 3.8, 2.8, cam, `url(#${uid}_skin)`, pal.stroke, 1.2));
    const hLp = cam.project(body.wrL);
    items.push({ z: hLp.z - 2.2, svg: A3_UTILS.drawHand([hLp.x, hLp.y], uid, pal) });

    items.push(capsuleSVG(body.shR, body.elR, 5.1, 3.9, cam, `url(#${uid}_skin)`, pal.stroke, 1.2));
    items.push(capsuleSVG(body.elR, body.wrR, 3.8, 2.8, cam, `url(#${uid}_skin)`, pal.stroke, 1.2));
    const hRp = cam.project(body.wrR);
    items.push({ z: hRp.z - 2.2, svg: A3_UTILS.drawHand([hRp.x, hRp.y], uid, pal) });

    // Optional active target-muscle highlight glow
    if (body.highlight) {
      const hlp = cam.project(body.highlight);
      items.push({
        z: hlp.z - 3,
        svg: `<circle cx="${hlp.x.toFixed(1)}" cy="${hlp.y.toFixed(1)}" r="${(13 * hlp.s).toFixed(1)}" fill="url(#${uid}_glow)" opacity="${(0.45 + 0.35 * (Number(t) || 0)).toFixed(2)}"/>`
      });
    }

    // Painter's Algorithm Z-sort (farthest -> nearest)
    items.sort((a, b) => b.z - a.z);

    const stageBg = `<rect x="0" y="0" width="220" height="140" fill="url(#${uid}_spot)"/>`;
    return `<svg viewBox="0 0 220 140" class="pose-svg" role="img" aria-label="${escapeHtml(camDef.label || '3D 動作示範圖')}">
      ${A3_UTILS.defsSVG(uid, pal)}
      ${stageBg}
      ${items.map(it => it.svg).join('')}
      ${opts && opts.phaseLabel ? A3_UTILS.phasePill(opts.phaseLabel, pal) : ''}
      ${A3_UTILS.tempoBar(opts, accentColor, pal)}
    </svg>`;
  }

  // ==================== BATCH 1: 16 TRUE-3D DUAL-CAMERA POSES ====================
  const POSES_3D = {
    // 1. World's Greatest Stretch (3-stage flow: lunge -> inner elbow drops to front ankle -> thoracic T-rotation skyward)
    st_world_greatest: {
      equip: 'mat',
      cams: [
        { label: '側面視角', yaw: 82, pitch: 12, dist: 400, target: [0, 58, -4], fov: 315 },
        { label: '前斜旋轉視角', yaw: 28, pitch: 20, dist: 395, target: [0, 58, 4], fov: 315 }
      ],
      eval(t, opts, _eq, ez) {
        let drop = 0, rot = 0;
        if (opts && typeof opts.uCycle === 'number') {
          const u = ((opts.uCycle % 1) + 1) % 1;
          if (u < 0.28) { drop = ez(u / 0.28); rot = 0; }
          else if (u < 0.40) { drop = 1; rot = 0; }
          else if (u < 0.72) { const k = ez((u - 0.40) / 0.32); drop = Math.max(0, 1 - k * 1.45); rot = k; }
          else if (u < 0.86) { drop = 0; rot = 1; }
          else { drop = 0; rot = 1 - ez((u - 0.86) / 0.14); }
        } else {
          const tc = Math.max(0, Math.min(1, Number(t) || 0));
          if (tc <= 0.15) { drop = 1; rot = 0; }
          else if (tc >= 0.85) { drop = 0; rot = 1; }
          else if (tc < 0.5) { drop = 1 - (tc - 0.15) / 0.35; rot = 0; }
          else { drop = 0; rot = (tc - 0.5) / 0.35; }
        }
        const pelvis = [0, 42 - 4 * drop, 2];
        const chest = [0, 54 - 12 * drop + 4 * rot, 40];
        const wrLStart = [2, 4, 42], wrLDrop = [4, 6, 42], wrLOpen = [3, 124, 38];
        const elLDrop = [6, 14, 42];
        let wrL, elL = null;
        if (rot > 0) {
          wrL = lerp3(lerp3(wrLStart, wrLDrop, drop), wrLOpen, rot);
        } else {
          wrL = lerp3(wrLStart, wrLDrop, drop);
          if (drop > 0.2) elL = lerp3([10, 28, 36], elLDrop, drop);
        }
        return {
          pelvis, chest,
          twist: 78 * rot,
          head: [4 * rot, 64 - 10 * drop + 8 * rot, 54],
          anL: [16, 6, 44], toeL: [16, 4, 60], knPoleL: [0.15, 0.3, 1],
          anR: [-10, 10, -72], toeR: [-10, 4, -66], knPoleR: [0, 0.5, 0.8],
          wrR: [-14, 4, 42], elPoleR: [-0.4, 0.1, -0.8],
          wrL, elL, elPoleL: rot > 0.3 ? [0.6, 0.4, -0.2] : [0.5, 0.1, -0.5],
          highlight: rot > 0.4 ? [0, 58, 36] : [10, 38, 22]
        };
      }
    },

    // 2. Thread the Needle Thoracic Rotation
    st_thread_needle: {
      equip: 'mat',
      cams: [
        { label: '側面視角', yaw: 80, pitch: 14, dist: 380, target: [0, 56, 0], fov: 315 },
        { label: '前斜穿針視角', yaw: 24, pitch: 22, dist: 380, target: [0, 56, 6], fov: 315 }
      ],
      a: {
        pelvis: [0, 44, -22], chest: [0, 52, 22], twist: -68,
        anL: [12, 5, -62], toeL: [12, 4, -74], knL: [12, 6, -24],
        anR: [-12, 5, -62], toeR: [-12, 4, -74], knR: [-12, 6, -24],
        wrL: [16, 4, 24], elPoleL: [0.3, 0, -0.9],
        wrR: [-14, 118, 20], elPoleR: [-0.8, 0.3, -0.2],
        highlight: [0, 52, 18]
      },
      b: {
        pelvis: [0, 44, -22], chest: [2, 24, 22], twist: 64,
        anL: [12, 5, -62], toeL: [12, 4, -74], knL: [12, 6, -24],
        anR: [-12, 5, -62], toeR: [-12, 4, -74], knR: [-12, 6, -24],
        wrL: [22, 4, 34], elPoleL: [0.8, 0.5, 0.2],
        wrR: [54, 6, 22], elPoleR: [0.2, 0.3, 0.8],
        highlight: [0, 26, 18]
      }
    },

    // 3. Open Book Thoracic Stretch (Clean right-side lying: bottom R arm grounded +X, top L arm sweeps 180° overhead to -X!)
    st_open_book: {
      equip: 'mat',
      cams: [
        { label: '俯視開胸視角', yaw: 0, pitch: 72, dist: 315, target: [0, 14, 4], fov: 325 },
        { label: '前斜開胸視角', yaw: 34, pitch: 30, dist: 315, target: [0, 22, 4], fov: 325 }
      ],
      eval(t) {
        const tc = Math.max(0, Math.min(1, Number(t) || 0));
        const ang = tc * Math.PI; // 0 = top left arm stacked at +X, PI = swept open to -X
        const wrL = [Math.cos(ang) * 52, 10 + Math.sin(ang) * 46, -22];
        return {
          pelvis: [0, 14, 18], chest: [0, 16, -24], shW: 13, hipW: 9.5,
          leftDir: [0, 1, 0], twist: -78 * tc,
          head: [0, 16, -44],
          knR: [36, 7, 26], anR: [28, 5, 58], toeR: [36, 4, 64],
          knL: [34, 17, 26], anL: [26, 15, 58], toeL: [34, 14, 64],
          wrR: [52, 5, -22], elPoleR: [0.3, 0, 0.9],
          wrL, elPoleL: [0, 0.85, 0.3],
          highlight: [0, 18, -20]
        };
      }
    },

    // 4. Supine Spinal Twist (Shoulders flat in T-shape, bent knees rotating to side!)
    st_supine_twist: {
      equip: 'mat',
      cams: [
        { label: '俯視雙肩貼地', yaw: 0, pitch: 74, dist: 315, target: [0, 10, 6], fov: 325 },
        { label: '前斜扭轉視角', yaw: 38, pitch: 28, dist: 310, target: [0, 18, 8], fov: 325 }
      ],
      eval(t) {
        const tc = Math.max(0, Math.min(1, Number(t) || 0));
        const a = tc * (Math.PI * 0.44);
        const knX = Math.sin(a) * 38, knY = 10 + Math.cos(a) * 34;
        return {
          pelvis: [0, 10, 14], chest: [0, 10, -28], leftDir: [1, 0, 0], twist: 0,
          head: [0, 12, -48],
          knL: [knX + 4, knY, 26], anL: [knX * 0.8 + 5, Math.max(6, knY - 12), 54], toeL: [knX * 0.8 + 8, Math.max(4, knY - 14), 64],
          knR: [knX - 4, knY + 5, 26], anR: [knX * 0.8 - 4, Math.max(8, knY - 6), 54], toeR: [knX * 0.8 - 2, Math.max(6, knY - 8), 64],
          wrL: [68, 6, -24], elPoleL: [0.5, 0, 0.4],
          wrR: [-68, 6, -24], elPoleR: [-0.5, 0, 0.4],
          highlight: [knX * 0.35, 14, 10]
        };
      }
    },

    // 5. 90/90 Hip Mobility Switch & Fold
    st_90_90: {
      equip: 'mat',
      cams: [
        { label: '前斜 90/90 視角', yaw: 26, pitch: 26, dist: 305, target: [0, 32, 4], fov: 330 },
        { label: '俯視 90/90 視角', yaw: 0, pitch: 72, dist: 295, target: [0, 18, 4], fov: 330 }
      ],
      a: {
        pelvis: [0, 10, 0], chest: [0, 52, 4],
        knL: [24, 8, 34], anL: [-12, 6, 44], toeL: [-18, 6, 52],
        knR: [-36, 8, 6], anR: [-46, 6, -32], toeR: [-56, 6, -30],
        wrL: [24, 8, 22], elPoleL: [0.8, 0.2, -0.4],
        wrR: [-24, 8, 12], elPoleR: [-0.8, 0.2, -0.4],
        highlight: [14, 14, 14]
      },
      b: {
        pelvis: [0, 10, 0], chest: [8, 34, 34],
        knL: [24, 8, 34], anL: [-12, 6, 44], toeL: [-18, 6, 52],
        knR: [-36, 8, 6], anR: [-46, 6, -32], toeR: [-56, 6, -30],
        wrL: [20, 6, 48], elPoleL: [0.7, 0.5, 0.2],
        wrR: [-12, 6, 48], elPoleR: [-0.7, 0.5, 0.2],
        highlight: [16, 14, 22]
      }
    },

    // 6. Flat Bench Press (True supine on bench + Top-Down 45° elbow tuck!)
    bench_flat_press: {
      equip: 'bench_flat', handEquip: true, dbAxis: [1, 0, 0],
      cams: [
        { label: '側面視角', yaw: 88, pitch: 10, dist: 360, target: [0, 60, 4], fov: 320 },
        { label: '俯視 45° 手肘', yaw: 0, pitch: 75, dist: 315, target: [0, 52, -4], fov: 320 }
      ],
      eval(t, _o, eq) {
        const tc = Math.max(0, Math.min(1, Number(t) || 0));
        const isDB = eq === 'dumbbell';
        const wx = isDB ? (30 - 11 * tc) : 34;
        const wy = 60 + 40 * tc;
        const wz = -10 - 10 * tc;
        return {
          pelvis: [0, 48, 18], chest: [0, 50, -24], leftDir: [1, 0, 0],
          head: [0, 51, -46],
          anL: [18, 6, 56], toeL: [20, 4, 70], knPoleL: [0.2, 0.85, 0.5],
          anR: [-18, 6, 56], toeR: [-20, 4, 70], knPoleR: [-0.2, 0.85, 0.5],
          wrL: [wx, wy, wz], elPoleL: [0.65, -0.35, 0.72],
          wrR: [-wx, wy, wz], elPoleR: [-0.65, -0.35, 0.72],
          highlight: [0, 54, -18]
        };
      }
    },

    // 7. Incline Bench Press (30° bench + Front-3/4 45° elbow view)
    bench_incline_press: {
      equip: 'bench_incline', handEquip: true, dbAxis: [1, 0, 0],
      cams: [
        { label: '側面視角', yaw: 88, pitch: 10, dist: 370, target: [0, 74, 0], fov: 320 },
        { label: '前斜 45° 手肘', yaw: 32, pitch: 22, dist: 360, target: [0, 76, -4], fov: 320 }
      ],
      eval(t, _o, eq) {
        const tc = Math.max(0, Math.min(1, Number(t) || 0));
        const isDB = eq === 'dumbbell';
        const wx = isDB ? (28 - 10 * tc) : 33;
        const wy = 80 + 38 * tc;
        const wz = -12 - 8 * tc;
        return {
          pelvis: [0, 44, 14], chest: [0, 72, -18], leftDir: [1, 0, 0],
          head: [0, 86, -34],
          anL: [18, 6, 52], toeL: [20, 4, 66], knPoleL: [0.2, 0.8, 0.6],
          anR: [-18, 6, 52], toeR: [-20, 4, 66], knPoleR: [-0.2, 0.8, 0.6],
          wrL: [wx, wy, wz], elPoleL: [0.7, -0.45, 0.55],
          wrR: [-wx, wy, wz], elPoleR: [-0.7, -0.45, 0.55],
          highlight: [0, 74, -14]
        };
      }
    },

    // 8. Push-Up (True straight-body horizontal plank + Top-Down 45° arrow elbows!)
    pushup_flat: {
      equip: 'mat',
      cams: [
        { label: '側面視角', yaw: 88, pitch: 10, dist: 365, target: [0, 32, -10], fov: 325 },
        { label: '俯視 45° 手肘', yaw: 0, pitch: 72, dist: 375, target: [0, 22, -6], fov: 315 }
      ],
      a: {
        pelvis: [0, 16, -2], chest: [0, 18, 40], leftDir: [1, 0, 0],
        head: [0, 21, 58],
        anL: [10, 9, -82], toeL: [10, 3, -76], knPoleL: [0, -0.25, 0.1],
        anR: [-10, 9, -82], toeR: [-10, 3, -76], knPoleR: [0, -0.25, 0.1],
        wrL: [28, 4, 38], elPoleL: [0.65, 0.35, -0.68],
        wrR: [-28, 4, 38], elPoleR: [-0.65, 0.35, -0.68],
        highlight: [0, 20, 36]
      },
      b: {
        pelvis: [0, 34, -2], chest: [0, 50, 40], leftDir: [1, 0, 0],
        head: [0, 56, 58],
        anL: [10, 9, -82], toeL: [10, 3, -76], knPoleL: [0, -0.25, 0.1],
        anR: [-10, 9, -82], toeR: [-10, 3, -76], knPoleR: [0, -0.25, 0.1],
        wrL: [28, 4, 40], elPoleL: [0.65, 0.2, -0.7],
        wrR: [-28, 4, 40], elPoleR: [-0.65, 0.2, -0.7],
        highlight: [0, 48, 36]
      }
    },

    // 9. Lat Pulldown (Back + Side)
    lat_pulldown: {
      equip: 'lat_pulldown_mach',
      cams: [
        { label: '背面視角', yaw: 180, pitch: 10, dist: 395, target: [0, 92, 0], fov: 310 },
        { label: '側面軌道視角', yaw: 86, pitch: 8, dist: 395, target: [0, 92, 10], fov: 310 }
      ],
      a: {
        pelvis: [0, 48, 0], chest: [0, 94, 2],
        anL: [14, 6, 36], toeL: [14, 4, 50], knPoleL: [0.1, 0.5, 0.9],
        anR: [-14, 6, 36], toeR: [-14, 4, 50], knPoleR: [-0.1, 0.5, 0.9],
        wrL: [36, 154, 12], elPoleL: [0.8, 0, 0.3],
        wrR: [-36, 154, 12], elPoleR: [-0.8, 0, 0.3],
        highlight: [0, 84, -4]
      },
      b: {
        pelvis: [0, 48, 0], chest: [0, 92, -10],
        anL: [14, 6, 36], toeL: [14, 4, 50], knPoleL: [0.1, 0.5, 0.9],
        anR: [-14, 6, 36], toeR: [-14, 4, 50], knPoleR: [-0.1, 0.5, 0.9],
        wrL: [36, 102, 12], elPoleL: [0.75, -0.65, -0.2],
        wrR: [-36, 102, 12], elPoleR: [-0.75, -0.65, -0.2],
        highlight: [0, 82, -12]
      }
    },

    // 10. Pull-Up (Back + Side-3/4 unobstructed by rack upright)
    pullup: {
      equip: 'pullup_bar',
      cams: [
        { label: '背面視角', yaw: 180, pitch: 10, dist: 410, target: [0, 104, 0], fov: 305 },
        { label: '側斜挺胸視角', yaw: 64, pitch: 10, dist: 410, target: [0, 104, 0], fov: 305 }
      ],
      a: {
        pelvis: [0, 72, 0], chest: [0, 118, 0],
        anL: [10, 16, -24], toeL: [10, 12, -36], knPoleL: [0, -0.2, 1],
        anR: [-10, 16, -24], toeR: [-10, 12, -36], knPoleR: [0, -0.2, 1],
        wrL: [32, 174, 0], elPoleL: [0.7, 0, 0.4],
        wrR: [-32, 174, 0], elPoleR: [-0.7, 0, 0.4],
        highlight: [0, 106, -4]
      },
      b: {
        pelvis: [0, 108, -6], chest: [0, 152, -12],
        anL: [10, 52, -30], toeL: [10, 48, -42], knPoleL: [0, -0.2, 1],
        anR: [-10, 52, -30], toeR: [-10, 48, -42], knPoleR: [0, -0.2, 1],
        wrL: [32, 174, 0], elPoleL: [0.7, -0.65, -0.25],
        wrR: [-32, 174, 0], elPoleR: [-0.7, -0.65, -0.25],
        highlight: [0, 140, -14]
      }
    },

    // 11. Face Pull (Side + Front-3/4 W-external rotation unobstructed by cable column)
    face_pull: {
      equip: 'cable_high_front',
      cams: [
        { label: '側面視角', yaw: 86, pitch: 8, dist: 400, target: [0, 88, 16], fov: 310 },
        { label: '前斜 W 字外旋', yaw: 38, pitch: 12, dist: 405, target: [0, 88, 12], fov: 310 }
      ],
      a: {
        pelvis: [0, 86, 0], chest: [0, 132, 2],
        anL: [13, 6, 8], toeL: [14, 4, 22], knPoleL: [0.1, 0, 1],
        anR: [-13, 6, -12], toeR: [-14, 4, 2], knPoleR: [-0.1, 0, 1],
        wrL: [10, 134, 52], elPoleL: [0.8, 0, 0],
        wrR: [-10, 134, 52], elPoleR: [-0.8, 0, 0],
        highlight: [0, 132, -4]
      },
      b: {
        pelvis: [0, 86, 0], chest: [0, 132, -4],
        anL: [13, 6, 8], toeL: [14, 4, 22], knPoleL: [0.1, 0, 1],
        anR: [-13, 6, -12], toeR: [-14, 4, 2], knPoleR: [-0.1, 0, 1],
        wrL: [30, 144, 2], elPoleL: [0.95, 0.05, -0.35],
        wrR: [-30, 144, 2], elPoleR: [-0.95, 0.05, -0.35],
        highlight: [0, 132, -8]
      }
    },

    // 12. Back Squat (Side + Front-3/4 knee tracking)
    back_squat: {
      equip: 'floor', handEquip: true, forceEquip: 'barbell',
      cams: [
        { label: '側面視角', yaw: 86, pitch: 8, dist: 405, target: [0, 84, 0], fov: 310 },
        { label: '前斜膝蓋對齊', yaw: 24, pitch: 14, dist: 400, target: [0, 84, 0], fov: 310 }
      ],
      a: {
        pelvis: [0, 86, 0], chest: [0, 132, 2],
        anL: [18, 6, 0], toeL: [22, 4, 15], knPoleL: [0.22, 0, 0.96],
        anR: [-18, 6, 0], toeR: [-22, 4, 15], knPoleR: [-0.22, 0, 0.96],
        wrL: [34, 136, -6], elPoleL: [0.4, -0.8, -0.45],
        wrR: [-34, 136, -6], elPoleR: [-0.4, -0.8, -0.45],
        highlight: [0, 70, 6]
      },
      b: {
        pelvis: [0, 48, -18], chest: [0, 88, 6],
        anL: [18, 6, 0], toeL: [22, 4, 15], knPoleL: [0.28, 0.15, 0.95],
        anR: [-18, 6, 0], toeR: [-22, 4, 15], knPoleR: [-0.28, 0.15, 0.95],
        wrL: [34, 92, -2], elPoleL: [0.4, -0.8, -0.45],
        wrR: [-34, 92, -2], elPoleR: [-0.4, -0.8, -0.45],
        highlight: [0, 48, 2]
      }
    },

    // 13. Conventional Deadlift (Side + Front-3/4)
    conv_deadlift: {
      equip: 'floor', handEquip: true, forceEquip: 'barbell',
      cams: [
        { label: '側面視角', yaw: 86, pitch: 8, dist: 405, target: [0, 82, 2], fov: 310 },
        { label: '前斜站距視角', yaw: 26, pitch: 14, dist: 400, target: [0, 82, 2], fov: 310 }
      ],
      a: {
        pelvis: [0, 60, -24], chest: [0, 88, 12],
        anL: [12, 6, 0], toeL: [14, 4, 15], knPoleL: [0.1, 0, 1],
        anR: [-12, 6, 0], toeR: [-14, 4, 15], knPoleR: [-0.1, 0, 1],
        wrL: [24, 34, 14], elPoleL: [0.2, 0, -0.9],
        wrR: [-24, 34, 14], elPoleR: [-0.2, 0, -0.9],
        highlight: [0, 62, -16]
      },
      b: {
        pelvis: [0, 86, 0], chest: [0, 132, 0],
        anL: [12, 6, 0], toeL: [14, 4, 15], knPoleL: [0.1, 0, 1],
        anR: [-12, 6, 0], toeR: [-14, 4, 15], knPoleR: [-0.1, 0, 1],
        wrL: [24, 78, 12], elPoleL: [0.2, 0, -0.9],
        wrR: [-24, 78, 12], elPoleR: [-0.2, 0, -0.9],
        highlight: [0, 82, -6]
      }
    },

    // 14. Romanian Deadlift (RDL) (Side + Front-3/4)
    rdl: {
      equip: 'floor', handEquip: true, dbAxis: [1, 0, 0],
      cams: [
        { label: '側面視角', yaw: 86, pitch: 8, dist: 405, target: [0, 82, 0], fov: 310 },
        { label: '前斜髖鉸鏈', yaw: 26, pitch: 14, dist: 400, target: [0, 82, 0], fov: 310 }
      ],
      a: {
        pelvis: [0, 86, 0], chest: [0, 132, 0],
        anL: [12, 6, 0], toeL: [13, 4, 15], knPoleL: [0.05, 0, 1],
        anR: [-12, 6, 0], toeR: [-13, 4, 15], knPoleR: [-0.05, 0, 1],
        wrL: [20, 78, 12], elPoleL: [0.2, 0, -0.9],
        wrR: [-20, 78, 12], elPoleR: [-0.2, 0, -0.9],
        highlight: [0, 72, -8]
      },
      b: {
        pelvis: [0, 78, -24], chest: [0, 92, 18],
        anL: [12, 6, 0], toeL: [13, 4, 15], knPoleL: [0.05, 0, 1],
        anR: [-12, 6, 0], toeR: [-13, 4, 15], knPoleR: [-0.05, 0, 1],
        wrL: [20, 40, 16], elPoleL: [0.2, 0, -0.9],
        wrR: [-20, 40, 16], elPoleR: [-0.2, 0, -0.9],
        highlight: [0, 56, -16]
      }
    },

    // 15. Bulgarian Split Squat (Rear foot elevated on 3D bench!)
    bulgarian_split: {
      equip: 'rear_bench', handEquip: true, dbAxis: [0, 0, 1],
      cams: [
        { label: '側面視角', yaw: 86, pitch: 8, dist: 405, target: [0, 80, -8], fov: 310 },
        { label: '前斜膝蓋穩定', yaw: 24, pitch: 14, dist: 400, target: [0, 80, -4], fov: 310 }
      ],
      a: {
        pelvis: [0, 82, 4], chest: [0, 128, 10],
        anL: [14, 6, 30], toeL: [14, 4, 46], knPoleL: [0.08, 0.1, 1],
        anR: [-14, 46, -54], toeR: [-14, 44, -64], knPoleR: [0, -0.3, 0.9],
        wrL: [24, 74, 12], elPoleL: [0.4, 0, -0.8],
        wrR: [-24, 74, 12], elPoleR: [-0.4, 0, -0.8],
        highlight: [12, 62, 16]
      },
      b: {
        pelvis: [0, 48, 2], chest: [0, 92, 14],
        anL: [14, 6, 30], toeL: [14, 4, 46], knPoleL: [0.08, 0.15, 1],
        anR: [-14, 46, -54], toeR: [-14, 44, -64], knPoleR: [0, -0.5, 0.85],
        wrL: [24, 40, 16], elPoleL: [0.4, 0, -0.8],
        wrR: [-24, 40, 16], elPoleR: [-0.4, 0, -0.8],
        highlight: [12, 46, 18]
      }
    },

    // 16. Dumbbell Lateral Raise (Front + Top-Down showing 30° Scapular Plane!)
    lat_raise: {
      equip: 'floor', handEquip: true, forceEquip: 'dumbbell', dbAxis: [0, 0, 1],
      cams: [
        { label: '正面視角', yaw: 0, pitch: 10, dist: 405, target: [0, 86, 0], fov: 310 },
        { label: '俯視肩胛 30° 前傾', yaw: 0, pitch: 74, dist: 335, target: [0, 118, 6], fov: 310 }
      ],
      a: {
        pelvis: [0, 86, 0], chest: [0, 132, 0],
        anL: [14, 6, 0], toeL: [15, 4, 15], knPoleL: [0.1, 0, 1],
        anR: [-14, 6, 0], toeR: [-15, 4, 15], knPoleR: [-0.1, 0, 1],
        wrL: [25, 78, 6], elPoleL: [0.6, 0, -0.7],
        wrR: [-25, 78, 6], elPoleR: [-0.6, 0, -0.7],
        highlight: [22, 132, 2]
      },
      b: {
        pelvis: [0, 86, 0], chest: [0, 132, 0],
        anL: [14, 6, 0], toeL: [15, 4, 15], knPoleL: [0.1, 0, 1],
        anR: [-14, 6, 0], toeR: [-15, 4, 15], knPoleR: [-0.1, 0, 1],
        wrL: [62, 128, 30], elPoleL: [0.3, 0.1, -0.9],
        wrR: [-62, 128, 30], elPoleR: [-0.3, 0.1, -0.9],
        highlight: [22, 132, 4]
      }
    }
  };

  return {
    has(poseKey) { return Boolean(POSES_3D[poseKey]); },
    keys() { return Object.keys(POSES_3D); },
    meta(poseKey) {
      const p = POSES_3D[poseKey];
      if (!p) return null;
      return {
        primaryLabel: p.cams[0]?.label || '側面視角',
        hasAlt: p.cams.length > 1,
        altLabel: p.cams[1]?.label || ''
      };
    },
    render
  };
})();

function getPoseViewMeta(poseKey) {
  if (RIG3D.has(poseKey)) return RIG3D.meta(poseKey);
  const tpl = POSE_TEMPLATES[poseKey] || POSE_TEMPLATES.back_squat;
  const primaryLabel = tpl.viewLabel || (tpl.mode === 'sym' ? (tpl.view === 'back' ? '背面視角' : '正面視角') : '側面視角');
  return { primaryLabel, hasAlt: false, altLabel: '' };
}

function renderPoseSVG(poseKey, t = 0.5, itemEquip = 'bodyweight', accentColor = '#f43f5e', opts = null) {
  if (RIG3D.has(poseKey)) return RIG3D.render(poseKey, t, itemEquip, accentColor, opts);
  const tpl = POSE_TEMPLATES[poseKey] || POSE_TEMPLATES.back_squat;
  if (tpl.mode === 'sym') return renderSymPoseSVG(tpl, t, itemEquip, accentColor, opts);

  const p = {};
  let hasSecondLeg = false, hasSecondArm = false;
  if (tpl.frames && tpl.frames.length >= 3) {
    const n = tpl.frames.length;
    if (opts && typeof opts.uCycle === 'number') {
      const u = ((opts.uCycle % 1) + 1) % 1;
      const seg = u * n;
      const i0 = Math.floor(seg) % n;
      const i1 = (i0 + 1) % n;
      const fr = seg - Math.floor(seg);
      const f0 = tpl.frames[i0], f1 = tpl.frames[i1];
      Object.keys(f0).forEach(k => { p[k] = lerpPt(f0[k], f1[k], fr); });
    } else {
      const startIdx = typeof tpl.startFrame === 'number' ? tpl.startFrame : 0;
      const peakIdx = typeof tpl.peakFrame === 'number' ? tpl.peakFrame : Math.floor(n / 2);
      const tc = Math.max(0, Math.min(1, Number(t) || 0));
      const fPos = startIdx + tc * (peakIdx - startIdx);
      const i0 = Math.max(0, Math.min(n - 1, Math.floor(fPos)));
      const i1 = Math.max(0, Math.min(n - 1, Math.ceil(fPos)));
      const fr = fPos - i0;
      const f0 = tpl.frames[i0], f1 = tpl.frames[i1];
      Object.keys(f0).forEach(k => { p[k] = lerpPt(f0[k], f1[k], fr); });
    }
    hasSecondLeg = Boolean(p.kn2 && p.an2);
    hasSecondArm = Boolean(p.el2 && p.wr2);
  } else {
    ['head','neck','sh','hip'].forEach(k => { p[k] = lerpPt(tpl.a[k], tpl.b[k], t); });
    if (tpl.noFK) {
      ['el','wr','kn','an'].forEach(k => { p[k] = lerpPt(tpl.a[k], tpl.b[k], t); });
    } else {
      const wrDisp = Math.hypot(tpl.b.wr[0] - tpl.a.wr[0], tpl.b.wr[1] - tpl.a.wr[1]);
      const anDisp = Math.hypot(tpl.b.an[0] - tpl.a.an[0], tpl.b.an[1] - tpl.a.an[1]);
      const pinArm = wrDisp < 5 || (tpl.barPos === 'wr' && /bench|press|smith|machine/i.test(tpl.equip || ''));
      const pinLeg = anDisp < 5;
      [p.el, p.wr] = interpLimbChain(p.sh, tpl.a.sh, tpl.a.el, tpl.a.wr, tpl.b.sh, tpl.b.el, tpl.b.wr, t, pinArm);
      [p.kn, p.an] = interpLimbChain(p.hip, tpl.a.hip, tpl.a.kn, tpl.a.an, tpl.b.hip, tpl.b.kn, tpl.b.an, t, pinLeg);
    }
    hasSecondLeg = Boolean(tpl.a.kn2 && tpl.b.kn2 && tpl.a.an2 && tpl.b.an2);
    if (hasSecondLeg) {
      const an2Disp = Math.hypot(tpl.b.an2[0] - tpl.a.an2[0], tpl.b.an2[1] - tpl.a.an2[1]);
      [p.kn2, p.an2] = tpl.noFK ? [lerpPt(tpl.a.kn2, tpl.b.kn2, t), lerpPt(tpl.a.an2, tpl.b.an2, t)]
        : interpLimbChain(p.hip, tpl.a.hip, tpl.a.kn2, tpl.a.an2, tpl.b.hip, tpl.b.kn2, tpl.b.an2, t, an2Disp < 5);
    }
    hasSecondArm = Boolean(tpl.a.el2 && tpl.b.el2 && tpl.a.wr2 && tpl.b.wr2);
    if (hasSecondArm) {
      const wr2Disp = Math.hypot(tpl.b.wr2[0] - tpl.a.wr2[0], tpl.b.wr2[1] - tpl.a.wr2[1]);
      [p.el2, p.wr2] = tpl.noFK ? [lerpPt(tpl.a.el2, tpl.b.el2, t), lerpPt(tpl.a.wr2, tpl.b.wr2, t)]
        : interpLimbChain(p.sh, tpl.a.sh, tpl.a.el2, tpl.a.wr2, tpl.b.sh, tpl.b.el2, tpl.b.wr2, t, wr2Disp < 5);
    }
  }

  let [hx, hy, rx, ry] = tpl.highlight;
  const hipDisp = (tpl.a && tpl.b && !tpl.frames) ? Math.hypot(tpl.b.hip[0] - tpl.a.hip[0], tpl.b.hip[1] - tpl.a.hip[1]) : 0;
  if (hipDisp > 14 && !tpl.frames) {
    const midHipX = (tpl.a.hip[0] + tpl.b.hip[0]) / 2;
    const midHipY = (tpl.a.hip[1] + tpl.b.hip[1]) / 2;
    hx += (p.hip[0] - midHipX);
    hy += (p.hip[1] - midHipY);
  }
  const [ax1, ay1, ax2, ay2] = tpl.arrow;
  const uid = 'ar_' + Math.floor(Math.random() * 99999);
  const pal = A3_UTILS.palette(A3_UTILS.getTheme(), accentColor);
  const glowOp = (0.48 + 0.42 * t).toFixed(2);
  const isWater = /swim|water/i.test(tpl.equip || '');
  const isHanging = /hanging|pullup/i.test(tpl.equip || '');
  const isMat = tpl.equip === 'mat';

  // Studio Spotlight Backdrop + Perspective Floor Band
  const stageBg = `<rect x="0" y="0" width="220" height="140" fill="url(#${uid}_spot)"/>` +
    (isWater ? '' : `<rect x="0" y="124" width="220" height="16" fill="url(#${uid}_floor)" opacity="0.80"/>`);

  // Dynamic Contact Shadow (responds to both airborne jump height AND squat/hip grounding depth)
  const lowY = Math.max(p.an[1], hasSecondLeg ? p.an2[1] : p.an[1]);
  const airGap = Math.max(0, 124 - lowY);
  const depthBoost = Math.max(0, Math.min(0.22, (p.hip[1] - 72) / 140));
  const shScale = Math.max(0.38, (1 - airGap / 48) + depthBoost);
  const shadowSVG = (isWater || isHanging || isMat) ? '' :
    `<ellipse cx="${p.hip[0].toFixed(1)}" cy="127" rx="${(31 * shScale).toFixed(1)}" ry="${(4.3 + depthBoost * 4).toFixed(1)}" fill="url(#${uid}_shadow)" opacity="${Math.min(0.96, shScale * 0.90).toFixed(2)}"/>`;

  // Seamless Torso + Compression Tank + Performance Shorts
  const body = A3_UTILS.sideTorso(p.sh, p.hip, p.kn, tpl.faceDir || 1);
  const neckL = A3_UTILS.limb(p.sh, p.head, 3.8, 3.5, 3.3, 0, 0.5);
  const nTh = A3_UTILS.limb(p.hip, p.kn, 6.6, 7.1, 4.7, 1.3, 0.42);
  const nCf = A3_UTILS.limb(p.kn, p.an, 4.7, 5.4, 3.0, -1.2, 0.34);
  const nUa = A3_UTILS.limb(p.sh, p.el, 5.0, 4.7, 3.6, 0.8, 0.44);
  const nFa = A3_UTILS.limb(p.el, p.wr, 3.6, 3.4, 2.5, 0.45, 0.34);

  // Far-side limbs (2.5D depth layer rendered BEHIND torso)
  let farLegSVG = '';
  if (hasSecondLeg) {
    const fTh = A3_UTILS.limb(p.hip, p.kn2, 6.0, 6.4, 4.3, 1.0, 0.42);
    const fCf = A3_UTILS.limb(p.kn2, p.an2, 4.3, 4.8, 2.8, -1.0, 0.34);
    farLegSVG = `<g opacity="0.72">
      <path d="${fTh.d}" fill="${pal.farCol}" stroke="${pal.stroke}" stroke-width="1.15"/>
      <path d="${fCf.d}" fill="${pal.farCol}" stroke="${pal.stroke}" stroke-width="1.15"/>
      ${isWater ? '' : A3_UTILS.drawSneaker(p.an2, tpl.faceDir || 1, true, pal, p.kn2, null, poseKey, p.head)}
    </g>`;
  }
  let farArmSVG = '';
  if (hasSecondArm) {
    const fUa = A3_UTILS.limb(p.sh, p.el2, 4.5, 4.2, 3.3, 0.5, 0.44);
    const fFa = A3_UTILS.limb(p.el2, p.wr2, 3.3, 3.1, 2.3, 0.35, 0.35);
    farArmSVG = `<g opacity="0.76">
      <path d="${fUa.d}" fill="${pal.farCol}" stroke="${pal.stroke}" stroke-width="1.1"/>
      <path d="${fFa.d}" fill="${pal.farCol}" stroke="${pal.stroke}" stroke-width="1.1"/>
      ${A3_UTILS.drawHand(p.wr2, uid, pal)}
    </g>`;
  }

  // Bone-aligned striated anatomical muscle highlight (locked to true closest bone segment across full ROM — zero mid-rep jumping!)
  const ptSegDist = (px, py, a, b) => {
    const dx = b[0] - a[0], dy = b[1] - a[1];
    const l2 = dx * dx + dy * dy || 1;
    const proj = Math.max(0, Math.min(1, ((px - a[0]) * dx + (py - a[1]) * dy) / l2));
    return Math.hypot(px - (a[0] + proj * dx), py - (a[1] + proj * dy));
  };
  const segsNow = [[p.sh, p.hip], [p.hip, p.kn], [p.kn, p.an], [p.sh, p.el]];
  let ownerIdx = 0;
  if (!tpl.frames && tpl.a && tpl.b) {
    const segsA = [[tpl.a.sh, tpl.a.hip], [tpl.a.hip, tpl.a.kn], [tpl.a.kn, tpl.a.an], [tpl.a.sh, tpl.a.el]];
    const segsB = [[tpl.b.sh, tpl.b.hip], [tpl.b.hip, tpl.b.kn], [tpl.b.kn, tpl.b.an], [tpl.b.sh, tpl.b.el]];
    const [bhx, bhy] = tpl.highlight;
    let bestScore = 1e9;
    for (let i = 0; i < 4; i++) {
      // Slight torso preference (-3px) so chest/back highlights never latch onto passing arms
      const bias = i === 0 ? -3 : 0;
      const sc = ptSegDist(bhx, bhy, segsA[i][0], segsA[i][1]) + ptSegDist(bhx, bhy, segsB[i][0], segsB[i][1]) + bias;
      if (sc < bestScore) { bestScore = sc; ownerIdx = i; }
    }
  } else {
    let bestD = 1e9;
    segsNow.forEach(([a, b], i) => {
      const d = ptSegDist(hx, hy, a, b) + (i === 0 ? -2 : 0);
      if (d < bestD) { bestD = d; ownerIdx = i; }
    });
  }
  const [segA, segB] = segsNow[ownerIdx];
  const bestAng = Math.atan2(segB[1] - segA[1], segB[0] - segA[0]) * 180 / Math.PI;
  // For traveling jump/shuttle poses, lock highlight onto the moving thigh midpoint so it never floats in empty air
  let hlX = hx, hlY = hy;
  if (!tpl.frames && tpl.a && tpl.b && Math.hypot(tpl.b.hip[0] - tpl.a.hip[0], tpl.b.hip[1] - tpl.a.hip[1]) > 25) {
    hlX = (p.hip[0] + p.kn[0]) / 2;
    hlY = (p.hip[1] + p.kn[1]) / 2;
  }
  const hrMaj = Math.max(rx, ry) * 0.92;
  const hrMin = Math.min(rx, ry) * 0.72;
  const muscleSVG = `<g transform="translate(${hlX.toFixed(1)},${hlY.toFixed(1)}) rotate(${bestAng.toFixed(1)})" opacity="${glowOp}" filter="url(#${uid}_glow)">
    <ellipse cx="0" cy="0" rx="${hrMaj.toFixed(1)}" ry="${hrMin.toFixed(1)}" fill="url(#${uid}_mPri)" />
    <path d="M ${(-hrMaj*0.65).toFixed(1)},${(-hrMin*0.28).toFixed(1)} Q 0,${(-hrMin*0.48).toFixed(1)} ${(hrMaj*0.65).toFixed(1)},${(-hrMin*0.28).toFixed(1)} M ${(-hrMaj*0.72).toFixed(1)},${(hrMin*0.22).toFixed(1)} Q 0,${(hrMin*0.42).toFixed(1)} ${(hrMaj*0.72).toFixed(1)},${(hrMin*0.22).toFixed(1)}" fill="none" stroke="#ffffff" stroke-width="0.65" opacity="0.48" stroke-linecap="round"/>
  </g>` + (opts && opts.breathPulse > 0 ? `<circle cx="${hlX.toFixed(1)}" cy="${hlY.toFixed(1)}" r="${(10 + 9 * opts.breathPulse).toFixed(1)}" fill="none" stroke="${accentColor}" stroke-width="1.6" opacity="${(0.45 * (1 - opts.breathPulse * 0.65)).toFixed(2)}"/>` : '');

  // Subtle concentric motion afterimage echo when playing fast in modal
  let ghostSVG = '';
  if (opts && opts.fast && !tpl.frames) {
    const tPrev = Math.max(0, t - 0.14);
    const shG = lerpPt(tpl.a.sh, tpl.b.sh, tPrev);
    const elG = lerpPt(tpl.a.el, tpl.b.el, tPrev);
    const wrG = lerpPt(tpl.a.wr, tpl.b.wr, tPrev);
    const gUa = A3_UTILS.limb(shG, elG, 4.6, 4.3, 3.3, 0.5, 0.44);
    const gFa = A3_UTILS.limb(elG, wrG, 3.3, 3.1, 2.3, 0.3, 0.34);
    ghostSVG = `<g opacity="0.12" fill="${accentColor}"><path d="${gUa.d}"/><path d="${gFa.d}"/></g>`;
  }

  // Single unified trajectory arrow + subtle live bead along exact same path (zero overlap!)
  const arrowDotX = (ax1 + (ax2 - ax1) * Math.max(0, Math.min(1, t))).toFixed(1);
  const arrowDotY = (ay1 + (ay2 - ay1) * Math.max(0, Math.min(1, t))).toFixed(1);
  const arrowLiveBead = (opts && opts.phaseLabel)
    ? `<circle cx="${ax1}" cy="${ay1}" r="2.0" fill="none" stroke="${accentColor}" stroke-width="1.1" opacity="0.55"/><circle cx="${arrowDotX}" cy="${arrowDotY}" r="2.8" fill="${accentColor}" opacity="0.45"/>`
    : '';
  const calfT = (tpl.equip === 'calf_block' || tpl.equip === 'machine_calf') ? t : null;
  const mirrored = Boolean(opts && opts.mirror);

  return `<svg viewBox="0 0 220 140" class="pose-svg" role="img" aria-label="標準側面動作示範圖">
    ${A3_UTILS.defsSVG(uid, pal)}
    ${stageBg}
    ${mirrored ? '<g transform="translate(220,0) scale(-1,1)">' : ''}
    ${shadowSVG}
    ${renderSideEquipSVG(tpl.equip, p, itemEquip, tpl.barPos, accentColor, tpl.dbOrient)}
    ${ghostSVG}
    ${farLegSVG}

    <!-- Neck -->
    <path d="${neckL.d}" fill="url(#${uid}_skin)" stroke="${pal.stroke}" stroke-width="1.15"/>

    <!-- Near Leg (Sculpted Thigh + Calf + 2-Tone Sneaker) -->
    <path d="${nTh.d}" fill="url(#${uid}_skin)" stroke="${pal.stroke}" stroke-width="1.35"/>${nTh.hl ? `<path d="${nTh.hl}" fill="none" stroke="#fff" stroke-width="0.95" opacity="0.32"/>` : ''}
    <path d="${nCf.d}" fill="url(#${uid}_skin)" stroke="${pal.stroke}" stroke-width="1.35"/>${nCf.hl ? `<path d="${nCf.hl}" fill="none" stroke="#fff" stroke-width="0.9" opacity="0.28"/>` : ''}
    ${isWater ? '' : A3_UTILS.drawSneaker(p.an, tpl.faceDir || 1, false, pal, p.kn, calfT, poseKey, p.head)}

    <!-- Seamless Torso + Compression Tank + Performance Shorts -->
    <path d="${body.torsoPath}" fill="url(#${uid}_skin)" stroke="${pal.stroke}" stroke-width="1.35" stroke-linejoin="round"/>
    <path d="${body.tankPath}" fill="url(#${uid}_tank)" stroke="${pal.stroke}" stroke-width="1.3" stroke-linejoin="round"/>
    <path d="${body.shortsPath}" fill="url(#${uid}_shorts)" stroke="${pal.stroke}" stroke-width="1.25" stroke-linejoin="round"/>
    <path d="${body.waistband}" stroke="${accentColor}" stroke-width="1.35" opacity="0.72" stroke-linecap="round"/>

    <!-- Striated Bone-Aligned Muscle Highlight -->
    ${muscleSVG}

    <!-- Sculpted Athletic Head -->
    ${A3_UTILS.drawHeadSide(p.head, tpl.faceDir || 1, uid, pal)}

    <!-- Far / Second Arm -->
    ${farArmSVG}

    <!-- Near Arm + Gripping Hand -->
    <path d="${nUa.d}" fill="url(#${uid}_skin)" stroke="${pal.stroke}" stroke-width="1.35"/>${nUa.hl ? `<path d="${nUa.hl}" fill="none" stroke="#fff" stroke-width="0.9" opacity="0.32"/>` : ''}
    <path d="${nFa.d}" fill="url(#${uid}_skin)" stroke="${pal.stroke}" stroke-width="1.3"/>
    ${A3_UTILS.drawHand(p.wr, uid, pal)}

    <!-- Foreground Barbell / Dumbbell / Kettlebell Layer -->
    ${renderSideForeEquipSVG(tpl.equip, p, itemEquip, tpl.barPos, accentColor, tpl.dbOrient)}

    <!-- Single Unified Trajectory Arrow + Live Tempo Bar -->
    <line x1="${ax1}" y1="${ay1}" x2="${ax2}" y2="${ay2}" stroke="${accentColor}" stroke-width="2.0" stroke-dasharray="3.5 3" stroke-linecap="round" marker-end="url(#${uid})" opacity="0.90" />
    ${arrowLiveBead}
    ${mirrored ? '</g>' : ''}
    ${opts && opts.phaseLabel ? A3_UTILS.phasePill(opts.phaseLabel, pal) : ''}
    ${A3_UTILS.tempoBar(opts, accentColor, pal)}
  </svg>`;
}


// =========================================================================
// FITLOGIC PRO 8.0 HYBRID ENCYCLOPEDIA POSES (16 DEDICATED POWER & CARDIO POSES)
// Total Pose Templates: 113 + 16 = 129 Hevy-Style Dual-Angle Animations
// =========================================================================
Object.assign(POSE_TEMPLATES, {
  // 1. Box Jump (crouch load -> explosive jump onto plyo box)
  plyo_box_jump: {
    equip: 'plyo_box', faceDir: 1,
    highlight: [108, 82, 16, 12], arrow: [84, 72, 134, 42],
    a: { head:[76,56], neck:[74,64], sh:[72,70], el:[52,82], wr:[40,86], hip:[58,92], kn:[84,100], an:[76,124], kn2:[80,101], an2:[72,124] },
    b: { head:[144,18], neck:[142,26], sh:[140,32], el:[152,44], wr:[164,42], hip:[134,56], kn:[148,70], an:[142,88], kn2:[144,71], an2:[138,88] }
  },
  // 2. Standing Broad Jump (hinged arm-swing load -> forward triple-extension flight)
  plyo_broad_jump: {
    equip: 'floor', faceDir: 1,
    highlight: [84, 88, 18, 12], arrow: [72, 54, 152, 46],
    a: { head:[76,56], neck:[72,64], sh:[68,70], el:[48,80], wr:[34,84], hip:[52,92], kn:[76,100], an:[68,124], kn2:[72,101], an2:[64,124] },
    b: { head:[154,32], neck:[148,40], sh:[142,46], el:[162,38], wr:[178,28], hip:[124,68], kn:[144,82], an:[132,102], kn2:[138,84], an2:[124,104] }
  },
  // 3. Skater Lateral Bound (athletic single-leg lateral bound with sweeping rear leg — no sym-mirror distortion!)
  plyo_skater_bound: {
    equip: 'floor', faceDir: 1,
    highlight: [94, 88, 16, 12], arrow: [68, 48, 148, 48],
    a: { head:[82,42], neck:[78,50], sh:[74,56], el:[92,66], wr:[106,62], hip:[62,82], kn:[82,102], an:[78,124], kn2:[50,98], an2:[34,110] },
    b: { head:[146,40], neck:[142,48], sh:[138,54], el:[120,64], wr:[104,60], hip:[124,80], kn:[142,100], an:[138,124], kn2:[108,98], an2:[92,108] }
  },
  // 4. Plyometric Explosive Push-Up (chest low -> hands explosive airborne push-off)
  plyo_pushup: {
    equip: 'mat', faceDir: 'down',
    highlight: [130, 82, 16, 10], arrow: [142, 92, 142, 52],
    a: { head:[166,94], neck:[158,98], sh:[148,100], el:[138,108], wr:[146,118], hip:[104,104], kn:[70,110], an:[38,118] },
    b: { head:[164,54], neck:[156,60], sh:[146,66], el:[152,82], wr:[156,92], hip:[104,88], kn:[70,104], an:[38,118] }
  },
  // 5. Medicine Ball Overhead Slam (overhead extension -> explosive floor slam)
  medball_slam: {
    equip: 'med_ball', faceDir: 1,
    highlight: [110, 66, 14, 18], arrow: [138, 22, 144, 104],
    a: { head:[104,34], neck:[104,42], sh:[104,48], el:[108,30], wr:[114,16], hip:[102,80], kn:[106,102], an:[102,124], kn2:[100,102], an2:[96,124] },
    b: { head:[130,66], neck:[124,72], sh:[118,76], el:[130,94], wr:[140,112], hip:[88,92], kn:[108,104], an:[98,124], kn2:[102,104], an2:[92,124] }
  },
  // 6. Rotational Medicine Ball Throw (coiled hip -> explosive forward rotational press)
  medball_rot_throw: {
    equip: 'med_ball', faceDir: 1,
    highlight: [106, 70, 16, 14], arrow: [120, 60, 174, 54],
    a: { head:[96,34], neck:[96,42], sh:[94,50], el:[82,66], wr:[100,68], hip:[94,80], kn:[102,102], an:[96,124], kn2:[84,102], an2:[78,124] },
    b: { head:[118,34], neck:[116,42], sh:[114,50], el:[136,52], wr:[158,50], hip:[108,80], kn:[122,102], an:[118,124], kn2:[96,102], an2:[84,124] }
  },
  // 7. Barbell Power Clean (mid-shin pull -> explosive hip drive & front-rack catch)
  power_clean: {
    equip: 'floor', faceDir: 1, barPos: 'wr', noFK: true, keepJoints: true,
    highlight: [108, 58, 12, 10], arrow: [116, 114, 122, 40],
    a: { head:[138,58], neck:[126,66], sh:[116,74], el:[122,96], wr:[116,116], hip:[74,92], kn:[106,108], an:[100,124], kn2:[90,110], an2:[84,124] },
    b: { head:[108,26], neck:[106,36], sh:[104,46], el:[136,32], wr:[120,42], hip:[100,78], kn:[116,100], an:[104,124], kn2:[90,102], an2:[84,124] }
  },
  // 8. Single-Arm Kettlebell Snatch (hip hinge swing -> overhead punch-through lockout)
  kb_snatch: {
    equip: 'floor', faceDir: 1, barPos: 'wr',
    highlight: [102, 68, 16, 18], arrow: [136, 86, 126, 20],
    a: { head:[124,58], neck:[118,64], sh:[112,70], el:[118,88], wr:[120,104], hip:[84,86], kn:[108,102], an:[104,124], kn2:[102,102], an2:[98,124] },
    b: { head:[106,34], neck:[106,42], sh:[106,48], el:[108,30], wr:[110,14], hip:[104,80], kn:[108,102], an:[104,124], kn2:[102,102], an2:[98,124] }
  },
  // 9. Sled Power Push (45-deg forward athletic drive)
  sled_push: {
    equip: 'sled', faceDir: 1,
    highlight: [94, 88, 18, 12], arrow: [92, 46, 152, 46],
    a: { head:[116,52], neck:[110,58], sh:[104,64], el:[118,68], wr:[132,74], hip:[76,84], kn:[96,102], an:[88,124], kn2:[58,104], an2:[42,122] },
    b: { head:[126,50], neck:[120,56], sh:[114,62], el:[128,66], wr:[142,72], hip:[86,82], kn:[68,102], an:[52,122], kn2:[108,98], an2:[102,124] }
  },
  // 10. Treadmill Flat Run (dynamic athletic stride on treadmill)
  cardio_run: {
    equip: 'treadmill', faceDir: 1,
    highlight: [110, 84, 16, 14], arrow: [84, 30, 136, 30],
    a: { head:[112,32], neck:[110,40], sh:[108,46], el:[98,60], wr:[110,64], hip:[100,76], kn:[110,96], an:[104,116], kn2:[94,96], an2:[84,114] },
    b: { head:[116,28], neck:[114,36], sh:[112,42], el:[126,56], wr:[138,48], hip:[102,72], kn:[128,86], an:[124,112], kn2:[82,94], an2:[58,108] },
    frames: [
      { head:[114,30], neck:[112,38], sh:[110,44], el:[94,58], wr:[106,62], el2:[124,56], wr2:[136,48], hip:[102,74], kn:[126,88], an:[122,114], kn2:[84,94], an2:[64,110] },
      { head:[114,27], neck:[112,35], sh:[110,41], el:[108,58], wr:[118,62], el2:[110,56], wr2:[120,58], hip:[102,71], kn:[110,92], an:[106,115], kn2:[104,88], an2:[92,104] },
      { head:[114,30], neck:[112,38], sh:[110,44], el:[124,56], wr:[136,48], el2:[94,58], wr2:[106,62], hip:[102,74], kn:[84,94], an:[64,110], kn2:[126,88], an2:[122,114] },
      { head:[114,27], neck:[112,35], sh:[110,41], el:[110,56], wr:[120,58], el2:[108,58], wr2:[118,62], hip:[102,71], kn:[104,88], an:[92,104], kn2:[110,92], an2:[106,115] }
    ]
  },
  // 11. Rowing Ergometer (catch compressed -> leg drive & strong torso/arm pull)
  cardio_row: {
    equip: 'row_erg', faceDir: 1, noFK: true,
    highlight: [96, 74, 16, 16], arrow: [122, 54, 72, 54],
    a: { head:[124,52], neck:[120,60], sh:[116,66], el:[130,74], wr:[146,80], hip:[100,98], kn:[124,84], an:[142,108], kn2:[120,86], an2:[138,108] },
    b: { head:[76,46], neck:[78,54], sh:[80,62], el:[70,78], wr:[94,82], hip:[78,100], kn:[112,96], an:[142,108], kn2:[108,98], an2:[138,108] }
  },
  // 12. Air / Assault Bike
  cardio_bike: {
    equip: 'air_bike', faceDir: 1,
    highlight: [104, 92, 16, 14], arrow: [112, 50, 144, 50],
    a: { head:[112,34], neck:[108,42], sh:[104,48], el:[120,58], wr:[138,54], hip:[90,78], kn:[118,86], an:[114,108], kn2:[108,100], an2:[118,118] },
    b: { head:[114,34], neck:[110,42], sh:[106,48], el:[126,56], wr:[148,50], hip:[90,78], kn:[108,100], an:[118,118], kn2:[118,86], an2:[114,108] }
  },
  // 13. Stair Climber
  cardio_stair: {
    equip: 'stair_climber', faceDir: 1,
    highlight: [106, 78, 16, 14], arrow: [84, 54, 114, 30],
    a: { head:[112,26], neck:[110,34], sh:[108,40], el:[124,50], wr:[146,48], hip:[100,70], kn:[122,74], an:[118,94], kn2:[98,92], an2:[92,110] },
    b: { head:[114,22], neck:[112,30], sh:[110,36], el:[126,46], wr:[146,46], hip:[102,66], kn:[100,88], an:[94,108], kn2:[124,70], an2:[120,90] }
  },
  // 14. Jump Rope Conditioning (front symmetric view with full swinging jump rope arc + calves glow!)
  cardio_jump_rope: {
    mode: 'sym', view: 'front', equip: 'jump_rope', musclePart: 'calves',
    arrow: [164, 96, 164, 62],
    a: { headY:32, shY:48, shW:16, waistY:78, waistW:11, el:[82,66], wr:[70,78], kn:[98,100], an:[98,124] },
    b: { headY:24, shY:40, shW:16, waistY:70, waistW:11, el:[80,58], wr:[68,68], kn:[98,92], an:[98,114] }
  },
  // 15. Battle Rope Waves
  cardio_battle_rope: {
    equip: 'battle_rope', faceDir: 1,
    highlight: [100, 66, 16, 16], arrow: [142, 88, 142, 54],
    a: { head:[104,44], neck:[100,52], sh:[96,58], el:[110,76], wr:[126,86], hip:[80,86], kn:[102,102], an:[94,124], kn2:[96,102], an2:[88,124] },
    b: { head:[104,42], neck:[100,50], sh:[96,56], el:[114,64], wr:[130,62], hip:[80,84], kn:[102,102], an:[94,124], kn2:[96,102], an2:[88,124] }
  },
  // 16. Burpee (plank -> explosive vertical jump safely inside viewBox with natural proportions!)
  cardio_burpee: {
    equip: 'mat', faceDir: 1,
    highlight: [108, 76, 16, 16], arrow: [110, 96, 110, 26],
    a: { head:[162,90], neck:[154,94], sh:[144,96], el:[144,108], wr:[146,118], hip:[104,100], kn:[76,108], an:[50,118] },
    b: { head:[110,30], neck:[110,38], sh:[110,44], el:[112,28], wr:[114,14], hip:[108,74], kn:[110,96], an:[108,116], kn2:[104,96], an2:[102,116] },
    frames: [
      { head:[162,90], neck:[152,94], sh:[142,96], el:[142,108], wr:[144,118], hip:[100,100], kn:[74,108], an:[48,118], kn2:[78,109], an2:[52,118] },
      { head:[120,64], neck:[114,72], sh:[110,78], el:[116,96], wr:[122,116], hip:[88,96], kn:[116,94], an:[104,118], kn2:[112,96], an2:[100,118] },
      { head:[110,24], neck:[110,32], sh:[110,40], el:[112,24], wr:[114,12], hip:[110,70], kn:[112,92], an:[110,110], kn2:[106,92], an2:[104,110] },
      { head:[120,60], neck:[114,68], sh:[110,74], el:[116,92], wr:[120,112], hip:[90,92], kn:[118,92], an:[106,118], kn2:[114,94], an2:[102,118] }
    ]
  },
  cardio_swim: {
    equip: 'water_pool', faceDir: 1,
    highlight: [114, 70, 20, 10], arrow: [132, 52, 178, 52],
    a: { head:[152,72], neck:[144,74], sh:[134,76], el:[156,70], wr:[178,72], hip:[90,82], kn:[62,80], an:[36,88], kn2:[64,88], an2:[38,76] },
    b: { head:[152,72], neck:[144,74], sh:[134,76], el:[122,90], wr:[104,92], hip:[90,82], kn:[64,88], an:[38,76], kn2:[62,80], an2:[36,88] }
  },
  // 18. Depth Drop Landing (standing ON plyo box -> stepping off to crisp floor absorption!)
  plyo_depth_drop: {
    equip: 'plyo_box', faceDir: -1,
    highlight: [112, 82, 15, 12], arrow: [116, 36, 80, 74],
    a: { head:[140,14], neck:[140,22], sh:[140,28], el:[130,42], wr:[120,46], hip:[142,52], kn:[138,70], an:[140,88], kn2:[144,70], an2:[146,88] },
    b: { head:[72,54], neck:[76,62], sh:[80,68], el:[66,80], wr:[56,78], hip:[94,90], kn:[74,102], an:[78,124], kn2:[80,102], an2:[84,124] }
  },
  // 19. Shadow Boxing Intervals
  cardio_shadow_box: {
    equip: 'floor', faceDir: 1,
    highlight: [112, 54, 16, 12], arrow: [132, 46, 178, 46],
    a: { head:[104,32], neck:[102,40], sh:[100,48], el:[114,62], wr:[124,46], hip:[96,78], kn:[112,100], an:[112,124], kn2:[84,100], an2:[78,124] },
    b: { head:[112,32], neck:[110,40], sh:[108,48], el:[136,48], wr:[164,46], hip:[104,78], kn:[120,100], an:[118,124], kn2:[90,100], an2:[82,124] }
  },
  // 20. Backward Sled Drag
  sled_drag: {
    equip: 'sled_rope', faceDir: 1,
    highlight: [94, 92, 16, 14], arrow: [116, 42, 64, 42],
    a: { head:[86,44], neck:[88,52], sh:[90,58], el:[106,66], wr:[122,74], hip:[98,82], kn:[116,100], an:[112,124], kn2:[84,102], an2:[76,124] },
    b: { head:[74,44], neck:[76,52], sh:[78,58], el:[96,68], wr:[114,76], hip:[88,82], kn:[74,102], an:[64,124], kn2:[108,100], an2:[102,124] }
  },
  // 21. Outdoor / Road Run
  cardio_outdoor_run: {
    equip: 'floor', faceDir: 1,
    highlight: [108, 92, 16, 14], arrow: [84, 30, 144, 30],
    a: { head:[110,32], neck:[108,40], sh:[106,46], el:[96,60], wr:[108,64], hip:[98,76], kn:[108,98], an:[102,122], kn2:[94,98], an2:[84,120] },
    b: { head:[116,28], neck:[114,36], sh:[112,42], el:[128,54], wr:[140,46], hip:[100,72], kn:[132,88], an:[126,116], kn2:[78,96], an2:[52,112] },
    frames: [
      { head:[114,32], neck:[110,40], sh:[106,48], el:[90,62], wr:[102,64], el2:[120,60], wr2:[132,54], hip:[100,78], kn:[122,94], an:[116,120], kn2:[86,96], an2:[66,116] },
      { head:[114,28], neck:[110,36], sh:[106,44], el:[104,62], wr:[114,66], el2:[106,60], wr2:[116,62], hip:[100,74], kn:[106,96], an:[104,122], kn2:[102,92], an2:[90,110] },
      { head:[114,32], neck:[110,40], sh:[106,48], el:[120,60], wr:[132,54], el2:[90,62], wr2:[102,64], hip:[100,78], kn:[86,96], an:[66,116], kn2:[122,94], an2:[116,120] },
      { head:[114,28], neck:[110,36], sh:[106,44], el:[106,60], wr:[116,62], el2:[104,62], wr2:[114,66], hip:[100,74], kn:[102,92], an:[90,110], kn2:[106,96], an2:[104,122] }
    ]
  },
  // 22. Elliptical Cross-Trainer
  cardio_elliptical: {
    equip: 'elliptical', faceDir: 1,
    highlight: [106, 86, 16, 14], arrow: [114, 48, 146, 48],
    a: { head:[104,28], neck:[104,36], sh:[104,44], el:[118,56], wr:[136,52], hip:[100,76], kn:[114,96], an:[118,116], kn2:[96,96], an2:[92,116] },
    b: { head:[106,26], neck:[106,34], sh:[106,42], el:[126,52], wr:[146,48], hip:[102,74], kn:[88,96], an:[82,116], kn2:[124,94], an2:[132,116] }
  },
  // 23. Brisk Outdoor Walk
  cardio_outdoor_walk: {
    equip: 'floor', faceDir: 1,
    highlight: [104, 96, 16, 12], arrow: [86, 30, 140, 30],
    a: { head:[108,28], neck:[108,36], sh:[108,44], el:[102,60], wr:[110,70], hip:[104,76], kn:[108,100], an:[106,124], kn2:[98,100], an2:[94,124] },
    b: { head:[112,26], neck:[111,34], sh:[110,42], el:[122,56], wr:[132,54], hip:[104,74], kn:[122,96], an:[130,122], kn2:[88,98], an2:[72,122] }
  },
  // 24. Hiking / Trail Incline Walk
  cardio_hiking: {
    equip: 'trail_slope', faceDir: 1,
    highlight: [108, 86, 16, 14], arrow: [84, 44, 142, 26],
    a: { head:[108,32], neck:[106,40], sh:[104,48], el:[98,64], wr:[112,68], hip:[96,78], kn:[108,96], an:[102,114], kn2:[90,100], an2:[80,118] },
    b: { head:[114,26], neck:[112,34], sh:[110,42], el:[122,56], wr:[136,52], hip:[100,72], kn:[126,82], an:[128,106], kn2:[86,96], an2:[74,118] }
  },
  // 25. Jumping Jacks
  cardio_jumping_jacks: {
    mode: 'sym', view: 'front', equip: 'floor', musclePart: 'quads',
    arrow: [54, 48, 72, 22],
    a: { headY:30, shY:46, shW:16, waistY:78, waistW:11, el:[80,64], wr:[76,80], kn:[96,102], an:[96,124] },
    b: { headY:24, shY:40, shW:17, waistY:72, waistW:11, el:[68,30], wr:[84,14], kn:[76,96], an:[64,122] }
  },
  // 26. High Knees Sprint
  cardio_high_knees: {
    equip: 'floor', faceDir: 1,
    highlight: [118, 74, 16, 14], arrow: [130, 98, 130, 62],
    a: { head:[104,28], neck:[104,36], sh:[104,44], el:[96,60], wr:[108,64], hip:[100,76], kn:[106,100], an:[104,124], kn2:[96,100], an2:[94,124] },
    b: { head:[106,26], neck:[106,34], sh:[106,42], el:[118,54], wr:[128,44], hip:[100,74], kn:[130,72], an:[122,96], kn2:[98,98], an2:[96,124] }
  },
  // 27. Outdoor Road Cycling
  cardio_outdoor_bike: {
    equip: 'outdoor_bike', faceDir: 1,
    highlight: [106, 90, 16, 14], arrow: [112, 42, 154, 42],
    a: { head:[122,42], neck:[116,48], sh:[110,54], el:[126,60], wr:[144,60], hip:[88,74], kn:[112,86], an:[104,108], kn2:[102,94], an2:[114,116] },
    b: { head:[124,42], neck:[118,48], sh:[112,54], el:[128,60], wr:[146,60], hip:[88,74], kn:[102,94], an:[114,116], kn2:[114,84], an2:[106,106] }
  },
  // 28. Breaststroke Swimming (consistent forearm length)
  cardio_breaststroke: {
    equip: 'water_pool', faceDir: 1,
    highlight: [120, 74, 20, 12], arrow: [128, 52, 174, 52],
    a: { head:[148,72], neck:[140,74], sh:[130,76], el:[150,74], wr:[170,74], hip:[88,82], kn:[62,82], an:[36,82], kn2:[62,86], an2:[36,86] },
    b: { head:[150,64], neck:[142,70], sh:[132,74], el:[118,86], wr:[136,88], hip:[88,82], kn:[68,94], an:[46,84], kn2:[70,74], an2:[46,86] }
  },
  // 29. Wall Sit
  bw_wall_sit: {
    equip: 'wall_prop', faceDir: 1,
    highlight: [94, 86, 18, 12], arrow: [98, 70, 98, 92],
    a: { head:[76,42], neck:[74,50], sh:[72,58], el:[90,62], wr:[112,62], hip:[72,88], kn:[112,88], an:[112,124], kn2:[106,90], an2:[106,124] },
    b: { head:[76,44], neck:[74,52], sh:[72,60], el:[92,64], wr:[116,64], hip:[72,90], kn:[112,90], an:[112,124], kn2:[106,92], an2:[106,124] }
  },
  // 30. Roman Chair Back Extension (consistent ~36px torso, hands crossed at chest!)
  bw_back_ext: {
    equip: 'roman_chair', faceDir: 1,
    highlight: [110, 76, 18, 12], arrow: [148, 94, 150, 44],
    a: { head:[140,104], neck:[134,96], sh:[128,90], el:[120,102], wr:[132,96], hip:[104,76], kn:[84,96], an:[64,116], kn2:[80,98], an2:[60,116] },
    b: { head:[150,48], neck:[142,54], sh:[134,60], el:[136,74], wr:[144,64], hip:[104,76], kn:[84,96], an:[64,116], kn2:[80,98], an2:[60,116] }
  },
  // 31. Knee Push-Up (A = chest lowered bottom -> B = arms extended top, matching UP arrow!)
  bw_knee_pushup: {
    equip: 'mat', faceDir: 'down',
    highlight: [130, 96, 16, 10], arrow: [146, 104, 146, 68],
    a: { head:[166,98], neck:[158,102], sh:[148,106], el:[134,104], wr:[148,118], hip:[110,108], kn:[76,118], an:[54,98] },
    b: { head:[166,76], neck:[158,80], sh:[148,84], el:[148,102], wr:[148,118], hip:[110,98], kn:[76,118], an:[54,98] }
  },
  // 32. Seated Leg Curl Machine
  seated_leg_curl: {
    equip: 'seated_curl_mach', faceDir: 1,
    highlight: [108, 96, 18, 10], arrow: [142, 92, 114, 118],
    a: { head:[82,34], neck:[82,42], sh:[82,50], el:[98,64], wr:[114,68], hip:[84,82], kn:[120,84], an:[152,88], kn2:[114,86], an2:[146,90] },
    b: { head:[82,34], neck:[82,42], sh:[82,50], el:[98,64], wr:[114,68], hip:[84,82], kn:[120,84], an:[106,118], kn2:[114,86], an2:[102,118] }
  },
  // 33. Seated Hip Adduction Machine (inner-thigh adductors glow + realistic knee travel!)
  hip_add: {
    mode: 'sym', view: 'front', equip: 'seated_mach', musclePart: 'adductors',
    arrow: [58, 92, 86, 92],
    a: { headY:34, shY:50, shW:16, waistY:82, waistW:12, el:[82,68], wr:[76,82], kn:[78,94], an:[78,124] },
    b: { headY:34, shY:50, shW:16, waistY:82, waistW:12, el:[82,68], wr:[76,82], kn:[94,98], an:[94,124] }
  },
  // 34. Standard Bodyweight Crunch (natural arm length, hands near ears)
  bw_crunch: {
    equip: 'mat', faceDir: 1,
    highlight: [90, 108, 18, 10], arrow: [58, 108, 86, 78],
    a: { head:[48,112], neck:[56,114], sh:[66,116], el:[66,102], wr:[54,104], hip:[104,116], kn:[126,90], an:[148,118], kn2:[122,92], an2:[144,118] },
    b: { head:[76,80], neck:[78,88], sh:[82,96], el:[92,84], wr:[82,78], hip:[104,116], kn:[126,90], an:[148,118], kn2:[122,92], an2:[144,118] }
  },

  // ================= 13 NEW DEDICATED REVIEW-UPGRADE POSES (147 -> 160 POSES) =================
  // 35. Smith Machine Incline Press (vertical twin guide rails + barbell bar riding straight up!)
  smith_incline_press: {
    equip: 'smith_rack_incline', faceDir: 'up', barPos: 'wr',
    highlight: [120, 74, 15, 8], arrow: [132, 62, 132, 24],
    a: { head:[154,50], neck:[142,58], sh:[132,66], el:[120,82], wr:[126,60], hip:[92,94], kn:[66,94], an:[62,124] },
    b: { head:[154,50], neck:[142,58], sh:[132,66], el:[128,44], wr:[126,22], hip:[92,94], kn:[66,94], an:[62,124] }
  },
  // 36. Smith Machine Squat (vertical twin Smith rails + barbell on shoulders, feet slightly forward!)
  smith_squat: {
    equip: 'smith_rack_squat', faceDir: 1, barPos: 'sh',
    highlight: [108, 92, 16, 14], arrow: [140, 48, 140, 86],
    a: { head:[104,26], neck:[102,34], sh:[100,42], el:[92,56], wr:[98,42], hip:[100,76], kn:[108,100], an:[112,124] },
    b: { head:[104,54], neck:[102,62], sh:[100,70], el:[92,84], wr:[98,70], hip:[82,96], kn:[112,96], an:[112,124] }
  },
  // 37. Machine Seated Incline Chest Press (upright/slight recline machine pushing forward-up at 35 deg!)
  seated_incline_press: {
    equip: 'seated_incline_mach', faceDir: 1,
    highlight: [106, 62, 15, 10], arrow: [122, 62, 156, 40],
    a: { head:[88,36], neck:[86,44], sh:[86,52], el:[78,72], wr:[100,64], hip:[96,86], kn:[124,90], an:[124,124] },
    b: { head:[88,36], neck:[86,44], sh:[86,52], el:[110,48], wr:[136,38], hip:[96,86], kn:[124,90], an:[124,124] }
  },
  // 38. Assisted Pull-Up Machine (front/back pull-up bar WITH kneeling assist pad directly under knees!)
  assisted_pullup: {
    mode: 'sym', view: 'back', equip: 'assisted_pullup_pad',
    musclePart: 'lats', arrow: [110, 66, 110, 32],
    a: { headY:46, shY:60, shW:18, waistY:88, waistW:12, el:[72,40], wr:[68,18], kn:[100,110], an:[108,120], barY:18 },
    b: { headY:14, shY:30, shW:19, waistY:58, waistW:12, el:[68,44], wr:[68,18], kn:[100,82], an:[108,92], barY:18 }
  },
  // 39. Single-Arm Landmine Press (barbell anchored at floor pivot left -> pressing diagonally up-forward!)
  landmine_press: {
    equip: 'landmine_bar', faceDir: 1,
    highlight: [116, 46, 14, 12], arrow: [122, 54, 158, 22],
    a: { head:[104,32], neck:[104,40], sh:[104,48], el:[110,64], wr:[124,52], hip:[100,80], kn:[112,102], an:[112,124], kn2:[88,102], an2:[82,124] },
    b: { head:[108,32], neck:[108,40], sh:[108,48], el:[128,36], wr:[150,22], hip:[102,80], kn:[112,102], an:[112,124], kn2:[88,102], an2:[82,124] }
  },
  // 40. Seated Dumbbell Wrist Curl (forearm resting flat on thigh, ONLY wrist curls dumbbell up!)
  wrist_curl: {
    equip: 'bench_seat', faceDir: 1, barPos: 'wr',
    highlight: [124, 82, 16, 8], arrow: [148, 96, 148, 72],
    a: { head:[96,34], neck:[94,42], sh:[92,50], el:[102,76], wr:[134,88], hip:[84,86], kn:[120,86], an:[120,124] },
    b: { head:[96,34], neck:[94,42], sh:[92,50], el:[102,76], wr:[134,76], hip:[84,86], kn:[120,86], an:[120,124] }
  },
  // 41. Trap Bar / Hex Bar Deadlift (neutral side handles centered at thighs/hips, upright chest!)
  trap_bar_deadlift: {
    equip: 'trap_bar_side', faceDir: 1,
    highlight: [102, 86, 18, 14], arrow: [142, 94, 142, 54],
    a: { head:[118,46], neck:[112,54], sh:[106,62], el:[106,82], wr:[106,102], hip:[84,86], kn:[112,100], an:[106,124] },
    b: { head:[108,26], neck:[106,34], sh:[106,42], el:[106,62], wr:[106,82], hip:[104,76], kn:[106,100], an:[106,124] }
  },
  // 42. Single-Leg Dumbbell RDL (back leg extends straight backward like a seesaw as torso hinges!)
  single_leg_rdl: {
    equip: 'floor', faceDir: 1, barPos: 'wr',
    highlight: [94, 84, 16, 14], arrow: [138, 76, 138, 108],
    a: { head:[108,26], neck:[108,34], sh:[108,42], el:[110,62], wr:[112,82], hip:[106,76], kn:[108,100], an:[108,124], kn2:[98,100], an2:[92,122] },
    b: { head:[154,60], neck:[144,64], sh:[134,68], el:[134,88], wr:[134,108], hip:[102,76], kn:[108,100], an:[108,124], kn2:[72,74], an2:[42,72] }
  },
  // 43. Incline Treadmill Walk (visibly steeper 12% inclined treadmill belt + brisk uphill walk!)
  cardio_incline_walk: {
    equip: 'treadmill_steep', faceDir: 1,
    highlight: [104, 88, 16, 14], arrow: [84, 38, 138, 22],
    a: { head:[110,28], neck:[108,36], sh:[106,44], el:[98,60], wr:[110,66], hip:[100,74], kn:[110,94], an:[108,114], kn2:[94,96], an2:[84,116] },
    b: { head:[114,24], neck:[112,32], sh:[110,40], el:[124,54], wr:[134,48], hip:[102,70], kn:[126,84], an:[128,106], kn2:[88,96], an2:[72,116] }
  },
  // 44. Butterfly Groin Stretch (front symmetrical seated view: wide knees, soles together, hands on ankles!)
  st_butterfly: {
    mode: 'sym', view: 'front', equip: 'butterfly_mat',
    musclePart: 'adductors', arrow: [58, 86, 58, 114],
    a: { headY:36, shY:52, shW:16, waistY:86, waistW:12, el:[86,74], wr:[98,106], kn:[70,94], an:[104,116] },
    b: { headY:44, shY:58, shW:16, waistY:88, waistW:12, el:[84,82], wr:[100,112], kn:[60,110], an:[104,116] }
  },
  // 45. World's Greatest Stretch (3-stage flow: runner's lunge -> inner elbow drop to ankle -> skyward thoracic open!)
  st_world_greatest: {
    equip: 'mat', faceDir: 1, viewLabel: '側面視角',
    highlight: [112, 86, 18, 12], arrow: [130, 108, 134, 28],
    startFrame: 1, peakFrame: 2,
    frames: [
      { head:[146,74], neck:[138,79], sh:[130,84], el:[130,101], wr:[130,118], el2:[122,101], wr2:[122,118], hip:[94,90], kn:[134,94], an:[134,120], kn2:[68,104], an2:[38,118] },
      { head:[144,86], neck:[136,89], sh:[128,92], el:[124,114], wr:[134,118], el2:[120,105], wr2:[120,118], hip:[94,94], kn:[134,94], an:[134,120], kn2:[68,105], an2:[38,118] },
      { head:[140,62], neck:[134,71], sh:[128,78], el:[131,52], wr:[134,24], el2:[124,98], wr2:[124,118], hip:[94,90], kn:[134,94], an:[134,120], kn2:[68,104], an2:[38,118] },
      { head:[146,74], neck:[138,79], sh:[130,84], el:[130,101], wr:[130,118], el2:[122,101], wr2:[122,118], hip:[94,90], kn:[134,94], an:[134,120], kn2:[68,104], an2:[38,118] }
    ],
    a: { head:[144,86], neck:[136,89], sh:[128,92], el:[124,114], wr:[134,118], el2:[120,105], wr2:[120,118], hip:[94,94], kn:[134,94], an:[134,120], kn2:[68,105], an2:[38,118] },
    b: { head:[140,62], neck:[134,71], sh:[128,78], el:[131,52], wr:[134,24], el2:[124,98], wr2:[124,118], hip:[94,90], kn:[134,94], an:[134,120], kn2:[68,104], an2:[38,118] }
  },
  // 46. Thread the Needle Thoracic Rotation (quadruped arm open skyward -> threading deep underneath!)
  st_thread_needle: {
    equip: 'mat', faceDir: 1,
    highlight: [118, 88, 16, 12], arrow: [130, 44, 92, 112],
    a: { head:[146,72], neck:[136,78], sh:[126,84], el:[126,102], wr:[126,118], el2:[130,60], wr2:[134,36], hip:[82,84], kn:[76,116], an:[48,118] },
    b: { head:[144,106], neck:[134,102], sh:[126,100], el:[138,108], wr:[126,118], el2:[104,112], wr2:[82,116], hip:[82,84], kn:[76,116], an:[48,118] }
  },
  // 47. Supine Knee-to-Chest Hug (lying supine, both arms wrapping tightly around knees pulled to chest!)
  st_knee_hug: {
    equip: 'mat', faceDir: 'up',
    highlight: [94, 106, 18, 10], arrow: [86, 78, 124, 78],
    a: { head:[168,108], neck:[154,112], sh:[142,112], el:[128,96], wr:[104,86], hip:[96,112], kn:[94,82], an:[68,94] },
    b: { head:[168,108], neck:[154,112], sh:[142,112], el:[134,94], wr:[122,84], hip:[96,110], kn:[122,82], an:[102,94] }
  },

  // ================= 11 BIOMECHANICAL PRECISION POSES (160 -> 171 POSES) =================
  // 48. Dumbbell Hammer Curl (FRONT VIEW with VERTICAL neutral-grip dumbbells!)
  hammer_curl: {
    mode: 'sym', view: 'front', equip: 'floor_sym', handEquip: true, dbOrient: 'vert',
    musclePart: 'biceps', arrow: [152, 86, 152, 50],
    a: { headY:28, shY:44, shW:18, waistY:78, waistW:13, el:[86,66], wr:[84,88], kn:[100,104], an:[98,128] },
    b: { headY:28, shY:44, shW:18, waistY:78, waistW:13, el:[86,66], wr:[86,48], kn:[100,104], an:[98,128] }
  },
  // 49. Single-Arm Kettlebell Clean & Press (ASYMMETRIC FRONT VIEW: single KB in right hand!)
  kb_clean_press: {
    mode: 'sym', view: 'front', equip: 'floor_sym', handEquip: true, handSide: 'right',
    musclePart: 'delts_right', arrow: [160, 52, 160, 14],
    a: { headY:32, shY:48, shW:18, waistY:80, waistW:13, el:[78,64], wr:[64,70], elR:[134,62], wrR:[126,44], kn:[98,104], an:[96,128] },
    b: { headY:32, shY:48, shW:18, waistY:80, waistW:13, el:[76,60], wr:[60,66], elR:[132,30], wrR:[130,12], kn:[98,104], an:[96,128] }
  },
  // 50. Cable Rope Hammer Curl (side low pulley with vertical twin-end rope grip!)
  cable_hammer_curl: {
    mode: 'side', faceDir: 1, equip: 'cable_low_rope',
    highlight: [104, 58, 9, 12], arrow: [136, 88, 126, 50],
    a: { head:[96,26], neck:[96,36], sh:[96,44], el:[104,66], wr:[128,88], hip:[96,80], kn:[96,102], an:[96,124] },
    b: { head:[96,26], neck:[96,36], sh:[96,44], el:[104,66], wr:[122,48], hip:[96,80], kn:[96,102], an:[96,124] }
  },
  // 51. Resistance Band Tricep Pushdown (overhead anchor bar + amber resistance band, NO cable tower!)
  band_pushdown: {
    mode: 'side', faceDir: 1, equip: 'band_top',
    highlight: [108, 60, 9, 12], arrow: [142, 52, 134, 92],
    a: { head:[102,28], neck:[102,38], sh:[102,46], el:[108,68], wr:[130,54], hip:[98,80], kn:[104,102], an:[102,124] },
    b: { head:[102,28], neck:[102,38], sh:[102,46], el:[108,68], wr:[122,92], hip:[98,80], kn:[104,102], an:[102,124] }
  },
  // 52. Upright Parallel-Bar Tricep Dip (vertical torso contrasting forward-lean chest dip!)
  dip_tricep: {
    mode: 'side', faceDir: 1, equip: 'dip_bars',
    highlight: [98, 56, 10, 14], arrow: [128, 66, 128, 30],
    a: { head:[108,42], neck:[108,52], sh:[106,58], el:[86,62], wr:[104,78], hip:[106,90], kn:[106,110], an:[104,126] },
    b: { head:[108,20], neck:[108,30], sh:[106,38], el:[104,58], wr:[104,78], hip:[106,70], kn:[106,94], an:[106,116] }
  },
  // 53. Bodyweight Air Squat (arms extended straight forward for counterbalance!)
  air_squat: {
    mode: 'side', faceDir: 1, equip: 'floor',
    highlight: [110, 92, 17, 14], arrow: [84, 60, 84, 94],
    a: { head:[110,24], neck:[110,34], sh:[110,42], el:[108,64], wr:[112,84], hip:[108,72], kn:[110,98], an:[110,124] },
    b: { head:[122,50], neck:[114,60], sh:[110,66], el:[134,64], wr:[156,60], hip:[88,96], kn:[122,94], an:[110,124] }
  },
  // 54. Single-Arm Suitcase Carry (ASYMMETRIC FRONT VIEW: 1 heavy DB in right hand, left obliques active!)
  suitcase_carry: {
    mode: 'sym', view: 'front', equip: 'floor_sym', handEquip: true, handSide: 'right',
    musclePart: 'oblique_left', arrow: [164, 88, 164, 62],
    a: { headY:26, shY:42, shW:18, waistY:76, waistW:13, el:[82,62], wr:[74,82], elR:[136,64], wrR:[138,88], kn:[100,102], an:[98,126], knR:[122,98], anR:[122,120] },
    b: { headY:26, shY:42, shW:18, waistY:76, waistW:13, el:[80,62], wr:[72,82], elR:[136,64], wrR:[138,88], kn:[98,98], an:[98,120], knR:[120,102], anR:[122,126] }
  },
  // 55. Open Book Thoracic & Chest Stretch (side-lying stacked knees, top arm sweeping wide open to floor!)
  st_open_book: {
    mode: 'side', faceDir: 'up', equip: 'mat',
    highlight: [126, 106, 18, 9], arrow: [98, 92, 174, 92],
    a: { head:[158,108], neck:[146,110], sh:[136,110], el:[114,104], wr:[94,108], el2:[114,112], wr2:[94,114], hip:[94,110], kn:[72,92], an:[52,112], kn2:[76,96], an2:[56,114] },
    b: { head:[158,108], neck:[146,110], sh:[136,110], el:[156,98], wr:[178,108], el2:[114,112], wr2:[94,114], hip:[94,110], kn:[72,92], an:[52,112], kn2:[76,96], an2:[56,114] }
  },
  // 56. Wall Bicep Extension Stretch (facing away from left wall, arm extended straight back onto wall!)
  st_wall_bicep: {
    mode: 'side', faceDir: 1, equip: 'wall_left',
    highlight: [84, 48, 16, 8], arrow: [108, 46, 134, 46],
    a: { head:[104,26], neck:[104,36], sh:[104,44], el:[80,46], wr:[58,46], hip:[104,80], kn:[108,102], an:[106,124] },
    b: { head:[114,26], neck:[114,36], sh:[112,44], el:[84,46], wr:[58,46], hip:[112,80], kn:[118,102], an:[114,124] }
  },
  // 57. Bent-Knee Soleus & Ankle Stretch (distinctly BENT rear knee vs straight-knee gastroc stretch!)
  st_soleus_calf: {
    mode: 'side', faceDir: 1, equip: 'wall_right',
    highlight: [84, 110, 12, 12], arrow: [84, 96, 106, 106],
    a: { head:[116,32], neck:[114,42], sh:[114,50], el:[132,52], wr:[148,48], hip:[102,82], kn:[92,102], an:[78,124], kn2:[122,100], an2:[124,124] },
    b: { head:[122,38], neck:[120,48], sh:[120,56], el:[134,56], wr:[148,48], hip:[108,88], kn:[104,104], an:[78,124], kn2:[128,102], an2:[124,124] }
  },
  // 58. Supine Figure-4 Glute Stretch (crossed ankle resting clearly on opposite knee, hands pulling thigh!)
  st_figure4: {
    mode: 'side', faceDir: 'up', equip: 'mat',
    highlight: [94, 102, 16, 12], arrow: [86, 74, 122, 74],
    a: { head:[168,108], neck:[154,112], sh:[142,112], el:[126,100], wr:[106,96], hip:[96,112], kn:[92,82], an:[66,94], kn2:[108,96], an2:[92,82] },
    b: { head:[168,108], neck:[154,112], sh:[142,112], el:[132,96], wr:[118,92], hip:[96,110], kn:[114,80], an:[88,92], kn2:[124,94], an2:[114,80] }
  },

  // ================= 15 DEDICATED 10-PASS REVIEW POSES (171 -> 186 POSES) =================
  // 59. Alternating Dumbbell Bicep Curl (TRUE alternating left/right arms!)
  alt_bicep_curl: {
    mode: 'sym', view: 'front', equip: 'floor_sym', handEquip: true,
    musclePart: 'biceps', arrow: [148, 84, 148, 50],
    a: { headY:28, shY:44, shW:18, waistY:78, waistW:13, el:[86,66], wr:[88,48], elR:[134,66], wrR:[136,88], kn:[100,104], an:[98,128] },
    b: { headY:28, shY:44, shW:18, waistY:78, waistW:13, el:[86,66], wr:[84,88], elR:[134,66], wrR:[132,48], kn:[100,104], an:[98,128] }
  },
  // 60. EZ-Bar W-Curve Bicep Curl (authentic W-shaped zigzag EZ curl bar!)
  ez_bicep_curl: {
    mode: 'sym', view: 'front', equip: 'floor_sym', handEquip: true, ezBar: true,
    musclePart: 'biceps', arrow: [150, 84, 150, 50],
    a: { headY:28, shY:44, shW:18, waistY:78, waistW:13, el:[88,66], wr:[90,88], kn:[100,104], an:[98,128] },
    b: { headY:28, shY:44, shW:18, waistY:78, waistW:13, el:[88,66], wr:[90,48], kn:[100,104], an:[98,128] }
  },
  // 61. Dumbbell Squeeze Press (neutral horizontal dumbbells pressed tightly together at chest midline!)
  squeeze_press: {
    mode: 'side', faceDir: 'up', equip: 'bench_flat', barPos: 'wr',
    highlight: [118, 76, 15, 7], arrow: [110, 62, 110, 26],
    a: { head:[160,78], neck:[144,80], sh:[134,80], el:[118,89], wr:[122,65], hip:[88,82], kn:[60,84], an:[56,118] },
    b: { head:[160,78], neck:[144,80], sh:[134,80], el:[128,54], wr:[126,28], hip:[88,82], kn:[60,84], an:[56,118] }
  },
  // 62. Diamond Close-Grip Push-Up (hands tucked directly beneath sternum, triceps active!)
  diamond_pushup: {
    mode: 'side', faceDir: 'down', equip: 'mat',
    highlight: [132, 92, 10, 12], arrow: [148, 98, 148, 62],
    a: { head:[172,96], neck:[158,98], sh:[146,100], el:[128,96], wr:[138,118], hip:[98,104], kn:[68,110], an:[40,118] },
    b: { head:[172,64], neck:[158,68], sh:[146,72], el:[142,95], wr:[138,118], hip:[98,88], kn:[68,104], an:[40,118] }
  },
  // 63. Pendlay Explosive Row (90-deg horizontal torso, barbell resting DEAD ON FLOOR in A!)
  pendlay_row: {
    mode: 'side', faceDir: 1, equip: 'floor', barPos: 'wr',
    highlight: [114, 66, 18, 8], arrow: [142, 114, 124, 80],
    a: { head:[160,64], neck:[146,66], sh:[134,68], el:[134,92], wr:[134,116], hip:[88,70], kn:[102,96], an:[96,124] },
    b: { head:[160,64], neck:[146,66], sh:[134,68], el:[114,58], wr:[118,82], hip:[88,70], kn:[102,96], an:[96,124] }
  },
  // 64. Kettlebell Gorilla Alternating Row (FRONT wide sumo stance, TWO KBs between feet, alternating pull!)
  gorilla_row: {
    mode: 'sym', view: 'front', equip: 'floor_sym', handEquip: true,
    musclePart: 'lats', arrow: [138, 104, 138, 72],
    a: { headY:44, shY:58, shW:19, waistY:82, waistW:14, el:[94,84], wr:[98,108], elR:[138,62], wrR:[128,80], kn:[78,96], an:[70,126] },
    b: { headY:44, shY:58, shW:19, waistY:82, waistW:14, el:[82,62], wr:[92,80], elR:[126,84], wrR:[122,108], kn:[78,96], an:[70,126] }
  },
  // 65. Arnold Dumbbell Press (horizontal DBs tucked IN FRONT OF FACE -> opening wide & pressing overhead!)
  arnold_press: {
    mode: 'sym', view: 'front', equip: 'bench_sym_seat', handEquip: true,
    musclePart: 'delts', arrow: [168, 52, 168, 16],
    a: { headY:36, shY:52, shW:18, waistY:86, waistW:13, el:[92,62], wr:[98,42], kn:[88,92], an:[88,126] },
    b: { headY:36, shY:52, shW:18, waistY:86, waistW:13, el:[84,32], wr:[86,12], kn:[88,92], an:[88,126] }
  },
  // 66. Barbell Push Press (quarter-squat knee dip A -> explosive leg drive overhead lockout B!)
  push_press: {
    mode: 'sym', view: 'front', equip: 'floor_sym', handEquip: true,
    musclePart: 'delts', arrow: [176, 62, 176, 16],
    a: { headY:44, shY:60, shW:18, waistY:90, waistW:13, el:[76,68], wr:[76,48], kn:[94,106], an:[96,128] },
    b: { headY:30, shY:46, shW:18, waistY:78, waistW:13, el:[86,28], wr:[88,10], kn:[100,104], an:[98,128] }
  },
  // 67. Bicycle Crunch (supine alternating pedal legs + opposite elbow-to-knee twist!)
  bicycle_crunch: {
    mode: 'side', faceDir: 'up', equip: 'mat',
    highlight: [110, 102, 18, 9], arrow: [148, 86, 108, 76],
    a: { head:[154,88], neck:[144,96], sh:[134,102], el:[126,84], wr:[138,84], hip:[98,112], kn:[112,86], an:[94,96], kn2:[68,106], an2:[38,104] },
    b: { head:[144,82], neck:[136,92], sh:[128,98], el:[116,80], wr:[130,80], hip:[98,112], kn:[68,106], an:[38,104], kn2:[114,84], an2:[96,94] }
  },
  // 68. Dumbbell Hang High Pull (hinged mid-thigh start -> explosive high-elbow pull above wrists!)
  hang_high_pull: {
    mode: 'side', faceDir: 1, equip: 'floor', barPos: 'wr',
    highlight: [108, 56, 16, 14], arrow: [138, 92, 138, 42],
    a: { head:[130,48], neck:[122,56], sh:[116,62], el:[118,82], wr:[120,100], hip:[88,82], kn:[108,102], an:[104,124] },
    b: { head:[108,24], neck:[108,34], sh:[108,42], el:[124,34], wr:[122,54], hip:[108,76], kn:[108,100], an:[106,124] }
  },
  // 69. Indoor Spin Bike (forward-leaning aero posture gripping fixed drop handlebars!)
  spin_bike: {
    mode: 'side', faceDir: 1, equip: 'spin_bike',
    highlight: [104, 92, 16, 14], arrow: [116, 44, 152, 44],
    a: { head:[126,40], neck:[118,48], sh:[112,54], el:[130,62], wr:[150,62], hip:[86,76], kn:[114,88], an:[108,110], kn2:[104,96], an2:[114,118] },
    b: { head:[126,40], neck:[118,48], sh:[112,54], el:[130,62], wr:[150,62], hip:[86,76], kn:[104,96], an:[114,118], kn2:[114,88], an2:[108,110] }
  },
  // 70. Agility Shuttle Run (low cone-touch deceleration A -> explosive reverse-direction push-off B!)
  shuttle_run: {
    mode: 'side', faceDir: -1, equip: 'shuttle_cones',
    highlight: [120, 88, 16, 14], arrow: [152, 48, 72, 48],
    a: { head:[130,54], neck:[134,62], sh:[138,68], el:[150,86], wr:[160,104], hip:[146,88], kn:[126,104], an:[122,124], kn2:[156,104], an2:[164,124] },
    b: { head:[78,36], neck:[84,44], sh:[90,50], el:[72,62], wr:[58,54], hip:[104,76], kn:[76,92], an:[74,116], kn2:[118,96], an2:[140,114] }
  },
  // 71. Sleeper Shoulder Internal Rotation Stretch (side-lying elbow 90 deg, top hand pressing forearm down!)
  st_sleeper: {
    mode: 'side', faceDir: 'up', equip: 'mat',
    highlight: [134, 102, 12, 10], arrow: [118, 82, 94, 108],
    a: { head:[164,108], neck:[150,110], sh:[138,110], el:[116,104], wr:[116,80], el2:[132,92], wr2:[116,80], hip:[94,112], kn:[74,94], an:[54,114] },
    b: { head:[164,108], neck:[150,110], sh:[138,110], el:[116,104], wr:[94,108], el2:[120,104], wr2:[94,108], hip:[94,112], kn:[74,94], an:[54,114] }
  },
  // 72. Forearm Extensor Wrist Downward Stretch (opposite hand pressing back of extended hand downward!)
  st_wrist_ext: {
    mode: 'side', faceDir: 1, equip: 'floor',
    highlight: [140, 44, 15, 7], arrow: [158, 40, 150, 62],
    a: { head:[102,26], neck:[102,36], sh:[102,44], el:[128,46], wr:[154,46], el2:[124,56], wr2:[154,46], hip:[102,80], kn:[102,102], an:[102,124] },
    b: { head:[102,26], neck:[102,36], sh:[102,44], el:[128,46], wr:[150,58], el2:[122,58], wr2:[150,58], hip:[102,80], kn:[102,102], an:[102,124] }
  },
  // 73. Happy Baby Stretch (supine knees bent, shins vertical with soles facing sky, hands gripping feet!)
  st_happy_baby: {
    mode: 'side', faceDir: 'up', equip: 'mat',
    highlight: [98, 104, 18, 10], arrow: [106, 56, 106, 86],
    a: { head:[168,108], neck:[154,112], sh:[144,112], el:[128,86], wr:[106,60], hip:[94,112], kn:[104,86], an:[104,58] },
    b: { head:[168,108], neck:[154,112], sh:[144,112], el:[132,94], wr:[114,68], hip:[94,112], kn:[112,94], an:[112,66] }
  }
});
if (typeof normalizeRigidPoseBones === 'function') normalizeRigidPoseBones(POSE_TEMPLATES);

