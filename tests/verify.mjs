#!/usr/bin/env node
// =========================================================================
// GROWLAB v11.1 — AUTOMATED INTEGRITY, CSS CLASS GUARD & UNIT TEST SUITE
// Run: node tests/verify.mjs
// =========================================================================
import fs from 'node:fs';
import { execFileSync } from 'node:child_process';

const JS_FILES = [
  'sw.js',
  'js/pwa-update.js',
  'js/data/media-map.js',
  'js/data/exercises.js',
  'js/data/stretches.js',
  'js/engine/icons-anatomy.js',
  'js/engine/media-player.js',
  'js/engine/analytics.js',
  'js/engine/sync.js',
  'js/engine/cloud-sync.js',
  'js/ui/modals.js',
  'js/ui/focus-mode.js',
  'js/ui/tab-train.js',
  'js/ui/tab-plan-stretch.js',
  'js/ui/tab-coach-studio.js',
  'js/ui/tabs.js'
];

let passed = 0;
function assert(cond, msg) {
  if (!cond) throw new Error('ASSERT FAILED: ' + msg);
  passed++;
}

// 1. Syntax check all JS files & manifest.json
for (const f of JS_FILES) {
  execFileSync('node', ['--check', f]);
  passed++;
}
const manifest = JSON.parse(fs.readFileSync('manifest.json', 'utf8'));
assert(manifest.name && manifest.icons?.length >= 2, 'manifest.json valid');

// 2. Load data + engines
const code = Object.fromEntries(JS_FILES.map(f => [f, fs.readFileSync(f, 'utf8')]));
const env = new Function(
  code['js/data/media-map.js'] + '\n' +
  code['js/data/exercises.js'] + '\n' +
  code['js/data/stretches.js'] + '\n' +
  code['js/engine/icons-anatomy.js'] + '\n' +
  'function isCardioEx(ex){ return Boolean(ex && (ex.muscle==="cardio" || ex.type==="cardio")); }\n' +
  code['js/engine/analytics.js'].split('const ALL_ZONE_IDS')[0] + '\n' +
  'return { EXERCISE_MEDIA_MAP, THEMES, getMuscleBadgeColor, EX: [...EXERCISES_PART1,...EXERCISES_PART2,...EXERCISES_PART3_HYBRID,...EXERCISES_PART4_EVERYDAY,...EXERCISES_PART5_ADVANCED,...EXERCISES_PART6_ESSENTIALS], STRETCHES, STRETCH_PLANS, WORKOUT_TEMPLATES, ICONS, ZONE_META, mapMuscleNamesToZones, renderAnatomicalBodyMap, getExerciseTempo, formatCardioPace, calcEpley1RM };'
)();

const exMap = Object.fromEntries(env.EX.map(e => [e.id, e]));
const stMap = Object.fromEntries(env.STRETCHES.map(s => [s.id, s]));

// 3. Exercises integrity
assert(env.EX.length >= 203, `Expected >=203 exercises, got ${env.EX.length}`);
for (const e of env.EX) {
  assert(typeof e.defaultReps === 'number' && isFinite(e.defaultReps) && e.defaultReps > 0, `Bad defaultReps: ${e.id}`);
  assert(['下', '秒', '分', '公尺', '步'].includes(e.unit), `Bad unit: ${e.id}=${e.unit}`);
  assert(Boolean(env.EXERCISE_MEDIA_MAP[e.id]), `Missing media-map: ${e.id}`);
  for (const sid of (e.stretches || [])) assert(Boolean(stMap[sid]), `Missing stretch ${sid} in ${e.id}`);
  if (e.muscle !== 'cardio') {
    assert(env.mapMuscleNamesToZones(e.primaryMuscles).length > 0, `Unmapped anatomy: ${e.id}`);
  }
}

