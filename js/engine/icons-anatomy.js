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
  book: '<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/>',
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
const ZONE_META = {
  upper_chest:  { name: '上胸（鎖骨束）', side: 'front' },
  mid_chest:    { name: '中胸（胸骨束）', side: 'front' },
  lower_chest:  { name: '下胸（肋骨束）', side: 'front' },
  front_delt:   { name: '前束三角肌', side: 'front' },
  side_delt:    { name: '中束三角肌', side: 'both' },
  rear_delt:    { name: '後束三角肌 / 肩袖', side: 'back' },
  upper_traps:  { name: '上斜方肌', side: 'both' },
  mid_traps:    { name: '中斜方肌 / 菱形肌', side: 'back' },
  lower_traps:  { name: '下斜方肌', side: 'back' },
  lats:         { name: '背闊肌 / 大圓肌', side: 'back' },
  lower_back:   { name: '豎脊肌 / 下背', side: 'back' },
  biceps:       { name: '肱二頭肌 / 肱肌', side: 'front' },
  triceps_long: { name: '肱三頭肌長頭', side: 'back' },
  triceps_lat:  { name: '肱三頭肌外側頭', side: 'back' },
  forearm_flex: { name: '前臂屈肌（前側）', side: 'front' },
  forearm_ext:  { name: '前臂伸肌 / 肱橈肌', side: 'back' },
  upper_abs:    { name: '腹直肌（上中段）', side: 'front' },
  lower_abs:    { name: '腹直肌（下段）', side: 'front' },
  obliques:     { name: '腹斜肌', side: 'front' },
  glute_max:    { name: '臀大肌', side: 'back' },
  glute_med:    { name: '臀中肌 / 臀小肌', side: 'back' },
  quad_rectus:  { name: '股直肌（大腿前中）', side: 'front' },
  quad_lat:     { name: '股外側肌（大腿前外）', side: 'front' },
  quad_vmo:     { name: '股內側肌 VMO', side: 'front' },
  adductors:    { name: '大腿內收肌', side: 'front' },
  hamstrings:   { name: '膕繩肌（大腿後側）', side: 'back' },
  tibialis:     { name: '脛前肌（小腿前側）', side: 'front' },
  gastroc:      { name: '腓腸肌（小腿後上）', side: 'back' },
  soleus:       { name: '比目魚肌（小腿深層）', side: 'back' }
};

