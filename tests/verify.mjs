#!/usr/bin/env node
// =========================================================================
// GROWLAB v11.0 — AUTOMATED INTEGRITY & UNIT TEST SUITE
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
  'return { EXERCISE_MEDIA_MAP, EX: [...EXERCISES_PART1,...EXERCISES_PART2,...EXERCISES_PART3_HYBRID,...EXERCISES_PART4_EVERYDAY,...EXERCISES_PART5_ADVANCED,...EXERCISES_PART6_ESSENTIALS], STRETCHES, STRETCH_PLANS, WORKOUT_TEMPLATES, ICONS, ZONE_META, mapMuscleNamesToZones, renderAnatomicalBodyMap, getExerciseTempo, formatCardioPace, calcEpley1RM };'
)();

const exMap = Object.fromEntries(env.EX.map(e => [e.id, e]));
const stMap = Object.fromEntries(env.STRETCHES.map(s => [s.id, s]));

// 3. Exercises integrity
assert(env.EX.length >= 206, `Expected >=206 exercises, got ${env.EX.length}`);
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

// 6. Unit tests: Tempo, Cardio Pace, 1RM
assert(env.formatCardioPace(30, 5) === `6'00"/km`, 'Pace 30m/5km = 6\'00"/km');
assert(env.formatCardioPace(27.5, 5) === `5'30"/km`, 'Pace 27.5m/5km = 5\'30"/km');
assert(env.formatCardioPace(30, 0) === '', 'Pace with 0km is empty');
assert(env.getExerciseTempo(exMap.iso_dead_hang)?.code === '等長靜態停留', 'Dead hang tempo');
assert(env.getExerciseTempo(exMap.bb_bench_press)?.code === '3-1-1-0', 'Compound tempo');
assert(env.calcEpley1RM(100, 10) > 130 && env.calcEpley1RM(100, 10) < 136, 'Epley 1RM sanity');

// 7. Service Worker CORE_ASSETS & Custom WebPs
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

console.log(`✅ GrowLab v11.0 Automated Suite PASSED (${passed} assertions | ${env.EX.length} exercises | ${env.STRETCHES.length} stretches | ${zIds.length} anatomy zones | ${coreAssets.length} SW core assets)`);