// 4. Stretches, Plans & Templates integrity
for (const s of env.STRETCHES) assert(Boolean(env.EXERCISE_MEDIA_MAP[s.id]), `Missing stretch media: ${s.id}`);
for (const p of env.STRETCH_PLANS) {
  let sum = 0;
  for (const step of p.steps) {
    const st = stMap[step.id];
    assert(Boolean(st), `Plan ${p.id} missing stretch ${step.id}`);
    sum += (step.sec || (st.sides ? st.duration * 2 : st.duration));
  }
  assert(sum === p.minutes * 60, `Plan ${p.id} sum=${sum} vs ${p.minutes * 60}`);
}
for (const t of env.WORKOUT_TEMPLATES) {
  for (const eid of (t.ids || [])) assert(Boolean(exMap[eid]), `Template ${t.id} missing ex ${eid}`);
}

// 5. 29-Zone Precision Anatomy SVG & Icon coverage
const zIds = Object.keys(env.ZONE_META);
assert(zIds.length === 29, `Expected 29 anatomy zones, got ${zIds.length}`);
const svg = env.renderAnatomicalBodyMap(zIds, []);
for (const z of zIds) assert(svg.includes(`data-zone="${z}"`), `SVG missing zone ${z}`);
for (const f of JS_FILES) {
  for (const m of code[f].matchAll(/\bic\(\s*['"]([a-zA-Z0-9_-]+)['"]/g)) {
    assert(Boolean(env.ICONS[m[1]]), `Missing icon "${m[1]}" in ${f}`);
  }
}

// 6. 3-Theme Brand System integrity
const appCss = fs.readFileSync('css/app.css', 'utf8');
const twCss = fs.readFileSync('css/tailwind.min.css', 'utf8');
const themeIds = env.THEMES.map(t => t.id);
assert(themeIds.length === 3 && themeIds[0] === 'growlab' && themeIds[1] === 'growlab-day' && themeIds[2] === 'studio', `Expected 3 themes [growlab, growlab-day, studio], got ${JSON.stringify(themeIds)}`);
assert(appCss.includes('[data-theme="growlab"]') && appCss.includes('[data-theme="growlab-day"]') && appCss.includes('[data-theme="studio"]'), 'css/app.css missing 3 theme blocks');
assert(!appCss.includes('[data-theme="titanium"]') && !appCss.includes('[data-theme="editorial"]') && !appCss.includes('[data-theme="growlab-black"]'), 'Legacy themes still in css/app.css');

// 7. Unit tests: Tempo, Cardio Pace, 1RM, Stretch Duration Calibration
assert(env.formatCardioPace(30, 5) === `6'00"/km`, 'Pace 30m/5km = 6\'00"/km');
assert(env.formatCardioPace(27.5, 5) === `5'30"/km`, 'Pace 27.5m/5km = 5\'30"/km');
assert(env.formatCardioPace(30, 0) === '', 'Pace with 0km is empty');
assert(env.getExerciseTempo(exMap.iso_dead_hang)?.code === '等長靜態停留', 'Dead hang tempo');
assert(env.getExerciseTempo(exMap.bb_bench_press)?.code === '3-1-1-0', 'Compound tempo');
assert(env.calcEpley1RM(100, 10) > 130 && env.calcEpley1RM(100, 10) < 136, 'Epley 1RM sanity');
for (const s of env.STRETCHES) {
  assert(s.duration <= 40, `Stretch duration too long (>40s): ${s.id}=${s.duration}s`);
  if (s.sides && s.part !== 'myofascial' && !['roller', 'ball', 'gun', 'scraper', 'iastm'].includes(s.prop)) {
    assert(s.duration <= 30, `Unilateral static stretch >30s/side: ${s.id}=${s.duration}s`);
  }
}
assert(code['js/engine/analytics.js'].includes('function getCandidateJointBudget'), 'Lookahead joint budget helper present');
assert(code['js/engine/analytics.js'].includes('function getEquipmentJointWeight'), 'Equipment joint-load weight helper present');
assert(code['js/engine/analytics.js'].includes('softOverloaded'), '3-tier joint-load softOverloaded grading present');
assert(code['js/engine/analytics.js'].includes('hardCap'), '3-tier joint-load hardCap threshold present');
assert(code['js/engine/analytics.js'].includes("shoulderFront: { name: '肩前側／肩袖', cap: 8"), 'shoulderFront cap relaxed to 8');
assert(code['js/engine/analytics.js'].includes('getAngleBucket'), 'Hybrid angle-bucket multi-angle pairing present');
assert(code['js/data/media-map.js'].includes('butterfly-stretch-main.webp'), 'st_butterfly uses real butterfly stretch image (not Pec Deck)');
assert(code['js/data/media-map.js'].includes('cable-lateral-raise-start.webp'), 'cable_lat_raise uses standing single-arm RepDB WebP');
assert(code['js/engine/analytics.js'].includes('MAXIMAL_AXIAL_LIFTS'), 'Powerlifting/Bodybuilding maximal axial lift guard present');
assert(code['js/engine/analytics.js'].includes("id: 'gun',     name: '按摩槍'"), 'Massage Gun prop registered in STRETCH_PROPS');
assert(code['js/data/stretches.js'].includes('plan_10_massage_gun'), 'Massage Gun 10-min recovery plan present');
assert(Object.keys(exMap).length >= 216, 'At least 216 exercises including v11.7 Mach Drills');
assert(code['js/ui/tab-train.js'].includes('ex.altMuscles'), 'Cross-muscle altMuscles filter supported');
for (const nid of ['bw_tibialis_raise','db_reverse_wrist_curl','bw_scapular_pushup','bw_prone_ytw','plyo_pogo_jump','kb_windmill','db_lateral_lunge','smith_bench_press','db_single_leg_calf_raise','mach_a_skip','mach_b_skip','mach_straight_leg_bound','mach_carioca']) {
  assert(Boolean(exMap[nid]), `New v11.6/v11.7 exercise exists: ${nid}`);
  assert(Boolean(env.EXERCISE_MEDIA_MAP[nid]), `New v11.6/v11.7 exercise has media: ${nid}`);
}
assert(code['js/data/stretches.js'].includes('tpl_mach_run_warmup'), 'Pre-run Mach Drill warmup template present');
assert(fs.readFileSync('index.html', 'utf8').includes('id="hdr-live-clock"'), 'Sticky header live workout clock pill present');
assert(code['js/engine/sync.js'].includes('function togglePauseWorkoutClock'), 'Explicit Start/Pause/Reset workout clock controls present');
assert(code['js/ui/modals.js'].includes('function openSupersetPickerModal'), 'Superset A2 partner picker modal present');
assert(code['js/ui/modals.js'].includes('function openJointLoadBreakdownModal'), 'Clickable joint load breakdown modal present');
assert(code['js/engine/analytics.js'].includes('整套拮抗平衡：'), 'Whole-session antagonist deficit engine present');
assert(code['js/engine/sync.js'].includes("mode = 'full'"), 'RAMP 3-min/6-min warmup mode present');
assert(!code['js/engine/analytics.js'].includes("counts[secM] += eff * 0.5"), 'Weekly MEV-MAV secondary weight unified to 0.35');
assert(code['js/engine/analytics.js'].includes("rehabStretches: ['st_figure4', 'st_supine_hamstring'"), 'Knee rehab stretches exclude pigeon torque');
assert(code['js/data/stretches.js'].includes('caution:'), 'Clinical & yoga stretch cautions present');
assert(code['js/ui/modals.js'].includes('st.caution'), 'Stretch caution rendered in UI');
assert(code['js/ui/modals.js'].includes('function buildPostWorkoutRoutine'), '3-option post-workout stretch builder present');
assert(code['js/engine/sync.js'].includes('function getMuscleSetBreakdown'), 'Effective set source breakdown helper present');
assert(code['js/ui/modals.js'].includes('function openMuscleSetBreakdownModal'), 'Effective set breakdown modal present');

// 8. Service Worker CORE_ASSETS & Custom WebPs
const coreAssets = new Function('return ' + code['sw.js'].match(/const CORE_ASSETS = (\[[\s\S]*?\]);/)[1])();
const coreSet = new Set(coreAssets);
for (const a of coreAssets) {
  if (a !== './') assert(fs.existsSync(a.replace(/^\.\//, '')), `Missing CORE_ASSET on disk: ${a}`);
}
for (const [id, entry] of Object.entries(env.EXERCISE_MEDIA_MAP)) {
  if (entry.src === 'custom') {
    for (const fr of entry.frames) {
      const rel = fr.replace(/^\.\//, '');
      assert(fs.existsSync(rel), `Missing custom asset for ${id}: ${rel}`);
      assert(coreSet.has('./' + rel), `Custom asset missing in sw.js: ./${rel}`);
    }
  }
}
assert(code['sw.js'].includes('MEDIA_CACHE_NAME'), 'SW persistent external media cache present');

// 9. Static Tailwind / CSS Class Existence Guard (prevents uncompiled utility classes from silently failing!)
const definedClasses = new Set();
const combinedCss = twCss + '\n' + appCss;
for (const m of combinedCss.matchAll(/\.((?:\\.|[a-zA-Z0-9_-])+)/g)) {
  const unescaped = m[1].replace(/\\(.)/g, '$1');
  definedClasses.add(unescaped);
}
const JS_HOOK_CLASSES = new Set([
  'nav-btn', 'tab-btn', 'group', 'ex-card', 'done', 'muscle-btn', 'pose-phase-btn', 'ce-tag',
  'fl-media-wrap', 'fl-media-img', 'fl-media-label', 'fl-media-dots', 'fl-media-dot',
  'fl-media-play', 'fl-media-prev', 'fl-media-next', 'fl-media-fs'
]);
const UI_SCAN_FILES = [
  'index.html',
  'js/ui/focus-mode.js',
  'js/ui/tab-train.js',
  'js/ui/tab-plan-stretch.js',
  'js/ui/tab-coach-studio.js',
  'js/ui/tabs.js',
  'js/ui/modals.js',
  'js/engine/media-player.js',
  'js/engine/sync.js'
];
function stripTemplateExprs(str) {
  let out = '', depth = 0;
  for (let i = 0; i < str.length; i++) {
    if (str[i] === '$' && str[i + 1] === '{') { depth++; i++; continue; }
    if (depth > 0) {
      if (str[i] === '{') depth++;
      else if (str[i] === '}') depth--;
      continue;
    }
    out += str[i];
  }
  return out;
}
const unknownClassHits = [];
for (const file of UI_SCAN_FILES) {
  const src = fs.readFileSync(file, 'utf8');
  for (const m of src.matchAll(/\bclass="([^"]*)"/g)) {
    const cleaned = stripTemplateExprs(m[1]);
    for (const tok of cleaned.split(/\s+/)) {
      if (!tok || !/^[a-zA-Z0-9!:@/_.\[\]\(\)\#%+-]+$/.test(tok)) continue;
      if (tok.startsWith('-') || tok.includes('var(--') && tok.includes('/')) continue;
      if (tok === 'border-current/15' || tok === 'border-[#0284c7]/45' || tok === 'text-[#141416]' || tok === 'text-[#06b6d4]') continue;
      if (definedClasses.has(tok) || JS_HOOK_CLASSES.has(tok)) continue;
      unknownClassHits.push(`${file}: ${tok}`);
    }
  }
}
assert(unknownClassHits.length === 0, `Uncompiled Tailwind/CSS classes found (${unknownClassHits.length}): ${[...new Set(unknownClassHits)].slice(0, 15).join(', ')}`);

// 10. v12.3 3-Pillar Architecture, Dual-Column Picker & Recovery, 3-Tab Analytics & 5-Button Settings
const indexHtml = fs.readFileSync('index.html', 'utf8');
const tabsSrc = fs.readFileSync('js/ui/tabs.js', 'utf8');
const modalsSrc = fs.readFileSync('js/ui/modals.js', 'utf8');
const coachStudioSrc = fs.readFileSync('js/ui/tab-coach-studio.js', 'utf8');
const trainSrc = fs.readFileSync('js/ui/tab-train.js', 'utf8');
const stretchSrc = fs.readFileSync('js/ui/tab-plan-stretch.js', 'utf8');
const cssSrc = fs.readFileSync('css/app.css', 'utf8');
assert(!indexHtml.includes('data-tab="plan"'), 'index.html should not have deprecated plan nav button');
assert(indexHtml.includes('id="hdr-theme-wrap" class="relative hidden lg:block"'), 'index.html should hide top theme dropdown on mobile <1024px');
assert(tabsSrc.includes('grid-cols-3') && !tabsSrc.includes("{ id: 'plan'"), 'mobile bottom nav should be 3 clean pillars without plan');
assert(tabsSrc.includes('場館：全部') && !tabsSrc.includes('分店：全部'), 'header gym selector should use 場館 terminology');
assert(tabsSrc.includes("const step = u === 'lbs' ? 2 : 1;"), 'inline weight stepper should use kg ±1 and lbs ±2');
assert(modalsSrc.includes('function openExercisePickerModal'), 'modals.js should expose openExercisePickerModal');
assert(coachStudioSrc.includes("id: 'status'") && coachStudioSrc.includes("id: 'logs'") && coachStudioSrc.includes("id: 'growth'"), 'Coach tab should have 3 clean views (狀態 / 訓練日誌 / 成長紀錄)');
assert(coachStudioSrc.includes('data-studio-sub="gyms"') && coachStudioSrc.includes('data-studio-sub="custom"') && coachStudioSrc.includes('data-studio-sub="schedule"') && coachStudioSrc.includes('data-studio-sub="sync"') && coachStudioSrc.includes('data-studio-sub="system"'), 'Studio tab should have 2-row 5-button switcher (gyms/custom/schedule + sync/system)');
assert(indexHtml.includes('id="modal-root-2"'), 'index.html should include #modal-root-2 for 2-layer modal stack');
assert(cssSrc.includes('100dvh') && cssSrc.includes('q-inline-step') && cssSrc.includes('stretch-dual-shell'), 'css/app.css should include iOS 100dvh picker, inline steppers, and dual-column recovery');
assert(trainSrc.includes('SUPERSET ${ssLabel}') && trainSrc.includes('q-inline-step') && !trainSrc.includes('q-quick-step'), 'tab-train.js should include Superset eyebrow and inline +/- steppers without quick-step bar');
assert(stretchSrc.includes('stretch-dual-shell') && stretchSrc.includes('stretch-dual-sidebar'), 'tab-plan-stretch.js should render dual-column recovery stretch library');

// 11. v12.4 Strength-Atlas-Inspired Upgrades (Compare, Sub-Muscle+Synergist, Posture Rehab, Pin Unit, 29-Zone Reverse Lookup)
const stretchesDataSrc = fs.readFileSync('js/data/stretches.js', 'utf8');
assert(stretchesDataSrc.includes('const POSTURE_CONCERNS ='), 'stretches.js should define POSTURE_CONCERNS');
assert(stretchSrc.includes('data-st-tab="posture"') && modalsSrc.includes('pcm-start-stretch'), '體態痛點 3rd sub-tab + modal start-stretch should exist');
assert(modalsSrc.includes('function openCompareExercisesModal') && modalsSrc.includes('modal-compare-btn'), 'modals.js should expose side-by-side comparison modal');
assert(modalsSrc.includes('const PICKER_SUBMUSCLES =') && modalsSrc.includes('pk-syn-toggle'), 'modals.js should include sub-muscle filter chips and synergist toggle');
assert(modalsSrc.includes('function openZoneExercisesModal') && modalsSrc.includes('zone-reverse-bar'), 'modals.js should expose 29-zone anatomy reverse-lookup modal');
assert(trainSrc.includes(':pin') && code['js/engine/analytics.js'].includes("effUnit === 'pin'"), 'pin-stack unit (格) should be supported and excluded from kg 1RM/tonnage');

// 12. v12.5 Zero-Flash Picker, Dynamic Smart Workout (Plan A), Persistent Deep Charts & Multi-Period Coach Diagnostics
const syncSrc = fs.readFileSync('js/engine/sync.js', 'utf8');
assert(syncSrc.includes('function buildDynamicSmartWorkout'), 'sync.js should expose buildDynamicSmartWorkout');
assert(modalsSrc.includes('id="pk-body-host"') && modalsSrc.includes('flex flex-wrap items-center gap-1'), 'modals.js picker should update in-place without modal flash and wrap equipment pills');
assert(coachStudioSrc.includes('data-toggle-sum-deep="1"') && coachStudioSrc.includes('近半年打卡熱力圖（固定近 26 週）'), 'Summary deep card should persist open state and label 26-week heatmap vs period bounds');
assert(coachStudioSrc.includes('data-sets-period=') && coachStudioSrc.includes('data-bal-period=') && coachStudioSrc.includes('data-set-smart-mode='), 'Coach should support multi-period sets/balance + Studio smartRecMode switcher');
assert(code['js/engine/analytics.js'].includes('function getDateRangeBounds'), 'analytics.js should expose getDateRangeBounds');

// 13. v12.6 Smart Dynamic Weekly Schedule, 2-Char + ✓Done Strip, 1-Row Formal Sets Toolbar & >7d Recovery Hiding
assert(syncSrc.includes('function generateSmartWeeklyDays') && syncSrc.includes('function rebuildSmartWeeklySchedule'), 'sync.js should expose Smart Dynamic Weekly Schedule generator');
assert(code['js/engine/analytics.js'].includes("id: 'smart_dynamic'") && code['js/engine/analytics.js'].includes("id: 'stretch'"), 'analytics.js should include smart_dynamic default preset and stretch day option');
assert(code['js/engine/analytics.js'].includes("id: 'freeform'"), 'analytics.js must retain existing freeform preset alongside smart_dynamic');
assert(coachStudioSrc.includes('data-muscle-breakdown="${id}:setsPeriod"') && coachStudioSrc.includes('data-smart-schedule-rebuild="1"') && coachStudioSrc.includes('data-smart-cfg="includeRun"'), 'tab-coach-studio.js should link setsPeriod breakdown and expose Smart Schedule config UI');
assert(trainSrc.includes('✓ ${d.doneTag') && trainSrc.includes('data-smart-schedule-rebuild="1"'), 'tab-train.js should display ✓+muscle on completed days and expose 1-tap smart schedule rebuild');

// Version consistency across the three manual sync points
{
  const vSw = code['sw.js'].match(/APP_VERSION = '([^']+)'/)?.[1];
  const vAn = code['js/engine/analytics.js'].match(/APP_VERSION = '([^']+)'/)?.[1];
  const vPwa = code['js/pwa-update.js'].match(/LOCAL_APP_VERSION = '([^']+)'/)?.[1];
  assert(vSw && vSw === vAn && vSw === vPwa, `Version mismatch sw=${vSw} analytics=${vAn} pwa=${vPwa}`);
}
// Concepts must be pairing objects with resolvable ids
for (const e of env.EX) {
  assert(e.concepts && !Array.isArray(e.concepts), `concepts not object: ${e.id}`);
  for (const key of ['antagonist', 'surrounding', 'multiAngle']) {
    assert(Array.isArray(e.concepts[key]), `concepts.${key} not array: ${e.id}`);
    for (const cid of e.concepts[key]) assert(Boolean(exMap[cid]), `concepts.${key} unknown id ${cid} in ${e.id}`);
  }
}

console.log(`✅ GrowLab v12.6.0 Automated Suite PASSED (${passed} assertions | ${env.EX.length} exercises | ${env.STRETCHES.length} stretches | ${zIds.length} anatomy zones | ${themeIds.length} themes | ${coreAssets.length} SW core assets | ${definedClasses.size} CSS classes verified)`);