function mapMuscleNamesToZones(names) {
  const zones = new Set();
  (names || []).forEach(n => {
    const s = String(n || '');
    if (!s) return;

    // 1. Chest (Upper / Mid / Lower)
    const hasUpperChest = /上胸|鎖骨/.test(s);
    const hasLowerChest = /下胸|下束|肋部/.test(s);
    const hasMidChest = /中胸|中束|中部|內側/.test(s) && /胸/.test(s);
    if (hasUpperChest) zones.add('upper_chest');
    if (hasLowerChest) zones.add('lower_chest');
    if (hasMidChest) zones.add('mid_chest');
    if (/胸大肌|胸肌|胸背/.test(s) && !hasUpperChest && !hasLowerChest && !hasMidChest) {
      zones.add('upper_chest'); zones.add('mid_chest'); zones.add('lower_chest');
    }

    // 2. Deltoids (Front / Side / Rear)
    const hasFrontD = /前束三角|三角肌前束|前三角|肩前/.test(s);
    const hasSideD = /中束三角|三角肌中束|中三角|岡上肌/.test(s);
    const hasRearD = /後束三角|三角肌後束|後三角|肩袖|岡下肌|小圓肌|旋轉肌|肩部穩定/.test(s);
    if (hasFrontD) zones.add('front_delt');
    if (hasSideD) zones.add('side_delt');
    if (hasRearD) zones.add('rear_delt');
    if (/三角肌|肩部三角|肩帶穩定/.test(s) && !hasFrontD && !hasSideD && !hasRearD) {
      zones.add('front_delt'); zones.add('side_delt'); zones.add('rear_delt');
    }

    // 3. Trapezius (Upper / Mid / Lower)
    const hasUpperTrap = /上斜方|提肩胛/.test(s);
    const hasMidLowerTrap = /中下斜方/.test(s);
    const hasMidTrap = /中斜方|菱形|中背|上背|胸椎伸肌|肩胛穩定/.test(s);
    const hasLowerTrap = /下斜方/.test(s);
    if (hasUpperTrap) zones.add('upper_traps');
    if (hasMidLowerTrap) { zones.add('mid_traps'); zones.add('lower_traps'); }
    if (hasMidTrap) zones.add('mid_traps');
    if (hasLowerTrap) zones.add('lower_traps');
    if (/斜方肌/.test(s) && !hasUpperTrap && !hasMidLowerTrap && !hasMidTrap && !hasLowerTrap) {
      zones.add('upper_traps'); zones.add('mid_traps'); zones.add('lower_traps');
    }

    // 4. Lats & Lower Back
    if (/背闊|大圓肌|胸背/.test(s)) zones.add('lats');
    if (/豎脊|下背|多裂肌|腰方肌/.test(s)) zones.add('lower_back');

    // 5. Arms (Biceps / Triceps Long & Lat / Forearm Flex & Ext)
    if (/肱二頭|肱肌|二頭/.test(s)) zones.add('biceps');
    const hasTriLong = /長頭/.test(s) && /三頭/.test(s);
    const hasTriLat = /外側頭|內側頭/.test(s) && /三頭/.test(s);
    if (hasTriLong) zones.add('triceps_long');
    if (hasTriLat) zones.add('triceps_lat');
    if (/三頭/.test(s) && !hasTriLong && !hasTriLat) {
      zones.add('triceps_long'); zones.add('triceps_lat');
    }
    const hasFExt = /前臂伸|肱橈/.test(s);
    const hasFFlex = /前臂屈|屈腕|握力/.test(s);
    if (hasFExt) zones.add('forearm_ext');
    if (hasFFlex) zones.add('forearm_flex');
    if (/前臂/.test(s) && !hasFExt && !hasFFlex) {
      zones.add('forearm_flex'); zones.add('forearm_ext');
    }

    // 6. Core (Upper Abs / Lower Abs / Obliques) & Serratus Anterior
    const hasUpAbs = /腹直肌上段|上段與中段/.test(s);
    const hasLowAbs = /腹直肌下段|下腹/.test(s);
    if (hasUpAbs) zones.add('upper_abs');
    if (hasLowAbs) zones.add('lower_abs');
    if (/腹直肌|腹橫|核心|骨盆底/.test(s) && !hasUpAbs && !hasLowAbs) {
      zones.add('upper_abs'); zones.add('lower_abs');
    }
    if (/前鋸/.test(s)) { zones.add('obliques'); zones.add('lower_chest'); }
    if (/腹斜|腹外斜|腹內斜|腹內外斜|抗旋轉|抗側屈/.test(s)) zones.add('obliques');

    // 7. Glutes (Max / Med)
    const hasGMed = /臀中|臀小|外展|闊筋膜/.test(s);
    const hasGMax = /臀大/.test(s);
    if (hasGMed) zones.add('glute_med');
    if (hasGMax) zones.add('glute_max');
    if (/臀肌|臀部|臀腿|髖伸/.test(s) && !hasGMed && !hasGMax) {
      zones.add('glute_max'); zones.add('glute_med');
    }

    // 8. Thighs (Rectus Femoris / Vastus Lateralis / VMO / Adductors / Hamstrings)
    const hasVMO = /VMO|內側頭/.test(s) && /股四頭|VMO/.test(s);
    const hasRectus = /股直肌/.test(s);
    const hasVLat = /股外側/.test(s);
    if (hasVMO) zones.add('quad_vmo');
    if (hasRectus) zones.add('quad_rectus');
    if (hasVLat) zones.add('quad_lat');
    if (/股四頭|髖屈|髂腰|臀腿/.test(s) && !hasVMO && !hasRectus && !hasVLat) {
      zones.add('quad_rectus'); zones.add('quad_lat'); zones.add('quad_vmo');
    }
    if (/內收/.test(s)) zones.add('adductors');
    if (/腿後側|膕繩|股二頭|半腱|半膜|髖伸/.test(s)) zones.add('hamstrings');

    // 9. Calves (Tibialis Anterior / Gastrocnemius / Soleus)
    const hasTib = /脛前/.test(s);
    const hasGas = /腓腸/.test(s);
    const hasSol = /比目魚/.test(s);
    if (hasTib) zones.add('tibialis');
    if (hasGas) zones.add('gastroc');
    if (hasSol) zones.add('soleus');
    if (/小腿|足底|踝|阿基里斯/.test(s) && !hasTib && !hasGas && !hasSol) {
      zones.add('gastroc'); zones.add('soleus');
    }
  });
  return Array.from(zones);
}

