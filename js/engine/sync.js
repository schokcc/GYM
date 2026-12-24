// FitLogic Pro v10.0 — Engine: Sync, Persistence, Health, State & Smart Recommendations
'use strict';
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
  'walking': 'cardio_zone2_run', 'hiking': 'cardio_hiking', 'cycling': 'cardio_spin_bike', 'spinning': 'cardio_spin_bike', 'stationary bike': 'cardio_spin_bike',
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
    let s = String(v ?? '');
    if (/^[=+\-@\t\r]/.test(s)) s = "'" + s;
    return /[",\n\r]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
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
        const loadKg = getEffectiveSetLoadKg(ex, s, it.weightUnit, log.date);
        const e1 = !isCardio && loadKg > 0 && s.type !== 'W' && s.unit !== '秒' && s.unit !== '分' ? calcEpley1RM(loadKg, s.reps) : '';
        const hrZone = isCardio ? `Z${s.zone || ex?.defaultZone || 2}` : '';
        const typeStr = s.type === 'W' ? 'warmup' : s.type === 'D' ? 'dropset' : s.type === 'F' ? 'failure' : 'normal';
        lines.push([
          log.date, log.title || 'GrowLab 訓練', log.durationMin || 0, name, en, it.variantLabel || '',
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
  a.href = url; a.download = `growlab_workouts_${formatDateISO(new Date())}.csv`; a.click();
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
    const workoutName = log.title || 'GrowLab Workout';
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
        const isPerSide = !isCardio && !isAssistedNeg && state.unilateralModeByEx?.[it.id] === 'per_side';
        const kgVal = isCardio ? 0 : Math.round(Math.abs(rawKg) * (isPerSide ? 2 : 1) * 100) / 100;
        const setNote = isAssistedNeg
          ? [itemNote, `輔助減重 ${kgVal}kg`].filter(Boolean).join(' · ')
          : (isPerSide ? [itemNote, '單側×2總重'].filter(Boolean).join(' · ') : itemNote);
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
  a.href = url; a.download = `growlab_strong_for_hevy_${formatDateISO(new Date())}.csv`; a.click();
  URL.revokeObjectURL(url);
  markBackupCompleted();
  showToast(`已匯出 ${state.history.length} 筆訓練（Strong CSV / kg），請至 Hevy → Import Strong CSV 匯入`, 'success');
}

// =========================================================================
// 10.5 PHOTO XSS SANITIZER & INDEXEDDB PHOTO STORE (SAVES LOCALSTORAGE QUOTA)
// =========================================================================
const PHOTO_IDB_NAME = 'growlab_photo_db';
const PHOTO_IDB_STORE = 'photos';
const _photoCache = new Map();
let _photoDbPromise = null;

function isPhotoRef(val) {
  return typeof val === 'string' && /^idb:photo_[A-Za-z0-9_-]+$/.test(val);
}

function sanitizePhotoDataURL(val) {
  if (typeof val !== 'string') return '';
  const trimmed = val.trim();
  if (!trimmed) return '';
  // Strict whitelist: only raster base64 data URIs (blocks svg+xml, javascript:, quotes, HTML tags)
  if (/^data:image\/(jpeg|jpg|png|webp|gif);base64,[A-Za-z0-9+/=]+$/.test(trimmed)) {
    return trimmed;
  }
  return '';
}

function getResolvedPhotoURL(val) {
  if (!val || typeof val !== 'string') return '';
  if (isPhotoRef(val)) return sanitizePhotoDataURL(_photoCache.get(val) || '');
  return sanitizePhotoDataURL(val);
}

function _openPhotoDB() {
  if (typeof indexedDB === 'undefined') return Promise.resolve(null);
  if (_photoDbPromise) return _photoDbPromise;
  _photoDbPromise = new Promise((resolve) => {
    try {
      const req = indexedDB.open(PHOTO_IDB_NAME, 1);
      req.onupgradeneeded = (e) => {
        const db = e.target.result;
        if (!db.objectStoreNames.contains(PHOTO_IDB_STORE)) db.createObjectStore(PHOTO_IDB_STORE);
      };
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => { _photoDbPromise = null; resolve(null); };
    } catch (_) { _photoDbPromise = null; resolve(null); }
  });
  return _photoDbPromise;
}

async function putPhotoToIDB(rawDataUrl) {
  const safe = sanitizePhotoDataURL(rawDataUrl);
  if (!safe) return '';
  const key = 'idb:photo_' + Date.now() + '_' + Math.random().toString(36).slice(2, 7);
  _photoCache.set(key, safe);
  try {
    const db = await _openPhotoDB();
    if (!db) { _photoCache.delete(key); return safe; }
    const written = await new Promise((resolve) => {
      try {
        const tx = db.transaction(PHOTO_IDB_STORE, 'readwrite');
        tx.objectStore(PHOTO_IDB_STORE).put(safe, key);
        tx.oncomplete = () => resolve(true);
        tx.onerror = () => resolve(false);
        tx.onabort = () => resolve(false);
      } catch (_) { resolve(false); }
    });
    if (!written) {
      _photoCache.delete(key);
      if (typeof showToast === 'function') showToast('⚠️ 獨立相片庫寫入失敗，已改用內嵌模式保存縮圖', 'info');
      return safe;
    }
    return key;
  } catch (_) {
    _photoCache.delete(key);
    return safe;
  }
}

async function clearPhotoStoreIDB() {
  _photoCache.clear();
  try {
    const db = await _openPhotoDB();
    if (!db) return;
    await new Promise((resolve) => {
      const tx = db.transaction(PHOTO_IDB_STORE, 'readwrite');
      tx.objectStore(PHOTO_IDB_STORE).clear();
      tx.oncomplete = () => resolve(true);
      tx.onerror = () => resolve(false);
    });
  } catch (_) {}
}

async function hydrateMachinePhotosFromIDB() {
  try {
    const db = await _openPhotoDB();
    let changed = false;
    let migrated = false;
    if (db) {
      // 1) Load all stored photos into synchronous cache
      await new Promise((resolve) => {
        try {
          const tx = db.transaction(PHOTO_IDB_STORE, 'readonly');
          const store = tx.objectStore(PHOTO_IDB_STORE);
          const curReq = store.openCursor();
          curReq.onsuccess = (e) => {
            const cursor = e.target.result;
            if (cursor) {
              const safe = sanitizePhotoDataURL(cursor.value);
              if (safe && isPhotoRef(cursor.key)) {
                if (!_photoCache.has(cursor.key)) changed = true;
                _photoCache.set(cursor.key, safe);
              }
              cursor.continue();
            } else {
              resolve(true);
            }
          };
          curReq.onerror = () => resolve(false);
        } catch (_) { resolve(false); }
      });
    }
    // 2) Auto-migrate any inline base64 machine photos from localStorage to IndexedDB
    const mp = state.machineProfiles || {};
    for (const exId of Object.keys(mp)) {
      const arr = Array.isArray(mp[exId]) ? mp[exId] : [];
      for (const v of arr) {
        if (!v || !v.photo || isPhotoRef(v.photo)) continue;
        const safe = sanitizePhotoDataURL(v.photo);
        if (!safe) { v.photo = ''; migrated = true; continue; }
        const ref = await putPhotoToIDB(safe);
        if (isPhotoRef(ref)) { v.photo = ref; migrated = true; }
      }
    }
    if (migrated) savePersisted();
    if ((changed || migrated) && typeof render === 'function') render();
  } catch (_) {}
}

// ===== IndexedDB History Store (growlab_history_db) =====
const HISTORY_IDB_NAME = 'growlab_history_db';
const HISTORY_IDB_STORE = 'logs';
const HISTORY_IDB_KEY = 'all';
const HISTORY_IDB_PRE_RESTORE_KEY = 'pre_restore';
const PRE_RESTORE_KEY = 'fitlogic_v7_pre_restore';
const PRE_RESTORE_TTL_MS = 7 * 24 * 60 * 60 * 1000;
let _historyDbPromise = null;
let _historyIdbReady = false;
let _historyWriteQueue = Promise.resolve(true);
let _historySaveRev = 0;
let _preRestoreMeta = null;

function _isQuotaExceededError(e) {
  if (!e) return false;
  return e.name === 'QuotaExceededError'
    || e.name === 'NS_ERROR_DOM_QUOTA_REACHED'
    || e.code === 22
    || e.code === 1014
    || /quota/i.test(String(e.message || e));
}

function _withIdbTimeout(promise, ms, fallbackVal) {
  let timer = null;
  const timeoutPromise = new Promise((resolve) => {
    timer = setTimeout(() => resolve(fallbackVal), ms);
  });
  return Promise.race([promise, timeoutPromise]).finally(() => {
    if (timer) clearTimeout(timer);
  });
}

function _openHistoryDB() {
  if (typeof indexedDB === 'undefined') return Promise.resolve(null);
  if (_historyDbPromise) return _historyDbPromise;
  _historyDbPromise = new Promise((resolve) => {
    try {
      const req = indexedDB.open(HISTORY_IDB_NAME, 1);
      req.onupgradeneeded = (e) => {
        const db = e.target.result;
        if (!db.objectStoreNames.contains(HISTORY_IDB_STORE)) {
          db.createObjectStore(HISTORY_IDB_STORE);
        }
      };
      req.onsuccess = () => {
        const db = req.result;
        db.onversionchange = () => { try { db.close(); } catch (_) {} _historyDbPromise = null; };
        resolve(db);
      };
      req.onerror = () => { _historyDbPromise = null; resolve(null); };
      req.onblocked = () => { _historyDbPromise = null; resolve(null); };
    } catch (_) {
      _historyDbPromise = null;
      resolve(null);
    }
  });
  return _historyDbPromise;
}

async function _readHistoryRecordIDB() {
  const db = await _openHistoryDB();
  if (!db) return { ok: false, exists: false, logs: null };
  return new Promise((resolve) => {
    try {
      const tx = db.transaction(HISTORY_IDB_STORE, 'readonly');
      const req = tx.objectStore(HISTORY_IDB_STORE).get(HISTORY_IDB_KEY);
      req.onsuccess = () => {
        const val = req.result;
        if (Array.isArray(val)) resolve({ ok: true, exists: true, logs: val });
        else resolve({ ok: true, exists: false, logs: null });
      };
      req.onerror = () => resolve({ ok: false, exists: false, logs: null });
      tx.onabort = () => resolve({ ok: false, exists: false, logs: null });
    } catch (_) {
      resolve({ ok: false, exists: false, logs: null });
    }
  });
}

async function loadHistoryFromIDB() {
  const res = await _withIdbTimeout(_readHistoryRecordIDB(), 3000, { ok: false, exists: false, logs: null });
  return res.ok && res.exists && Array.isArray(res.logs) ? res.logs : null;
}

function saveHistoryToIDB(historyArr) {
  let snapshot = [];
  try {
    snapshot = Array.isArray(historyArr) ? JSON.parse(JSON.stringify(historyArr)) : [];
  } catch (_) {
    snapshot = Array.isArray(historyArr) ? historyArr.slice() : [];
  }
  const task = async () => {
    const db = await _withIdbTimeout(_openHistoryDB(), 3000, null);
    if (!db) return false;
    return _withIdbTimeout(new Promise((resolve) => {
      try {
        const tx = db.transaction(HISTORY_IDB_STORE, 'readwrite');
        tx.objectStore(HISTORY_IDB_STORE).put(snapshot, HISTORY_IDB_KEY);
        tx.oncomplete = () => resolve(true);
        tx.onerror = () => resolve(false);
        tx.onabort = () => resolve(false);
      } catch (_) {
        resolve(false);
      }
    }), 5000, false);
  };
  _historyWriteQueue = _historyWriteQueue.catch(() => false).then(task);
  return _historyWriteQueue;
}

function clearHistoryStoreIDB() {
  const task = async () => {
    const db = await _withIdbTimeout(_openHistoryDB(), 3000, null);
    if (!db) return false;
    return _withIdbTimeout(new Promise((resolve) => {
      try {
        const tx = db.transaction(HISTORY_IDB_STORE, 'readwrite');
        tx.objectStore(HISTORY_IDB_STORE).clear();
        tx.oncomplete = () => resolve(true);
        tx.onerror = () => resolve(false);
        tx.onabort = () => resolve(false);
      } catch (_) {
        resolve(false);
      }
    }), 5000, false);
  };
  _historyWriteQueue = _historyWriteQueue.catch(() => false).then(task);
  return _historyWriteQueue;
}

async function _readPreRestoreSnapshotIDB() {
  const db = await _withIdbTimeout(_openHistoryDB(), 3000, null);
  if (!db) return null;
  return _withIdbTimeout(new Promise((resolve) => {
    try {
      const tx = db.transaction(HISTORY_IDB_STORE, 'readonly');
      const req = tx.objectStore(HISTORY_IDB_STORE).get(HISTORY_IDB_PRE_RESTORE_KEY);
      req.onsuccess = () => resolve(req.result || null);
      req.onerror = () => resolve(null);
      tx.onabort = () => resolve(null);
    } catch (_) { resolve(null); }
  }), 3000, null);
}

function _deletePreRestoreSnapshotIDB() {
  const task = async () => {
    const db = await _withIdbTimeout(_openHistoryDB(), 3000, null);
    if (!db) return false;
    return _withIdbTimeout(new Promise((resolve) => {
      try {
        const tx = db.transaction(HISTORY_IDB_STORE, 'readwrite');
        tx.objectStore(HISTORY_IDB_STORE).delete(HISTORY_IDB_PRE_RESTORE_KEY);
        tx.oncomplete = () => resolve(true);
        tx.onerror = () => resolve(false);
        tx.onabort = () => resolve(false);
      } catch (_) { resolve(false); }
    }), 5000, false);
  };
  _historyWriteQueue = _historyWriteQueue.catch(() => false).then(task);
  return _historyWriteQueue;
}

async function getPreRestoreSnapshotInfo() {
  const snap = await _readPreRestoreSnapshotIDB();
  if (snap && typeof snap.at === 'number' && Array.isArray(snap.history) && (Date.now() - snap.at) < PRE_RESTORE_TTL_MS) {
    _preRestoreMeta = { at: snap.at, count: snap.history.length };
    return _preRestoreMeta;
  }
  _preRestoreMeta = null;
  return null;
}

async function savePreRestoreSnapshot(prevRaw, prevHistory) {
  const at = Date.now();
  let histCopy = [];
  try {
    histCopy = Array.isArray(prevHistory) ? JSON.parse(JSON.stringify(prevHistory)) : [];
  } catch (_) {
    histCopy = Array.isArray(prevHistory) ? prevHistory.slice() : [];
  }
  // 1) Write full history snapshot into IndexedDB via serialized queue
  const writeTask = async () => {
    const db = await _withIdbTimeout(_openHistoryDB(), 3000, null);
    if (!db) return false;
    return _withIdbTimeout(new Promise((resolve) => {
      try {
        const tx = db.transaction(HISTORY_IDB_STORE, 'readwrite');
        tx.objectStore(HISTORY_IDB_STORE).put({ at, history: histCopy }, HISTORY_IDB_PRE_RESTORE_KEY);
        tx.oncomplete = () => resolve(true);
        tx.onerror = () => resolve(false);
        tx.onabort = () => resolve(false);
      } catch (_) { resolve(false); }
    }), 5000, false);
  };
  _historyWriteQueue = _historyWriteQueue.catch(() => false).then(writeTask);
  const wroteIdb = await _historyWriteQueue;
  if (!wroteIdb) return false;

  // 2) Read back from IndexedDB and verify both timestamp and record count before authorizing overwrite
  const back = await _readPreRestoreSnapshotIDB();
  const verified = Boolean(back && back.at === at && Array.isArray(back.history) && back.history.length === histCopy.length);
  if (!verified) return false;

  // 3) Best-effort save settings snapshot in localStorage (never counts as success on its own)
  if (prevRaw) {
    try {
      localStorage.setItem(PRE_RESTORE_KEY, JSON.stringify({ at, raw: prevRaw }));
    } catch (_) {}
  }
  _preRestoreMeta = { at, count: histCopy.length };
  return true;
}

async function undoPreRestoreSnapshot() {
  const snap = await _readPreRestoreSnapshotIDB();
  if (!snap || typeof snap.at !== 'number' || !Array.isArray(snap.history) || (Date.now() - snap.at) >= PRE_RESTORE_TTL_MS) {
    _preRestoreMeta = null;
    return { ok: false, reason: '找不到有效的 7 日內還原前快照（或已過期）' };
  }
  const restoredHistory = snap.history.filter(h => h && typeof h === 'object' && !h.isDemo && typeof h.date === 'string');
  // 1) Write restored history back into IDB 'all' and verify read-back length
  const wrote = await saveHistoryToIDB(restoredHistory);
  const back = await loadHistoryFromIDB();
  if (!(wrote && Array.isArray(back) && back.length === restoredHistory.length)) {
    return { ok: false, reason: '寫回 IndexedDB 驗證失敗，未更動目前資料' };
  }

  // 2) Restore settings ONLY from localStorage pre-restore raw (never use its history field)
  try {
    const lsRaw = localStorage.getItem(PRE_RESTORE_KEY);
    if (lsRaw) {
      const parsedWrap = JSON.parse(lsRaw);
      const settingsJson = (parsedWrap && typeof parsedWrap === 'object' && typeof parsedWrap.raw === 'string') ? parsedWrap.raw : lsRaw;
      const settingsObj = JSON.parse(settingsJson);
      const clean = sanitizeLoadedPayload({ ...settingsObj, history: [] });
      if (clean) {
        if (Array.isArray(clean.stretchLogs)) state.stretchLogs = clean.stretchLogs;
        if (Array.isArray(clean.favorites)) state.favorites = clean.favorites;
        if (Array.isArray(clean.bodyweightLogs)) state.bodyweightLogs = clean.bodyweightLogs;
        if (Array.isArray(clean.healthLogs)) state.healthLogs = clean.healthLogs;
        if (Array.isArray(clean.bodyMeasurements)) state.bodyMeasurements = clean.bodyMeasurements;
        if (clean.exerciseNotes) state.exerciseNotes = clean.exerciseNotes;
        if (clean.weeklySplit) state.weeklySplit = clean.weeklySplit;
        if (clean.machineProfiles) state.machineProfiles = clean.machineProfiles;
        if (Array.isArray(clean.customExercises)) state.customExercises = clean.customExercises;
        if (Array.isArray(clean.customTemplates)) state.customTemplates = clean.customTemplates;
        if (clean.exerciseUnits) state.exerciseUnits = clean.exerciseUnits;
        if (clean.lastVariantByEx) state.lastVariantByEx = clean.lastVariantByEx;
        if (clean.repRanges) state.repRanges = clean.repRanges;
        if (clean.exRestPrefs) state.exRestPrefs = clean.exRestPrefs;
        if (clean.unilateralModeByEx) state.unilateralModeByEx = clean.unilateralModeByEx;
        if (clean.userProfile) state.userProfile = clean.userProfile;
        if (clean.customJointCaps) state.customJointCaps = clean.customJointCaps;
        if (Array.isArray(clean.ownedProps)) state.ownedProps = clean.ownedProps;
        if (typeof clean.ownedPropsTouched === 'boolean') state.ownedPropsTouched = clean.ownedPropsTouched;
        if (clean.volumeUnit === 'kg' || clean.volumeUnit === 'lbs') state.volumeUnit = clean.volumeUnit;
        if (clean.trainingGoal) state.trainingGoal = clean.trainingGoal;
        if (clean.customGoal) state.customGoal = clean.customGoal;
        if (clean.hrProfile) state.hrProfile = clean.hrProfile;
        if (clean.mesocycle) state.mesocycle = clean.mesocycle;
        if (Array.isArray(clean.injuryShields)) state.injuryShields = clean.injuryShields;
        if (typeof clean.activeGym === 'string') state.activeGym = clean.activeGym;
        if (clean.smartRecMode === 'dynamic' || clean.smartRecMode === 'template') state.smartRecMode = clean.smartRecMode;
        if (typeof clean.wakeLockEnabled === 'boolean') state.wakeLockEnabled = clean.wakeLockEnabled;
        if (typeof clean.directSetsOnly === 'boolean') state.directSetsOnly = clean.directSetsOnly;
        if (typeof clean.enableSetEffortTag === 'boolean') state.enableSetEffortTag = clean.enableSetEffortTag;
        if (clean.restAlertMode && ['both', 'vibrate', 'sound', 'silent'].includes(clean.restAlertMode)) state.restAlertMode = clean.restAlertMode;
        if (clean.theme && typeof THEMES !== 'undefined' && THEMES[clean.theme]) {
          state.theme = clean.theme;
          if (typeof applyTheme === 'function') applyTheme(state.theme);
        }
        if (clean.fontScale === 'large' || clean.fontScale === 'normal') {
          state.fontScale = typeof applyFontScale === 'function' ? applyFontScale(clean.fontScale) : clean.fontScale;
        }
      }
    }
  } catch (_) {}

  // 3) Apply verified history, persist, and delete both snapshots
  state.history = restoredHistory;
  _historyIdbReady = true;
  if (typeof syncExerciseRegistry === 'function') syncExerciseRegistry();
  savePersisted();
  try { localStorage.removeItem(PRE_RESTORE_KEY); } catch (_) {}
  await _deletePreRestoreSnapshotIDB();
  _preRestoreMeta = null;
  if (typeof hydrateMachinePhotosFromIDB === 'function') hydrateMachinePhotosFromIDB();
  return { ok: true, count: restoredHistory.length };
}

function cleanupExpiredPreRestoreSnapshot() {
  const now = Date.now();
  try {
    const raw = localStorage.getItem(PRE_RESTORE_KEY);
    if (raw) {
      let parsed = null;
      try { parsed = JSON.parse(raw); } catch (_) {}
      if (parsed && typeof parsed === 'object' && !Array.isArray(parsed) && typeof parsed.at === 'number' && typeof parsed.raw === 'string') {
        if (now - parsed.at >= PRE_RESTORE_TTL_MS) {
          localStorage.removeItem(PRE_RESTORE_KEY);
        }
      } else {
        // Legacy pre-restore snapshot without timestamp: stamp with today so it expires in 7 days
        try {
          localStorage.setItem(PRE_RESTORE_KEY, JSON.stringify({ at: now, raw }));
        } catch (_) {
          // If quota is tight, drop legacy pre-restore snapshot immediately
          try { localStorage.removeItem(PRE_RESTORE_KEY); } catch (__) {}
        }
      }
    }
  } catch (_) {}
  // Also clean expired IDB pre_restore snapshot asynchronously
  _withIdbTimeout(_openHistoryDB(), 3000, null).then((db) => {
    if (!db) return;
    try {
      const tx = db.transaction(HISTORY_IDB_STORE, 'readwrite');
      const store = tx.objectStore(HISTORY_IDB_STORE);
      const req = store.get(HISTORY_IDB_PRE_RESTORE_KEY);
      req.onsuccess = () => {
        const snap = req.result;
        if (snap && typeof snap.at === 'number' && now - snap.at >= PRE_RESTORE_TTL_MS) {
          try { store.delete(HISTORY_IDB_PRE_RESTORE_KEY); } catch (_) {}
          _preRestoreMeta = null;
        }
      };
    } catch (_) {}
  }).catch(() => {});
}

function _mergeHistoryListsById(idbLogs, lsLogs) {
  const byId = new Map();
  const add = (log) => {
    if (!log || typeof log !== 'object' || log.isDemo || typeof log.date !== 'string') return;
    const key = log.id || `${log.date}_${log.completedAt || ''}_${(log.items || []).length}`;
    const prev = byId.get(key);
    if (!prev) {
      byId.set(key, log);
    } else {
      const prevTs = Number(prev.updatedAt || prev.completedAt || 0);
      const nextTs = Number(log.updatedAt || log.completedAt || 0);
      if (nextTs >= prevTs) byId.set(key, log);
    }
  };
  (idbLogs || []).forEach(add);
  (lsLogs || []).forEach(add);
  return Array.from(byId.values()).sort((a, b) => String(b.date || '').localeCompare(String(a.date || '')));
}

async function hydrateAndMigrateHistoryFromIDB() {
  cleanupExpiredPreRestoreSnapshot();
  await getPreRestoreSnapshotInfo();
  const res = await _withIdbTimeout(_readHistoryRecordIDB(), 3000, { ok: false, exists: false, logs: null });
  if (!res.ok) {
    _historyIdbReady = false;
    return false;
  }
  const lsHistory = Array.isArray(state.history) ? state.history : [];
  if (res.exists && Array.isArray(res.logs)) {
    const cleanIdb = res.logs.filter(h => h && typeof h === 'object' && !h.isDemo && typeof h.date === 'string');
    if (lsHistory.length > 0) {
      // Both IDB and localStorage have logs (e.g., previous IDB fallback saved new workouts to localStorage)
      const merged = _mergeHistoryListsById(cleanIdb, lsHistory);
      const ok = await saveHistoryToIDB(merged);
      const back = await loadHistoryFromIDB();
      if (ok && Array.isArray(back) && back.length === merged.length) {
        state.history = merged;
        _historyIdbReady = true;
        savePersisted();
        return true;
      }
      state.history = merged;
      _historyIdbReady = false;
      if (typeof showToast === 'function') showToast('紀錄尚未搬進 IndexedDB，仍留在原本儲存', 'error');
      return false;
    }
    state.history = cleanIdb;
    _historyIdbReady = true;
    return true;
  }
  // IDB is healthy, key 'all' not created yet
  if (lsHistory.length > 0) {
    const ok = await saveHistoryToIDB(lsHistory);
    const back = await loadHistoryFromIDB();
    if (ok && Array.isArray(back) && back.length === lsHistory.length) {
      _historyIdbReady = true;
      savePersisted();
      return true;
    }
    _historyIdbReady = false;
    if (typeof showToast === 'function') showToast('紀錄尚未搬進 IndexedDB，仍留在原本儲存', 'error');
    return false;
  }
  // 0-history new user: verify IDB write/read once
  const ok = await saveHistoryToIDB([]);
  const back = await loadHistoryFromIDB();
  if (ok && Array.isArray(back)) {
    _historyIdbReady = true;
    return true;
  }
  _historyIdbReady = false;
  return false;
}

function getExportableMachineProfiles() {
  const out = {};
  Object.entries(state.machineProfiles || {}).forEach(([exId, arr]) => {
    if (!Array.isArray(arr)) return;
    out[exId] = arr.map(v => {
      if (!v || typeof v !== 'object') return v;
      const resolved = getResolvedPhotoURL(v.photo);
      return { ...v, photo: resolved };
    });
  });
  return out;
}

function sanitizeMachineProfilesMap(rawMap) {
  const out = {};
  if (!rawMap || typeof rawMap !== 'object' || Array.isArray(rawMap)) return out;
  Object.entries(rawMap).forEach(([exId, arr]) => {
    if (!Array.isArray(arr)) return;
    out[exId] = arr.filter(v => v && typeof v === 'object').map(v => {
      const p = v.photo;
      const safePhoto = isPhotoRef(p) ? p : sanitizePhotoDataURL(p);
      return { ...v, photo: safePhoto };
    });
  });
  return out;
}

function sanitizeLoadedPayload(p) {
  if (!p || typeof p !== 'object' || Array.isArray(p)) return null;
  if (!Array.isArray(p.history)) return null;
  const isObj = (x) => x && typeof x === 'object' && !Array.isArray(x);
  return {
    ...p,
    history: p.history.filter(h => h && typeof h === 'object' && !h.isDemo && typeof h.date === 'string'),
    stretchLogs: Array.isArray(p.stretchLogs) ? p.stretchLogs.filter(s => s && typeof s === 'object') : [],
    favorites: Array.isArray(p.favorites) ? p.favorites.filter(x => typeof x === 'string') : [],
    bodyweightLogs: Array.isArray(p.bodyweightLogs) ? p.bodyweightLogs.filter(b => b && typeof b === 'object' && b.date) : [],
    healthLogs: Array.isArray(p.healthLogs) ? p.healthLogs.filter(h => h && typeof h === 'object' && h.date) : [],
    bodyMeasurements: Array.isArray(p.bodyMeasurements) ? p.bodyMeasurements.filter(r => r && typeof r === 'object') : [],
    customExercises: Array.isArray(p.customExercises) ? p.customExercises.filter(c => c && typeof c === 'object' && c.id) : [],
    customTemplates: Array.isArray(p.customTemplates) ? p.customTemplates.filter(t => t && typeof t === 'object' && t.id) : [],
    injuryShields: Array.isArray(p.injuryShields) ? p.injuryShields.filter(x => typeof x === 'string') : [],
    ownedProps: Array.isArray(p.ownedProps) ? p.ownedProps.filter(x => typeof x === 'string') : [],
    machineProfiles: sanitizeMachineProfilesMap(p.machineProfiles),
    exerciseNotes: isObj(p.exerciseNotes) ? p.exerciseNotes : {},
    exerciseUnits: isObj(p.exerciseUnits) ? p.exerciseUnits : {},
    lastVariantByEx: isObj(p.lastVariantByEx) ? p.lastVariantByEx : {},
    repRanges: isObj(p.repRanges) ? p.repRanges : {},
    exRestPrefs: isObj(p.exRestPrefs) ? p.exRestPrefs : {},
    unilateralModeByEx: isObj(p.unilateralModeByEx) ? p.unilateralModeByEx : {},
    userProfile: isObj(p.userProfile) ? p.userProfile : {},
    customJointCaps: isObj(p.customJointCaps) ? p.customJointCaps : {},
    historyStored: p.historyStored === 'idb' ? 'idb' : 'ls'
  };
}

// Cross-Device Sync Code (FL7: UTF-8 safe Base64 snapshot with Smart Merge, compatible with FL6!)
function exportSyncCode() {
  const payload = {
    v: 8, ts: Date.now(),
    theme: state.theme,
    trainingGoal: state.trainingGoal || 'hypertrophy',
    customGoal: state.customGoal || { ...DEFAULT_CUSTOM_GOAL },
    hrProfile: state.hrProfile || { age: 30, restHR: 60 },
    history: state.history, stretchLogs: state.stretchLogs, favorites: state.favorites,
    bodyweightLogs: state.bodyweightLogs, healthLogs: state.healthLogs || [],
    bodyMeasurements: state.bodyMeasurements || [],
    exerciseNotes: state.exerciseNotes, weeklySplit: state.weeklySplit,
    volumeUnit: state.volumeUnit, exerciseUnits: state.exerciseUnits,
    lastVariantByEx: state.lastVariantByEx, machineProfiles: getExportableMachineProfiles(),
    customExercises: state.customExercises, customTemplates: state.customTemplates || [], activeGym: state.activeGym,
    mesocycle: state.mesocycle, injuryShields: state.injuryShields, repRanges: state.repRanges,
    exRestPrefs: state.exRestPrefs || {}, restAlertMode: state.restAlertMode || 'both',
    unilateralModeByEx: state.unilateralModeByEx || {},
    enableSetEffortTag: Boolean(state.enableSetEffortTag),
    userProfile: state.userProfile || {},
    customJointCaps: state.customJointCaps || {},
    wakeLockEnabled: state.wakeLockEnabled !== false,
    fontScale: state.fontScale === 'large' ? 'large' : 'normal',
    ownedProps: state.ownedProps || [], ownedPropsTouched: Boolean(state.ownedPropsTouched),
    lastBackupAt: state.lastBackupAt || 0, lastBackupCount: state.lastBackupCount || 0
  };
  return 'FL7:' + btoa(unescape(encodeURIComponent(JSON.stringify(payload))));
}

async function importSyncPayloadObject(rawData, mode = 'merge') {
  const data = sanitizeLoadedPayload(rawData);
  if (!data) throw new Error('無效的同步碼格式或型別損壞');

  let mergedLogs = 0;
  if (mode === 'replace') {
    // Wait for verified IndexedDB pre-restore snapshot before touching state.history
    let cur = null;
    try { cur = localStorage.getItem(STORAGE_KEY); } catch (_) {}
    const snapOk = await savePreRestoreSnapshot(cur, state.history);
    if (!snapOk) {
      throw new Error('還原前快照寫入驗證失敗，已中止覆寫以保護現有紀錄');
    }
    state.history = data.history;
    state.stretchLogs = data.stretchLogs;
    state.customExercises = data.customExercises;
    state.customTemplates = data.customTemplates;
    state.machineProfiles = data.machineProfiles;
    state.bodyweightLogs = data.bodyweightLogs;
    state.healthLogs = data.healthLogs;
    state.bodyMeasurements = data.bodyMeasurements;
    state.exerciseNotes = data.exerciseNotes;
    state.favorites = data.favorites;
    state.exerciseUnits = data.exerciseUnits;
    state.lastVariantByEx = data.lastVariantByEx;
    state.repRanges = data.repRanges;
    state.exRestPrefs = data.exRestPrefs;
    state.unilateralModeByEx = data.unilateralModeByEx;
    if (Array.isArray(rawData.ownedProps)) state.ownedProps = data.ownedProps;
    if (typeof rawData.ownedPropsTouched === 'boolean') state.ownedPropsTouched = rawData.ownedPropsTouched;
    state.activeGym = typeof rawData.activeGym === 'string' ? rawData.activeGym : '';
    if (rawData.weeklySplit && typeof rawData.weeklySplit === 'object') state.weeklySplit = rawData.weeklySplit;
    if (rawData.restAlertMode && ['both', 'vibrate', 'sound', 'silent'].includes(rawData.restAlertMode)) state.restAlertMode = rawData.restAlertMode;
    if (typeof rawData.enableSetEffortTag === 'boolean') state.enableSetEffortTag = rawData.enableSetEffortTag;
    if (rawData.volumeUnit === 'kg' || rawData.volumeUnit === 'lbs') state.volumeUnit = rawData.volumeUnit;
    if (rawData.mesocycle && typeof rawData.mesocycle === 'object') state.mesocycle = rawData.mesocycle;
    if (Array.isArray(rawData.injuryShields)) state.injuryShields = data.injuryShields;
    if (rawData.theme && THEME_MAP[rawData.theme]) { state.theme = applyTheme(rawData.theme); }
    if (rawData.trainingGoal && GOAL_MAP[rawData.trainingGoal]) state.trainingGoal = rawData.trainingGoal;
    if (rawData.customGoal && typeof rawData.customGoal === 'object') state.customGoal = { ...DEFAULT_CUSTOM_GOAL, ...rawData.customGoal };
    if (rawData.hrProfile && rawData.hrProfile.age) state.hrProfile = rawData.hrProfile;
    if (typeof rawData.wakeLockEnabled === 'boolean') state.wakeLockEnabled = rawData.wakeLockEnabled;
    if (rawData.fontScale === 'large' || rawData.fontScale === 'normal') state.fontScale = typeof applyFontScale === 'function' ? applyFontScale(rawData.fontScale) : rawData.fontScale;
    mergedLogs = state.history.length;
  } else {
    // Strict ID-based dedup (never eats two workouts on the same day!)
    const histKey = (h) => h.id ? `id:${h.id}` : `legacy:${h.date}|${h.totalSets}|${h.totalVolume}|${h.cardioMins || 0}|${(h.items || []).map(x => x.id).join(',')}`;
    const keys = new Set(state.history.map(histKey));
    data.history.forEach(h => {
      const k = histKey(h);
      if (!keys.has(k)) { state.history.push(h); keys.add(k); mergedLogs++; }
    });
    const stKeys = new Set(state.stretchLogs.map(s => s.id || `${s.date}|${s.type || ''}|${s.title}`));
    data.stretchLogs.forEach(s => {
      const k = s.id || `${s.date}|${s.type || ''}|${s.title}`;
      if (!stKeys.has(k)) { state.stretchLogs.push(s); stKeys.add(k); }
    });
    state.stretchLogs.sort((a, b) => String(b.date || '').localeCompare(String(a.date || '')));
    const cMap = new Map(state.customExercises.map((c, idx) => [c.id, idx]));
    data.customExercises.forEach(c => {
      if (!c || !c.id) return;
      if (cMap.has(c.id)) state.customExercises[cMap.get(c.id)] = { ...state.customExercises[cMap.get(c.id)], ...c };
      else { cMap.set(c.id, state.customExercises.length); state.customExercises.push(c); }
    });
    if (!Array.isArray(state.customTemplates)) state.customTemplates = [];
    const ctMap = new Map(state.customTemplates.map((t, idx) => [t.id, idx]));
    data.customTemplates.forEach(t => {
      if (!t || !t.id) return;
      if (ctMap.has(t.id)) state.customTemplates[ctMap.get(t.id)] = { ...state.customTemplates[ctMap.get(t.id)], ...t };
      else { ctMap.set(t.id, state.customTemplates.length); state.customTemplates.push(t); }
    });
    Object.entries(data.machineProfiles).forEach(([exId, arr]) => {
      if (!state.machineProfiles[exId]) state.machineProfiles[exId] = [];
      const vMap = new Map(state.machineProfiles[exId].map((v, idx) => [v.id, idx]));
      arr.forEach(v => {
        if (!v || !v.id) return;
        if (vMap.has(v.id)) state.machineProfiles[exId][vMap.get(v.id)] = { ...state.machineProfiles[exId][vMap.get(v.id)], ...v };
        else { vMap.set(v.id, state.machineProfiles[exId].length); state.machineProfiles[exId].push(v); }
      });
    });
    const bwByDate = new Map(state.bodyweightLogs.map(b => [b.date, b]));
    data.bodyweightLogs.forEach(b => {
      const exBw = bwByDate.get(b.date);
      if (!exBw) { state.bodyweightLogs.push(b); bwByDate.set(b.date, b); }
      else {
        if (exBw.bodyFatPct === undefined && b.bodyFatPct !== undefined) exBw.bodyFatPct = b.bodyFatPct;
        if (exBw.waistCm === undefined && b.waistCm !== undefined) exBw.waistCm = b.waistCm;
      }
    });
    state.bodyweightLogs.sort((a, b) => String(a.date).localeCompare(String(b.date)));
    if (!Array.isArray(state.healthLogs)) state.healthLogs = [];
    const hlByDate = new Map(state.healthLogs.map(h => [h.date, h]));
    data.healthLogs.forEach(h => {
      const exH = hlByDate.get(h.date);
      if (!exH) { state.healthLogs.push({ ...h }); hlByDate.set(h.date, state.healthLogs[state.healthLogs.length - 1]); }
      else { Object.assign(exH, h); }
    });
    state.healthLogs.sort((a, b) => String(a.date).localeCompare(String(b.date)));
    state.exerciseNotes = { ...state.exerciseNotes, ...data.exerciseNotes };
    state.lastVariantByEx = { ...state.lastVariantByEx, ...data.lastVariantByEx };
    if (!state.activeGym && typeof rawData.activeGym === 'string' && rawData.activeGym) state.activeGym = rawData.activeGym;
    state.favorites = Array.from(new Set([...state.favorites, ...data.favorites]));
    state.exerciseUnits = { ...state.exerciseUnits, ...data.exerciseUnits };
    state.repRanges = { ...state.repRanges, ...data.repRanges };
    if (!Array.isArray(state.bodyMeasurements)) state.bodyMeasurements = [];
    const bmIds = new Set(state.bodyMeasurements.map(r => r.id || r.date));
    data.bodyMeasurements.forEach(r => { const k = r?.id || r?.date; if (k && !bmIds.has(k)) { state.bodyMeasurements.push(r); bmIds.add(k); } });
    state.exRestPrefs = { ...(state.exRestPrefs || {}), ...data.exRestPrefs };
    state.unilateralModeByEx = { ...(state.unilateralModeByEx || {}), ...data.unilateralModeByEx };
    state.ownedProps = Array.from(new Set([...(state.ownedProps || []), ...data.ownedProps]));
  }
  if (Object.keys(data.userProfile).length) state.userProfile = { ...(state.userProfile || {}), ...data.userProfile };
  if (Object.keys(data.customJointCaps).length) state.customJointCaps = { ...(state.customJointCaps || {}), ...data.customJointCaps };
  if (state.activeGym && getGymPreset(state.activeGym)) seedGymPresetProfiles(state.activeGym, true);
  syncExerciseRegistry();
  repairLegacyHevyData();
  savePersisted();
  hydrateMachinePhotosFromIDB();
  return { mergedLogs, totalHistory: state.history.length };
}

async function importSyncCode(codeStr, mode = 'merge') {
  const clean = String(codeStr || '').trim();
  const rawB64 = (clean.startsWith('FL7:') || clean.startsWith('FL6:')) ? clean.slice(4) : clean;
  const b64 = rawB64.replace(/\s+/g, '');
  const rawData = JSON.parse(decodeURIComponent(escape(atob(b64))));
  return await importSyncPayloadObject(rawData, mode);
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
  let totalSets = 0, effectiveSets = 0, totalVolume = 0, cardioMins = 0, cardioKm = 0;
  const muscleSet = new Set();
  items.forEach(it => {
    const ex = EX_MAP[it.id];
    const m = ex ? ex.muscle : (it.customMuscle || null);
    if (m) muscleSet.add(m);
    const setsArr = Array.isArray(it.sets) ? it.sets : [];
    totalSets += setsArr.length;
    effectiveSets += countEffectiveSets(setsArr);
    if (isCardioEx(ex)) {
      setsArr.forEach(s => {
        cardioMins += Math.max(0, Number(s.reps) || 0);
        cardioKm += Math.max(0, Number(s.distanceKm) || 0);
      });
    } else {
      setsArr.forEach(s => {
        if (s.type === 'W' || it.weightUnit === 'pin') return;
        const loadKg = getEffectiveSetLoadKg(ex, s, it.weightUnit);
        if (loadKg > 0 && s.unit !== '秒' && s.unit !== '分') {
          totalVolume += (Number(s.reps) || 0) * loadKg;
        }
      });
    }
  });
  return { totalSets, effectiveSets, totalVolume: Math.round(totalVolume), cardioMins: Math.round(cardioMins), cardioKm: Math.round(cardioKm * 100) / 100, muscles: Array.from(muscleSet) };
}

function createCleanDefaults() {
  return {
    theme: 'growlab',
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
  let raw = null;
  try {
    raw = localStorage.getItem(STORAGE_KEY);
  } catch (e) {
    return createCleanDefaults();
  }
  if (!raw) return createCleanDefaults();
  try {
    const p = JSON.parse(raw);
    if (!p || typeof p !== 'object' || Array.isArray(p) || (p.history !== undefined && !Array.isArray(p.history))) {
      throw new Error('Invalid root schema');
    }
    const clean = sanitizeLoadedPayload(p);
    return {
      ...createCleanDefaults(),
      ...clean,
      history: (clean.history || []).filter(h => !h.isDemo)
    };
  } catch (e) {
    try {
      const stamp = new Date().toISOString();
      localStorage.setItem('fitlogic_v7_corrupted_backup', JSON.stringify({ quarantinedAt: stamp, reason: String(e && e.message || e), raw }));
      if (typeof window !== 'undefined') window._corruptedDataQuarantined = true;
    } catch (_) {}
    return createCleanDefaults();
  }
}

let _lastStorageErrorToastAt = 0;

function _buildPersistedPayload(includeHistory) {
  return {
    theme: state.theme,
    themeMigratedV106: true,
    trainingGoal: state.trainingGoal || 'hypertrophy',
    customGoal: state.customGoal || { ...DEFAULT_CUSTOM_GOAL },
    hrProfile: state.hrProfile || { age: 30, restHR: 60 },
    historyStored: includeHistory ? 'ls' : 'idb',
    history: includeHistory ? state.history : [],
    stretchLogs: state.stretchLogs, favorites: state.favorites,
    bodyweightLogs: state.bodyweightLogs, healthLogs: state.healthLogs || [], exerciseNotes: state.exerciseNotes, weeklySplit: state.weeklySplit,
    volumeUnit: state.volumeUnit, exerciseUnits: state.exerciseUnits,
    lastVariantByEx: state.lastVariantByEx, machineProfiles: state.machineProfiles,
    customExercises: state.customExercises, customTemplates: state.customTemplates || [],
    activeGym: state.activeGym || '',
    injuryShields: state.injuryShields || [], mesocycle: state.mesocycle,
    repRanges: state.repRanges || {}, notifyRestEnd: Boolean(state.notifyRestEnd),
    exRestPrefs: state.exRestPrefs || {}, restAlertMode: state.restAlertMode || 'both',
    bodyMeasurements: state.bodyMeasurements || [],
    unilateralModeByEx: state.unilateralModeByEx || {},
    enableSetEffortTag: Boolean(state.enableSetEffortTag),
    directSetsOnly: Boolean(state.directSetsOnly),
    smartRecMode: state.smartRecMode || 'dynamic',
    userProfile: state.userProfile || {},
    customJointCaps: state.customJointCaps || {},
    wakeLockEnabled: state.wakeLockEnabled !== false,
    fontScale: state.fontScale === 'large' ? 'large' : 'normal',
    ownedProps: state.ownedProps || [], ownedPropsTouched: Boolean(state.ownedPropsTouched),
    lastBackupAt: state.lastBackupAt || 0, lastBackupCount: state.lastBackupCount || 0
  };
}

function _writeLocalStorageWithQuotaRetry(jsonStr) {
  try {
    localStorage.setItem(STORAGE_KEY, jsonStr);
    return true;
  } catch (e) {
    if (_isQuotaExceededError(e)) {
      // Only evict legacy (no timestamp) or expired (>=7d) pre-restore snapshots; keep valid <7d undo snapshots intact
      try {
        const snapRaw = localStorage.getItem(PRE_RESTORE_KEY);
        if (snapRaw !== null) {
          let isFreshValid = false;
          try {
            const p = JSON.parse(snapRaw);
            if (p && typeof p === 'object' && !Array.isArray(p) && typeof p.at === 'number' && typeof p.raw === 'string' && (Date.now() - p.at) < PRE_RESTORE_TTL_MS) {
              isFreshValid = true;
            }
          } catch (_) {}
          if (!isFreshValid) {
            localStorage.removeItem(PRE_RESTORE_KEY);
            localStorage.setItem(STORAGE_KEY, jsonStr);
            return true;
          }
        }
      } catch (_) {}
    }
    return false;
  }
}

function _notifyStorageFullToast() {
  state._storageSaveFailed = true;
  const now = Date.now();
  if (typeof showToast === 'function' && now - _lastStorageErrorToastAt > 4000) {
    _lastStorageErrorToastAt = now;
    showToast('⚠️ 本機儲存空間已滿，最新紀錄尚未寫入！請立即前往「設定 → 同步」匯出 JSON 備份。', 'error');
  }
}

function savePersisted() {
  try {
    if (Array.isArray(state.history)) {
      state.history.sort((a, b) => String(b.date || '').localeCompare(String(a.date || '')));
    }
    const rev = ++_historySaveRev;
    const useIdb = _historyIdbReady === true;
    if (!useIdb) {
      const ok = _writeLocalStorageWithQuotaRetry(JSON.stringify(_buildPersistedPayload(true)));
      if (!ok) { _notifyStorageFullToast(); return false; }
      state._storageSaveFailed = false;
      return true;
    }

    let snapshot = [];
    try { snapshot = JSON.parse(JSON.stringify(state.history || [])); } catch (_) { snapshot = (state.history || []).slice(); }

    // 1) Synchronous write with full history first (eliminates kill-app crash window while history fits in localStorage)
    const fullOk = _writeLocalStorageWithQuotaRetry(JSON.stringify(_buildPersistedPayload(true)));
    if (fullOk) {
      state._storageSaveFailed = false;
      saveHistoryToIDB(snapshot).then((ok) => {
        if (rev !== _historySaveRev) return;
        if (!ok) {
          _historyIdbReady = false;
          if (typeof showToast === 'function') showToast('⚠️ IndexedDB 寫入失敗，紀錄仍留在本機儲存', 'info');
          return;
        }
        // Only slim localStorage after IndexedDB commit succeeds for this latest revision
        _writeLocalStorageWithQuotaRetry(JSON.stringify(_buildPersistedPayload(false)));
      }).catch(() => {});
      return true;
    }

    // 2) Full history no longer fits in localStorage (~2.5MB+): save slim settings synchronously and persist history in IDB
    const slimOk = _writeLocalStorageWithQuotaRetry(JSON.stringify(_buildPersistedPayload(false)));
    if (!slimOk) { _notifyStorageFullToast(); return false; }
    state._storageSaveFailed = false;
    saveHistoryToIDB(snapshot).then((ok) => {
      if (rev !== _historySaveRev) return;
      if (!ok) {
        _historyIdbReady = false;
        _notifyStorageFullToast();
      }
    }).catch(() => {});
    return true;
  } catch (e) {
    _notifyStorageFullToast();
    return false;
  }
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

const MAX_CUSTOM_TEMPLATES = 20;

function saveQueueAsCustomTemplate(name) {
  const clean = String(name || '').trim();
  if (!clean || !state.queue || state.queue.length === 0) return null;
  if (!Array.isArray(state.customTemplates)) state.customTemplates = [];
  if (state.customTemplates.length >= MAX_CUSTOM_TEMPLATES) {
    return { error: 'LIMIT', max: MAX_CUSTOM_TEMPLATES };
  }
  const tpl = {
    id: 'ctpl_' + Date.now(),
    name: clean,
    ids: state.queue.map(q => q.id),
    supersets: state.queue.map(q => Boolean(q.supersetNext)),
    goal: state.trainingGoal || 'hypertrophy',
    createdAt: formatDateISO(new Date())
  };
  state.customTemplates.unshift(tpl);
  savePersisted();
  return tpl;
}

function saveLogAsCustomTemplate(logId, name) {
  const clean = String(name || '').trim();
  const log = (state.history || []).find(h => h.id === logId);
  if (!clean || !log || !Array.isArray(log.items) || log.items.length === 0) return null;
  if (!Array.isArray(state.customTemplates)) state.customTemplates = [];
  if (state.customTemplates.length >= MAX_CUSTOM_TEMPLATES) {
    return { error: 'LIMIT', max: MAX_CUSTOM_TEMPLATES };
  }
  const ids = Array.from(new Set(log.items.map(it => it.id).filter(id => Boolean(EX_MAP[id]))));
  if (!ids.length) return null;
  const tpl = {
    id: 'ctpl_' + Date.now(),
    name: clean,
    ids,
    supersets: ids.map(() => false),
    goal: state.trainingGoal || 'hypertrophy',
    sourceDate: log.date || '',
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
    if (window.history && window.history.replaceState) {
      window.history.replaceState({}, document.title, window.location.pathname);
    }
    return { pendingConfirmation: true, payload };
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
  state.bodyMeasurements = [];
  state.exRestPrefs = {};
  state.unilateralModeByEx = {};
  state.ownedProps = [];
  state.ownedPropsTouched = false;
  state.enableSetEffortTag = false;
  state.restAlertMode = 'both';
  state.userProfile = {};
  state.customJointCaps = {};
  state.directSetsOnly = false;
  state.smartRecMode = 'dynamic';
  state.wakeLockEnabled = true;
  state.fontScale = typeof applyFontScale === 'function' ? applyFontScale('normal') : 'normal';
  state.queue = [];
  state.workoutStartTs = null;
  state.workoutElapsedSec = 0;
  if (typeof syncLiveTickTimer === 'function') syncLiveTickTimer();
  clearWorkoutDraft();
  try {
    localStorage.removeItem(STORAGE_KEY);
    localStorage.removeItem('fitlogic_v6_data');
    localStorage.removeItem('fitlogic_v4_data');
    localStorage.removeItem('fitlogic_v7_pre_restore');
    localStorage.removeItem('fitlogic_v7_corrupted_backup');
    localStorage.removeItem(typeof GIST_CFG_KEY !== 'undefined' ? GIST_CFG_KEY : 'growlab_gist_cfg_v1');
  } catch (e) {}
  if (typeof clearPhotoStoreIDB === 'function') {
    clearPhotoStoreIDB().catch(() => {});
  }
  if (typeof clearHistoryStoreIDB === 'function') {
    clearHistoryStoreIDB().catch(() => {});
  }
  _preRestoreMeta = null;
  syncExerciseRegistry();
  savePersisted();
}

function computeAllPRs() {
  const prs = {};
  state.history.forEach(log => {
    (log.items || []).forEach(it => {
      const ex = EX_MAP[it.id];
      if (isCardioEx(ex) || it.weightUnit === 'pin') return;
      const key = it.variantId ? `${it.id}__${it.variantId}` : it.id;
      const unit = it.weightUnit || getPreferredUnit(it.id, it.variantId);
      const vObj = getVariantObj(it.id, it.variantId);
      const displayName = (ex?.name || it.customName || it.id) + (vObj ? ` (${vObj.brand})` : '');
      (it.sets || []).forEach(s => {
        if (s.type === 'W') return;
        const loadKg = getEffectiveSetLoadKg(ex, s, it.weightUnit, log.date);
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

function computeMuscleSets(logs, includeSecondary = !(typeof state !== 'undefined' && state.directSetsOnly)) {
  const keys = ['chest', 'back', 'shoulders', 'arms', 'legs', 'core'];
  const sets = Object.fromEntries(keys.map(k => [k, 0]));
  const directSets = Object.fromEntries(keys.map(k => [k, 0]));
  const secondarySets = Object.fromEntries(keys.map(k => [k, 0]));
  const effectiveSets = Object.fromEntries(keys.map(k => [k, 0]));
  const volume = Object.fromEntries(keys.map(k => [k, 0]));
  const breakdown = Object.fromEntries(keys.map(k => [k, []]));

  (logs || []).forEach(log => {
    (log.items || []).forEach(it => {
      const ex = EX_MAP[it.id];
      const m = ex ? ex.muscle : (it.customMuscle || null);
      if (!m || sets[m] === undefined) return;
      const setsArr = Array.isArray(it.sets) ? it.sets : [];
      const workSets = countEffectiveSets(setsArr);
      sets[m] += setsArr.length;
      directSets[m] += workSets;
      effectiveSets[m] += workSets;
      breakdown[m].push({
        logId: log.id,
        date: log.date,
        logTitle: log.title || '訓練紀錄',
        exId: it.id,
        exName: ex ? ex.name : (it.customName || it.id),
        workSets,
        factor: 1,
        contrib: workSets,
        isDirect: true
      });
      if (it.weightUnit !== 'pin') {
        setsArr.forEach(s => {
          if (s.type === 'W' || s.unit === '秒' || s.unit === '分') return;
          const loadKg = getEffectiveSetLoadKg(ex, s, it.weightUnit, log.date);
          if (loadKg > 0) volume[m] += (Number(s.reps) || 0) * loadKg;
        });
      }
      if (ex) (ex.secondary || []).forEach(sec => {
        if (sets[sec] === undefined) return;
        const secAll = Math.round(setsArr.length * 0.35 * 10) / 10;
        const secWork = Math.round(workSets * 0.35 * 10) / 10;
        secondarySets[sec] = Math.round((secondarySets[sec] + secWork) * 10) / 10;
        if (includeSecondary) {
          sets[sec] = Math.round((sets[sec] + secAll) * 10) / 10;
          effectiveSets[sec] = Math.round((effectiveSets[sec] + secWork) * 10) / 10;
        }
        breakdown[sec].push({
          logId: log.id,
          date: log.date,
          logTitle: log.title || '訓練紀錄',
          exId: it.id,
          exName: ex.name,
          primaryMuscleName: MUSCLE_MAP[m]?.name || m,
          workSets,
          factor: 0.35,
          contrib: secWork,
          isDirect: false
        });
      });
    });
  });
  return { sets, directSets, secondarySets, effectiveSets, volume, breakdown };
}

function getMuscleSetBreakdown(muscleId, scope = '7d') {
  const todayISO = formatDateISO(new Date());
  let logs = [];
  let scopeLabel = '近 7 日';
  if (scope === 'setsPeriod' && typeof getDateRangeBounds === 'function') {
    const b = getDateRangeBounds(state.setsPeriod || '7d', state.setsCustomStart, state.setsCustomEnd);
    logs = (state.history || []).filter(h => h.date >= b.startISO && h.date <= b.endISO);
    scopeLabel = b.label || '近 7 日';
  } else if (scope === 'period' && typeof getPeriodBounds === 'function') {
    const b = getPeriodBounds();
    logs = (state.history || []).filter(h => h.date >= b.startISO && h.date <= b.endISO);
    scopeLabel = b.label || '選定期間';
  } else {
    logs = (state.history || []).filter(h => { const d = daysBetween(h.date, todayISO); return d >= 0 && d <= 6; });
    scopeLabel = '近 7 日';
  }
  const includeSec = !state.directSetsOnly;
  const res = computeMuscleSets(logs, includeSec);
  const directTotal = Math.round((res.directSets[muscleId] || 0) * 10) / 10;
  const secondaryTotal = Math.round((res.secondarySets[muscleId] || 0) * 10) / 10;
  const effectiveTotal = Math.round((res.effectiveSets[muscleId] || 0) * 10) / 10;
  const entries = (res.breakdown[muscleId] || []).sort((a, b) => (b.date || '').localeCompare(a.date || '') || (b.isDirect - a.isDirect));
  return { scope, scopeLabel, includeSec, directTotal, secondaryTotal, effectiveTotal, roundedTotal: Math.round(effectiveTotal), entries };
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
  theme: applyTheme((persisted.themeMigratedV106 ? persisted.theme : null) || 'growlab'),
  themeMigratedV106: true,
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
  openQueueTools: {},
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

  stretchSubTab: 'library',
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
  exRestPrefs: persisted.exRestPrefs || {},
  restAlertMode: persisted.restAlertMode || 'both',
  bodyMeasurements: persisted.bodyMeasurements || [],
  unilateralModeByEx: persisted.unilateralModeByEx || {},
  enableSetEffortTag: Boolean(persisted.enableSetEffortTag),
  directSetsOnly: Boolean(persisted.directSetsOnly),
  smartRecMode: persisted.smartRecMode || 'dynamic',
  userProfile: persisted.userProfile || { age: persisted.hrProfile?.age || 30, gender: 'unspecified', heightCm: '', weightKg: '', bodyFat: '' },
  customJointCaps: persisted.customJointCaps || {},
  wakeLockEnabled: persisted.wakeLockEnabled !== false,
  smartRecOpen: false,
  smartDynSeed: 0,
  sumDeepOpen: false,
  setsCardOpen: true,
  setsPeriod: '7d',
  setsCustomStart: '',
  setsCustomEnd: '',
  balanceCardOpen: true,
  balancePeriod: '1m',
  balanceCustomStart: '',
  balanceCustomEnd: '',
  ownedProps: Array.isArray(persisted.ownedProps) ? persisted.ownedProps : [],
  ownedPropsTouched: Boolean(persisted.ownedPropsTouched),
  stretchPropFilter: 'all',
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

function rememberOwnedProp(propId) {
  if (!propId || propId === 'none') return;
  if (!Array.isArray(state.ownedProps)) state.ownedProps = [];
  if (!state.ownedProps.includes(propId)) {
    state.ownedProps.push(propId);
    state.ownedPropsTouched = true;
    savePersisted();
  }
}
function toggleOwnedProp(propId) {
  const cur = new Set(getEffectiveOwnedProps());
  if (cur.has(propId)) cur.delete(propId);
  else cur.add(propId);
  state.ownedProps = Array.from(cur);
  state.ownedPropsTouched = true;
  savePersisted();
  return state.ownedProps;
}

function getExRestSec(exId) {
  const custom = state.exRestPrefs && state.exRestPrefs[exId];
  if (typeof custom === 'number' && custom >= 15) return custom;
  const ex = EX_MAP[exId];
  if (!ex || isCardioEx(ex)) return state.restTotalSec || 90;
  const isStr = state.trainingGoal === 'strength' || state.trainingGoal === 'power';
  if (typeof hasTag === 'function' && hasTag(ex, 'heavyCompound')) return isStr ? 180 : 150;
  if (ex.type === 'compound') return isStr ? 150 : 105;
  if (ex.type === 'isolation' || ex.muscle === 'core') return 60;
  return state.restTotalSec || 90;
}
function setExRestSec(exId, sec) {
  if (!exId) return;
  if (!state.exRestPrefs) state.exRestPrefs = {};
  state.exRestPrefs[exId] = Math.max(15, Math.min(600, Math.round(Number(sec) || 90)));
  savePersisted();
}
function isIOSNoVibrateEnv() {
  if (typeof navigator === 'undefined') return false;
  const ua = navigator.userAgent || '';
  return /iPhone|iPad|iPod/i.test(ua) || typeof navigator.vibrate !== 'function';
}
function cycleRestAlertMode() {
  const order = isIOSNoVibrateEnv() ? ['sound', 'silent'] : ['both', 'vibrate', 'sound', 'silent'];
  const cur = order.indexOf(state.restAlertMode || order[0]);
  state.restAlertMode = order[(cur + 1) % order.length];
  savePersisted();
  const labels = { both: '提示音＋震動', vibrate: '僅震動（不打斷耳機音樂）', sound: '提示音', silent: '靜音模式' };
  showToast(`休息提示：${labels[state.restAlertMode]}`, 'default');
  updateRestTimerUI();
}
function triggerRestAlert(isFinish) {
  const mode = state.restAlertMode || 'both';
  if (mode === 'both' || mode === 'sound') playCountdownBeep(isFinish);
  if (isFinish && (mode === 'both' || mode === 'vibrate') && typeof navigator !== 'undefined' && typeof navigator.vibrate === 'function') {
    try { navigator.vibrate([220, 100, 220]); } catch (e) {}
  }
}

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
      const r2 = document.getElementById('modal-root-2');
      if (r2 && !r2.classList.contains('hidden')) { closeModal(); return; }
      const root = document.getElementById('modal-root');
      if (root && !root.classList.contains('hidden')) closeModal();
    }
  });
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'visible') {
      const hasActiveClock = Boolean(state.workoutStartTs && !state.workoutPaused && state.queue.length > 0);
      if (state.restRunning || state.focusModeActive || hasActiveClock) requestWakeLock();
      if (typeof syncRestTimerNow === 'function') syncRestTimerNow();
      if (typeof updateRestTimerUI === 'function') updateRestTimerUI();
      if (typeof updateHeaderClockUI === 'function') updateHeaderClockUI();
    }
  });
}

function syncRestTimerNow() {
  if (!state.restRunning || !state.restEndAt) return;
  const prev = state.restRemainSec;
  const rem = Math.max(0, Math.ceil((state.restEndAt - Date.now()) / 1000));
  if (rem === prev && rem > 0) return;
  state.restRemainSec = rem;
  if (rem > 0 && rem <= 3 && rem < prev) triggerRestAlert(false);
  updateRestTimerUI();
  if (rem === 0) {
    state.restRunning = false;
    state.restEndAt = 0;
    const hasActiveClock = Boolean(state.workoutStartTs && !state.workoutPaused && state.queue.length > 0);
    if (!hasActiveClock && !state.focusModeActive) releaseWakeLock();
    triggerRestAlert(true);
    sendRestNotification('組間休息結束，準備開始下一組！');
    showToast('組間休息結束，準備開始下一組', 'success');
    updateRestTimerUI();
  }
}

function updateHeaderClockUI() {
  const pill = document.getElementById('hdr-live-clock');
  if (!pill) return;
  const active = Boolean(state.workoutStartTs || state.workoutPaused || (state.workoutElapsedSec || 0) > 0);
  if (!active || state.queue.length === 0) {
    pill.classList.add('hidden');
    return;
  }
  pill.classList.remove('hidden');
  const dot = document.getElementById('hdr-clock-dot');
  const txt = document.getElementById('hdr-clock-text');
  if (txt) txt.textContent = formatMMSS(state.workoutElapsedSec || 0);
  if (dot) {
    dot.style.background = state.workoutPaused ? '#d97706' : '#10b981';
  }
}

function startWorkoutClock(silent = false) {
  if (state.sessionDate !== formatDateISO(new Date())) return;
  if (!state.workoutStartTs) {
    const prevSec = state.workoutElapsedSec || 0;
    state.workoutStartTs = Date.now() - prevSec * 1000;
    state.workoutPaused = false;
    requestWakeLock();
    saveWorkoutDraft();
    updateHeaderClockUI();
    syncLiveTickTimer();
    if (!silent && typeof showToast === 'function') showToast('▶ 訓練計時已開始！完成每組將自動記錄', 'success');
  } else if (state.workoutPaused) {
    state.workoutStartTs = Date.now() - (state.workoutElapsedSec || 0) * 1000;
    state.workoutPaused = false;
    requestWakeLock();
    saveWorkoutDraft();
    updateHeaderClockUI();
    syncLiveTickTimer();
    if (!silent && typeof showToast === 'function') showToast('▶ 已繼續訓練計時', 'info');
  }
}

function togglePauseWorkoutClock() {
  if (!state.workoutStartTs && !state.workoutPaused) {
    startWorkoutClock(false);
    if (typeof render === 'function') render();
    return;
  }
  if (state.workoutPaused) {
    startWorkoutClock(false);
  } else {
    state.workoutElapsedSec = Math.floor((Date.now() - state.workoutStartTs) / 1000);
    state.workoutPaused = true;
    saveWorkoutDraft();
    updateHeaderClockUI();
    syncLiveTickTimer();
    if (typeof showToast === 'function') showToast('⏸ 訓練計時已暫停', 'info');
  }
  if (typeof render === 'function') render();
}

function resetWorkoutClock() {
  state.workoutStartTs = null;
  state.workoutPaused = false;
  state.workoutElapsedSec = 0;
  saveWorkoutDraft();
  updateHeaderClockUI();
  syncLiveTickTimer();
  if (typeof showToast === 'function') showToast('↺ 訓練計時已歸零（待命）', 'info');
  if (typeof render === 'function') render();
}

let _liveTickIntervalId = null;

function _needsLiveTick() {
  const clockActive = Boolean(state && state.workoutStartTs && !state.workoutPaused);
  const restActive = Boolean(state && state.restRunning);
  const pageVisible = typeof document === 'undefined' || document.visibilityState !== 'hidden';
  return pageVisible && (clockActive || restActive);
}

function _runLiveTickOnce() {
  if (state.workoutStartTs && !state.workoutPaused) {
    state.workoutElapsedSec = Math.floor((Date.now() - state.workoutStartTs) / 1000);
    const fmt = formatMMSS(state.workoutElapsedSec);
    document.querySelectorAll('[data-q-role="live-stopwatch"]').forEach(sw => { sw.textContent = fmt; });
    const hsw = document.getElementById('hero-stopwatch');
    if (hsw) hsw.textContent = fmt;
  }
  updateHeaderClockUI();
  syncRestTimerNow();
  if (!_needsLiveTick() && _liveTickIntervalId !== null) {
    clearInterval(_liveTickIntervalId);
    _liveTickIntervalId = null;
  }
}

function syncLiveTickTimer() {
  if (_needsLiveTick()) {
    if (_liveTickIntervalId === null) {
      _liveTickIntervalId = setInterval(_runLiveTickOnce, 500);
    }
  } else if (_liveTickIntervalId !== null) {
    clearInterval(_liveTickIntervalId);
    _liveTickIntervalId = null;
  }
}

if (typeof document !== 'undefined') {
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'visible') {
      syncRestTimerNow();
      if (state.workoutStartTs && !state.workoutPaused) _runLiveTickOnce();
    }
    syncLiveTickTimer();
  });
  window.addEventListener('pageshow', () => {
    syncRestTimerNow();
    syncLiveTickTimer();
  });
}

function formatMMSS(sec) { return `${String(Math.floor(sec / 60)).padStart(2, '0')}:${String(sec % 60).padStart(2, '0')}`; }
function startRestTimer(seconds = state.restTotalSec) {
  const sec = Math.max(5, Math.round(Number(seconds) || 90));
  state.restTotalSec = sec;
  state.restRemainSec = sec;
  state.restEndAt = Date.now() + sec * 1000;
  state.restRunning = true;
  requestWakeLock();
  updateRestTimerUI();
  syncLiveTickTimer();
}
function stopRestTimer() {
  state.restRunning = false;
  state.restRemainSec = 0;
  state.restEndAt = 0;
  releaseWakeLock();
  updateRestTimerUI();
  syncLiveTickTimer();
}

function updateRestTimerUI() {
  if (typeof updateFocusRestBar === 'function') updateFocusRestBar();
  const box = document.getElementById('rest-timer-pill');
  const mobSub = document.getElementById('mobile-rest-subbar');
  if (!box) return;
  const mode = state.restAlertMode || 'both';
  const modeMeta = {
    both: { label: '聲+震', title: '提示音＋震動（點擊切換）' },
    vibrate: { label: '震動', title: '僅震動（點擊切換）' },
    sound: { label: '聲音', title: '僅提示音（點擊切換）' },
    silent: { label: '靜音', title: '靜音（點擊切換）' }
  }[mode] || { label: '聲+震', title: '提示模式' };
  const add15 = () => {
    state.restRemainSec += 15;
    state.restTotalSec = Math.max(state.restTotalSec, state.restRemainSec);
    if (state.restRunning) state.restEndAt = Math.max(Date.now(), state.restEndAt || Date.now()) + 15000;
    updateRestTimerUI();
  };
  const toggleRun = () => {
    if (state.restRunning) {
      syncRestTimerNow();
      state.restRunning = false;
      state.restEndAt = 0;
      releaseWakeLock();
    } else if (state.restRemainSec > 0) {
      state.restRunning = true;
      state.restEndAt = Date.now() + state.restRemainSec * 1000;
      requestWakeLock();
    }
    updateRestTimerUI();
    syncLiveTickTimer();
  };

  if (state.restRemainSec <= 0 && !state.restRunning) {
    box.innerHTML = `<button id="rt-quick-60" title="啟動組間休息計時 (${state.restTotalSec || 90}秒)" aria-label="組間休息計時" class="btn-ghost h-9 px-2.5 rounded-xl text-xs font-semibold flex items-center justify-center gap-1.5">${ic('clock', 'w-4 h-4')}<span class="hidden xl:inline">計時</span></button>`;
    const btn = document.getElementById('rt-quick-60');
    if (btn) btn.onclick = () => startRestTimer(state.restTotalSec || 90);
    if (mobSub) { mobSub.classList.add('hidden'); mobSub.innerHTML = ''; }
    if (typeof document !== 'undefined') document.body.classList.remove('rest-subbar-open');
    return;
  }

  const total = Math.max(1, state.restTotalSec || 90);
  const pct = Math.max(0, Math.min(100, Math.round(((total - Math.max(0, state.restRemainSec)) / total) * 100)));

  // Desktop (>=640px): full inline pill; Mobile (<640px): compact fixed-width icon button so gym selector stays 100% full width!
  box.innerHTML = `
    <button id="rt-mob-ind" type="button" title="組間休息倒數中（點擊暫停／繼續）" aria-label="組間休息倒數中" class="mobile-only h-9 px-2.5 rounded-xl border text-xs font-bold flex items-center justify-center" style="border-color:var(--accent); background:color-mix(in srgb, var(--accent) 16%, var(--card)); color:var(--accent)">${ic('clock', 'w-4 h-4')}</button>
    <div class="desktop-only-flex items-center gap-1 h-9 px-2 rounded-xl border text-xs font-mono tabular-nums" style="border-color:color-mix(in srgb, var(--accent) 55%, var(--border)); background:color-mix(in srgb, var(--accent) 12%, var(--card))">
      <span class="font-bold flex items-center gap-1" style="color:var(--accent)">${ic('clock', 'w-3.5 h-3.5')}${formatMMSS(state.restRemainSec)}</span>
      <button id="rt-plus" aria-label="加15秒" class="px-1.5 py-0.5 rounded bg-[var(--card)] text-xs font-sans">+15</button>
      <button id="rt-mode" title="${modeMeta.title}" aria-label="切換提示模式" class="px-1.5 py-0.5 rounded bg-[var(--card)] text-[10px] font-sans font-semibold text-[var(--muted-foreground)]">${modeMeta.label}</button>
      <button id="rt-toggle" aria-label="${state.restRunning ? '暫停倒數' : '繼續倒數'}" class="p-1 rounded bg-[var(--card)]">${state.restRunning ? ic('pause', 'w-3 h-3') : ic('play', 'w-3 h-3')}</button>
      <button id="rt-stop" aria-label="結束倒數" class="p-0.5 text-[var(--muted-foreground)] hover:text-[#e11d48]">${ic('x', 'w-3.5 h-3.5')}</button>
    </div>`;

  const mobInd = document.getElementById('rt-mob-ind');
  if (mobInd) mobInd.onclick = toggleRun;
  const rtPlus = document.getElementById('rt-plus'); if (rtPlus) rtPlus.onclick = add15;
  const rtMode = document.getElementById('rt-mode'); if (rtMode) rtMode.onclick = cycleRestAlertMode;
  const rtToggle = document.getElementById('rt-toggle'); if (rtToggle) rtToggle.onclick = toggleRun;
  const rtStop = document.getElementById('rt-stop'); if (rtStop) rtStop.onclick = stopRestTimer;

  if (mobSub) {
    mobSub.classList.remove('hidden');
    if (typeof document !== 'undefined') document.body.classList.add('rest-subbar-open');
    mobSub.innerHTML = `
      <div class="border-t border-[var(--border)] px-3 py-1.5 flex items-center justify-between gap-2 text-xs" style="background:color-mix(in srgb, var(--accent) 10%, var(--card))">
        <div class="flex items-center gap-1.5 font-mono tabular-nums font-bold" style="color:var(--accent)">
          ${ic('clock', 'w-3.5 h-3.5')}
          <span style="font-size:15px">${formatMMSS(state.restRemainSec)}</span>
          <span class="font-sans text-[11px] font-semibold" style="color:var(--muted-foreground)">休息倒數</span>
        </div>
        <div class="flex items-center gap-1.5">
          <button id="rt-mob-plus" type="button" aria-label="加15秒" class="px-2 py-1 rounded-lg border text-xs font-mono font-bold" style="background:var(--card); border-color:var(--border)">+15s</button>
          <button id="rt-mob-mode" type="button" title="${modeMeta.title}" aria-label="切換提示模式" class="px-2 py-1 rounded-lg border text-[11px] font-semibold" style="background:var(--card); border-color:var(--border); color:var(--muted-foreground)">${modeMeta.label}</button>
          <button id="rt-mob-toggle" type="button" aria-label="${state.restRunning ? '暫停倒數' : '繼續倒數'}" class="p-1.5 rounded-lg border" style="background:var(--card); border-color:var(--border)">${state.restRunning ? ic('pause', 'w-3.5 h-3.5') : ic('play', 'w-3.5 h-3.5')}</button>
          <button id="rt-mob-stop" type="button" aria-label="結束倒數" class="p-1.5 rounded-lg border" style="background:var(--card); border-color:var(--border); color:#e11d48">${ic('x', 'w-3.5 h-3.5')}</button>
        </div>
      </div>
      <div class="w-full overflow-hidden" style="height:3px; background:var(--secondary)">
        <div style="height:100%; width:${pct}%; background:var(--accent); transition:width 0.3s ease"></div>
      </div>`;
    const mPlus = document.getElementById('rt-mob-plus'); if (mPlus) mPlus.onclick = add15;
    const mMode = document.getElementById('rt-mob-mode'); if (mMode) mMode.onclick = cycleRestAlertMode;
    const mTog = document.getElementById('rt-mob-toggle'); if (mTog) mTog.onclick = toggleRun;
    const mStop = document.getElementById('rt-mob-stop'); if (mStop) mStop.onclick = stopRestTimer;
  }
}

function showToast(msg, tone = 'default') {
  const root = document.getElementById('toast-root'); if (!root) return;
  while (root.children.length >= 2) root.firstElementChild?.remove();
  const el = document.createElement('div');
  const accent = tone === 'error' ? '#e11d48' : tone === 'success' ? '#059669' : 'var(--accent)';
  el.className = 'pointer-events-auto fade-in px-3.5 py-2.5 rounded-xl border bg-[var(--card)] text-[var(--foreground)] shadow-lg text-xs sm:text-sm font-medium flex items-center gap-2 max-w-xs';
  el.style.borderColor = accent;
  el.innerHTML = `<span class="w-2 h-2 rounded-full shrink-0" style="background:${accent}"></span><span>${escapeHtml(msg)}</span>`;
  root.appendChild(el);
  setTimeout(() => { el.style.opacity = '0'; el.style.transition = 'opacity 0.25s'; setTimeout(() => el.remove(), 260); }, 2400);
}
function stopModalTimers() {
  if (typeof window.__flStopMediaTimer === 'function') window.__flStopMediaTimer();
  if (state.poseAnimFrame) { cancelAnimationFrame(state.poseAnimFrame); state.poseAnimFrame = null; }
  if (state.timerInterval) { clearInterval(state.timerInterval); state.timerInterval = null; }
  if (!state.restRunning) releaseWakeLock();
}
function closeOverlayModal() {
  const r2 = document.getElementById('modal-root-2');
  if (!r2) return false;
  if (!r2.classList.contains('hidden')) {
    if (typeof window.__flStopMediaTimer === 'function') window.__flStopMediaTimer();
    r2.classList.add('hidden');
    r2.innerHTML = '';
    return true;
  }
  return false;
}
function openOverlayModal(html) {
  const r2 = document.getElementById('modal-root-2');
  if (!r2) { openModal(html, false); return; }
  r2.innerHTML = html;
  r2.classList.remove('hidden');
  r2.onclick = (e) => { if (e.target === r2) closeOverlayModal(); };
}
function closeModal(forceAll = false) {
  const closeAll = forceAll === true;
  if (!closeAll && closeOverlayModal()) return;
  closeOverlayModal();
  stopModalTimers();
  state.mobileSheetOpen = false;
  const root = document.getElementById('modal-root'); if (!root) return;
  root.classList.add('hidden'); root.innerHTML = '';
}
function openModal(html, isMobileSheet = false) {
  closeOverlayModal();
  stopModalTimers();
  state.mobileSheetOpen = isMobileSheet;
  const root = document.getElementById('modal-root'); if (!root) return;
  root.innerHTML = html; root.classList.remove('hidden');
  root.onclick = (e) => { if (e.target === root) closeModal(true); };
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

function getSmartScheduleConfig() {
  const base = typeof getDefaultSmartScheduleConfig === 'function'
    ? getDefaultSmartScheduleConfig()
    : { includeStrength: true, strengthDays: 3, includeRun: true, runDays: 1, includeStretch: true, strengthStyle: 'auto', compressPriority: 'strength_first' };
  const raw = state.weeklySplit?.smartConfig || {};
  return {
    includeStrength: raw.includeStrength !== undefined ? Boolean(raw.includeStrength) : base.includeStrength,
    strengthDays: Math.max(1, Math.min(6, Number(raw.strengthDays) || base.strengthDays)),
    includeRun: raw.includeRun !== undefined ? Boolean(raw.includeRun) : base.includeRun,
    runDays: Math.max(1, Math.min(3, Number(raw.runDays) || base.runDays)),
    includeStretch: raw.includeStretch !== undefined ? Boolean(raw.includeStretch) : base.includeStretch,
    strengthStyle: ['auto', 'ppl', 'upper_lower', 'full_body'].includes(raw.strengthStyle) ? raw.strengthStyle : 'auto',
    compressPriority: ['strength_first', 'keep_run'].includes(raw.compressPriority) ? raw.compressPriority : 'strength_first'
  };
}

function generateSmartWeeklyDays(cfgInput = null) {
  const cfg = cfgInput || getSmartScheduleConfig();
  const offCode = cfg.includeStretch ? 'stretch' : 'rest';
  const strCount = cfg.includeStrength ? Math.max(1, Math.min(6, Number(cfg.strengthDays) || 3)) : 0;
  const maxRun = Math.max(0, 7 - strCount);
  const runCount = cfg.includeRun ? Math.min(maxRun, Math.max(1, Math.min(3, Number(cfg.runDays) || 1))) : 0;
  const activeCount = Math.min(7, strCount + runCount);
  if (activeCount === 0) return Array(7).fill(offCode);

  // 1) Choose base strength sequence
  let strSeq = [];
  if (strCount > 0) {
    if (cfg.strengthStyle === 'full_body') {
      strSeq = Array(strCount).fill('full_body');
    } else if (cfg.strengthStyle === 'upper_lower') {
      strSeq = ['upper', 'lower', 'upper', 'lower', 'upper', 'lower'].slice(0, strCount);
    } else if (cfg.strengthStyle === 'ppl') {
      strSeq = ['push', 'pull', 'legs', 'push', 'pull', 'legs'].slice(0, strCount);
    } else {
      // 'auto' smart split by strength frequency
      if (strCount <= 2) strSeq = Array(strCount).fill('full_body');
      else if (strCount === 3) strSeq = ['push', 'legs', 'pull'];
      else if (strCount === 4) strSeq = ['upper', 'lower', 'push', 'pull'];
      else if (strCount === 5) strSeq = ['push', 'pull', 'legs', 'upper', 'lower'];
      else strSeq = ['push', 'pull', 'legs', 'push', 'pull', 'legs'];
    }
  }

  // 2) Smart priority rotation using 29-zone recovery & 7d volume deficits
  if (strSeq.length >= 2 && new Set(strSeq).size > 1 && typeof computeMuscleRecoveryMap === 'function') {
    try {
      const recMap = computeMuscleRecoveryMap().groupRecovery || {};
      const scoreCode = (code) => {
        const ms = SPLIT_DAY_MAP[code]?.muscles || [];
        if (!ms.length) return 50;
        return ms.reduce((acc, m) => acc + (Number.isFinite(recMap[m]) ? recMap[m] : 100), 0) / ms.length;
      };
      // Rotate sequence so the most recovered split starts earliest, while keeping alternating rhythm
      let bestIdx = 0;
      let bestScore = -1;
      strSeq.forEach((c, i) => {
        const sc = scoreCode(c);
        if (sc > bestScore) { bestScore = sc; bestIdx = i; }
      });
      if (bestIdx > 0) {
        strSeq = [...strSeq.slice(bestIdx), ...strSeq.slice(0, bestIdx)];
      }
    } catch (_) {}
  }

  // 3) Balanced weekday slot templates (0=Mon .. 6=Sun)
  const slotTemplates = {
    1: [2],
    2: [1, 4],
    3: [0, 2, 4],
    4: [0, 2, 4, 5],
    5: [0, 1, 3, 4, 5],
    6: [0, 1, 2, 3, 4, 5],
    7: [0, 1, 2, 3, 4, 5, 6]
  };
  const slots = slotTemplates[activeCount] || [0, 2, 4, 5];
  const days = Array(7).fill(offCode);

  // 4) Interleave strength & run slots so running isn't directly adjacent to legs/lower whenever possible
  if (runCount === 0) {
    slots.forEach((dayIdx, i) => { days[dayIdx] = strSeq[i] || 'full_body'; });
  } else if (strCount === 0) {
    slots.forEach((dayIdx, i) => { days[dayIdx] = (runCount >= 3 && i === 1) ? 'hiit' : 'zone2'; });
  } else {
    // Pick run slot positions spread cleanly across active slots
    const runSlotPositions = new Set();
    if (runCount === 1) {
      runSlotPositions.add(slots.length - 1); // e.g., Sat for 4-day [Mon, Wed, Fri, Sat]
    } else if (runCount === 2) {
      runSlotPositions.add(Math.floor(slots.length / 2));
      runSlotPositions.add(slots.length - 1);
    } else {
      for (let i = 0; i < runCount; i++) {
        runSlotPositions.add(Math.min(slots.length - 1, Math.round(((i + 1) * slots.length) / (runCount + 1))));
      }
      while (runSlotPositions.size < runCount) {
        for (let i = slots.length - 1; i >= 0 && runSlotPositions.size < runCount; i--) runSlotPositions.add(i);
      }
    }

    // Reorder strSeq so that the slot right before a run slot is NOT legs/lower if avoidable
    const sQueue = [...strSeq];
    let sPtr = 0;
    let rPtr = 0;
    slots.forEach((dayIdx, pos) => {
      if (runSlotPositions.has(pos)) {
        days[dayIdx] = (runCount >= 2 && rPtr === 1) ? 'hiit' : 'zone2';
        rPtr++;
      } else {
        days[dayIdx] = sQueue[sPtr++] || 'full_body';
      }
    });

    // Avoid legs/lower immediately preceding or following a run day by swapping with an upper/pull/push day
    const isLegDay = (c) => c === 'legs' || c === 'lower';
    const isRunDay = (c) => c === 'zone2' || c === 'hiit';
    for (let d = 0; d < 7; d++) {
      if (isLegDay(days[d]) && ((d > 0 && isRunDay(days[d - 1])) || (d < 6 && isRunDay(days[d + 1])))) {
        const swapIdx = days.findIndex((c, idx) =>
          idx !== d && !isLegDay(c) && !isRunDay(c) && c !== 'rest' && c !== 'stretch' &&
          !(idx > 0 && isRunDay(days[idx - 1])) && !(idx < 6 && isRunDay(days[idx + 1]))
        );
        if (swapIdx >= 0) {
          const tmp = days[d];
          days[d] = days[swapIdx];
          days[swapIdx] = tmp;
        }
      }
    }
  }

  return days;
}

function rebuildSmartWeeklySchedule(cfgOverride = null) {
  const cfg = cfgOverride ? { ...getSmartScheduleConfig(), ...cfgOverride } : getSmartScheduleConfig();
  const nextDays = generateSmartWeeklyDays(cfg);
  state.weeklySplit = {
    presetId: 'smart_dynamic',
    days: nextDays,
    smartConfig: cfg,
    lockedDays: {}
  };
  savePersisted();
  return state.weeklySplit;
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
    const dayStretchLogs = (state.stretchLogs || []).filter(s => s.date === iso);
    const stretched = dayStretchLogs.length > 0;
    const stretchMins = dayStretchLogs.reduce((acc, s) => acc + (Number(s.minutes) || 5), 0);
    const schedCode = split.days?.[i] || 'rest';
    const actualCode = trained ? inferSplitCodeFromLogs(dayLogs) : null;
    if (trained && actualCode) trainedCodesThisWeek.add(actualCode);
    const actualMuscles = trained
      ? Array.from(new Set(dayLogs.flatMap(l => l.muscles || []))).map(m => MUSCLE_MAP[m]?.name || m)
      : [];
    const actualMeta = actualCode ? (SPLIT_DAY_MAP[actualCode] || SPLIT_DAY_MAP.full_body) : null;
    const doneTag = trained
      ? (actualMeta?.doneShort || (actualMuscles[0] ? actualMuscles[0].slice(0, 1) : '練'))
      : '';
    return {
      idx: i, lbl, shortLbl: lbl.slice(1), iso,
      isToday: iso === todayISO, isPast: iso < todayISO,
      trained, stretched, stretchMins, dayLogs, actualCode,
      actualMeta,
      actualMuscles,
      doneTag,
      isLocked: Boolean(split.lockedDays?.[i]),
      schedCode, sched: SPLIT_DAY_MAP[schedCode] || SPLIT_DAY_MAP.rest,
      smartCode: schedCode, smartMeta: SPLIT_DAY_MAP[schedCode] || SPLIT_DAY_MAP.rest,
      adapted: false, adaptReason: ''
    };
  });

  const isOffCode = (c) => c === 'rest' || c === 'stretch';
  const isRunCode = (c) => c === 'zone2' || c === 'hiit';
  const isLegCode = (c) => c === 'legs' || c === 'lower';
  let weekBanner = '';
  let wasCompressed = false;
  let wasRolledOver = false;

  if (split.presetId === 'smart_dynamic') {
    const cfg = getSmartScheduleConfig();
    const offCode = cfg.includeStretch ? 'stretch' : 'rest';
    const targetStr = cfg.includeStrength ? Math.max(1, Math.min(6, Number(cfg.strengthDays) || 3)) : 0;
    const targetRun = cfg.includeRun ? Math.min(Math.max(0, 7 - targetStr), Math.max(1, Math.min(3, Number(cfg.runDays) || 1))) : 0;

    // Count completed & locked sessions this week
    let doneStr = 0, doneRun = 0, lockedStr = 0, lockedRun = 0;
    const missedPastActive = [];
    const coveredSplits = new Set();
    days.forEach(d => {
      if (d.trained) {
        if (isRunCode(d.actualCode)) doneRun++;
        else if (!isOffCode(d.actualCode)) {
          doneStr++;
          coveredSplits.add(d.actualCode);
          if (d.actualCode === 'upper') { coveredSplits.add('push'); coveredSplits.add('pull'); }
          if (d.actualCode === 'lower') coveredSplits.add('legs');
        }
      } else if (d.isPast) {
        d.missed = !isOffCode(d.schedCode);
        if (d.missed) missedPastActive.push(d);
      } else if (d.isLocked) {
        if (isRunCode(d.schedCode)) lockedRun++;
        else if (!isOffCode(d.schedCode)) { lockedStr++; coveredSplits.add(d.schedCode); }
      }
    });

    const openDays = days.filter(d => !d.isPast && !d.trained && !d.isLocked);
    const needStr = Math.max(0, targetStr - doneStr - lockedStr);
    const needRun = Math.max(0, targetRun - doneRun - lockedRun);
    const totalNeed = needStr + needRun;

    // Check if yesterday was trained (to avoid back-to-back same muscle)
    const todayIdx = days.findIndex(d => d.isToday);
    const yestDay = todayIdx > 0 ? days[todayIdx - 1] : null;
    const prevActualCode = yestDay?.trained ? yestDay.actualCode : null;

    // Determine whether we need to dynamically roll over / compress open remaining days
    const hasConflict = openDays.some((d, idx) => {
      if (isOffCode(d.schedCode)) return false;
      const prev = idx === 0 ? prevActualCode : openDays[idx - 1].schedCode;
      return prev && prev === d.schedCode && !isRunCode(d.schedCode);
    });
    const scheduledOpenActive = openDays.filter(d => !isOffCode(d.schedCode)).length;
    const hasAnyHistory = Array.isArray(state.history) && state.history.length > 0;
    const needRebalance = hasAnyHistory && (missedPastActive.length > 0 || totalNeed !== scheduledOpenActive || hasConflict);

    if (openDays.length > 0 && needRebalance) {
      // Build ordered base strength queue and filter out splits already trained this week
      let baseStr = [];
      if (cfg.strengthStyle === 'full_body') baseStr = Array(targetStr).fill('full_body');
      else if (cfg.strengthStyle === 'upper_lower') baseStr = ['upper', 'lower', 'upper', 'lower', 'upper', 'lower'].slice(0, targetStr);
      else if (cfg.strengthStyle === 'ppl') baseStr = ['push', 'pull', 'legs', 'push', 'pull', 'legs'].slice(0, targetStr);
      else {
        if (targetStr <= 2) baseStr = Array(targetStr).fill('full_body');
        else if (targetStr === 3) baseStr = ['push', 'legs', 'pull'];
        else if (targetStr === 4) baseStr = ['upper', 'lower', 'push', 'pull'];
        else if (targetStr === 5) baseStr = ['push', 'pull', 'legs', 'upper', 'lower'];
        else baseStr = ['push', 'pull', 'legs', 'push', 'pull', 'legs'];
      }
      const remStrPool = [];
      const usedOnce = new Set(coveredSplits);
      baseStr.forEach(c => {
        if (usedOnce.has(c)) { usedOnce.delete(c); return; }
        remStrPool.push(c);
      });
      while (remStrPool.length < needStr) {
        const nextFill = ['legs', 'pull', 'push', 'upper', 'full_body'].find(c => !coveredSplits.has(c) && !remStrPool.includes(c)) || 'full_body';
        remStrPool.push(nextFill);
      }

      let allocStr = 0, allocRun = 0;
      let strQueue = [];
      const openSlots = openDays.length;

      if (totalNeed <= openSlots) {
        // Case 1: Full Rollover — enough remaining days, zero loss
        allocStr = needStr;
        allocRun = needRun;
        strQueue = remStrPool.slice(0, allocStr);
        if (missedPastActive.length > 0) wasRolledOver = true;
      } else {
        // Case 2: Graceful Compression — fewer days left than needed
        wasCompressed = true;
        if (cfg.compressPriority === 'keep_run' && needRun > 0 && openSlots >= 2) {
          allocRun = 1;
          allocStr = Math.min(needStr, Math.max(0, openSlots - 1));
        } else {
          allocStr = Math.min(needStr, openSlots);
          allocRun = Math.min(needRun, Math.max(0, openSlots - allocStr));
        }

        if (allocStr === 1 && needStr >= 2) {
          strQueue = ['full_body'];
        } else if (allocStr === 2 && needStr >= 3) {
          const wantsLegs = remStrPool.some(c => isLegCode(c) || c === 'full_body');
          const wantsUpper = remStrPool.some(c => ['push', 'pull', 'upper', 'shoulders_arms'].includes(c));
          strQueue = (wantsLegs && wantsUpper) ? ['upper', 'legs'] : ['full_body', 'full_body'];
        } else {
          strQueue = remStrPool.slice(0, allocStr);
        }
      }

      // Avoid putting same split as yesterday first in strQueue
      if (prevActualCode && strQueue.length >= 2 && strQueue[0] === prevActualCode) {
        const altIdx = strQueue.findIndex(c => c !== prevActualCode);
        if (altIdx > 0) { const tmp = strQueue[0]; strQueue[0] = strQueue[altIdx]; strQueue[altIdx] = tmp; }
      }

      // Build run queue
      const runQueue = Array.from({ length: allocRun }, (_, i) => (allocRun >= 2 && i === 1) ? 'hiit' : 'zone2');
      const activeTotal = strQueue.length + runQueue.length;

      // Choose which indices within openDays get active workouts
      const assigned = Array(openSlots).fill(offCode);
      if (activeTotal > 0) {
        // Always pull today (slot 0) into active if missed past active day or tight on time!
        const activePositions = [];
        if (activeTotal >= openSlots) {
          for (let i = 0; i < openSlots; i++) activePositions.push(i);
        } else if (missedPastActive.length > 0 || !yestDay?.trained) {
          // Front-load slot 0 (today) so yesterday's rest automatically shifts missed workout to today!
          activePositions.push(0);
          const remCount = activeTotal - 1;
          if (remCount > 0) {
            const avail = openSlots - 1;
            for (let k = 0; k < remCount; k++) {
              const pos = 1 + Math.min(avail - 1, Math.round(((k + 1) * avail) / (remCount + 1)));
              if (!activePositions.includes(pos)) activePositions.push(pos);
            }
            for (let p = 1; p < openSlots && activePositions.length < activeTotal; p++) {
              if (!activePositions.includes(p)) activePositions.push(p);
            }
            activePositions.sort((a, b) => a - b);
          }
        } else {
          // Yesterday was trained and plenty of time left: keep natural spacing (can rest today if openSlots > activeTotal)
          const startPos = (openSlots - activeTotal >= 1) ? 1 : 0;
          const span = openSlots - startPos;
          for (let k = 0; k < activeTotal; k++) {
            const pos = startPos + Math.min(span - 1, Math.floor((k * span) / activeTotal));
            if (!activePositions.includes(pos)) activePositions.push(pos);
          }
          for (let p = startPos; p < openSlots && activePositions.length < activeTotal; p++) {
            if (!activePositions.includes(p)) activePositions.push(p);
          }
          activePositions.sort((a, b) => a - b);
        }

        // Place strength & run into activePositions (put run at end, and avoid legs adjacent to run)
        const combined = [...strQueue, ...runQueue];
        activePositions.forEach((pos, i) => { assigned[pos] = combined[i] || offCode; });

        // Swap legs away from run if adjacent
        for (let p = 0; p < openSlots; p++) {
          if (isLegCode(assigned[p]) && ((p > 0 && isRunCode(assigned[p - 1])) || (p < openSlots - 1 && isRunCode(assigned[p + 1])))) {
            const swapP = assigned.findIndex((c, idx) =>
              idx !== p && !isLegCode(c) && !isRunCode(c) && !isOffCode(c) &&
              !(idx > 0 && isRunCode(assigned[idx - 1])) && !(idx < openSlots - 1 && isRunCode(assigned[idx + 1]))
            );
            if (swapP >= 0) { const t = assigned[p]; assigned[p] = assigned[swapP]; assigned[swapP] = t; }
          }
        }
      }

      // Apply assigned smartCodes to openDays
      openDays.forEach((d, i) => {
        const pick = assigned[i];
        d.smartCode = pick;
        d.smartMeta = SPLIT_DAY_MAP[pick] || SPLIT_DAY_MAP.rest;
        if (pick !== d.schedCode) {
          d.adapted = true;
          d.adaptReason = wasCompressed
            ? `本週剩餘天數不足，自動濃縮為「${d.smartMeta.short}」`
            : `前日未練視為休息，已順延為「${d.smartMeta.short}」`;
        }
      });

      // Build human-readable summary banner
      const plannedLabels = assigned.filter(c => !isOffCode(c)).map(c => SPLIT_DAY_MAP[c]?.short || c);
      if (wasCompressed && plannedLabels.length > 0) {
        const modeLbl = cfg.compressPriority === 'keep_run' ? '保留跑步' : '重訓優先';
        weekBanner = `本週剩 ${openSlots} 天（${modeLbl}）· 已自動濃縮為 ${plannedLabels.join('＋')}`;
      } else if (wasRolledOver && openDays[0]?.adapted && !isOffCode(openDays[0].smartCode)) {
        weekBanner = `前日未練已視為休息 · 自動順延「${openDays[0].smartMeta.short}」至今日`;
      }
    }
  } else {
    // Classic fixed-template gentle conflict avoidance
    const coreCycle = ['push', 'pull', 'legs', 'zone2', 'upper', 'lower'];
    const plannedSoFar = new Set(trainedCodesThisWeek);
    let prevCode = null;
    days.forEach((d) => {
      if (d.trained) { prevCode = d.actualCode; return; }
      if (d.isPast) { d.missed = !isOffCode(d.schedCode); prevCode = null; return; }
      if (isOffCode(d.schedCode)) { prevCode = null; return; }
      if (d.isLocked) { plannedSoFar.add(d.schedCode); prevCode = d.schedCode; return; }

      let pick = d.schedCode;
      let reason = '';
      const isCardio = isRunCode(pick);
      const conflictWithPrev = prevCode && prevCode === pick && !isCardio;
      const alreadyDoneEarly = trainedCodesThisWeek.has(pick) && !plannedSoFar.has('legs') && !isCardio;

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
  }

  const hasAnyAdapt = days.some(d => d.adapted);
  return { days, hasAnyAdapt, weekBanner, wasCompressed, wasRolledOver };
}

function applySmartWeekSchedule() {
  const { days } = computeSmartWeekSchedule();
  if (!state.weeklySplit) state.weeklySplit = getDefaultWeeklySplit();
  const nextDays = days.map(d => (d.trained || d.isPast) ? d.schedCode : d.smartCode);
  state.weeklySplit = {
    ...state.weeklySplit,
    presetId: state.weeklySplit.presetId === 'smart_dynamic' ? 'smart_dynamic' : 'custom',
    days: nextDays
  };
  savePersisted();
  return true;
}

function generateDynamicWarmup(mode = 'full') {
  const shields = new Set(state.injuryShields || []);
  const muscles = new Set();
  let hasRun = false;
  (state.queue || []).forEach(q => {
    const ex = EX_MAP[q.id];
    if (!ex) return;
    muscles.add(ex.muscle);
    if (/run|shuttle|sprint|mach_|pogo/i.test(ex.id)) hasRun = true;
  });
  let focus = '全身 RAMP 動態激活';
  if (muscles.size === 0) {
    const today = getTodaySplitInfo();
    (today.meta?.muscles || []).forEach(m => muscles.add(m));
  }
  const hasLower = muscles.has('legs') || muscles.has('power') || muscles.has('cardio');
  const hasPush = muscles.has('chest') || muscles.has('shoulders');
  const hasPull = muscles.has('back') || muscles.has('arms');
  const isQuick = mode === 'quick';
  const stepSec = isQuick ? 45 : 60;

  let steps = [];
  if (hasRun && !hasPush && !hasPull) {
    focus = isQuick ? '跑前 3 分鐘快速喚醒' : '跑前 6 分鐘 RAMP 馬克操開機';
    steps = [
      { name: '世界最偉大伸展（左右開髖）', pose: 'st_world_greatest', eq: 'bodyweight', sec: stepSec, cue: '大弓箭步展開髖屈肌並旋轉胸椎，喚醒跑姿活動度。' },
      { name: '靠牆脛前肌提舉（護脛暖身）', pose: 'bw_tibialis_raise', eq: 'bodyweight', sec: stepSec, cue: '15 下輕快勾腳，啟動小腿前側減震肌群預防脛骨痛。' },
      { name: '徒手臀橋啟動臀大肌', pose: 'glute_bridge', eq: 'bodyweight', sec: stepSec, cue: '15 下喚醒伸髖推進肌群，避免跑步代償腿後側。' },
      shields.has('knee')
        ? { name: '屈膝比目魚肌與足踝活動', pose: 'st_soleus_calf', eq: 'bodyweight', sec: stepSec, cue: '護膝模式：溫和活動足踝背屈角度，免跳躍。' }
        : { name: '阿基里斯腱彈簧跳（Pogo）', pose: 'plyo_pogo_jump', eq: 'bodyweight', sec: stepSec, cue: '輕快短觸地彈跳 15–20 秒，喚醒阿基里斯腱彈性剛性。' },
      shields.has('knee')
        ? { name: '跪姿弓箭步動態開髖', pose: 'st_hip_flexor', eq: 'bodyweight', sec: stepSec, cue: '溫和延展髖屈肌，提升步幅流暢度。' }
        : { name: '馬克操 A-Skip 抬腿墊步', pose: 'mach_a_skip', eq: 'bodyweight', sec: stepSec, cue: '提膝勾腳背＋中足落地，建立高步頻神經節奏。' },
      { name: '推牆直膝腓腸肌動態伸展', pose: 'st_wall_calf_gastroc', eq: 'bodyweight', sec: stepSec, cue: '每側 20 秒輕快動態踩地，準備正式開跑。' }
    ];
  } else if (hasLower && !hasPush && !hasPull) {
    focus = isQuick ? '下肢 3 分鐘快速開髖' : '下肢 6 分鐘 RAMP 動態激活';
    steps = [
      { name: '貓牛式脊椎流動', pose: 'st_cat_cow', eq: 'bodyweight', sec: stepSec, cue: '逐節活動胸椎與骨盆，吸氣開胸、呼氣拱背。' },
      { name: '世界最偉大伸展（左右交替）', pose: 'st_world_greatest', eq: 'bodyweight', sec: stepSec, cue: '大弓箭步展開髖屈肌並旋轉胸椎向天。' },
      { name: '靠牆脛前肌提舉（足踝暖身）', pose: 'bw_tibialis_raise', eq: 'bodyweight', sec: stepSec, cue: '15 下啟動小腿前側，提升深蹲足踝穩定度。' },
      { name: '跪姿弓箭步動態開髖', pose: 'st_hip_flexor', eq: 'bodyweight', sec: stepSec, cue: '夾臀微向前推，喚醒髂腰肌與骨盆穩定。' },
      { name: '徒手臀橋激活臀大肌', pose: 'glute_bridge', eq: 'bodyweight', sec: stepSec, cue: '腳跟發力頂髖 15 下，確保深蹲硬舉時臀肌率先啟動。' },
      shields.has('knee')
        ? { name: '屈膝比目魚肌與踝關節活動', pose: 'st_soleus_calf', eq: 'bodyweight', sec: stepSec, cue: '護膝模式：溫和活動足踝背屈角度，免跳躍。' }
        : { name: '徒手控制深蹲（慢下快起）', pose: 'air_squat', eq: 'bodyweight', sec: stepSec, cue: '全幅度 10–12 下潤滑膝髖關節並提升核心溫度。' }
    ];
  } else if (hasPush && !hasLower) {
    focus = isQuick ? '推日肩胸 3 分鐘快熱' : '推日肩胸 6 分鐘 RAMP 激活';
    steps = [
      { name: '貓牛式胸椎預熱', pose: 'st_cat_cow', eq: 'bodyweight', sec: stepSec, cue: '打開僵硬胸椎，避免推舉時腰椎代償。' },
      { name: '仰臥開書胸椎旋轉', pose: 'st_open_book', eq: 'bodyweight', sec: stepSec, cue: '左右各 6 次動態開展胸大肌與胸椎旋轉度。' },
      { name: '靠牆天使肩胛滑動', pose: 'st_wall_angel', eq: 'bodyweight', sec: stepSec, cue: 'W 至 Y 字慢速滑動，活化下斜方肌穩定肩峰。' },
      { name: '俯臥 Y-T-W 肩胛穩定', pose: 'bw_prone_ytw', eq: 'bodyweight', sec: stepSec, cue: '10 下啟動下斜方與肩袖力偶，臥推肩推更穩。' },
      { name: '彈力帶水平拉開（活化後束）', pose: 'band_pull_apart', eq: 'band', sec: stepSec, cue: '輕阻力 15 下啟動旋轉肌袖與肩胛後收。' },
      shields.has('wrist')
        ? { name: '前臂屈肌溫和伸展', pose: 'st_wrist', eq: 'bodyweight', sec: stepSec, cue: '護腕模式：溫和活動腕關節屈伸角度。' }
        : { name: '前鋸肌肩胛伏地挺身', pose: 'bw_scapular_pushup', eq: 'bodyweight', sec: stepSec, cue: '直臂前引肩胛 12 下喚醒前鋸肌，保護肩峰。' }
    ];
  } else if (hasPull && !hasLower) {
    focus = isQuick ? '拉日背闊 3 分鐘快熱' : '拉日背闊 6 分鐘 RAMP 激活';
    steps = [
      { name: '貓牛式脊椎流動', pose: 'st_cat_cow', eq: 'bodyweight', sec: stepSec, cue: '建立肩胛下沉與胸椎伸展控制感。' },
      { name: '穿針引線胸椎旋轉', pose: 'st_thread_needle', eq: 'bodyweight', sec: stepSec, cue: '鬆開中上背菱形肌與肩胛內側緊繃。' },
      { name: '靠牆天使肩胛啟動', pose: 'st_wall_angel', eq: 'bodyweight', sec: stepSec, cue: '強化肩胛上迴旋與下斜方肌神經募集。' },
      { name: '俯臥 Y-T-W 肩胛穩定', pose: 'bw_prone_ytw', eq: 'bodyweight', sec: stepSec, cue: '精準喚醒中下斜方與菱形肌，找回夾背體感。' },
      { name: '彈力帶水平拉開', pose: 'band_pull_apart', eq: 'band', sec: stepSec, cue: '15 下預熱後三角與肩袖肌群。' },
      { name: '扶牆二頭與前臂動態延展', pose: 'st_wall_bicep', eq: 'bodyweight', sec: stepSec, cue: '輕柔拉長二頭肌腱與前臂屈肌，準備抓握負重。' }
    ];
  } else {
    focus = isQuick ? '全身 3 分鐘快速開機' : '全身 6 分鐘 RAMP 動態激活';
    steps = [
      { name: '貓牛式脊椎啟動', pose: 'st_cat_cow', eq: 'bodyweight', sec: stepSec, cue: '從頸椎到腰椎逐節喚醒神經控制。' },
      { name: '世界最偉大伸展', pose: 'st_world_greatest', eq: 'bodyweight', sec: stepSec, cue: '一次打開髖屈肌、膕繩肌與胸椎旋轉。' },
      { name: '靠牆天使肩胛激活', pose: 'st_wall_angel', eq: 'bodyweight', sec: stepSec, cue: '穩定肩關節與上背姿態。' },
      { name: '前鋸肌肩胛伏地挺身', pose: 'bw_scapular_pushup', eq: 'bodyweight', sec: stepSec, cue: '喚醒前鋸肌與核心剛性。' },
      { name: '徒手臀橋啟動後側鏈', pose: 'glute_bridge', eq: 'bodyweight', sec: stepSec, cue: '12–15 下喚醒臀肌與核心骨盆鎖定。' },
      shields.has('knee') || shields.has('low_back')
        ? { name: '鳥狗式核心抗旋穩定', pose: 'bird_dog', eq: 'bodyweight', sec: stepSec, cue: '保護模式：無衝擊喚醒深層核心與背臀協同。' }
        : { name: '開合跳提升心率與體溫', pose: 'cardio_jumping_jacks', eq: 'bodyweight', sec: stepSec, cue: '輕快節奏提升心率至暖身區間，準備進入主訓。' }
    ];
  }
  if (isQuick) steps = [steps[0], steps[1], steps[3], steps[5]].filter(Boolean);
  const totalSec = steps.reduce((s, x) => s + x.sec, 0);
  const firstQ = (state.queue || []).find(q => { const e = EX_MAP[q.id]; return e && !isCardioEx(e) && e.type === 'compound'; });
  const firstEx = firstQ ? EX_MAP[firstQ.id] : null;
  const firstWorkKg = firstQ ? (Number(firstQ.sets?.find(s => s.type !== 'W')?.weight) || firstEx?.defaultWeight || 0) : 0;
  return { focus, mode, totalMin: Math.max(1, Math.round(totalSec / 60)), totalSec, steps, doneToday: hasWarmupToday(), firstQIdx: firstQ ? state.queue.indexOf(firstQ) : -1, firstEx, firstWorkKg };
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

// =========================================================================
// v12.5 DYNAMIC SMART WORKOUT GENERATOR (~18-22 SETS, DB & BODYWEIGHT FIRST)
// =========================================================================
function buildDynamicSmartWorkout(seedOffset = 0) {
  const todayISO = formatDateISO(new Date());
  const todayLogs = (state.history || []).filter(h => h.date === todayISO);
  const todayMuscles = Array.from(new Set(todayLogs.flatMap(l => (l.muscles || []))));
  const todayMuscleNames = todayMuscles.map(m => MUSCLE_MAP[m]?.name).filter(Boolean);
  const trainedToday = todayLogs.length > 0;

  const todaySplit = typeof getTodaySplitInfo === 'function' ? getTodaySplitInfo() : null;
  const meso = typeof getMesocyclePhase === 'function' ? getMesocyclePhase() : { isDeload: false };
  const isDeload = Boolean(meso.isDeload);
  const splitCode = todaySplit?.dayCode || '';
  const isFreeform = (state.weeklySplit?.presetId || '') === 'freeform';
  const splitMuscles = (!isFreeform && !trainedToday && Array.isArray(todaySplit?.meta?.muscles)) ? todaySplit.meta.muscles : [];

  const recMap = computeMuscleRecoveryMap();
  const groupRec = recMap.groupRecovery || {};
  const fb = analyzeCoachFeedback();
  const deficitMap = {};
  (fb.deficits || []).forEach(d => { deficitMap[d.id] = d; });

  const activeGym = state.activeGym || '';
  const seed = Math.max(0, Number(seedOffset) || 0);

  // If today's schedule is a Cardio / Running day (and not yet trained), recommend cardio + core
  if (!isFreeform && !trainedToday && (splitCode === 'zone2' || splitCode === 'hiit')) {
    const cardioPool = EXERCISES.filter(ex => ex && isCardioEx(ex) && (!activeGym || isExerciseAvailableAtGym(ex, activeGym)));
    const wantHiit = splitCode === 'hiit';
    const sortedCardio = cardioPool.sort((a, b) => {
      const aMatch = wantHiit ? (hasTag(a, 'hiit') ? 1 : 0) : (!hasTag(a, 'hiit') ? 1 : 0);
      const bMatch = wantHiit ? (hasTag(b, 'hiit') ? 1 : 0) : (!hasTag(b, 'hiit') ? 1 : 0);
      return bMatch - aMatch;
    });
    const picked = [];
    if (sortedCardio.length) {
      const cEx = sortedCardio[seed % sortedCardio.length];
      picked.push({ id: cEx.id, ex: cEx, sets: wantHiit ? 4 : 1 });
    }
    const coreEx = EXERCISES.find(ex => ex && ex.muscle === 'core' && ex.equipment === 'bodyweight' && !checkWholeSessionConflict(picked, ex));
    if (coreEx) picked.push({ id: coreEx.id, ex: coreEx, sets: isDeload ? 2 : 3 });
    const totalSets = picked.reduce((s, p) => s + p.sets, 0);
    return {
      trainedToday,
      todayMuscleNames,
      readyNames: [wantHiit ? '間歇心肺' : 'Zone 2 跑步'],
      title: wantHiit ? '今日排程：HIIT 心肺＋核心' : '今日排程：Zone 2 跑步＋核心',
      reason: `已對齊今日週排程「${todaySplit?.meta?.label || '跑步有氧'}」${isDeload ? '（減量週輕強度）' : ''}，保護關節同時累積有氧基底。`,
      totalSets,
      items: picked
    };
  }

  const majorIds = ['chest', 'back', 'legs', 'shoulders', 'arms', 'core'];
  const rankedMuscles = majorIds.map(id => {
    const rec = Number.isFinite(groupRec[id]) ? groupRec[id] : 100;
    const def = deficitMap[id] || { done: 0, target: 10, ratio: 0 };
    const trainedNow = todayMuscles.includes(id);
    // Heavily favor >=80% recovered & under-trained muscles; align with today's scheduled split
    let score = rec * 1.15 + Math.max(0, 1 - (def.ratio || 0)) * 55;
    if (splitMuscles.includes(id)) score += 55;
    if (trainedNow) score -= 90;
    if (rec < 65) score -= 60;
    if (id === 'core' || id === 'arms') score -= 12;
    return { id, rec, ratio: def.ratio || 0, score };
  }).sort((a, b) => b.score - a.score);

  const primaryM = rankedMuscles[0]?.id || 'back';
  const secondaryM = rankedMuscles[1]?.id || 'legs';
  const tertiaryM = rankedMuscles.find(m => m.id !== primaryM && m.id !== secondaryM && m.rec >= 75)?.id || 'core';
  const targetMuscles = [primaryM, secondaryM, tertiaryM];
  const readyNames = rankedMuscles.filter(m => m.rec >= 80 && !todayMuscles.includes(m.id)).slice(0, 3).map(m => MUSCLE_MAP[m.id]?.name).filter(Boolean);

  const equipWeight = (eq) => {
    if (eq === 'dumbbell' || eq === 'bodyweight') return 50;
    if (eq === 'band' || eq === 'kettlebell' || eq === 'pullup_bar') return 22;
    if (eq === 'cable') return 14;
    return 4;
  };

  // Slot plan: 6 exercises totaling 20 working sets normally, or 13 sets (~35% reduction) during Deload Week
  const slotPlan = isDeload ? [
    { muscle: primaryM, wantType: 'compound', sets: 3 },
    { muscle: secondaryM, wantType: 'compound', sets: 2 },
    { muscle: primaryM, wantType: 'any', sets: 2 },
    { muscle: secondaryM, wantType: 'any', sets: 2 },
    { muscle: tertiaryM, wantType: 'any', sets: 2 },
    { muscle: primaryM === 'core' ? secondaryM : 'core', wantType: 'any', sets: 2 }
  ] : [
    { muscle: primaryM, wantType: 'compound', sets: 4 },
    { muscle: secondaryM, wantType: 'compound', sets: 4 },
    { muscle: primaryM, wantType: 'any', sets: 3 },
    { muscle: secondaryM, wantType: 'any', sets: 3 },
    { muscle: tertiaryM, wantType: 'any', sets: 3 },
    { muscle: primaryM === 'core' ? secondaryM : 'core', wantType: 'any', sets: 3 }
  ];

  const picked = [];
  const pickedIds = new Set();

  slotPlan.forEach((slot, sIdx) => {
    const cands = EXERCISES.filter(ex => {
      if (!ex || pickedIds.has(ex.id) || isCardioEx(ex) || isPowerEx(ex)) return false;
      if (ex.muscle !== slot.muscle) return false;
      if (activeGym && !isExerciseAvailableAtGym(ex, activeGym)) return false;
      if (checkWholeSessionConflict(picked, ex)) return false;
      return true;
    }).map((ex, i) => {
      let sc = equipWeight(ex.equipment);
      if (slot.wantType === 'compound' && ex.type === 'compound') sc += 20;
      if (slot.wantType === 'any' && ex.type === 'isolation') sc += 8;
      if ((state.favorites || []).includes(ex.id)) sc += 6;
      const rot = ((i + seed * 3 + sIdx) % 5) * 3;
      return { ex, sc: sc + rot };
    }).sort((a, b) => b.sc - a.sc);

    if (cands.length) {
      const chosen = cands[0].ex;
      pickedIds.add(chosen.id);
      picked.push({ id: chosen.id, ex: chosen, sets: slot.sets });
    }
  });

  const totalSets = picked.reduce((s, p) => s + p.sets, 0);
  const focusNames = Array.from(new Set(targetMuscles.slice(0, 2).map(id => MUSCLE_MAP[id]?.name).filter(Boolean)));
  const alignTag = (!isFreeform && !trainedToday && splitMuscles.length && todaySplit?.meta?.short) ? `對齊${todaySplit.meta.short} · ` : '';
  const title = `${alignTag}${focusNames.join('＋')} ${isDeload ? '減量組課' : '動態自組課表'}`;
  const reason = trainedToday
    ? `今日已完成「${todayMuscleNames.join('、') || '訓練'}」；若還想加練，已自動避開剛練肌群並優先挑選啞鈴／徒手動作。`
    : `${alignTag ? `已對齊今日排程「${todaySplit.meta.label}」並` : ''}依 29 區恢復度鎖定「${focusNames.join('、')}」，優先配置啞鈴與徒手動作${isDeload ? `（減量週自動降量至 ${totalSets} 組）` : `（共 ${totalSets} 組）`}。`;

  return {
    trainedToday,
    todayMuscleNames,
    readyNames: readyNames.length ? readyNames : focusNames,
    title,
    reason,
    totalSets,
    items: picked
  };
}