// High-Detail 29-Zone Precision Anatomical Body Map (with complete head, hands & feet)
let __flAnatUid = 0;
function renderAnatomicalBodyMap(primaryZones = [], secondaryZones = [], focusedZone = null, compact = false, zoneColors = null) {
  const uid = 'anat' + (++__flAnatUid);
  const pSet = new Set(primaryZones);
  const sSet = new Set(secondaryZones);

  function zStyle(id) {
    const isFocus = focusedZone && focusedZone === id;
    if (zoneColors && zoneColors[id]) {
      const zc = zoneColors[id];
      return `fill="${zc.fill}" stroke="${isFocus ? '#ffffff' : (zc.stroke || 'rgba(15,23,42,0.5)')}" stroke-width="${isFocus ? '1.5' : '0.65'}" opacity="${isFocus ? '1' : (zc.opacity || '0.94')}" ${isFocus ? `filter="url(#${uid}-glow)"` : ''} class="muscle-zone cursor-pointer transition-opacity"`;
    }
    const isP = pSet.has(id);
    const isS = !isP && sSet.has(id);
    if (isFocus) return `fill="url(#${uid}-focus)" stroke="#ffffff" stroke-width="1.4" opacity="1" filter="url(#${uid}-glow)" class="muscle-zone cursor-pointer"`;
    if (isP) return `fill="url(#${uid}-prim)" stroke="#ff8fa3" stroke-width="0.55" opacity="0.98" filter="url(#${uid}-glow)" class="muscle-zone cursor-pointer"`;
    if (isS) return `fill="url(#${uid}-sec)" stroke="#fcd34d" stroke-width="0.5" opacity="0.9" class="muscle-zone cursor-pointer"`;
    return `fill="url(#${uid}-idle)" stroke="rgba(148,163,184,0.34)" stroke-width="0.5" opacity="0.72" class="muscle-zone cursor-pointer hover:opacity-95"`;
  }

  const hClass = compact ? 'h-56 sm:h-64' : 'h-64 sm:h-80';

  // Full anatomical human silhouette (cx = 105) WITH sculpted head, ears, wrists, hands (thumb+fingers), ankles & feet
  const bodySilhouette = `
    M 105,22
    C 113,22 118,28 118,36 C 119.8,37 120.2,41 118.2,43 C 117.2,48 114,52 111,54 L 111,61
    C 120,63 130,66 138,71 C 145,76 149,85 150,97
    C 152,110 156,125 161,141 L 163,147
    C 167,151 171,158 171,164 C 171,167 169.5,168 168,166 L 165.5,160
    C 166,165 166.5,171 165,174 C 163.5,175.5 161.5,174 161,170 L 159.5,163
    C 159,167 158,171 156.5,171 C 155,171 154.5,167 155,162 L 154,154
    C 151.5,156 149,157 148.5,155 C 148,153 150,150 153,147 L 151,141
    C 146,127 142,114 139,100 L 136,94
    C 134,110 131,126 129,141 C 133,154 136,170 134,190
    C 133,205 130,219 128,232 C 131,247 132,265 129,282
    C 127.5,292 126.5,301 127.5,307 C 133,310 138,314 139,318
    C 139.5,321 135,323 128,323 C 120,323 115,320 114,315
    C 113.5,310 115,303 114.5,294 C 112.5,277 110.5,260 112,243
    C 111.5,230 110,213 108,194 C 107,183 106,177 105,176
    C 104,177 103,183 102,194 C 100,213 98.5,230 98,243
    C 99.5,260 97.5,277 95.5,294 C 95,303 96.5,310 96,315
    C 95,320 90,323 82,323 C 75,323 70.5,321 71,318
    C 72,314 77,310 82.5,307 C 83.5,301 82.5,292 81,282
    C 78,265 79,247 82,232 C 80,219 77,205 76,190
    C 74,170 77,154 81,141 C 79,126 76,110 74,94 L 71,100
    C 68,114 64,127 59,141 L 57,147
    C 60,150 62,153 61.5,155 C 61,157 58.5,156 56,154 L 55,162
    C 55.5,167 55,171 53.5,171 C 52,171 51,167 50.5,163 L 49,170
    C 48.5,174 46.5,175.5 45,174 C 43.5,171 44,165 44.5,160 L 42,166
    C 40.5,168 39,167 39,164 C 39,158 43,151 47,147 L 49,141
    C 54,125 58,110 60,97 C 61,85 65,76 72,71
    C 80,66 90,63 99,61 L 99,54
    C 96,52 92.8,48 91.8,43 C 89.8,41 90.2,37 92,36 C 92,28 97,22 105,22 Z`;

  return `
    <svg viewBox="0 0 420 334" class="w-full ${hClass} mx-auto select-none" role="img" aria-label="29 區精準前後視圖解剖肌肉分布圖">
      <defs>
        <linearGradient id="${uid}-body" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#94a3b8" stop-opacity="0.24" />
          <stop offset="50%" stop-color="#64748b" stop-opacity="0.17" />
          <stop offset="100%" stop-color="#475569" stop-opacity="0.26" />
        </linearGradient>
        <linearGradient id="${uid}-idle" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#94a3b8" stop-opacity="0.38" />
          <stop offset="100%" stop-color="#64748b" stop-opacity="0.26" />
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
          <feDropShadow dx="0" dy="0" stdDeviation="2.0" flood-color="#f43f5e" flood-opacity="0.45" />
        </filter>
      </defs>

      <!-- Lab Stage Headers -->
      <g>
        <rect x="68" y="3" width="74" height="16" rx="8" fill="var(--secondary)" opacity="0.88" />
        <text x="105" y="14" text-anchor="middle" fill="var(--muted-foreground)" font-size="9.5" font-weight="700" letter-spacing="0.04em">正面 FRONT</text>
        <rect x="278" y="3" width="74" height="16" rx="8" fill="var(--secondary)" opacity="0.88" />
        <text x="315" y="14" text-anchor="middle" fill="var(--muted-foreground)" font-size="9.5" font-weight="700" letter-spacing="0.04em">背面 BACK</text>
      </g>

      <!-- ================= FRONT BODY (cx = 105) ================= -->
      <g>
        <!-- Complete Athletic Silhouette (Head, Ears, Hands, Feet) -->
        <path d="${bodySilhouette}" fill="url(#${uid}-body)" stroke="var(--muted-foreground)" stroke-opacity="0.38" stroke-width="1" stroke-linejoin="round" />
        <!-- Subtle Anatomical Landmarks: Clavicle, Knee Patella, Foot Arch -->
        <path d="M 83,70 Q 94,72 105,70 Q 116,72 127,70" fill="none" stroke="var(--muted-foreground)" stroke-opacity="0.25" stroke-width="0.9" stroke-linecap="round" />
        <path d="M 86,232 Q 91,237 96,232 M 114,232 Q 119,237 124,232" fill="none" stroke="var(--muted-foreground)" stroke-opacity="0.28" stroke-width="0.9" stroke-linecap="round" />
        <path d="M 78,317 Q 85,313 92,316 M 118,316 Q 125,313 132,317" fill="none" stroke="var(--muted-foreground)" stroke-opacity="0.24" stroke-width="0.8" stroke-linecap="round" />

        <!-- Upper Traps (Front Neck-to-Shoulder) -->
        <path data-zone="upper_traps" d="M 79,69 Q 90,64 99,59 L 100,67 Q 90,70 79,71 Z" ${zStyle('upper_traps')}><title>上斜方肌</title></path>
        <path data-zone="upper_traps" d="M 131,69 Q 120,64 111,59 L 110,67 Q 120,70 131,71 Z" ${zStyle('upper_traps')}><title>上斜方肌</title></path>

        <!-- Lateral & Anterior Deltoids -->
        <path data-zone="side_delt" d="M 72,72 C 64,76 62,86 64,95 C 67,93 70,87 72,79 Z" ${zStyle('side_delt')}><title>中束三角肌</title></path>
        <path data-zone="side_delt" d="M 138,72 C 146,76 148,86 146,95 C 143,93 140,87 138,79 Z" ${zStyle('side_delt')}><title>中束三角肌</title></path>
        <path data-zone="front_delt" d="M 73,71 C 79,71 81,78 79,88 C 75,91 70,92 66,89 C 66,82 68,75 73,71 Z" ${zStyle('front_delt')}><title>前束三角肌</title></path>
        <path data-zone="front_delt" d="M 137,71 C 131,71 129,78 131,88 C 135,91 140,92 144,89 C 144,82 142,75 137,71 Z" ${zStyle('front_delt')}><title>前束三角肌</title></path>

        <!-- 3-Part Sculpted Pectorals: Upper (Clavicular), Mid (Sternal), Lower (Costal) -->
        <path data-zone="upper_chest" d="M 81,72 C 89,70 98,72 104,75 L 104,82 C 96,81 86,81 80,82 C 79,78 79,74 81,72 Z" ${zStyle('upper_chest')}><title>上胸（鎖骨束）</title></path>
        <path data-zone="upper_chest" d="M 129,72 C 121,70 112,72 106,75 L 106,82 C 114,81 124,81 130,82 C 131,78 131,74 129,72 Z" ${zStyle('upper_chest')}><title>上胸（鎖骨束）</title></path>
        <path data-zone="mid_chest" d="M 80,83 C 88,82 97,82 104,83 L 104,92 C 95,92 85,91 79,89 C 79,87 79,85 80,83 Z" ${zStyle('mid_chest')}><title>中胸（胸骨束）</title></path>
        <path data-zone="mid_chest" d="M 130,83 C 122,82 113,82 106,83 L 106,92 C 115,92 125,91 131,89 C 131,87 131,85 130,83 Z" ${zStyle('mid_chest')}><title>中胸（胸骨束）</title></path>
        <path data-zone="lower_chest" d="M 79,90 C 86,92 96,93 104,93 L 104,100 C 94,101 83,98 79,92 Z" ${zStyle('lower_chest')}><title>下胸（肋骨束）</title></path>
        <path data-zone="lower_chest" d="M 131,90 C 124,92 114,93 106,93 L 106,100 C 116,101 127,98 131,92 Z" ${zStyle('lower_chest')}><title>下胸（肋骨束）</title></path>

        <!-- Biceps -->
        <path data-zone="biceps" d="M 65,93 C 70,92 74,97 73,106 C 72,115 67,122 62,122 C 59,116 60,102 65,93 Z" ${zStyle('biceps')}><title>肱二頭肌 / 肱肌</title></path>
        <path data-zone="biceps" d="M 145,93 C 140,92 136,97 137,106 C 138,115 143,122 148,122 C 151,116 150,102 145,93 Z" ${zStyle('biceps')}><title>肱二頭肌 / 肱肌</title></path>

        <!-- Forearm Flexors (Front) -->
        <path data-zone="forearm_flex" d="M 60,123 C 65,122 67,126 65,135 C 62,142 59,147 55,147 C 53,143 54,134 57,127 Z" ${zStyle('forearm_flex')}><title>前臂屈肌（前側）</title></path>
        <path data-zone="forearm_flex" d="M 150,123 C 145,122 143,126 145,135 C 148,142 151,147 155,147 C 157,143 156,134 153,127 Z" ${zStyle('forearm_flex')}><title>前臂屈肌（前側）</title></path>

        <!-- Upper/Mid Abs (4-pack upper/mid) & Lower Abs -->
        <path data-zone="upper_abs" d="M 94,104 C 98,103 102,103 104,104 L 104,115 C 101,116 97,116 94,114 Z" ${zStyle('upper_abs')}><title>腹直肌（上中段）</title></path>
        <path data-zone="upper_abs" d="M 116,104 C 112,103 108,103 106,104 L 106,115 C 109,116 113,116 116,114 Z" ${zStyle('upper_abs')}><title>腹直肌（上中段）</title></path>
        <path data-zone="upper_abs" d="M 94,118 C 98,117 102,117 104,118 L 104,129 C 101,130 97,130 95,128 Z" ${zStyle('upper_abs')}><title>腹直肌（上中段）</title></path>
        <path data-zone="upper_abs" d="M 116,118 C 112,117 108,117 106,118 L 106,129 C 109,130 113,130 115,128 Z" ${zStyle('upper_abs')}><title>腹直肌（上中段）</title></path>
        <path data-zone="lower_abs" d="M 95,132 C 98,131 102,131 104,132 L 104,144 C 101,145 98,144 96,141 Z" ${zStyle('lower_abs')}><title>腹直肌（下段）</title></path>
        <path data-zone="lower_abs" d="M 115,132 C 112,131 108,131 106,132 L 106,144 C 109,145 112,144 114,141 Z" ${zStyle('lower_abs')}><title>腹直肌（下段）</title></path>
        <path data-zone="lower_abs" d="M 97,146 L 113,146 L 109,161 Q 105,165 101,161 Z" ${zStyle('lower_abs')}><title>腹直肌（下段）</title></path>

        <!-- Obliques -->
        <path data-zone="obliques" d="M 80,101 C 85,102 90,105 92,109 L 93,145 C 88,148 84,145 83,138 C 82,125 80,113 80,101 Z" ${zStyle('obliques')}><title>腹斜肌</title></path>
        <path data-zone="obliques" d="M 130,101 C 125,102 120,105 118,109 L 117,145 C 122,148 126,145 127,138 C 128,125 130,113 130,101 Z" ${zStyle('obliques')}><title>腹斜肌</title></path>

        <!-- Thighs Front: Adductors + 3-Head Quads (Vastus Lateralis, Rectus Femoris, VMO) -->
        <path data-zone="adductors" d="M 96,166 L 103,169 C 103,184 101,197 98,207 C 95,199 95,184 96,166 Z" ${zStyle('adductors')}><title>大腿內收肌</title></path>
        <path data-zone="adductors" d="M 114,166 L 107,169 C 107,184 109,197 112,207 C 115,199 115,184 114,166 Z" ${zStyle('adductors')}><title>大腿內收肌</title></path>

        <path data-zone="quad_lat" d="M 82,162 C 76,178 77,201 83,221 L 87,221 C 84,202 84,181 87,164 Z" ${zStyle('quad_lat')}><title>股外側肌（大腿前外）</title></path>
        <path data-zone="quad_lat" d="M 128,162 C 134,178 133,201 127,221 L 123,221 C 126,202 126,181 123,164 Z" ${zStyle('quad_lat')}><title>股外側肌（大腿前外）</title></path>

        <path data-zone="quad_rectus" d="M 88,163 C 91,162 94,164 95,169 L 94,218 C 91,222 88,221 88,216 C 86,198 86,179 88,163 Z" ${zStyle('quad_rectus')}><title>股直肌（大腿前中）</title></path>
        <path data-zone="quad_rectus" d="M 122,163 C 119,162 116,164 115,169 L 116,218 C 119,222 122,221 122,216 C 124,198 124,179 122,163 Z" ${zStyle('quad_rectus')}><title>股直肌（大腿前中）</title></path>

        <path data-zone="quad_vmo" d="M 95,204 C 98,207 99,216 97,225 C 94,227 91,225 91,220 C 93,215 94,209 95,204 Z" ${zStyle('quad_vmo')}><title>股內側肌 VMO</title></path>
        <path data-zone="quad_vmo" d="M 115,204 C 112,207 111,216 113,225 C 116,227 119,225 119,220 C 117,215 116,209 115,204 Z" ${zStyle('quad_vmo')}><title>股內側肌 VMO</title></path>

        <!-- Tibialis Anterior (Front Shin) -->
        <path data-zone="tibialis" d="M 85,242 C 81,257 82,276 86,294 L 92,294 C 94,276 94,257 91,242 Z" ${zStyle('tibialis')}><title>脛前肌（小腿前側）</title></path>
        <path data-zone="tibialis" d="M 125,242 C 129,257 128,276 124,294 L 118,294 C 116,276 116,257 119,242 Z" ${zStyle('tibialis')}><title>脛前肌（小腿前側）</title></path>
      </g>

      <!-- Lab Center Divider -->
      <line x1="210" y1="24" x2="210" y2="322" stroke="var(--border)" stroke-width="1" stroke-dasharray="3 4" opacity="0.65" />

      <!-- ================= BACK BODY (cx = 315, translated +210) ================= -->
      <g transform="translate(210, 0)">
        <!-- Complete Athletic Silhouette -->
        <path d="${bodySilhouette}" fill="url(#${uid}-body)" stroke="var(--muted-foreground)" stroke-opacity="0.38" stroke-width="1" stroke-linejoin="round" />
        <!-- Subtle Spine & Achilles Landmarks -->
        <line x1="105" y1="62" x2="105" y2="152" stroke="var(--muted-foreground)" stroke-opacity="0.2" stroke-width="0.9" stroke-dasharray="2 2" />
        <path d="M 89,296 L 88,312 M 121,296 L 122,312" stroke="var(--muted-foreground)" stroke-opacity="0.28" stroke-width="1.1" stroke-linecap="round" />

        <!-- 3-Part Sculpted Trapezius: Upper, Mid/Rhomboids, Lower -->
        <path data-zone="upper_traps" d="M 97,58 L 113,58 C 121,64 130,68 134,73 L 119,78 L 105,75 L 91,78 L 76,73 C 80,68 89,64 97,58 Z" ${zStyle('upper_traps')}><title>上斜方肌</title></path>
        <path data-zone="mid_traps" d="M 90,79 L 105,76 L 120,79 L 123,93 L 105,97 L 87,93 Z" ${zStyle('mid_traps')}><title>中斜方肌 / 菱形肌</title></path>
        <path data-zone="lower_traps" d="M 88,95 L 105,98 L 122,95 L 115,116 L 105,124 L 95,116 Z" ${zStyle('lower_traps')}><title>下斜方肌</title></path>

        <!-- Lateral & Rear Deltoids -->
        <path data-zone="side_delt" d="M 72,72 C 64,76 62,86 64,95 C 67,93 69,87 71,79 Z" ${zStyle('side_delt')}><title>中束三角肌</title></path>
        <path data-zone="side_delt" d="M 138,72 C 146,76 148,86 146,95 C 143,93 141,87 139,79 Z" ${zStyle('side_delt')}><title>中束三角肌</title></path>
        <path data-zone="rear_delt" d="M 73,73 C 80,74 84,81 82,90 C 77,93 70,93 66,89 C 67,82 69,76 73,73 Z" ${zStyle('rear_delt')}><title>後束三角肌 / 肩袖</title></path>
        <path data-zone="rear_delt" d="M 137,73 C 130,74 126,81 128,90 C 133,93 140,93 144,89 C 143,82 141,76 137,73 Z" ${zStyle('rear_delt')}><title>後束三角肌 / 肩袖</title></path>

        <!-- Broad V-Taper Latissimus Dorsi Wings -->
        <path data-zone="lats" d="M 78,92 C 82,91 85,93 86,97 C 87,111 90,122 95,134 L 91,142 C 83,133 78,115 78,92 Z" ${zStyle('lats')}><title>背闊肌 / 大圓肌</title></path>
        <path data-zone="lats" d="M 132,92 C 128,91 125,93 124,97 C 123,111 120,122 115,134 L 119,142 C 127,133 132,115 132,92 Z" ${zStyle('lats')}><title>背闊肌 / 大圓肌</title></path>

        <!-- Lower Back (Erector Spinae) -->
        <path data-zone="lower_back" d="M 94,125 L 104,127 L 104,152 L 91,149 C 92,140 93,132 94,125 Z" ${zStyle('lower_back')}><title>豎脊肌 / 下背</title></path>
        <path data-zone="lower_back" d="M 116,125 L 106,127 L 106,152 L 119,149 C 118,140 117,132 116,125 Z" ${zStyle('lower_back')}><title>豎脊肌 / 下背</title></path>

        <!-- 2-Head Triceps (Lateral Head Outer + Long Head Inner) -->
        <path data-zone="triceps_lat" d="M 64,95 C 67,94 69,98 68,108 C 67,115 64,121 61,121 C 59,114 60,102 64,95 Z" ${zStyle('triceps_lat')}><title>肱三頭肌外側頭</title></path>
        <path data-zone="triceps_lat" d="M 146,95 C 143,94 141,98 142,108 C 143,115 146,121 149,121 C 151,114 150,102 146,95 Z" ${zStyle('triceps_lat')}><title>肱三頭肌外側頭</title></path>
        <path data-zone="triceps_long" d="M 69,95 C 73,96 75,102 74,111 C 73,118 69,122 65,121 C 68,114 69,104 69,95 Z" ${zStyle('triceps_long')}><title>肱三頭肌長頭</title></path>
        <path data-zone="triceps_long" d="M 141,95 C 137,96 135,102 136,111 C 137,118 141,122 145,121 C 142,114 141,104 141,95 Z" ${zStyle('triceps_long')}><title>肱三頭肌長頭</title></path>

        <!-- Forearm Extensors / Brachioradialis (Back) -->
        <path data-zone="forearm_ext" d="M 60,123 C 65,122 67,127 65,136 C 62,143 59,147 55,147 C 53,143 54,134 57,127 Z" ${zStyle('forearm_ext')}><title>前臂伸肌 / 肱橈肌</title></path>
        <path data-zone="forearm_ext" d="M 150,123 C 145,122 143,127 145,136 C 148,143 151,147 155,147 C 157,143 156,134 153,127 Z" ${zStyle('forearm_ext')}><title>前臂伸肌 / 肱橈肌</title></path>

        <!-- 2-Part Glutes: Glute Medius (Upper Outer) & Glute Maximus (Main) -->
        <path data-zone="glute_med" d="M 85,151 C 90,149 95,150 98,153 C 92,156 86,161 81,166 C 80,159 82,154 85,151 Z" ${zStyle('glute_med')}><title>臀中肌 / 臀小肌</title></path>
        <path data-zone="glute_med" d="M 125,151 C 120,149 115,150 112,153 C 118,156 124,161 129,166 C 130,159 128,154 125,151 Z" ${zStyle('glute_med')}><title>臀中肌 / 臀小肌</title></path>
        <path data-zone="glute_max" d="M 99,154 C 101,155 103,156 104,158 L 104,183 C 94,187 83,182 81,170 C 84,162 91,156 99,154 Z" ${zStyle('glute_max')}><title>臀大肌</title></path>
        <path data-zone="glute_max" d="M 111,154 C 109,155 107,156 106,158 L 106,183 C 116,187 127,182 129,170 C 126,162 119,156 111,154 Z" ${zStyle('glute_max')}><title>臀大肌</title></path>

        <!-- Hamstrings -->
        <path data-zone="hamstrings" d="M 82,184 C 89,187 96,187 102,185 L 100,225 C 94,227 87,226 84,220 C 81,208 81,196 82,184 Z" ${zStyle('hamstrings')}><title>膕繩肌（大腿後側）</title></path>
        <path data-zone="hamstrings" d="M 128,184 C 121,187 114,187 108,185 L 110,225 C 116,227 123,226 126,220 C 129,208 129,196 128,184 Z" ${zStyle('hamstrings')}><title>膕繩肌（大腿後側）</title></path>

        <!-- 2-Part Posterior Calves: Gastrocnemius (Upper Twin Heads) & Soleus (Lower Deep) -->
        <path data-zone="gastroc" d="M 84,240 C 88,236 94,236 97,241 C 100,250 99,263 94,271 Q 90,267 86,271 C 82,262 81,250 84,240 Z" ${zStyle('gastroc')}><title>腓腸肌（小腿後上）</title></path>
        <path data-zone="gastroc" d="M 126,240 C 122,236 116,236 113,241 C 110,250 111,263 116,271 Q 120,267 124,271 C 128,262 129,250 126,240 Z" ${zStyle('gastroc')}><title>腓腸肌（小腿後上）</title></path>
        <path data-zone="soleus" d="M 85,272 Q 90,269 95,272 L 93,294 L 87,294 Z" ${zStyle('soleus')}><title>比目魚肌（小腿深層）</title></path>
        <path data-zone="soleus" d="M 125,272 Q 120,269 115,272 L 117,294 L 123,294 Z" ${zStyle('soleus')}><title>比目魚肌（小腿深層）</title></path>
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
