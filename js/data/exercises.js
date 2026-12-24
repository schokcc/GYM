
// =========================================================================
// EXERCISE DATABASE PART 1: CHEST (18) + BACK (18) + SHOULDERS (16) = 52
// Every exercise includes: primaryMuscles, secondaryMuscles,
// guide: { setup, concentric, eccentric }, mistakes (>= 3), concept pairings.
// =========================================================================
const EXERCISES_PART1 = [
  // ===================== CHEST (18) =====================
  {
    id: 'db_bench_press', name: '啞鈴平板臥推', en: 'Dumbbell Flat Bench Press',
    muscle: 'chest', secondary: ['shoulders', 'arms'], equipment: 'dumbbell', type: 'compound', difficulty: '入門', pose: 'bench_flat_press',
    defaultSets: 4, defaultReps: 10, defaultWeight: 16, unit: '下',
    primaryMuscles: ['胸大肌中束'], secondaryMuscles: ['前束三角肌', '肱三頭肌', '前鋸肌'],
    tags: ['heavyPress', 'anteriorDelt', 'push', 'chestCompound'], breathing: '下放吸氣 · 推起呼氣',
    guide: {
      setup: '仰躺於平椅，雙腳穩踩地面，臀部與肩胛骨貼緊椅面，肩胛後收下壓微挺胸，雙手持啞鈴置於胸側上方、掌心朝腳。',
      concentric: '呼氣啟動胸大肌內夾發力，將啞鈴沿微弧線向上推至胸口正上方，頂峰停頓 0.5 秒但不互撞，手肘保留微彎不完全鎖死。',
      eccentric: '吸氣控制 2–3 秒緩慢下放，手肘與身體保持約 45° 夾角，下放至啞鈴略低於胸線並感受胸大肌充分拉伸。'
    },
    mistakes: [
      '手肘過度外展成 90° T 字型：極易造成肩峰夾擠與肩前側刺痛，應收至約 45°。',
      '腰部過度懸空拱起且臀部離椅：代表重量過重借力，易傷下背並減弱胸肌孤立感。',
      '下放太快利用底部反彈或頂端互撞啞鈴：會流失肌肉張力並增加肩袖拉傷風險。',
      '起槓與放槓時直接往兩側摔落或單手扭腰拿放，極易拉傷旋轉肌袖；應善用大腿膝蓋輔助上推與收回。'
    ],
    concepts: { antagonist: ['db_one_arm_row', 'cable_seated_row'], surrounding: ['cable_face_pull', 'band_pull_apart'], multiAngle: ['db_incline_press', 'db_fly'] },
    stretches: ['st_door_chest', 'st_open_book', 'st_overhead_tricep']
  },
  {
    id: 'db_incline_press', name: '啞鈴上斜臥推', en: 'Incline Dumbbell Press',
    muscle: 'chest', secondary: ['shoulders', 'arms'], equipment: 'dumbbell', type: 'compound', difficulty: '中階', pose: 'bench_incline_press',
    defaultSets: 4, defaultReps: 10, defaultWeight: 14, unit: '下',
    primaryMuscles: ['胸大肌鎖骨部（上胸）'], secondaryMuscles: ['前束三角肌', '肱三頭肌'],
    tags: ['heavyPress', 'anteriorDelt', 'push', 'chestCompound'], breathing: '下放吸氣 · 上推呼氣',
    guide: {
      setup: '將重訓椅調至 30°（過高會轉為練肩），雙腳踩實、肩胛貼緊靠背，啞鈴舉於鎖骨正上方、前臂垂直地面。',
      concentric: '呼氣集中上胸發力向上推起，想像將兩側肱骨往鎖骨中線靠攏，頂端維持張力不聳肩。',
      eccentric: '吸氣慢速下放 2–3 秒至上胸兩側，手肘保持在手腕正下方、與軀幹呈 45° 角。'
    },
    mistakes: [
      '椅背角度調到 45° 以上：前束三角肌接管大部分負荷，上胸刺激大打折扣。',
      '推起時肩膀順勢向前圓肩聳起：會讓肩胛失穩，張力轉移到肩關節。',
      '手腕過度向後折壓：容易造成腕關節痠痛，應保持拳眼朝天、手腕中立。'
    ],
    concepts: { antagonist: ['db_chest_supported_row', 'cable_lat_pulldown'], surrounding: ['cable_face_pull', 'db_rear_fly'], multiAngle: ['db_incline_fly', 'cable_fly_high'] },
    stretches: ['st_door_chest', 'st_open_book', 'st_cross_shoulder']
  },
  {
    id: 'db_decline_press', name: '啞鈴下斜臥推', en: 'Decline Dumbbell Press',
    muscle: 'chest', secondary: ['arms', 'shoulders'], equipment: 'dumbbell', type: 'compound', difficulty: '中階', pose: 'bench_decline_press',
    defaultSets: 3, defaultReps: 10, defaultWeight: 16, unit: '下',
    primaryMuscles: ['胸大肌下束（胸骨肋部）'], secondaryMuscles: ['肱三頭肌', '前束三角肌'],
    tags: ['heavyPress', 'push', 'chestCompound'], breathing: '下放吸氣 · 推起呼氣',
    guide: {
      setup: '調整下斜椅約 -15° 至 -20°，雙腳勾穩腳墊，仰躺收緊肩胛，雙手持啞鈴垂直舉於下胸正上方。',
      concentric: '呼氣垂直向上推起（對地面垂直），專注下胸肌擠壓收縮，避免啞鈴往臉部偏移。',
      eccentric: '吸氣控制下放至下胸外側，手肘微內收約 45°，保持前臂垂直地板。'
    },
    mistakes: [
      '角度過陡（超過 -30°）：容易腦充血不適且上下器械困難，-15° 已足夠針對下胸。',
      '啞鈴軌道往頭頂偏移：會增加肩關節剪切壓力，應始終對準下胸垂直上下。',
      '完成後直接單手丟啞鈴：下斜姿勢極易拉傷肩袖，應先屈膝借力或放於大腿再起身。'
    ],
    concepts: { antagonist: ['cable_lat_pulldown', 'db_one_arm_row'], surrounding: ['cable_face_pull', 'db_rear_fly'], multiAngle: ['db_incline_press', 'cable_fly_low'] },
    stretches: ['st_door_chest', 'st_overhead_tricep']
  },
  {
    id: 'db_fly', name: '啞鈴平板飛鳥', en: 'Dumbbell Flat Chest Fly',
    muscle: 'chest', secondary: ['shoulders'], equipment: 'dumbbell', type: 'isolation', difficulty: '中階', pose: 'bench_flat_fly',
    defaultSets: 3, defaultReps: 12, defaultWeight: 10, unit: '下',
    primaryMuscles: ['胸大肌中束', '胸大肌內側'], secondaryMuscles: ['前束三角肌', '肱二頭肌（穩定）'],
    tags: ['chestIsolation', 'push'], breathing: '展開吸氣 · 合攏呼氣',
    guide: {
      setup: '仰躺平椅、肩胛後收下壓，雙手掌心相對高舉啞鈴於胸口上方，手肘固定微彎約 15–20°。',
      concentric: '呼氣像環抱大樹般以胸肌內夾帶動雙臂畫弧合攏，在胸口上方前 10 公分停住維持張力。',
      eccentric: '吸氣緩慢向兩側展開，手肘角度始終鎖定不變，下放至手肘與肩同高、感到胸肌明顯拉長即止。'
    },
    mistakes: [
      '重量太重把飛鳥做成半臥推：手肘大幅彎曲失去孤立拉伸胸肌的意義。',
      '下放過深低於肩膀平面：會過度拉扯肩關節前囊與二頭肌長頭肌腱。',
      '頂端雙手完全併攏停很久：垂直重力下頂端幾乎無阻力，應留一拳寬維持持續張力。'
    ],
    concepts: { antagonist: ['db_rear_fly', 'band_pull_apart'], surrounding: ['cable_face_pull', 'bw_plank'], multiAngle: ['db_bench_press', 'db_squeeze_press'] },
    stretches: ['st_door_chest', 'st_open_book', 'st_wall_bicep']
  },
  {
    id: 'db_incline_fly', name: '啞鈴上斜飛鳥', en: 'Incline Dumbbell Fly',
    muscle: 'chest', secondary: ['shoulders'], equipment: 'dumbbell', type: 'isolation', difficulty: '中階', pose: 'bench_incline_fly',
    defaultSets: 3, defaultReps: 12, defaultWeight: 8, unit: '下',
    primaryMuscles: ['胸大肌上束（鎖骨部）'], secondaryMuscles: ['前束三角肌'],
    tags: ['chestIsolation', 'push'], breathing: '展開吸氣 · 合攏呼氣',
    guide: {
      setup: '椅背調至 30°，肩胛貼穩靠背，雙手掌心相對舉於上胸上方，手肘微彎鎖定角度。',
      concentric: '呼氣用上胸內收力量沿弧線往鎖骨上方合攏，專注感受上胸纖維擠壓。',
      eccentric: '吸氣慢放 3 秒向兩側打開，維持挺胸不圓肩，直到上胸充分展開。'
    },
    mistakes: [
      '手肘在底部完全打直：會讓肘關節與二頭肌承受過高拉扯壓力。',
      '雙臂往腹部方向下放：張力會跑掉，應始終與鎖骨在同一橫切面運動。',
      '上拉時過度聳肩：會讓上斜方肌與前三角肌搶工。'
    ],
    concepts: { antagonist: ['db_rear_fly', 'cable_face_pull'], surrounding: ['db_lat_raise', 'band_pull_apart'], multiAngle: ['db_incline_press', 'cable_fly_high'] },
    stretches: ['st_door_chest', 'st_open_book']
  },
  {
    id: 'db_squeeze_press', name: '啞鈴窄距擠壓推舉', en: 'Dumbbell Squeeze Press (Hex Press)',
    muscle: 'chest', secondary: ['arms', 'shoulders'], equipment: 'dumbbell', type: 'compound', difficulty: '入門', pose: 'squeeze_press',
    defaultSets: 3, defaultReps: 12, defaultWeight: 12, unit: '下',
    primaryMuscles: ['胸大肌內側', '胸大肌中束'], secondaryMuscles: ['肱三頭肌', '前束三角肌'],
    tags: ['push', 'chestCompound'], breathing: '下放吸氣 · 擠壓上推呼氣',
    guide: {
      setup: '仰躺平椅，雙手採對握（掌心相對）將兩顆啞鈴內側面緊緊相貼抵住，置於胸骨正上方。',
      concentric: '呼氣全程用力將兩顆啞鈴互相向內擠壓，同時垂直向上推直手臂，頂端強烈擠壓胸肌中縫 1 秒。',
      eccentric: '吸氣維持對向擠壓力不放鬆，控制 2 秒沿胸骨中線垂直下放至輕觸胸口。'
    },
    mistakes: [
      '只做上下推卻忘記向內互壓：會退化成單純三頭推舉，失去胸肌內側持續張力。',
      '下放時啞鈴偏到鎖骨或腹部：應保持在胸骨中段正上方垂直移動。',
      '選用過重導致手腕外翻不穩：此動作以中等重量追求極致內夾泵感為主。'
    ],
    concepts: { antagonist: ['db_one_arm_row', 'db_pullover'], surrounding: ['cable_face_pull', 'bw_dead_bug'], multiAngle: ['db_fly', 'db_incline_press'] },
    stretches: ['st_door_chest', 'st_overhead_tricep']
  },
  {
    id: 'db_floor_press', name: '啞鈴地板臥推', en: 'Dumbbell Floor Press',
    muscle: 'chest', secondary: ['arms', 'shoulders'], equipment: 'dumbbell', type: 'compound', difficulty: '入門', pose: 'floor_press',
    defaultSets: 3, defaultReps: 12, defaultWeight: 14, unit: '下',
    primaryMuscles: ['胸大肌中束'], secondaryMuscles: ['肱三頭肌（鎖定段）', '前束三角肌'],
    tags: ['push', 'chestCompound', 'heavyPress'], breathing: '下放吸氣 · 推起呼氣',
    guide: {
      setup: '仰躺於瑜珈墊、屈膝雙腳踩地，下背自然貼穩地面，手肘呈 45° 輕放墊上，前臂垂直地面握持啞鈴。',
      concentric: '呼氣由靜止發力將啞鈴垂直推起至胸上方，專注中段到鎖定段的胸與三頭協同發力。',
      eccentric: '吸氣控制下放直到三頭肌後側輕觸地板，完全停頓 1 秒消除慣性反彈。'
    },
    mistakes: [
      '手肘重砸地板借反彈推起：既傷手肘又偷懶，應輕觸暫停再推。',
      '雙手肘張開至 90°：同樣會壓迫肩前側，維持 45° 最護肩。',
      '雙腿伸直導致腰部懸空過度反弓：屈膝踩穩可大幅提升核心穩定性。'
    ],
    concepts: { antagonist: ['db_bent_row', 'bw_superman'], surrounding: ['bw_glute_bridge', 'band_pull_apart'], multiAngle: ['bw_pushup', 'db_fly'] },
    stretches: ['st_door_chest', 'st_overhead_tricep']
  },
  {
    id: 'bb_bench_press', name: '槓鈴平板臥推', en: 'Barbell Flat Bench Press',
    muscle: 'chest', secondary: ['shoulders', 'arms'], equipment: 'barbell', type: 'compound', difficulty: '中階', pose: 'bench_flat_press',
    defaultSets: 4, defaultReps: 8, defaultWeight: 50, unit: '下',
    primaryMuscles: ['胸大肌中束'], secondaryMuscles: ['前束三角肌', '肱三頭肌', '背闊肌（穩定）'],
    tags: ['heavyPress', 'heavyCompound', 'anteriorDelt', 'push', 'chestCompound'], breathing: '吸氣鎖核下放 · 過黏著點呼氣',
    guide: {
      setup: '眼睛對準槓鈴下方，握距約 1.5 倍肩寬，肩胛骨後收下沉緊貼椅面、雙腳踩死地面建立下肢驅動，出槓停於肩正上方。',
      concentric: '微向外「折彎槓鈴」穩定背闊肌，雙腳微蹬地將槓鈴沿微 J 字斜線推回肩關節正上方。',
      eccentric: '吸氣鎖核心，手肘約 45–60° 控制下放至槓鈴輕觸乳頭下緣胸骨處（不砸胸）。'
    },
    mistakes: [
      '大重量砸胸反彈：極易傷及肋骨與胸骨，並剝奪底端最關鍵的肌肉張力。',
      '臀部完全抬離椅面起橋過頭：有腰椎過伸風險且屬於無效代償。',
      '大拇指不環握（自殺式空握）：手汗或失力時槓鈴極易滑落胸頸，務必全握並設好護槓。',
      '手腕過度向後拗折未讓槓鈴落於掌根正上方，大重量時極易造成手腕發炎與傳力流失。'
    ],
    concepts: { antagonist: ['bb_bent_row', 'cable_seated_row'], surrounding: ['cable_face_pull', 'band_pull_apart'], multiAngle: ['db_incline_press', 'cable_fly_mid'] },
    stretches: ['st_door_chest', 'st_open_book', 'st_overhead_tricep']
  },
  {
    id: 'bb_incline_press', name: '槓鈴上斜臥推', en: 'Incline Barbell Bench Press',
    muscle: 'chest', secondary: ['shoulders', 'arms'], equipment: 'barbell', type: 'compound', difficulty: '中階', pose: 'bench_incline_press',
    defaultSets: 4, defaultReps: 8, defaultWeight: 40, unit: '下',
    primaryMuscles: ['胸大肌上束（鎖骨部）'], secondaryMuscles: ['前束三角肌', '肱三頭肌'],
    tags: ['heavyPress', 'heavyCompound', 'anteriorDelt', 'push', 'chestCompound'], breathing: '下放吸氣 · 推起呼氣',
    guide: {
      setup: '設定 30° 上斜臥推架，握距略窄於平板臥推，肩胛固定壓緊椅背，出槓穩定於上胸正上方。',
      concentric: '呼氣垂直向上推起至手肘接近伸直，全程保持上背緊貼椅面不前聳。',
      eccentric: '吸氣控制 2–3 秒將槓鈴下放至鎖骨下方約 3–5 公分處輕觸上胸。'
    },
    mistakes: [
      '槓鈴落點太低跑到下胸：會迫使手腕與肩關節扭轉，應落在上胸鎖骨下方。',
      '頭與上背在用力時離開椅背：會大幅降低穩定度並容易拉傷頸部。',
      '握距過寬：在上斜角度下過寬握距會強烈拉扯肩關節囊。',
      '觸胸位置過低（落到下胸或劍突）導致手肘過度外開，正確落點應在鎖骨下方約 3–5 公分處。'
    ],
    concepts: { antagonist: ['bb_bent_row', 'bw_pullup'], surrounding: ['cable_face_pull', 'db_rear_fly'], multiAngle: ['db_incline_fly', 'cable_fly_high'] },
    stretches: ['st_door_chest', 'st_open_book']
  },
  {
    id: 'bb_decline_press', name: '槓鈴下斜臥推', en: 'Decline Barbell Bench Press',
    muscle: 'chest', secondary: ['arms', 'shoulders'], equipment: 'barbell', type: 'compound', difficulty: '中階', pose: 'bench_decline_press',
    defaultSets: 3, defaultReps: 8, defaultWeight: 50, unit: '下',
    primaryMuscles: ['胸大肌下束'], secondaryMuscles: ['肱三頭肌', '胸大肌中束'],
    tags: ['heavyPress', 'heavyCompound', 'push', 'chestCompound'], breathing: '下放吸氣 · 推起呼氣',
    guide: {
      setup: '雙腳穩固卡入下斜臥推椅腳墊，肩胛收緊後仰躺，建議由同伴協助出槓至下胸正上方。',
      concentric: '呼氣垂直向上推起槓鈴，集中感受下胸與胸外側厚實發力。',
      eccentric: '吸氣慢速下放至槓鈴輕觸胸骨下緣，全程控制軌道不往喉嚨偏移。'
    },
    mistakes: [
      '無人保護又未設安全護槓時單獨挑戰極限重量：下斜壓槓極難自行脫困。',
      '槓鈴下放位置太靠近頸部：對肩頸危險極高，落點必須在下胸線。',
      '手肘完全外張 90°：維持約 45–60° 才能兼顧力量與肩關節安全。'
    ],
    concepts: { antagonist: ['cable_lat_pulldown', 'cable_seated_row'], surrounding: ['cable_face_pull', 'band_pull_apart'], multiAngle: ['bb_incline_press', 'cable_fly_low'] },
    stretches: ['st_door_chest', 'st_overhead_tricep']
  },
  {
    id: 'cable_fly_high', name: '滑輪高位下拉夾胸（下胸）', en: 'High-to-Low Cable Chest Fly',
    muscle: 'chest', secondary: ['shoulders'], equipment: 'cable', type: 'isolation', difficulty: '入門', pose: 'cable_fly_high',
    defaultSets: 3, defaultReps: 14, defaultWeight: 12, unit: '下',
    primaryMuscles: ['胸大肌下束', '胸大肌內側'], secondaryMuscles: ['前束三角肌', '核心肌群'],
    tags: ['chestIsolation', 'push'], breathing: '打開吸氣 · 下夾呼氣',
    guide: {
      setup: '將雙側滑輪調至最高處，握把手向前邁一步呈前後弓箭步站穩，上半身前傾約 20°，手肘微彎鎖定。',
      concentric: '呼氣順著下胸纖維走向，將雙手往肚臍前方斜下畫弧靠攏並停頓 1 秒擠壓下胸。',
      eccentric: '吸氣控制滑輪配重，緩慢張開雙臂回到胸側外上方直到充分伸展胸肌。'
    },
    mistakes: [
      '配重太重變成用身體重量下壓或彎腰借力：應固定軀幹角度只動肩關節。',
      '手肘在收尾時用力伸直往下推：會變成三頭下壓，須維持微彎弧度。',
      '回放時任由重量把肩膀扯到過後：容易拉傷肩前關節囊。'
    ],
    concepts: { antagonist: ['cable_face_pull', 'cable_seated_row'], surrounding: ['cable_woodchop', 'db_lat_raise'], multiAngle: ['db_incline_press', 'cable_fly_low'] },
    stretches: ['st_door_chest', 'st_open_book']
  },
  {
    id: 'cable_fly_low', name: '滑輪低位上提夾胸（上胸）', en: 'Low-to-High Cable Chest Fly',
    muscle: 'chest', secondary: ['shoulders'], equipment: 'cable', type: 'isolation', difficulty: '入門', pose: 'cable_fly_low',
    defaultSets: 3, defaultReps: 14, defaultWeight: 10, unit: '下',
    primaryMuscles: ['胸大肌上束（鎖骨部）'], secondaryMuscles: ['前束三角肌', '肱二頭肌（穩定）'],
    tags: ['chestIsolation', 'push'], breathing: '下放吸氣 · 上夾呼氣',
    guide: {
      setup: '雙側滑輪調至最低處，掌心朝前握住把手，前後弓箭步挺胸站穩，手臂自然垂於身體斜後方。',
      concentric: '呼氣手肘微彎固定，以胸肌上束發力將雙手沿斜上弧線聚攏至鎖骨／下巴前方高度，停頓擠壓 1 秒。',
      eccentric: '吸氣慢速退讓回放至大腿兩側後方，全程保持肩胛穩定不聳肩。'
    },
    mistakes: [
      '用手臂二頭肌彎舉拉起來：應保持肘部角度固定，由肩水平內收與屈曲發力。',
      '舉得過高超過額頭：張力會完全轉移到前束三角肌。',
      '身體過度後仰借力：核心收緊維持中立微前傾即可。'
    ],
    concepts: { antagonist: ['cable_face_pull', 'cable_lat_pulldown'], surrounding: ['db_rear_fly', 'cable_pallof_press'], multiAngle: ['db_bench_press', 'cable_fly_high'] },
    stretches: ['st_door_chest', 'st_wall_bicep']
  },
  {
    id: 'cable_fly_mid', name: '滑輪中位水平夾胸', en: 'Mid-Level Standing Cable Fly',
    muscle: 'chest', secondary: ['shoulders'], equipment: 'cable', type: 'isolation', difficulty: '入門', pose: 'cable_fly_mid',
    defaultSets: 3, defaultReps: 14, defaultWeight: 12, unit: '下',
    primaryMuscles: ['胸大肌中束', '胸大肌內側'], secondaryMuscles: ['前束三角肌', '前鋸肌'],
    tags: ['chestIsolation', 'push'], breathing: '展開吸氣 · 合攏呼氣',
    guide: {
      setup: '滑輪設於胸口高度，弓箭步向前踏出一步拉緊纜繩，挺胸沉肩、手肘微彎置於身體兩側。',
      concentric: '呼氣水平向前合攏雙手至胸正前方（可略微交叉雙手增加胸肌內側縮短幅），頂峰擠壓 1 秒。',
      eccentric: '吸氣抗阻慢速展開至手肘與軀幹平行，感受胸肌全程恆定張力。'
    },
    mistakes: [
      '站太靠前或太靠後導致纜繩角度偏移：滑輪線應與前臂保持同一直線。',
      '合攏時聳肩含胸：會縮短胸肌發力空間，應始終保持挺胸沉肩。',
      '速度過快靠慣性甩動：纜繩最大優勢在於全程慢速控制。'
    ],
    concepts: { antagonist: ['cable_seated_row', 'cable_face_pull'], surrounding: ['cable_woodchop', 'db_lat_raise'], multiAngle: ['bb_bench_press', 'db_incline_press'] },
    stretches: ['st_door_chest', 'st_open_book']
  },
  {
    id: 'machine_chest_press', name: '固定機械坐姿推胸', en: 'Seated Machine Chest Press',
    muscle: 'chest', secondary: ['arms', 'shoulders'], equipment: 'machine', type: 'compound', difficulty: '入門', pose: 'machine_chest_press',
    defaultSets: 4, defaultReps: 12, defaultWeight: 35, unit: '下',
    primaryMuscles: ['胸大肌中束'], secondaryMuscles: ['肱三頭肌', '前束三角肌'],
    tags: ['push', 'chestCompound', 'heavyPress'], breathing: '回放吸氣 · 推出呼氣',
    guide: {
      setup: '調整座椅高度使握把正好對準胸中下緣，肩胛後收貼緊靠背，雙腳踩地穩定骨盆。',
      concentric: '呼氣穩定向前推出握把至手肘微彎不鎖死，頂峰收縮胸肌 1 秒。',
      eccentric: '吸氣控制配重片緩慢收回，避免配重片互相撞擊，保持底部持續張力。'
    },
    mistakes: [
      '座椅調太低使握把對準鎖骨甚至肩膀：極易壓迫肩關節，應調高座椅。',
      '推出頂端把肩膀整個離背前送（圓肩）：張力會從胸肌流失到前三角肌。',
      '回放太快讓配重片「碰」一聲歸零：應保留 1 公分間隙維持全程張力。'
    ],
    concepts: { antagonist: ['machine_row', 'cable_lat_pulldown'], surrounding: ['reverse_pec_deck', 'cable_face_pull'], multiAngle: ['pec_deck_fly', 'db_incline_press'] },
    stretches: ['st_door_chest', 'st_overhead_tricep']
  },
  {
    id: 'pec_deck_fly', name: '蝴蝶機夾胸', en: 'Pec Deck Machine Fly',
    muscle: 'chest', secondary: ['shoulders'], equipment: 'machine', type: 'isolation', difficulty: '入門', pose: 'pec_deck_fly',
    defaultSets: 3, defaultReps: 14, defaultWeight: 30, unit: '下',
    primaryMuscles: ['胸大肌中束', '胸大肌內側'], secondaryMuscles: ['前束三角肌'],
    tags: ['chestIsolation', 'push'], breathing: '展開吸氣 · 內夾呼氣',
    guide: {
      setup: '調整座椅使手把與胸中段同高，設定合適起始插銷角度（勿過度往後拉扯肩關節），挺胸貼背、手肘微彎。',
      concentric: '呼氣想像用手肘內側（而非手掌）往中線靠攏，合攏後停頓 1 秒深度擠壓胸肌。',
      eccentric: '吸氣控制 3 秒慢速展開至雙臂與肩平行，全程沉肩不聳起。'
    },
    mistakes: [
      '起始角度調太後面：一坐上去肩膀就處於危險外展過度拉伸位置。',
      '夾胸時上半身向前離背彎腰借力：應全程將上背與臀部壓穩在靠背上。',
      '肩膀高高聳起：會造成頸肩緊繃，務必時刻提醒自己沉肩。'
    ],
    concepts: { antagonist: ['reverse_pec_deck', 'machine_row'], surrounding: ['cable_face_pull', 'db_lat_raise'], multiAngle: ['machine_chest_press', 'db_incline_press'] },
    stretches: ['st_door_chest', 'st_open_book']
  },
  {
    id: 'bw_pushup', name: '標準伏地挺身', en: 'Classic Bodyweight Push-Up',
    muscle: 'chest', secondary: ['shoulders', 'arms', 'core'], equipment: 'bodyweight', type: 'compound', difficulty: '入門', pose: 'pushup_flat',
    defaultSets: 4, defaultReps: 15, defaultWeight: 0, unit: '下',
    primaryMuscles: ['胸大肌中束'], secondaryMuscles: ['肱三頭肌', '前束三角肌', '腹直肌', '前鋸肌'],
    tags: ['push', 'chestCompound'], breathing: '下降吸氣 · 推起呼氣',
    guide: {
      setup: '雙手略寬於肩撐地、手指張開抓地，頭、肩、臀、腳踝呈筆直斜線，核心與臀部收緊不塌腰。',
      concentric: '呼氣雙手用力推地將身體整體撐起，頂端允許肩胛骨自然前引啟動前鋸肌。',
      eccentric: '吸氣手肘向斜後方約 45° 彎曲，有控制地下放至胸口距離地面約一拳或輕觸地面。'
    },
    mistakes: [
      '核心沒收緊導致塌腰（屁股下沉）或屁股翹太高成帳篷狀：會傷腰或大幅減輕胸肌負荷。',
      '手肘向外打開成 90° 且頭先往下點地：既壓迫肩膀又大幅縮減有效行程。',
      '只做半程上下微晃：完整活動度才能給予胸肌充分拉伸與收縮。',
      '頸部向前伸（烏龜頸）試圖用鼻子提早碰地充數，應保持後腦勺、上背與臀部全程成一直線。'
    ],
    concepts: { antagonist: ['bw_inverted_row', 'bw_pullup'], surrounding: ['bw_superman', 'bw_plank'], multiAngle: ['bw_incline_pushup', 'bw_decline_pushup'] },
    stretches: ['st_door_chest', 'st_child_pose', 'st_wrist_flexor']
  },
  {
    id: 'bw_incline_pushup', name: '上斜伏地挺身', en: 'Incline Push-Up (Hands Elevated)',
    muscle: 'chest', secondary: ['shoulders', 'arms', 'core'], equipment: 'bodyweight', type: 'compound', difficulty: '入門', pose: 'pushup_incline',
    defaultSets: 3, defaultReps: 15, defaultWeight: 0, unit: '下',
    primaryMuscles: ['胸大肌下束', '胸大肌中束'], secondaryMuscles: ['肱三頭肌', '前束三角肌', '核心肌群'],
    tags: ['push', 'chestCompound'], breathing: '下降吸氣 · 推起呼氣',
    guide: {
      setup: '雙手略寬於肩撐於穩固平椅、跳箱或史密斯機橫桿上，雙腳向後踩實，從頭到腳跟維持一條筆直斜線。',
      concentric: '呼氣集中胸大肌發力推起身體至雙臂伸直，頂峰維持沉肩不聳起。',
      eccentric: '吸氣控制 2 秒屈肘斜後 45°，將下胸口緩慢靠近椅緣輕觸即止。'
    },
    mistakes: [
      '把胸口放得太高變成頭撞椅面：應調整雙腳前後位置使椅緣正好對準胸骨下緣。',
      '腰部下沉塌腰或屁股高翹：全程繃緊臀部與核心維持平板直線。',
      '手掌沒抓牢滑動椅面：務必選用不會滑動的靠牆長椅或穩固矮牆。'
    ],
    concepts: { antagonist: ['bw_inverted_row', 'band_pull_apart'], surrounding: ['bw_plank', 'bw_superman'], multiAngle: ['bw_pushup', 'bw_decline_pushup'] },
    stretches: ['st_door_chest', 'st_wrist_flexor']
  },
  {
    id: 'bw_decline_pushup', name: '下斜伏地挺身', en: 'Decline Push-Up (Feet Elevated)',
    muscle: 'chest', secondary: ['shoulders', 'arms', 'core'], equipment: 'bodyweight', type: 'compound', difficulty: '中階', pose: 'pushup_decline',
    defaultSets: 3, defaultReps: 12, defaultWeight: 0, unit: '下',
    primaryMuscles: ['胸大肌上束（鎖骨部）'], secondaryMuscles: ['前束三角肌', '肱三頭肌', '核心肌群'],
    tags: ['push', 'chestCompound', 'anteriorDelt'], breathing: '下降吸氣 · 推起呼氣',
    guide: {
      setup: '雙腳腳尖踩在約 30–45 公分高的椅面或跳箱上，雙手撐地略寬於肩，收緊腹臀維持身體成直線。',
      concentric: '呼氣用上胸與前肩協同推起身體至手臂伸直，重心保持在手掌正上方。',
      eccentric: '吸氣控制下放，手肘斜後 45°，下放至上胸接近地面。'
    },
    mistakes: [
      '腳墊太高（超過腰高）：會轉變成過頭推舉練肩而非上胸。',
      '核心失守造成下背劇烈塌陷：因腳高頭低，腹肌必須比標準伏地挺身更用力繃緊。',
      '下放時頸部抬頭看正前方：應視線看雙手前方地面保持頸椎中立。'
    ],
    concepts: { antagonist: ['bw_inverted_row', 'band_pull_apart'], surrounding: ['bw_dead_bug', 'bw_superman'], multiAngle: ['bw_pushup', 'bw_diamond_pushup'] },
    stretches: ['st_door_chest', 'st_cross_shoulder', 'st_wrist_flexor']
  },
  {
    id: 'dip_chest', name: '雙槓撐體', en: 'Chest-Focused Parallel Bar Dip',
    muscle: 'chest', secondary: ['arms', 'shoulders'], equipment: 'pullup_bar', type: 'compound', difficulty: '進階', pose: 'dip_chest',
    defaultSets: 3, defaultReps: 10, defaultWeight: 0, unit: '下',
    primaryMuscles: ['胸大肌下束', '胸大肌外側'], secondaryMuscles: ['肱三頭肌', '前束三角肌'],
    tags: ['heavyPress', 'anteriorDelt', 'push', 'chestCompound'], breathing: '下放吸氣 · 撐起呼氣',
    guide: {
      setup: '雙手穩握雙槓撐起身體，軀幹主動前傾約 25–30°，雙膝微屈向後交叉保持重心前移，肩胛下沉鎖穩。',
      concentric: '呼氣雙手用力下壓雙槓將身體推回頂端，維持軀幹前傾角度專注擠壓下胸。',
      eccentric: '吸氣慢放 2–3 秒，手肘微向外斜後方彎曲，下放至上臂與地面平行（約 90°）即止。'
    },
    mistakes: [
      '下放過深導致肩前側大幅前突：極易引起肩袖或胸鎖關節發炎，平行地面即可。',
      '軀幹完全直立：力量會幾乎全跑到三頭肌，前傾 25–30° 才能主攻胸肌。',
      '底部放鬆聳肩整個人掉下去：全程必須主動下壓肩胛保護肩關節。',
      '下放過深超出自身肩關節伸展活動度，使肱骨頭向前頂壓關節囊造成肩前側刺痛。'
    ],
    concepts: { antagonist: ['bw_pullup', 'bw_chinup'], surrounding: ['pullup_hanging_leg_raise', 'band_pull_apart'], multiAngle: ['cable_fly_low', 'db_incline_press'] },
    stretches: ['st_door_chest', 'st_overhead_tricep', 'st_sleeper_stretch']
  },
  {
    id: 'band_chest_press', name: '彈力帶站姿推胸', en: 'Resistance Band Chest Press',
    muscle: 'chest', secondary: ['shoulders', 'core'], equipment: 'band', type: 'compound', difficulty: '入門', pose: 'band_chest_press',
    defaultSets: 3, defaultReps: 15, defaultWeight: 0, unit: '下',
    primaryMuscles: ['胸大肌中束'], secondaryMuscles: ['前束三角肌', '肱三頭肌', '腹橫肌'],
    tags: ['push', 'chestCompound', 'heavyPress'], breathing: '收回吸氣 · 推出呼氣',
    guide: {
      setup: '將彈力帶固定於背後胸口高度（或繞過上背），前後弓箭步站穩對抗拉力，雙手握於胸側、手肘約 45°。',
      concentric: '呼氣雙手向前推直並在頂端微向內靠攏擠壓胸肌，感受彈力帶末段最大阻力。',
      eccentric: '吸氣對抗彈力帶回縮力慢速收回 2 秒至胸兩側，保持核心不後仰。'
    },
    mistakes: [
      '站姿平行不穩被彈力帶往後拉倒：採前後弓箭步可提供最佳穩定度。',
      '彈力帶摩擦腋下或高過肩膀：容易向上滑脫，應保持與胸骨同高。',
      '收回太快任由彈力帶扯回：會喪失離心訓練效益。'
    ],
    concepts: { antagonist: ['band_pull_apart', 'bw_inverted_row'], surrounding: ['bw_plank', 'band_bicep_curl'], multiAngle: ['bw_pushup', 'bw_decline_pushup'] },
    stretches: ['st_door_chest', 'st_cross_shoulder']
  },

  // ===================== BACK (18) =====================
  {
    id: 'db_one_arm_row', name: '單臂啞鈴划船', en: 'Single-Arm Dumbbell Row',
    muscle: 'back', secondary: ['arms', 'core'], equipment: 'dumbbell', type: 'compound', difficulty: '入門', pose: 'one_arm_row',
    defaultSets: 4, defaultReps: 10, defaultWeight: 18, unit: '下',
    primaryMuscles: ['背闊肌', '中下斜方肌', '菱形肌'], secondaryMuscles: ['後束三角肌', '肱二頭肌', '腹斜肌（抗旋轉）'],
    tags: ['pull', 'gripHeavy', 'backCompound', 'unilateral'], breathing: '下放吸氣 · 拉起呼氣',
    guide: {
      setup: '一手一膝穩撐於平椅，另一腳穩踩地面，背部保持水平打直、頸椎中立，持鈴手自然垂下讓背闊肌微伸展。',
      concentric: '呼氣先微收肩胛，想像用手肘向「同側臀部口袋」方向畫弧拉起，頂峰擠壓背闊肌 1 秒。',
      eccentric: '吸氣慢放 2–3 秒回到正下方，允許肩胛適度前伸拉長背肌但軀幹不跟著扭轉。'
    },
    mistakes: [
      '垂直往上直拉往腋下提：會大幅變成二頭肌與上斜方肌代償，應往髖部斜後畫弧。',
      '拉起時整個身體像轉開門一樣大幅旋轉借力：應鎖緊核心保持骨盆與雙肩平行地面。',
      '拱背圓肩操作：會讓下背承受多餘壓力且無法完整收縮中背。',
      '拉起時過度扭轉胸椎與腰部借力甩高啞鈴，應保持雙肩與骨盆始終平行地面。'
    ],
    concepts: { antagonist: ['db_bench_press', 'db_floor_press'], surrounding: ['db_rear_fly', 'bw_dead_bug'], multiAngle: ['db_pullover', 'cable_lat_pulldown'] },
    stretches: ['st_child_pose', 'st_thread_needle', 'st_wrist_flexor']
  },
  {
    id: 'db_bent_row', name: '雙手啞鈴俯身划船', en: 'Dumbbell Bent-Over Row',
    muscle: 'back', secondary: ['arms', 'core'], equipment: 'dumbbell', type: 'compound', difficulty: '中階', pose: 'bent_row',
    defaultSets: 4, defaultReps: 10, defaultWeight: 14, unit: '下',
    primaryMuscles: ['背闊肌', '菱形肌', '中斜方肌'], secondaryMuscles: ['豎脊肌', '後束三角肌', '肱二頭肌'],
    tags: ['pull', 'spinalLoad', 'gripHeavy', 'backCompound'], breathing: '下放吸氣 · 拉起呼氣',
    guide: {
      setup: '雙腳與肩同寬、微屈膝，臀部向後推做髖鉸鏈使上半身前傾約 45°，下背打直鎖緊核心，雙手持啞鈴垂於膝前。',
      concentric: '呼氣手肘貼近身體兩側往腰際後拉，同時向中線夾緊雙側肩胛骨停頓 1 秒。',
      eccentric: '吸氣控制下放 2 秒回到垂臂位置，全程保持軀幹傾角不上下起伏。'
    },
    mistakes: [
      '圓背駝腰（下背拱起）：在負重前傾下會對腰椎間盤造成高剪力傷害。',
      '每拉一下就抬起上半身甩腰借力：重量過重時應降重或改做支撐式划船。',
      '仰頭盯著前方鏡子看：過度伸展頸椎易致落枕，視線應看地面前方約 1.5 公尺處。'
    ],
    concepts: { antagonist: ['db_incline_press', 'bw_pushup'], surrounding: ['db_rear_fly', 'bw_dead_bug'], multiAngle: ['db_pullover', 'db_shrug'] },
    stretches: ['st_child_pose', 'st_cat_cow', 'st_knee_to_chest']
  },
  {
    id: 'db_chest_supported_row', name: '啞鈴俯臥上斜椅划船', en: 'Chest-Supported Incline Dumbbell Row',
    muscle: 'back', secondary: ['arms', 'shoulders'], equipment: 'dumbbell', type: 'compound', difficulty: '入門', pose: 'chest_supported_row',
    defaultSets: 4, defaultReps: 12, defaultWeight: 14, unit: '下',
    primaryMuscles: ['中斜方肌', '菱形肌', '背闊肌'], secondaryMuscles: ['後束三角肌', '肱二頭肌', '肱肌'],
    tags: ['pull', 'backCompound'], breathing: '下放吸氣 · 拉起呼氣',
    guide: {
      setup: '將重訓椅調至 30–40°，俯臥讓胸口與上腹緊貼椅背，雙腳踩地支撐，雙手持啞鈴自然垂下。',
      concentric: '呼氣保持胸口不離椅背，以手肘引導向後上方拉起並強力擠壓雙側肩胛骨。',
      eccentric: '吸氣慢放至手臂完全垂伸，充分拉開中背肌群且完全零下背負擔。'
    },
    mistakes: [
      '拉起時把胸口整個挺離椅背借力：會失去支撐椅防止作弊的優勢。',
      '聳肩用上斜方肌硬拉：應刻意把肩膀往腳的方向沉下來。',
      '手腕向內勾曲：應讓前臂像掛鉤一樣放鬆垂直，專注背部發力。'
    ],
    concepts: { antagonist: ['db_incline_press', 'db_bench_press'], surrounding: ['db_rear_fly', 'db_bicep_curl'], multiAngle: ['db_pullover', 'cable_lat_pulldown'] },
    stretches: ['st_child_pose', 'st_thread_needle']
  },
  {
    id: 'db_pullover', name: '啞鈴仰臥直臂上拉', en: 'Dumbbell Pullover',
    muscle: 'back', altMuscles: ['chest'], secondary: ['chest', 'core'], equipment: 'dumbbell', type: 'isolation', difficulty: '中階', pose: 'pullover',
    defaultSets: 3, defaultReps: 12, defaultWeight: 14, unit: '下',
    primaryMuscles: ['胸大肌下束', '背闊肌'], secondaryMuscles: ['前鋸肌', '大圓肌', '肱三頭肌長頭'],
    tags: ['pull', 'chestIsolation'], breathing: '後放吸氣 · 拉回呼氣',
    guide: {
      setup: '仰躺於平椅（或上背橫靠椅面），雙手掌心托住單顆啞鈴上端內側，高舉於胸口上方、手肘微彎鎖定。',
      concentric: '呼氣拉回至胸口上方：【練胸主導】雙手向內擠壓啞鈴、手肘微外展集中夾胸；【練背主導】手肘內收指向前方、像往下壓向骨盆般拉動背闊肌。',
      eccentric: '吸氣肋骨下壓不拱腰，緩慢將啞鈴向頭頂後方下放，直到上臂接近耳側、胸廓與背闊肌徹底拉長。'
    },
    mistakes: [
      '後放時腰部劇烈懸空反弓：會用腰椎伸展假裝肩關節活動度，應收緊腹肌壓住肋骨。',
      '重量過重導致手肘大幅彎曲：動作會變成仰臥三頭臂屈伸而非背闊肌孤立。',
      '拉回到胸口正上方還繼續往腿部帶過頭：超過垂直線後張力會完全消失。'
    ],
    concepts: { antagonist: ['db_squeeze_press', 'db_fly'], surrounding: ['bw_dead_bug', 'db_rear_fly'], multiAngle: ['db_one_arm_row', 'cable_lat_pulldown'] },
    stretches: ['st_child_pose', 'st_open_book', 'st_overhead_tricep']
  },
  {
    id: 'db_shrug', name: '啞鈴聳肩', en: 'Dumbbell Shrug',
    muscle: 'shoulders', secondary: ['back', 'arms'], equipment: 'dumbbell', type: 'isolation', difficulty: '入門', pose: 'shrug',
    defaultSets: 3, defaultReps: 15, defaultWeight: 20, unit: '下',
    primaryMuscles: ['上斜方肌', '提肩胛肌'], secondaryMuscles: ['前臂屈肌（握力）'],
    tags: ['pull', 'gripHeavy'], breathing: '下放吸氣 · 上聳呼氣',
    guide: {
      setup: '站姿雙腳與肩同寬，身體微前傾約 5–10°，雙手自然垂於大腿微前側握緊啞鈴，頭部維持中立。',
      concentric: '呼氣垂直向上微向後聳起雙肩靠近耳垂，在最高點用力停頓擠壓上斜方肌 1.5 秒。',
      eccentric: '吸氣控制 2 秒緩慢沉下肩膀回到完整拉伸位，全程手臂保持伸直不屈肘。'
    },
    mistakes: [
      '肩膀做「畫圓滾動」動作：對斜方肌無額外好處，反而會磨損肩鎖關節與肩袖。',
      '彎曲手肘用二頭肌拉起重量：手臂應只是兩條掛繩，唯一移動的是肩胛骨。'
    ],
    concepts: { antagonist: ['dip_chest', 'cable_lat_pulldown'], surrounding: ['cable_face_pull', 'db_farmer_walk'], multiAngle: ['db_chest_supported_row', 'db_rear_fly'] },
    stretches: ['st_neck_side', 'st_levator_scap']
  },
  {
    id: 'bb_bent_row', name: '槓鈴俯身划船', en: 'Barbell Bent-Over Row',
    muscle: 'back', secondary: ['arms', 'core'], equipment: 'barbell', type: 'compound', difficulty: '進階', pose: 'bent_row',
    defaultSets: 4, defaultReps: 8, defaultWeight: 50, unit: '下',
    primaryMuscles: ['背闊肌', '中斜方肌', '菱形肌'], secondaryMuscles: ['豎脊肌', '腿後側肌群', '肱二頭肌', '後束三角肌'],
    tags: ['pull', 'spinalLoad', 'heavyCompound', 'gripHeavy', 'backCompound'], breathing: '下放吸氣鎖核 · 拉起呼氣',
    guide: {
      setup: '正握略寬於肩，屈髖俯身約 45°、微屈膝、下背完全打直鎖緊核心，槓鈴自然垂於膝蓋高度。',
      concentric: '呼氣將槓鈴沿大腿斜向上拉向肚臍／下腹位置，手肘向後收緊並夾緊肩胛骨。',
      eccentric: '吸氣維持核心剛性與軀幹角度，有控制地下放槓鈴回起始懸吊位。'
    },
    mistakes: [
      '站得太直（僅前傾 15°）：變成半聳肩與上斜方主導，無法厚實中背與背闊肌。',
      '下背圓拱發力：大重量俯身最危險的錯誤，應立即降重或加強核心穩定。',
      '用全身大幅度甩動把槓鈴撞向肚子：失去背部控制，應在頂端能短暫停住為準。',
      '手握太寬且手肘外展 90° 拉向胸口上方，使負荷全轉移到上斜方與後三角而非背闊肌與中背。'
    ],
    concepts: { antagonist: ['bb_bench_press', 'bb_incline_press'], surrounding: ['cable_face_pull', 'bw_dead_bug'], multiAngle: ['cable_lat_pulldown', 'cable_straight_arm_pulldown'] },
    stretches: ['st_child_pose', 'st_knee_to_chest', 'st_cat_cow']
  },
  {
    id: 'bb_pendlay_row', name: '潘德雷划船', en: 'Pendlay Barbell Row',
    muscle: 'back', secondary: ['arms', 'core', 'legs'], equipment: 'barbell', type: 'compound', difficulty: '進階', pose: 'pendlay_row',
    defaultSets: 4, defaultReps: 6, defaultWeight: 50, unit: '下',
    primaryMuscles: ['上背菱形肌', '背闊肌', '中斜方肌'], secondaryMuscles: ['豎脊肌', '腿後側肌群', '後束三角肌'],
    tags: ['pull', 'spinalLoad', 'heavyCompound', 'gripHeavy', 'backCompound'], breathing: '地面深吸鎖核 · 爆發上拉呼氣',
    guide: {
      setup: '槓鈴完全靜止於地面，屈髖使軀幹「幾乎平行地面」（約 80–90°），背部絕對平直、雙手寬握槓鈴。',
      concentric: '鎖緊核心與雙腿，由靜止狀態爆發式將槓鈴垂直拉向胸骨下緣，全程軀幹保持水平不動。',
      eccentric: '控制下放使槓鈴每次皆完全回到地面靜止 0.5 秒，重新收緊背肌再做下一下。'
    },
    mistakes: [
      '軀幹角度太高（跟一般俯身划船混淆）：潘德雷划船核心特色即水平背部與每下歸地靜止。',
      '拉起時猛然抬高上背借力：應鎖定髖角不抬腰，純靠上背爆發拉起。',
      '腿後側過緊導致骨盆後傾圓腰：可微墊高槓片高度或適度屈膝維持平背。',
      '每次下放未真正「完全靜止觸地重置」就反彈急拉，失去潘德雷划船訓練爆發啟動與零慣性的原意。'
    ],
    concepts: { antagonist: ['bb_bench_press', 'dip_chest'], surrounding: ['cable_face_pull', 'bw_plank'], multiAngle: ['bw_pullup', 'cable_seated_row'] },
    stretches: ['st_child_pose', 'st_seated_hamstring', 'st_knee_to_chest']
  },
  {
    id: 'bw_pullup', name: '正手引體向上', en: 'Overhand Pull-Up',
    muscle: 'back', secondary: ['arms', 'core'], equipment: 'pullup_bar', type: 'compound', difficulty: '進階', pose: 'pullup',
    defaultSets: 4, defaultReps: 8, defaultWeight: 0, unit: '下',
    primaryMuscles: ['背闊肌（寬度）', '大圓肌'], secondaryMuscles: ['中下斜方肌', '肱肌', '肱橈肌', '核心肌群'],
    tags: ['pull', 'heavyCompound', 'gripHeavy', 'backCompound'], breathing: '下放吸氣 · 上拉呼氣',
    guide: {
      setup: '正手（掌心朝前）略寬於肩握緊單槓，身體垂直懸吊、雙腳微前勾收緊腹臀（空心體位）。',
      concentric: '先做「肩胛骨下沉」啟動，呼氣想像將手肘向下往肋骨兩側壓，將胸口拉向單槓至下巴過槓。',
      eccentric: '吸氣控制 2–3 秒平穩下放至雙臂接近伸直，全程不前後踢腿擺盪。'
    },
    mistakes: [
      '下放只做一半不伸直手臂：大幅縮水背闊肌拉伸段效益，應幾乎完全伸展。',
      '伸長脖子硬抬下巴湊過槓但胸口還很低：會擠壓頸椎，目標應是「胸口找槓」。',
      '猛踢雙腿甩身體借力：除非專練蝶式浪擺，否則肌肥大應嚴格控制軀幹穩定。',
      '下拉前未先啟動「肩胛下壓內收」，直接用手臂硬拉會讓二頭肌提早力竭、背部毫無感覺。'
    ],
    concepts: { antagonist: ['dip_chest', 'bw_pushup'], surrounding: ['pullup_hanging_leg_raise', 'cable_face_pull'], multiAngle: ['cable_seated_row', 'db_one_arm_row'] },
    stretches: ['st_child_pose', 'st_wall_bicep', 'st_wrist_flexor']
  },
  {
    id: 'bw_chinup', name: '反手引體向上', en: 'Underhand Chin-Up',
    muscle: 'back', secondary: ['arms', 'core'], equipment: 'pullup_bar', type: 'compound', difficulty: '中階', pose: 'chinup',
    defaultSets: 4, defaultReps: 8, defaultWeight: 0, unit: '下',
    primaryMuscles: ['背闊肌（下段）', '肱二頭肌'], secondaryMuscles: ['大圓肌', '前臂屈肌', '核心肌群'],
    tags: ['pull', 'heavyCompound', 'gripHeavy', 'backCompound'], breathing: '下放吸氣 · 上拉呼氣',
    guide: {
      setup: '反手（掌心朝向自己）與肩同寬握緊單槓，收緊核心與臀部保持身體穩定不搖晃。',
      concentric: '呼氣沉肩啟動，將手肘向身體前下方夾緊拉起，直到鎖骨接近單槓並強烈收縮背闊與二頭肌。',
      eccentric: '吸氣慢速下放 2–3 秒至完全懸吊（保持肩關節張力不聳死）。'
    },
    mistakes: [
      '拉到頂端圓肩含胸內扣：容易壓迫肩前側，應挺胸把肩胛往後下方夾緊。',
      '反手握距過寬：會對腕關節與手肘內側造成不自然扭轉壓力，與肩同寬最順暢。',
      '下放過快直接拉扯到底端彈起：易傷二頭肌遠端肌腱。'
    ],
    concepts: { antagonist: ['dip_chest', 'db_incline_press'], surrounding: ['bw_plank', 'db_rear_fly'], multiAngle: ['cable_seated_row', 'cable_straight_arm_pulldown'] },
    stretches: ['st_child_pose', 'st_wall_bicep', 'st_wrist_flexor']
  },
  {
    id: 'bw_inverted_row', name: '澳式水平引體向上', en: 'Bodyweight Inverted Row',
    muscle: 'back', secondary: ['arms', 'core'], equipment: 'pullup_bar', type: 'compound', difficulty: '入門', pose: 'inverted_row',
    defaultSets: 4, defaultReps: 12, defaultWeight: 0, unit: '下',
    primaryMuscles: ['中斜方肌', '菱形肌', '背闊肌'], secondaryMuscles: ['後束三角肌', '肱二頭肌', '核心與臀肌'],
    tags: ['pull', 'backCompound', 'gripHeavy'], breathing: '下放吸氣 · 拉起呼氣',
    guide: {
      setup: '將槓鈴架於腰部高度（或使用低單槓／TRX），雙手略寬於肩握槓懸吊於槓下，腳跟踩地、全身挺直成一直線。',
      concentric: '呼氣夾緊肩胛骨，將胸口垂直拉向槓鈴直至輕觸，頂端停頓 1 秒。',
      eccentric: '吸氣慢放 2 秒回到手臂伸直，臀部與核心全程繃緊不垂墜。'
    },
    mistakes: [
      '屁股下垂彎折成 V 字形：應把身體當作一塊僵硬的鋼板（屈膝可降低難度但軀幹仍須筆直）。',
      '用頭去撞槓鈴而非胸口找槓：會造成頸部代償與含胸。',
      '肩膀在拉起時向上聳向耳朵：應主動沉肩把槓拉向胸骨中下段。'
    ],
    concepts: { antagonist: ['bw_pushup', 'bw_decline_pushup'], surrounding: ['bw_plank', 'bw_glute_bridge'], multiAngle: ['bw_pullup', 'band_pull_apart'] },
    stretches: ['st_child_pose', 'st_cross_shoulder']
  },
  {
    id: 'cable_lat_pulldown', name: '滑輪寬握高位下拉', en: 'Wide-Grip Cable Lat Pulldown',
    muscle: 'back', secondary: ['arms'], equipment: 'cable', type: 'compound', difficulty: '入門', pose: 'lat_pulldown',
    defaultSets: 4, defaultReps: 12, defaultWeight: 35, unit: '下',
    primaryMuscles: ['背闊肌', '大圓肌'], secondaryMuscles: ['中下斜方肌', '菱形肌', '肱二頭肌'],
    tags: ['pull', 'backCompound', 'gripHeavy'], breathing: '放回吸氣 · 下拉呼氣',
    guide: {
      setup: '調整大腿擋墊壓穩腿部，正手約 1.4 倍肩寬握桿，坐穩後挺胸微後傾約 10–15°。',
      concentric: '先主動下沉肩胛，呼氣想像用手肘垂直向下往肋骨兩側壓，將橫桿拉至上胸鎖骨位置停頓 1 秒。',
      eccentric: '吸氣控制配重慢放 2–3 秒直到雙臂向上完全延展，感受背闊肌充分拉開。'
    },
    mistakes: [
      '把橫桿拉到「頸後」：極度壓迫肩關節外旋囊與頸椎，務必拉在胸前！',
      '每次下拉都大幅向後躺平借力：變成滑輪划船且嚴重浪費背闊肌張力。',
      '手臂握死過度用前臂和二頭拉：可改用虛握（大拇指在桿上）並專注手肘發力。',
      '手腕彎曲用前臂緊攥橫桿硬扯，建議改用虛握（勾指）把雙手當掛鉤、想著用手肘往下壓向肋骨。'
    ],
    concepts: { antagonist: ['db_ohp', 'machine_chest_press'], surrounding: ['cable_face_pull', 'cable_woodchop'], multiAngle: ['cable_seated_row', 'cable_straight_arm_pulldown'] },
    stretches: ['st_child_pose', 'st_side_bend', 'st_wall_bicep']
  },
  {
    id: 'cable_close_pulldown', name: '滑輪窄距對握高位下拉', en: 'Close-Grip V-Bar Lat Pulldown',
    muscle: 'back', secondary: ['arms'], equipment: 'cable', type: 'compound', difficulty: '入門', pose: 'close_pulldown',
    defaultSets: 4, defaultReps: 12, defaultWeight: 35, unit: '下',
    primaryMuscles: ['背闊肌（下段與厚度）'], secondaryMuscles: ['肱肌', '肱二頭肌', '大圓肌'],
    tags: ['pull', 'backCompound', 'gripHeavy'], breathing: '放回吸氣 · 下拉呼氣',
    guide: {
      setup: '換裝 V 型對握把手（掌心相對），大腿卡穩擋墊，挺胸微後傾 15°。',
      concentric: '呼氣手肘貼近身體兩側往腰間下方拉，將 V 把拉至胸骨中下段，感受背闊肌極深擠壓。',
      eccentric: '吸氣控制上放 2–3 秒，在頂端充分伸展背闊肌但維持肩關節穩定。'
    },
    mistakes: [
      '拉到底端手肘往身體後方過度翻轉（內旋含胸）：停在胸前即可，勿硬壓向下。',
      '重量過大造成身體前後大幅搖擺借力：核心固定才能鎖住背闊張力。',
      '雙手拉得太低壓到腹部：行程偏離會轉成三頭下壓與聳肩。'
    ],
    concepts: { antagonist: ['db_incline_press', 'bb_ohp'], surrounding: ['cable_face_pull', 'db_hammer_curl'], multiAngle: ['cable_lat_pulldown', 'cable_seated_row'] },
    stretches: ['st_child_pose', 'st_side_bend']
  },
  {
    id: 'cable_straight_arm_pulldown', name: '滑輪直臂下壓', en: 'Cable Straight-Arm Pulldown',
    muscle: 'back', secondary: ['core', 'arms'], equipment: 'cable', type: 'isolation', difficulty: '入門', pose: 'straight_arm_pulldown',
    defaultSets: 3, defaultReps: 14, defaultWeight: 20, unit: '下',
    primaryMuscles: ['背闊肌（全程孤立）', '大圓肌'], secondaryMuscles: ['肱三頭肌長頭', '核心抗伸展'],
    tags: ['pull'], breathing: '回放吸氣 · 下壓呼氣',
    guide: {
      setup: '高滑輪掛直桿或粗繩，後退兩步屈髖前傾約 30–40°，雙臂向前上方伸直、手肘微彎鎖定角度。',
      concentric: '呼氣完全不彎曲手肘，由肩關節伸展啟動背闊肌將橫桿畫弧下壓至輕觸大腿前側，停頓擠壓 1 秒。',
      eccentric: '吸氣慢速控制回到額頭上方水平線，充分拉伸兩側腋下背闊肌。'
    },
    mistakes: [
      '下壓時大幅彎曲再伸直手肘：會變成纜繩三頭下壓而非練背！',
      '軀幹隨著動作上下起伏借力：應鎖死髖部傾角與核心穩定。',
      '頂端聳肩讓斜方肌接管：全程維持沉肩並想像腋下夾住一顆橘子。'
    ],
    concepts: { antagonist: ['cable_fly_mid', 'db_bench_press'], surrounding: ['cable_face_pull', 'cable_crunch'], multiAngle: ['cable_lat_pulldown', 'cable_seated_row'] },
    stretches: ['st_child_pose', 'st_overhead_tricep']
  },
  {
    id: 'cable_seated_row', name: '滑輪坐姿划船', en: 'Seated Cable Row',
    muscle: 'back', secondary: ['arms'], equipment: 'cable', type: 'compound', difficulty: '入門', pose: 'seated_row',
    defaultSets: 4, defaultReps: 12, defaultWeight: 35, unit: '下',
    primaryMuscles: ['中斜方肌', '菱形肌', '背闊肌'], secondaryMuscles: ['後束三角肌', '肱二頭肌', '豎脊肌'],
    tags: ['pull', 'backCompound', 'gripHeavy'], breathing: '前伸吸氣 · 後拉呼氣',
    guide: {
      setup: '雙腳穩踩踏板、膝蓋微彎不鎖死，挺胸坐直、骨盆中立，雙手握 V 把或寬把向前拉離配重片。',
      concentric: '呼氣軀幹保持直立微不動，先收肩胛再將把手拉向肚臍方向，擠壓中背停頓 1 秒。',
      eccentric: '吸氣控制前伸 2–3 秒，允許肩胛骨適度前引拉長中背但下背不可圓拱。'
    },
    mistakes: [
      '像划龍舟一樣大幅前後甩腰借力：既傷下背又讓中背沒出力。',
      '拉到胸口上方且高聳肩膀：應沉肩往肚臍方向低拉。',
      '膝蓋完全打直鎖死：會拉扯腿後側迫使骨盆後傾拱腰，微屈膝最安全。'
    ],
    concepts: { antagonist: ['db_bench_press', 'machine_chest_press'], surrounding: ['cable_face_pull', 'db_rear_fly'], multiAngle: ['cable_lat_pulldown', 'cable_straight_arm_pulldown'] },
    stretches: ['st_child_pose', 'st_thread_needle', 'st_cross_shoulder']
  },
  {
    id: 'machine_row', name: '固定機械胸托划船', en: 'Machine Chest-Supported Row',
    muscle: 'back', secondary: ['arms', 'shoulders'], equipment: 'machine', type: 'compound', difficulty: '入門', pose: 'machine_row',
    defaultSets: 4, defaultReps: 12, defaultWeight: 35, unit: '下',
    primaryMuscles: ['中斜方肌', '菱形肌', '背闊肌'], secondaryMuscles: ['後束三角肌', '肱二頭肌'],
    tags: ['pull', 'backCompound'], breathing: '前放吸氣 · 後拉呼氣',
    guide: {
      setup: '調整座椅與胸墊距離使手臂伸直時剛好握住把手，胸口壓實胸墊、雙腳踩穩。',
      concentric: '呼氣用背部向後拉動握把（對握偏背闊、寬握偏上背），頂峰擠壓肩胛骨 1 秒。',
      eccentric: '吸氣緩慢前放至完全伸展，保持胸口始終緊貼靠墊不離開。'
    },
    mistakes: [
      '拉起時胸口整個離開胸墊往後仰：失去機械支撐防止腰部代償的意義。',
      '胸墊頂到喉嚨或太低頂到胃部：應調至正好壓在胸骨中下段。',
      '動作行程太短只拉一半：每次都應充分前伸與後夾肩胛。'
    ],
    concepts: { antagonist: ['machine_chest_press', 'pec_deck_fly'], surrounding: ['reverse_pec_deck', 'cable_face_pull'], multiAngle: ['cable_lat_pulldown', 'cable_straight_arm_pulldown'] },
    stretches: ['st_child_pose', 'st_thread_needle']
  },
  {
    id: 'kb_gorilla_row', name: '壺鈴大猩猩交替划船', en: 'Kettlebell Gorilla Row',
    muscle: 'back', secondary: ['legs', 'core', 'arms'], equipment: 'kettlebell', type: 'compound', difficulty: '中階', pose: 'gorilla_row',
    defaultSets: 4, defaultReps: 12, defaultWeight: 14, unit: '下',
    primaryMuscles: ['背闊肌', '中背菱形肌'], secondaryMuscles: ['臀大肌（等長穩定）', '豎脊肌', '腹斜肌', '前臂握力'],
    tags: ['pull', 'spinalLoad', 'gripHeavy', 'backCompound'], breathing: '每側拉起呼氣 · 放地吸氣',
    guide: {
      setup: '雙腳寬於肩、兩顆壺鈴置於雙腳之間，屈髖屈膝下蹲保持平背，雙手緊握壺鈴握把。',
      concentric: '一手用力下壓地面壺鈴創造反作用力，同時呼氣將另一側壺鈴拉向同側髖部，核心抗旋轉不動。',
      eccentric: '吸氣將壺鈴穩放回地面後立刻換邊交替，全程保持低重心平背。'
    },
    mistakes: [
      '拉起時軀幹大幅歪斜扭轉：利用對側手下壓壺鈴即可鎖穩軀幹不旋轉。',
      '下背拱起駝腰：若腿後側太緊無法平背，可微加寬站距與屈膝。',
      '站得太高像在做直腿硬舉：臀部應適度下沉穩定重心。'
    ],
    concepts: { antagonist: ['bw_pushup', 'db_floor_press'], surrounding: ['bw_dead_bug', 'kb_clean_press'], multiAngle: ['bw_pullup', 'db_pullover'] },
    stretches: ['st_child_pose', 'st_seated_hamstring', 'st_knee_to_chest']
  },
  {
    id: 'band_pull_apart', name: '彈力帶水平拉開', en: 'Resistance Band Pull-Apart',
    muscle: 'back', secondary: ['shoulders'], equipment: 'band', type: 'isolation', difficulty: '入門', pose: 'band_pull_apart',
    defaultSets: 3, defaultReps: 18, defaultWeight: 0, unit: '下',
    primaryMuscles: ['菱形肌', '中斜方肌', '後束三角肌'], secondaryMuscles: ['肩袖外旋肌群'],
    tags: ['rearDelt', 'pull'], breathing: '收回吸氣 · 拉開呼氣',
    guide: {
      setup: '站姿挺胸沉肩，雙手正握或反握彈力帶平舉於胸前與肩同高，手臂微彎鎖定。',
      concentric: '呼氣向兩側水平拉開彈力帶直到輕觸胸口，用力夾緊肩胛骨停頓 1 秒。',
      eccentric: '吸氣抗阻慢速收回 2 秒至胸前，保持彈力帶微張力不鬆垮。'
    },
    mistakes: [
      '拉開時肋骨外翻挺肚子代償：核心應微收緊，只移動肩胛與手臂。',
      '手舉太高或聳肩：會練到緊繃的上斜方肌，應保持手與胸口同高。',
      '彈力帶阻力選太強導致根本拉不開：選輕中阻力追求精準 15–20 下灼熱感。'
    ],
    concepts: { antagonist: ['band_chest_press', 'db_bench_press'], surrounding: ['db_ohp', 'bw_pushup'], multiAngle: ['cable_face_pull', 'db_rear_fly'] },
    stretches: ['st_cross_shoulder', 'st_neck_side']
  },
  {
    id: 'bw_superman', name: '徒手超人式背伸展', en: 'Bodyweight Superman Hold',
    muscle: 'back', secondary: ['legs', 'core'], equipment: 'bodyweight', type: 'isolation', difficulty: '入門', pose: 'superman',
    defaultSets: 3, defaultReps: 15, defaultWeight: 0, unit: '下',
    primaryMuscles: ['豎脊肌（下背）', '臀大肌'], secondaryMuscles: ['中下斜方肌', '腿後側肌群'],
    tags: ['lowerBack', 'pull'], breathing: '抬起呼氣 · 放下吸氣',
    guide: {
      setup: '俯臥於瑜珈墊，雙臂向前伸直（或呈 W 字護肩），額頭輕貼墊面、雙腿伸直。',
      concentric: '呼氣夾緊臀部與上背，溫和抬起胸口與大腿離開地面約 10–15 公分，頂端停留 2 秒。',
      eccentric: '吸氣緩慢控制放回墊面完全放鬆一瞬，再進行下一下。'
    },
    mistakes: [
      '為了抬高拼命仰頭看正前方：會強烈擠壓頸椎，視線應始終看墊子。',
      '過度猛力後折腰部求高：高度適中、感覺臀與背緊實收縮即可，勿擠壓腰椎。',
      '憋氣硬撐：保持順暢呼氣才能穩定腹內壓護腰。'
    ],
    concepts: { antagonist: ['bw_plank', 'bw_bicycle_crunch'], surrounding: ['bw_glute_bridge', 'bw_bird_dog'], multiAngle: ['bw_inverted_row', 'band_pull_apart'] },
    stretches: ['st_child_pose', 'st_cat_cow', 'st_knee_to_chest']
  },

  // ===================== SHOULDERS (16) =====================
  {
    id: 'db_ohp', name: '啞鈴坐姿肩推', en: 'Seated Dumbbell Shoulder Press',
    muscle: 'shoulders', secondary: ['arms', 'core'], equipment: 'dumbbell', type: 'compound', difficulty: '入門', pose: 'ohp_seated',
    defaultSets: 4, defaultReps: 10, defaultWeight: 12, unit: '下',
    primaryMuscles: ['前束三角肌', '中束三角肌'], secondaryMuscles: ['肱三頭肌', '上胸鎖骨部', '上斜方肌'],
    tags: ['heavyPress', 'overheadPress', 'anteriorDelt', 'push'], breathing: '下放吸氣 · 上推呼氣',
    guide: {
      setup: '椅背調至約 80–85°（微斜一格比完全垂直更護肩），雙腳踩穩、核心收緊，啞鈴舉至耳側且手肘微前移 30°（肩胛平面）。',
      concentric: '呼氣垂直向上推舉啞鈴至頭頂上方，手臂接近伸直但不鎖死撞擊啞鈴。',
      eccentric: '吸氣控制 2–3 秒緩慢下放至啞鈴與耳垂／下巴同高，維持前臂垂直地面。'
    },
    mistakes: [
      '手肘完全向正兩側張開 180°：會壓迫肩袖肌腱，前移 30° 進入肩胛平面最安全。',
      '下背劇烈反弓挺肚子離開椅背：把肩推變成了上斜臥推且壓迫腰椎。',
      '下放只放一半到頭頂就推起：應完整下放至耳側高度才能充分刺激三角肌。',
      '下放時手肘低於肩線過多或過度外張成 90° 一字型，應維持在肩胛骨平面（向前收約 20–30°）更護肩。'
    ],
    concepts: { antagonist: ['cable_lat_pulldown', 'bw_pullup'], surrounding: ['cable_face_pull', 'db_rear_fly'], multiAngle: ['db_lat_raise', 'db_arnold_press'] },
    stretches: ['st_cross_shoulder', 'st_door_chest', 'st_neck_side']
  },
  {
    id: 'db_arnold_press', name: '阿諾啞鈴旋轉肩推', en: 'Arnold Dumbbell Press',
    muscle: 'shoulders', secondary: ['arms'], equipment: 'dumbbell', type: 'compound', difficulty: '中階', pose: 'arnold_press',
    defaultSets: 3, defaultReps: 10, defaultWeight: 10, unit: '下',
    primaryMuscles: ['前束三角肌', '中束三角肌'], secondaryMuscles: ['肱三頭肌', '旋轉肌袖'],
    tags: ['overheadPress', 'anteriorDelt', 'push'], breathing: '旋轉下放吸氣 · 外旋上推呼氣',
    guide: {
      setup: '坐姿挺胸，雙手持啞鈴置於胸前上方，掌心朝向自己（似彎舉頂端姿勢），手肘收於體前。',
      concentric: '呼氣向外展開手肘同時旋轉前臂至掌心朝前，順勢流暢垂直推舉過頭頂。',
      eccentric: '吸氣按原軌跡控制下放，同時平順內旋手腕回到胸前掌心朝己位。'
    },
    mistakes: [
      '選用太重導致旋轉卡頓傷肩：阿諾推舉比標準肩推輕約 15–20% 才能流暢控制。',
      '把「展開」與「推起」割裂成機械兩段停頓：應像螺旋般一氣呵成平滑過渡。',
      '下背拱起晃動借力：核心收緊壓穩靠背。'
    ],
    concepts: { antagonist: ['cable_lat_pulldown', 'db_chest_supported_row'], surrounding: ['db_rear_fly', 'cable_face_pull'], multiAngle: ['db_lat_raise', 'db_front_raise'] },
    stretches: ['st_cross_shoulder', 'st_door_chest', 'st_sleeper_stretch']
  },
  {
    id: 'db_lat_raise', name: '啞鈴側平舉', en: 'Dumbbell Lateral Raise',
    muscle: 'shoulders', secondary: [], equipment: 'dumbbell', type: 'isolation', difficulty: '入門', pose: 'lat_raise',
    defaultSets: 4, defaultReps: 15, defaultWeight: 6, unit: '下',
    primaryMuscles: ['中束三角肌（肩寬關鍵）'], secondaryMuscles: ['岡上肌', '上斜方肌（輕微穩定）'],
    tags: ['lateralDelt'], breathing: '下放吸氣 · 上舉呼氣',
    guide: {
      setup: '站姿核心收緊、軀幹微前傾 10°，雙手垂於大腿微前側，手肘保持微彎且肩膀放鬆下沉。',
      concentric: '呼氣想像將啞鈴往「遠方兩側牆壁」沿肩胛平面（斜前 30°）抬起至與肩同高，手肘微高於手腕。',
      eccentric: '吸氣慢放 2–3 秒控制回到大腿兩側前 5 公分處停住，維持中束持續張力。'
    },
    mistakes: [
      '做「倒水動作」（大拇指朝下內旋）：極易引發肩峰夾擠！應保持掌心朝下或大拇指微朝上。',
      '重量過重靠甩腰與高聳斜方肌把啞鈴拋起來：寧可用 5–8kg 精準控制也勿亂甩。',
      '舉太高超過頭頂：超過水平線後上斜方肌接管，中束效益遞減。',
      '手腕高於手肘且大拇指朝下刻意「倒水」，容易誘發肩峰夾擊；保持大拇指微朝上或水平更安全。'
    ],
    concepts: { antagonist: ['cable_lat_pulldown', 'db_pullover'], surrounding: ['cable_face_pull', 'db_rear_fly'], multiAngle: ['db_ohp', 'cable_lat_raise'] },
    stretches: ['st_cross_shoulder', 'st_neck_side', 'st_levator_scap']
  },
  {
    id: 'db_front_raise', name: '啞鈴前平舉', en: 'Dumbbell Front Raise',
    muscle: 'shoulders', secondary: ['chest'], equipment: 'dumbbell', type: 'isolation', difficulty: '入門', pose: 'front_raise',
    defaultSets: 3, defaultReps: 12, defaultWeight: 6, unit: '下',
    primaryMuscles: ['前束三角肌'], secondaryMuscles: ['胸大肌上束', '前鋸肌'],
    tags: ['anteriorDelt'], breathing: '下放吸氣 · 前舉呼氣',
    guide: {
      setup: '站姿雙腳與肩同寬、核心繃緊，雙手握啞鈴（掌心朝下或對握護肩）置於大腿前側，手肘微彎。',
      concentric: '呼氣單手交替或雙手同步向前抬起至與肩同高，頂端停頓 0.5 秒感受前三角收縮。',
      eccentric: '吸氣控制 2–3 秒緩慢下放回大腿前，軀幹始終直立不後仰。'
    },
    mistakes: [
      '抬起時身體向後仰借力甩起啞鈴：會把壓力轉嫁到下背腰椎。',
      '舉得過高超過視線：易造成肩峰夾擠與聳肩。',
      '練胸日已經大量推舉後又過度堆疊前平舉：前束容易過勞，建議採輕中重量微調。'
    ],
    concepts: { antagonist: ['db_rear_fly', 'cable_face_pull'], surrounding: ['band_pull_apart', 'bw_plank'], multiAngle: ['db_lat_raise', 'db_ohp'] },
    stretches: ['st_door_chest', 'st_cross_shoulder']
  },
  {
    id: 'db_rear_fly', name: '啞鈴俯身飛鳥', en: 'Bent-Over Dumbbell Rear Delt Fly',
    muscle: 'shoulders', secondary: ['back'], equipment: 'dumbbell', type: 'isolation', difficulty: '中階', pose: 'rear_delt_fly',
    defaultSets: 4, defaultReps: 15, defaultWeight: 6, unit: '下',
    primaryMuscles: ['後束三角肌'], secondaryMuscles: ['菱形肌', '中斜方肌', '岡下肌'],
    tags: ['rearDelt'], breathing: '下放吸氣 · 展開呼氣',
    guide: {
      setup: '屈髖俯身約 60°（或坐姿胸口貼大腿），下背平直、雙臂微彎自然垂於胸前下方。',
      concentric: '呼氣想像將手背往「斜後方遠處」掃開（與身體呈約 45–60°），避免猛夾肩胛讓背部搶工。',
      eccentric: '吸氣慢放 2–3 秒回到垂臂位，保持後三角肌持續張力不晃動。'
    },
    mistakes: [
      '重量太重變成猛力夾背的俯身划船：後束是小肌群，輕重量高次數效果最佳。',
      '每下都抬起上半身借力甩上去：俯臥上斜椅或坐姿貼腿可完全杜絕借力。',
      '過度聳肩讓斜方肌上束緊繃：全程將肩膀往臀部方向下沉。'
    ],
    concepts: { antagonist: ['db_bench_press', 'db_front_raise'], surrounding: ['db_lat_raise', 'cable_face_pull'], multiAngle: ['reverse_pec_deck', 'db_ohp'] },
    stretches: ['st_cross_shoulder', 'st_thread_needle', 'st_child_pose']
  },
  {
    id: 'db_upright_row', name: '啞鈴寬距直立划船', en: 'Wide-Grip Dumbbell Upright Row',
    muscle: 'shoulders', secondary: ['back', 'arms'], equipment: 'dumbbell', type: 'compound', difficulty: '中階', pose: 'upright_row',
    defaultSets: 3, defaultReps: 12, defaultWeight: 10, unit: '下',
    primaryMuscles: ['中束三角肌', '上斜方肌'], secondaryMuscles: ['前束三角肌', '肱肌'],
    tags: ['lateralDelt', 'pull', 'impingementRisk'], breathing: '下放吸氣 · 上提呼氣',
    guide: {
      setup: '站姿挺胸，雙手握啞鈴置於大腿前側（保持與肩同寬而非併攏窄握，保護肩關節）。',
      concentric: '呼氣由手肘引導向兩側上方拉起啞鈴貼近身體上升，直到上臂與地面平行（胸口高度）即止。',
      eccentric: '吸氣慢速控制下放 2 秒回到大腿前側，手腕保持中立不內扣。'
    },
    mistakes: [
      '雙手併攏極窄握又拉到下巴高度：極易造成嚴重肩峰內旋夾擠！寬距且只拉到胸高才安全。',
      '手腕高於手肘向上翻：應永遠由手肘領先帶動啞鈴上升。',
      '身體前後大幅搖晃借力：鎖定核心與下肢穩定。'
    ],
    concepts: { antagonist: ['dip_chest', 'cable_lat_pulldown'], surrounding: ['cable_face_pull', 'db_rear_fly'], multiAngle: ['db_lat_raise', 'db_ohp'] },
    stretches: ['st_neck_side', 'st_cross_shoulder']
  },
  {
    id: 'bb_ohp', name: '槓鈴站姿過頭推舉', en: 'Barbell Overhead Press (Military Press)',
    muscle: 'shoulders', secondary: ['arms', 'core'], equipment: 'barbell', type: 'compound', difficulty: '進階', pose: 'ohp_standing',
    defaultSets: 4, defaultReps: 6, defaultWeight: 35, unit: '下',
    primaryMuscles: ['前束三角肌', '中束三角肌'], secondaryMuscles: ['肱三頭肌', '上胸', '核心抗伸展', '臀肌'],
    tags: ['heavyPress', 'overheadPress', 'spinalLoad', 'heavyCompound', 'anteriorDelt', 'push'], breathing: '胸前深吸鎖核 · 推過頂點呼氣',
    guide: {
      setup: '站姿雙腳與肩同寬，握距略寬於肩將槓鈴托於鎖骨上胸處，前臂垂直地面，強力夾緊臀部與腹肌。',
      concentric: '頭部微微後讓出直線軌道，爆發垂直上推，槓鈴一過額頭即把頭微向前探至鎖定於耳垂正上方。',
      eccentric: '吸氣控制下放 2 秒，頭微後讓回落至上胸起始架式，全程維持核心剛性。'
    },
    mistakes: [
      '沒夾臀導致腰椎劇烈反弓（把推舉做成站姿上斜推胸）：極易壓傷腰椎！',
      '槓鈴繞著臉往前畫大弧線推出：力臂拉長既重又傷肩，應保持垂直直線軌跡。',
      '手腕嚴重向後折翻：槓鈴應穩落在掌根靠近前臂骨頭正上方。',
      '推到頂端未主動把頭微向前「穿窗」鎖定在耳側正上方，肩關節無法處於最穩定的骨性支撐位。'
    ],
    concepts: { antagonist: ['bw_pullup', 'cable_lat_pulldown'], surrounding: ['cable_face_pull', 'bw_dead_bug'], multiAngle: ['db_lat_raise', 'db_rear_fly'] },
    stretches: ['st_door_chest', 'st_child_pose', 'st_neck_side']
  },
  {
    id: 'bb_push_press', name: '槓鈴借力爆發推舉', en: 'Barbell Push Press',
    muscle: 'shoulders', secondary: ['legs', 'arms', 'core'], equipment: 'barbell', type: 'compound', difficulty: '進階', pose: 'push_press',
    defaultSets: 4, defaultReps: 6, defaultWeight: 42, unit: '下',
    primaryMuscles: ['前束與中束三角肌', '肱三頭肌'], secondaryMuscles: ['股四頭肌（啟動驅動）', '臀大肌', '核心肌群'],
    tags: ['heavyPress', 'overheadPress', 'spinalLoad', 'heavyCompound', 'plyometric', 'push'], breathing: '蓄力吸氣 · 蹬腿上推呼氣',
    guide: {
      setup: '同站姿槓鈴推舉架式於前肩上，手肘微高於槓下，核心與上背收緊。',
      concentric: '垂直淺屈膝約 10–15 公分（不前傾），隨即雙腿爆發蹬直把動量傳至上肢，順勢強推鎖定過頭。',
      eccentric: '有控制地緩衝接回前肩（可微屈膝吸收衝擊），重新站穩再做下一下。'
    },
    mistakes: [
      '淺蹲蓄力時上半身前傾或膝蓋內扣：應像背靠牆一樣完全垂直下沉與蹬直。',
      '下放重砸鎖骨毫無緩衝：應以三頭控制並配合微屈膝柔順接槓。',
      '頂端鎖定時雙腳跳離地面重心不穩：腳跟發力蹬起即可，無須盲目跳躍。',
      '下蹲驅動（Dip）時膝蓋與軀幹過度前傾導致槓鈴向前滑出，微蹲深度只需約 10–15 公分且軀幹保持完全垂直。'
    ],
    concepts: { antagonist: ['bw_pullup', 'cable_seated_row'], surrounding: ['cable_face_pull', 'bw_plank'], multiAngle: ['db_lat_raise', 'cable_lat_raise'] },
    stretches: ['st_child_pose', 'st_door_chest', 'st_wall_calf_gastroc']
  },
  {
    id: 'cable_lat_raise', name: '單臂滑輪側平舉', en: 'Single-Arm Cable Lateral Raise',
    muscle: 'shoulders', secondary: [], equipment: 'cable', type: 'isolation', difficulty: '入門', pose: 'cable_lat_raise',
    defaultSets: 4, defaultReps: 15, defaultWeight: 5, unit: '下',
    primaryMuscles: ['中束三角肌（底部高張力）'], secondaryMuscles: ['岡上肌', '核心抗側屈'],
    tags: ['lateralDelt', 'unilateral'], breathing: '下放吸氣 · 側舉呼氣',
    guide: {
      setup: '將滑輪調至手腕高度（約大腿中段，比貼地更能對齊力線），側身站於滑輪旁，外側手抓把手置於體前或體後。',
      concentric: '呼氣沉肩不晃身，沿肩胛平面向外側畫弧抬起至與肩同高，感受從起點就滿載的中束張力。',
      eccentric: '吸氣控制 3 秒慢放回身體前側，全程維持纜繩緊繃不撞片。'
    },
    mistakes: [
      '拉起時整個身體往外側傾斜借力：可用內側手輕扶滑輪柱穩定軀幹。',
      '手腕高於手肘或內旋倒水：保持手臂自然平順伸展。',
      '重量調太大導致斜方肌全程聳起：滑輪張力極純粹，極輕配重即可炸裂中束。'
    ],
    concepts: { antagonist: ['cable_lat_pulldown', 'cable_straight_arm_pulldown'], surrounding: ['cable_face_pull', 'cable_pallof_press'], multiAngle: ['db_ohp', 'db_rear_fly'] },
    stretches: ['st_cross_shoulder', 'st_neck_side']
  },
  {
    id: 'cable_face_pull', name: '纜繩臉拉', en: 'Cable Rope Face Pull',
    muscle: 'shoulders', secondary: ['back'], equipment: 'cable', type: 'isolation', difficulty: '入門', pose: 'face_pull',
    defaultSets: 4, defaultReps: 15, defaultWeight: 15, unit: '下',
    primaryMuscles: ['後束三角肌', '肩袖外旋肌（岡下肌、小圓肌）'], secondaryMuscles: ['中下斜方肌', '菱形肌'],
    tags: ['rearDelt', 'pull'], breathing: '前放吸氣 · 拉開外旋呼氣',
    guide: {
      setup: '滑輪調至額頭高度掛上長繩索，大拇指朝向自己握住繩尾，後退兩步弓箭步站穩、雙臂前伸。',
      concentric: '呼氣將繩索兩端往「眉心與雙耳兩側」拉開，終點呈雙手展二頭姿勢（手背與手肘同平面、肩外旋）停頓 1.5 秒。',
      eccentric: '吸氣慢放 2 秒回到手臂前伸位，肩胛可適度前展但軀幹不前衝。'
    },
    mistakes: [
      '拉的時候手肘低於手腕或手掌往胸口拉：會變成普通划船，失去肩外旋護肩價值。',
      '配重太重導致身體大幅後仰用體重拉：應以精準控制外旋停頓 1 秒為標準。',
      '下巴前伸用臉去迎繩索：頭部應維持中立不動。'
    ],
    concepts: { antagonist: ['bb_bench_press', 'db_bench_press'], surrounding: ['db_ohp', 'db_lat_raise'], multiAngle: ['reverse_pec_deck', 'db_rear_fly'] },
    stretches: ['st_cross_shoulder', 'st_neck_side', 'st_wall_angel']
  },
  {
    id: 'cable_rear_cross', name: '高滑輪雙手交叉後束飛鳥', en: 'Cross-Cable Rear Delt Fly',
    muscle: 'shoulders', secondary: ['back'], equipment: 'cable', type: 'isolation', difficulty: '中階', pose: 'cable_rear_cross',
    defaultSets: 3, defaultReps: 15, defaultWeight: 5, unit: '下',
    primaryMuscles: ['後束三角肌'], secondaryMuscles: ['菱形肌', '中斜方肌'],
    tags: ['rearDelt', 'pull'], breathing: '前合吸氣 · 後展呼氣',
    guide: {
      setup: '雙側滑輪調至比肩略高（免掛把手直接抓球頭更順手），雙手左右交叉握住對側纜繩，挺胸站穩。',
      concentric: '呼氣雙臂微彎鎖定，沿斜下約 30° 向身體兩側後方拉開，直到雙臂與軀幹成一直線，停頓擠壓後三角 1 秒。',
      eccentric: '吸氣控制慢速回到胸前交叉位，全程沉肩不借力後仰。'
    },
    mistakes: [
      '雙手向後拉得太過頭夾緊整個肩胛骨：中背會接管大部分負荷，停在與肩平齊即可。',
      '手臂拉得過高超過肩膀：上斜方肌會過度參與緊繃。',
      '配重過重彎曲手肘變成拉繩划船：維持手肘微彎角度鎖定。'
    ],
    concepts: { antagonist: ['cable_fly_mid', 'db_incline_press'], surrounding: ['cable_lat_raise', 'cable_face_pull'], multiAngle: ['db_ohp', 'reverse_pec_deck'] },
    stretches: ['st_cross_shoulder', 'st_thread_needle']
  },
  {
    id: 'machine_shoulder_press', name: '固定機械坐姿肩推', en: 'Machine Shoulder Press',
    muscle: 'shoulders', secondary: ['arms'], equipment: 'machine', type: 'compound', difficulty: '入門', pose: 'ohp_seated',
    defaultSets: 4, defaultReps: 10, defaultWeight: 25, unit: '下',
    primaryMuscles: ['前束三角肌', '中束三角肌'], secondaryMuscles: ['肱三頭肌', '上斜方肌'],
    tags: ['heavyPress', 'overheadPress', 'anteriorDelt', 'push'], breathing: '下放吸氣 · 上推呼氣',
    guide: {
      setup: '調整座椅高度使握把起始位置位於耳垂與肩膀之間，優先選擇對握把（較護肩），上背壓實椅背。',
      concentric: '呼氣平順垂直向上推舉至手肘微彎不鎖死，全程不聳肩。',
      eccentric: '吸氣控制 2–3 秒慢放至配重片將碰未碰之處，維持三角肌張力。'
    },
    mistakes: [
      '座椅調太低使手肘被壓得過低卡肩：調整至手把與肩同高最舒適安全。',
      '推起頂端過度鎖死手肘並把頭往前探：易致肩肘關節不適。',
      '臀部滑離椅面腰部大反弓：核心收緊壓穩下背。'
    ],
    concepts: { antagonist: ['cable_lat_pulldown', 'machine_row'], surrounding: ['reverse_pec_deck', 'cable_face_pull'], multiAngle: ['cable_lat_raise', 'db_lat_raise'] },
    stretches: ['st_cross_shoulder', 'st_overhead_tricep']
  },
  {
    id: 'reverse_pec_deck', name: '反向蝴蝶機', en: 'Reverse Pec Deck Machine',
    muscle: 'shoulders', secondary: ['back'], equipment: 'machine', type: 'isolation', difficulty: '入門', pose: 'reverse_pec_deck',
    defaultSets: 4, defaultReps: 15, defaultWeight: 25, unit: '下',
    primaryMuscles: ['後束三角肌'], secondaryMuscles: ['菱形肌', '中斜方肌'],
    tags: ['rearDelt', 'pull'], breathing: '前合吸氣 · 後展呼氣',
    guide: {
      setup: '面對靠墊坐穩、胸口貼緊胸墊，調整座椅讓水平握把與肩同高（或微低），採掌心相對或掌心朝下握把。',
      concentric: '呼氣想像將手背往兩側遠處畫大弧推開，停在雙臂與軀幹平行處擠壓後三角 1 秒。',
      eccentric: '吸氣控制 2–3 秒緩慢收回至胸前，保持配重片不落地撞擊。'
    },
    mistakes: [
      '大幅度向後過度夾緊肩胛骨：會變成練菱形肌而非孤立後束三角肌。',
      '聳肩抬高上斜方肌：刻意把肩膀下壓遠離耳朵。',
      '手肘在向後拉時大幅彎曲：手肘應固定微彎約 15° 全程不變。'
    ],
    concepts: { antagonist: ['pec_deck_fly', 'machine_chest_press'], surrounding: ['machine_shoulder_press', 'cable_lat_raise'], multiAngle: ['cable_face_pull', 'db_rear_fly'] },
    stretches: ['st_cross_shoulder', 'st_child_pose']
  },
  {
    id: 'kb_clean_press', name: '壺鈴單臂上搏推舉', en: 'Single-Arm Kettlebell Clean & Press',
    muscle: 'shoulders', secondary: ['legs', 'core', 'arms'], equipment: 'kettlebell', type: 'compound', difficulty: '進階', pose: 'kb_clean_press',
    defaultSets: 4, defaultReps: 8, defaultWeight: 12, unit: '下',
    primaryMuscles: ['前束與中束三角肌'], secondaryMuscles: ['肱三頭肌', '臀肌與腿後側（上搏段）', '腹斜肌（抗側屈）'],
    tags: ['overheadPress', 'heavyCompound', 'anteriorDelt', 'push', 'unilateral'], breathing: '架式吸氣 · 推舉呼氣',
    guide: {
      setup: '壺鈴置於雙腳前，屈髖單手握把，藉由髖部爆發伸展將壺鈴順暢貼身翻至胸前架式（手腕打直、前臂貼肋骨）。',
      concentric: '夾緊臀部與核心，呼氣旋轉前臂將壺鈴垂直推舉過頭，頂端二頭肌貼近耳側且身體不側歪。',
      eccentric: '吸氣主動用背闊肌拉回胸前架式，再順勢屈髖擺回兩腿之間重新上搏。'
    },
    mistakes: [
      '上搏時壺鈴翻轉重砸前臂瘀青：關鍵是把壺鈴貼身拉起並順勢把手「穿」進握把中。',
      '單手推舉時軀幹向對側大幅側彎借力：收緊對側腹斜肌與臀肌保持筆直。',
      '手腕向後折曲承受壺鈴重量：手腕必須保持鋼直中立。',
      '上搏（Clean）時把壺鈴高高甩起再重砸前臂，正確動作是貼身順勢「穿手」讓壺鈴輕柔落入架式。'
    ],
    concepts: { antagonist: ['kb_gorilla_row', 'bw_pullup'], surrounding: ['bw_side_plank', 'band_pull_apart'], multiAngle: ['db_lat_raise', 'kb_swing'] },
    stretches: ['st_side_bend', 'st_cross_shoulder', 'st_wrist_flexor']
  },
  {
    id: 'band_lat_raise', name: '彈力帶側平舉', en: 'Resistance Band Lateral Raise',
    muscle: 'shoulders', secondary: [], equipment: 'band', type: 'isolation', difficulty: '入門', pose: 'lat_raise',
    defaultSets: 3, defaultReps: 16, defaultWeight: 0, unit: '下',
    primaryMuscles: ['中束三角肌'], secondaryMuscles: ['岡上肌'],
    tags: ['lateralDelt'], breathing: '下放吸氣 · 上舉呼氣',
    guide: {
      setup: '單腳或雙腳踩穩彈力帶中段（單腳阻力較輕、雙腳較重），站姿微前傾、手肘微彎。',
      concentric: '呼氣往斜前 30° 兩側舉起至與肩同高，對抗彈力帶頂端最大張力停頓 1 秒。',
      eccentric: '吸氣慢放 2–3 秒控制回到大腿兩側，不任由彈力帶彈回。'
    },
    mistakes: [
      '頂端因阻力驟增而猛力聳肩或彎腰甩起：應改踩單腳減輕阻力。',
      '手肘過度彎曲貼身：保持微彎長力臂。',
      '舉起時左右高度不對稱：踩帶位置須置中對齊。'
    ],
    concepts: { antagonist: ['band_pull_apart', 'bw_pullup'], surrounding: ['band_bicep_curl', 'bw_plank'], multiAngle: ['bw_pike_pushup', 'db_rear_fly'] },
    stretches: ['st_cross_shoulder', 'st_neck_side']
  },
  {
    id: 'bw_pike_pushup', name: '折刀式伏地挺身', en: 'Bodyweight Pike Push-Up',
    muscle: 'shoulders', secondary: ['arms', 'core'], equipment: 'bodyweight', type: 'compound', difficulty: '中階', pose: 'pike_pushup',
    defaultSets: 3, defaultReps: 10, defaultWeight: 0, unit: '下',
    primaryMuscles: ['前束三角肌', '中束三角肌'], secondaryMuscles: ['肱三頭肌', '上胸', '前鋸肌'],
    tags: ['overheadPress', 'anteriorDelt', 'push'], breathing: '下放吸氣 · 推起呼氣',
    guide: {
      setup: '呈倒 V 下犬式，臀部高高抬起、雙腳微踮腳尖（腿後緊可微屈膝），將身體重心移至雙手肩部上方。',
      concentric: '呼氣用肩部與三頭肌發力沿斜上方把身體推回起始倒 V 位，頂端充分推高肩膀。',
      eccentric: '吸氣手肘微向後內收（非正外張），控制額頭朝雙手連線「前方」成三角形頂點輕觸地面。'
    },
    mistakes: [
      '頭直接往雙手連線正中間垂直落下：手肘會被迫過度外開，應往雙手前方斜下成三腳架。',
      '臀部沒抬高變成普通伏地挺身：雙腳走近雙手增加軀幹垂直度。',
      '下放太快頭撞地板：可先在額頭落點放軟墊並控制離心 2 秒。'
    ],
    concepts: { antagonist: ['bw_pullup', 'bw_inverted_row'], surrounding: ['bw_plank', 'band_pull_apart'], multiAngle: ['band_lat_raise', 'bw_bench_dip'] },
    stretches: ['st_cross_shoulder', 'st_seated_hamstring', 'st_wrist_flexor']
  },
  {
    id: 'smith_incline_press', name: '史密斯機上斜臥推', en: 'Smith Machine Incline Bench Press',
    muscle: 'chest', secondary: ['shoulders', 'arms'], equipment: 'machine', type: 'compound', difficulty: '入門', pose: 'smith_incline_press',
    defaultSets: 4, defaultReps: 10, defaultWeight: 40, unit: '下',
    primaryMuscles: ['胸大肌上束（鎖骨部）'], secondaryMuscles: ['前束三角肌', '肱三頭肌'],
    tags: ['heavyPress', 'anteriorDelt', 'push', 'chestCompound'], breathing: '下放吸氣 · 推起呼氣',
    guide: {
      setup: '將重訓椅調至 30° 置於史密斯機正下方，調整椅位使槓鈴落點對準鎖骨下方約 3–5 公分處；肩胛收緊下沉，雙手略寬於肩解鎖掛鉤。',
      concentric: '呼氣沿固定滑軌平穩垂直上推，專注以胸大肌上束向內夾緊發力，頂端保持微屈肘不鎖死。',
      eccentric: '吸氣控制 3 秒慢放至接近上胸（感受鎖骨下方深度拉扯），短暫停頓後再穩定推起。'
    },
    mistakes: [
      '椅背角度調太陡超過 45°：會讓前束三角肌搶走大半負荷，難以集中刺激上胸。',
      '椅子放太前或太後導致手腕向後拗折：必須先空槓試落點，確認前臂與軌道完全平行。',
      '推到頂端聳肩讓胸廓塌陷：全程維持挺胸與肩胛骨壓實椅背。'
    ],
    concepts: { antagonist: ['cable_seated_row', 'machine_tbar_row'], surrounding: ['cable_face_pull', 'db_rear_fly'], multiAngle: ['cable_fly_low', 'machine_chest_press'] },
    stretches: ['st_door_chest', 'st_open_book', 'st_overhead_tricep']
  },
  {
    id: 'cable_single_arm_row', name: '單手滑輪水平划船', en: 'Single-Arm Seated Cable Row',
    muscle: 'back', secondary: ['arms', 'core'], equipment: 'cable', type: 'compound', difficulty: '入門', pose: 'seated_row',
    defaultSets: 3, defaultReps: 12, defaultWeight: 22, unit: '下',
    primaryMuscles: ['背闊肌（單側孤立發力）', '菱形肌'], secondaryMuscles: ['中下斜方肌', '肱二頭肌', '腹斜肌（抗旋轉）'],
    tags: ['pull', 'backCompound', 'unilateral', 'gripHeavy'], breathing: '前伸吸氣 · 後拉呼氣',
    guide: {
      setup: '滑輪調至腹臍高度裝單手 D 型把，採坐姿或弓步站姿挺胸沉肩，單手前伸微送肩胛讓背闊肌充分拉開，核心收緊抗旋轉。',
      concentric: '呼氣手肘緊貼身體側面向髖部口袋方向平穩後拉，頂峰夾緊同側背闊肌停留 1 秒，切勿用腰大幅扭轉借力。',
      eccentric: '吸氣慢放 2–3 秒控制滑輪前伸，讓肩胛骨順暢前引打開背闊肌肌纖維。'
    },
    mistakes: [
      '拉動時上半身像拉繩拔河般大幅扭轉後仰：改以核心鎖定骨盆與胸廓，專注單側背肌收縮。',
      '手肘外展高抬變相用後肩與二頭拉：應壓低手肘貼近肋骨往「下後方」收。',
      '手腕用力勾起導致前臂先力竭：手指如掛鉤般放鬆虛握把手。'
    ],
    concepts: { antagonist: ['db_incline_press', 'machine_chest_press'], surrounding: ['cable_pallof_press', 'cable_face_pull'], multiAngle: ['cable_lat_pulldown', 'cable_straight_arm_pulldown'] },
    stretches: ['st_child_pose', 'st_thread_needle', 'st_wall_bicep']
  },
  {
    id: 'machine_tbar_row', name: '胸托 T 槓划船機', en: 'Chest-Supported T-Bar Row',
    muscle: 'back', secondary: ['arms'], equipment: 'machine', type: 'compound', difficulty: '入門', pose: 'machine_row',
    defaultSets: 4, defaultReps: 10, defaultWeight: 35, unit: '下',
    primaryMuscles: ['中背菱形肌', '中下斜方肌', '背闊肌'], secondaryMuscles: ['後束三角肌', '肱肌', '前臂握力'],
    tags: ['pull', 'backCompound', 'gripHeavy'], breathing: '下放吸氣 · 拉起呼氣',
    guide: {
      setup: '調整腳踏板高度使胸骨上緣舒適貼靠胸墊，雙腳踩實，依目標選擇寬橫握（偏上背與後束）或窄對握（偏背闊肌）。',
      concentric: '呼氣保持胸口緊貼軟墊不離墊，主動向後夾攏肩胛骨並將手肘拉向身後最高點，頂峰停頓 1 秒。',
      eccentric: '吸氣控制 2–3 秒緩慢下放至手臂接近伸直、肩胛自然前展，維持背部持續張力。'
    },
    mistakes: [
      '發力瞬間胸口大幅抬離胸墊借腰背慣性：胸墊就是為了完全隔離下背代償，胸口必須貼牢。',
      '聳肩用上斜方硬扯：拉起前先做沉肩啟動，手肘向後而非向上提。',
      '幅度只做一半不敢底端拉伸：底端讓肩胛完整前伸可大幅提升中背厚度刺激。'
    ],
    concepts: { antagonist: ['smith_incline_press', 'db_bench_press'], surrounding: ['cable_face_pull', 'reverse_pec_deck'], multiAngle: ['cable_lat_pulldown', 'bw_pullup'] },
    stretches: ['st_child_pose', 'st_cat_cow', 'st_wrist_flexor']
  }
];


// =========================================================================
// EXERCISE DATABASE PART 2: ARMS (18) + LEGS & GLUTES (22) + CORE (16) = 56
// Combined with Part 1 (52) = 108 Complete Exercises!
// =========================================================================
const EXERCISES_PART2 = [
  // ===================== ARMS (18) =====================
  {
    id: 'db_bicep_curl', name: '啞鈴交替二頭彎舉', en: 'Alternating Dumbbell Bicep Curl',
    muscle: 'arms', secondary: [], equipment: 'dumbbell', type: 'isolation', difficulty: '入門', pose: 'alt_bicep_curl',
    defaultSets: 3, defaultReps: 12, defaultWeight: 10, unit: '下',
    primaryMuscles: ['肱二頭肌（長頭與短頭）'], secondaryMuscles: ['肱肌', '肱橈肌'],
    tags: ['bicepsIsolation'], breathing: '下放吸氣 · 彎舉呼氣',
    guide: {
      setup: '站姿雙腳與肩同寬、挺胸收核，雙手對握啞鈴自然垂於大腿兩側，上臂貼緊肋骨固定。',
      concentric: '呼氣單手屈肘向上彎舉，過程中將前臂外旋至掌心完全朝上（小指微高），頂端擠壓二頭肌 1 秒。',
      eccentric: '吸氣慢放 2–3 秒並旋回對握至手臂接近伸直，全程肩膀不動不前聳。'
    },
    mistakes: [
      '大幅向後甩腰借動量把啞鈴蕩起來：下背受力且二頭肌真正負重減半。',
      '手肘在彎舉時往前抬太高：會變成前束三角肌幫忙分擔負荷。',
      '下放太快直接自由落體：二頭肌離心控制才是肌肥大關鍵。'
    ],
    concepts: { antagonist: ['db_tricep_ext', 'db_skullcrusher'], surrounding: ['db_farmer_walk', 'db_lat_raise'], multiAngle: ['db_incline_curl', 'db_hammer_curl'] },
    stretches: ['st_wall_bicep', 'st_wrist_flexor']
  },
  {
    id: 'db_hammer_curl', name: '啞鈴鎚式彎舉', en: 'Dumbbell Hammer Curl',
    muscle: 'arms', secondary: [], equipment: 'dumbbell', type: 'isolation', difficulty: '入門', pose: 'hammer_curl',
    defaultSets: 3, defaultReps: 12, defaultWeight: 12, unit: '下',
    primaryMuscles: ['肱肌', '肱橈肌（前臂外側）'], secondaryMuscles: ['肱二頭肌長頭'],
    tags: ['bicepsIsolation', 'gripHeavy'], breathing: '下放吸氣 · 彎舉呼氣',
    guide: {
      setup: '站姿直立，雙手採對握（大拇指朝前、掌心相對）握住啞鈴，手肘固定於軀幹兩側。',
      concentric: '呼氣全程保持掌心相對不旋轉，彎曲手肘將啞鈴舉向肩前側，頂峰停頓 1 秒。',
      eccentric: '吸氣控制 2 秒緩慢下放回大腿兩側，維持肘關節穩定。'
    },
    mistakes: [
      '彎舉途中手腕偷偷旋成掌心朝上：會失去重點訓練肱肌與前臂厚度的效果。',
      '手肘往後跑或往前大幅擺動：上臂應像釘在身體兩側一樣固定。',
      '選過重導致手腕向下彎折代償：手腕必須保持筆直剛性。'
    ],
    concepts: { antagonist: ['cable_tricep_pushdown', 'db_skullcrusher'], surrounding: ['db_farmer_walk', 'db_rear_fly'], multiAngle: ['db_incline_curl', 'db_bicep_curl'] },
    stretches: ['st_wall_bicep', 'st_wrist_extensor', 'st_wrist_flexor']
  },
  {
    id: 'db_incline_curl', name: '上斜椅啞鈴二頭彎舉', en: 'Incline Dumbbell Bicep Curl',
    muscle: 'arms', secondary: [], equipment: 'dumbbell', type: 'isolation', difficulty: '中階', pose: 'incline_curl',
    defaultSets: 3, defaultReps: 10, defaultWeight: 8, unit: '下',
    primaryMuscles: ['肱二頭肌長頭（最大拉伸位）'], secondaryMuscles: ['肱二頭肌短頭', '肱肌'],
    tags: ['bicepsIsolation'], breathing: '下放吸氣 · 彎舉呼氣',
    guide: {
      setup: '將重訓椅調至 45–60°，仰靠椅背讓雙臂自然垂直向下懸垂於身體「後方」，掌心朝前。',
      concentric: '呼氣保持上臂盡量留在身體後側不動，僅屈肘向上彎舉至頂峰停頓 1 秒。',
      eccentric: '吸氣控制 3 秒慢放至手臂完全垂伸，感受二頭肌長頭極深拉伸感。'
    },
    mistakes: [
      '一用力就把手肘大幅往前甩到胸前：會瞬間抵消上斜椅帶來的長頭拉伸優勢。',
      '重量選跟站姿彎舉一樣重：此動作完全杜絕借力且力臂極長，應減重 20–30%。',
      '頭部離開椅背往前伸代償：後腦勺與肩胛應穩定輕貼椅背。'
    ],
    concepts: { antagonist: ['db_tricep_ext', 'cable_overhead_tricep'], surrounding: ['db_rear_fly', 'bw_dead_bug'], multiAngle: ['machine_preacher_curl', 'db_hammer_curl'] },
    stretches: ['st_wall_bicep', 'st_door_chest']
  },
  {
    id: 'db_concentration_curl', name: '坐姿單臂集中彎舉', en: 'Seated Dumbbell Concentration Curl',
    muscle: 'arms', secondary: [], equipment: 'dumbbell', type: 'isolation', difficulty: '入門', pose: 'concentration_curl',
    defaultSets: 3, defaultReps: 12, defaultWeight: 10, unit: '下',
    primaryMuscles: ['肱二頭肌短頭（肌峰雕塑）'], secondaryMuscles: ['肱肌'],
    tags: ['bicepsIsolation', 'unilateral'], breathing: '下放吸氣 · 彎舉呼氣',
    guide: {
      setup: '坐於平椅邊緣、雙腿分開前傾，將持鈴側的手肘後側穩穩抵在同側大腿內側，另一手撐於對側膝上穩定。',
      concentric: '呼氣將啞鈴往對側胸口方向孤立彎舉並外旋小指朝上，頂峰用力擠壓肌峰 1.5 秒。',
      eccentric: '吸氣控制 3 秒緩慢下放至手臂幾乎完全伸直。'
    },
    mistakes: [
      '用大腿內側向外推幫手臂借力：大腿只是固定點，不可主動推動手臂。',
      '上半身向後仰起拉動啞鈴：軀幹角度應全程固定前傾不動。',
      '只放一半就急著舉起：完整拉伸底端才能徹底刺激二頭肌。'
    ],
    concepts: { antagonist: ['db_tricep_kickback', 'db_tricep_ext'], surrounding: ['db_farmer_walk', 'bw_plank'], multiAngle: ['db_incline_curl', 'db_hammer_curl'] },
    stretches: ['st_wall_bicep', 'st_wrist_flexor']
  },
  {
    id: 'bb_bicep_curl', name: '槓鈴站姿二頭彎舉', en: 'Standing Barbell Bicep Curl',
    muscle: 'arms', secondary: [], equipment: 'barbell', type: 'isolation', difficulty: '入門', pose: 'bicep_curl',
    defaultSets: 3, defaultReps: 10, defaultWeight: 25, unit: '下',
    primaryMuscles: ['肱二頭肌（整體圍度）'], secondaryMuscles: ['肱肌', '前臂屈肌'],
    tags: ['bicepsIsolation', 'gripHeavy'], breathing: '下放吸氣 · 彎舉呼氣',
    guide: {
      setup: '反手與肩同寬握槓鈴（若手腕不適可改用 W 曲桿），雙腳踩穩、核心與臀部夾緊，手肘固定於體側。',
      concentric: '呼氣雙臂同步屈肘將槓鈴沿弧線彎舉至胸前上方，頂峰擠壓 1 秒不聳肩。',
      eccentric: '吸氣慢放 2–3 秒控制下放至大腿前側，維持肌肉持續張力。'
    },
    mistakes: [
      '重量過重導致每下都甩腰後仰借力：極易拉傷下背且剝奪二頭肌張力。',
      '手肘往後拉讓槓鈴垂直貼肚皮滑上去：應維持手肘定點畫弧。',
      '手腕向內過度勾彎代償：保持手腕中立讓前臂不搶工。'
    ],
    concepts: { antagonist: ['bb_close_bench', 'db_skullcrusher'], surrounding: ['db_farmer_walk', 'bw_plank'], multiAngle: ['db_incline_curl', 'db_hammer_curl'] },
    stretches: ['st_wall_bicep', 'st_wrist_flexor']
  },
  {
    id: 'cable_bicep_curl', name: '低滑輪直桿／繩索彎舉', en: 'Low-Cable Bicep Curl',
    muscle: 'arms', secondary: [], equipment: 'cable', type: 'isolation', difficulty: '入門', pose: 'cable_bicep_curl',
    defaultSets: 3, defaultReps: 14, defaultWeight: 18, unit: '下',
    primaryMuscles: ['肱二頭肌'], secondaryMuscles: ['肱肌', '肱橈肌'],
    tags: ['bicepsIsolation'], breathing: '下放吸氣 · 彎舉呼氣',
    guide: {
      setup: '滑輪置於最低處掛直桿或曲桿，後退半步拉出微斜阻力線，挺胸沉肩、手肘夾穩體側。',
      concentric: '呼氣全程對抗滑輪恆定張力向上彎舉，頂端停留 1 秒感受飽滿充血。',
      eccentric: '吸氣抗阻慢放 2–3 秒至底部（配重片不落地），立即銜接下一下。'
    },
    mistakes: [
      '站得離滑輪太遠導致阻力變成水平向後拉肩膀：距滑輪約 1 步即可。',
      '頂峰時身體後傾借重量：收緊腹臀鎖死軀幹。',
      '手腕過度內捲導致前臂先酸死：手腕保持自然延伸平直。'
    ],
    concepts: { antagonist: ['cable_tricep_pushdown', 'cable_overhead_tricep'], surrounding: ['cable_face_pull', 'cable_pallof_press'], multiAngle: ['machine_preacher_curl', 'cable_hammer_curl'] },
    stretches: ['st_wall_bicep', 'st_wrist_flexor']
  },
  {
    id: 'cable_hammer_curl', name: '低滑輪繩索鎚式彎舉', en: 'Cable Rope Hammer Curl',
    muscle: 'arms', secondary: [], equipment: 'cable', type: 'isolation', difficulty: '入門', pose: 'cable_hammer_curl',
    defaultSets: 3, defaultReps: 14, defaultWeight: 18, unit: '下',
    primaryMuscles: ['肱肌', '肱橈肌'], secondaryMuscles: ['肱二頭肌長頭'],
    tags: ['bicepsIsolation', 'gripHeavy'], breathing: '下放吸氣 · 彎舉呼氣',
    guide: {
      setup: '低滑輪掛粗繩索，雙手採對握握住繩尾端，手肘緊鎖於肋骨兩側。',
      concentric: '呼氣大拇指朝上將繩索彎舉至胸前，頂端可微微將繩尾向外拉開加深收縮。',
      eccentric: '吸氣慢速下放至手臂伸直，保持恆定纜繩張力。'
    },
    mistakes: [
      '手肘不斷往前擺動脫離固定軸心：雙肘全程應固定在身體旁。',
      '舉起時聳肩借上斜方肌拉起：肩膀放鬆下沉。',
      '下放太快讓配重片撞擊歸零：控制離心留住底部張力。'
    ],
    concepts: { antagonist: ['cable_tricep_pushdown', 'cable_overhead_tricep'], surrounding: ['db_farmer_walk', 'cable_face_pull'], multiAngle: ['cable_bicep_curl', 'db_incline_curl'] },
    stretches: ['st_wrist_extensor', 'st_wall_bicep']
  },
  {
    id: 'machine_preacher_curl', name: '牧師椅機械二頭彎舉', en: 'Machine Preacher Curl',
    muscle: 'arms', secondary: [], equipment: 'machine', type: 'isolation', difficulty: '入門', pose: 'preacher_curl',
    defaultSets: 3, defaultReps: 12, defaultWeight: 25, unit: '下',
    primaryMuscles: ['肱二頭肌短頭', '肱肌'], secondaryMuscles: ['前臂屈肌'],
    tags: ['bicepsIsolation'], breathing: '下放吸氣 · 彎舉呼氣',
    guide: {
      setup: '調整座椅高度使腋下舒適緊貼斜墊頂緣，三頭肌平貼斜墊、肘關節對準機械轉軸。',
      concentric: '呼氣完全隔絕身體借力，純粹用二頭肌將握把向上彎舉至頂峰收縮 1 秒。',
      eccentric: '吸氣慢放 3 秒控制下放至手肘接近伸直（留 10° 微彎保護遠端肌腱不超伸）。'
    },
    mistakes: [
      '大重量下放到底端完全鎖死彈跳：牧師椅底部槓桿力矩最大，急停超伸有二頭肌腱撕裂風險！',
      '腋下浮空靠手肘尖頂著墊子：應調低座椅讓整條上臂平貼斜墊。',
      '彎舉時聳起肩膀往前壓：保持上背穩定沉肩。'
    ],
    concepts: { antagonist: ['cable_tricep_pushdown', 'db_skullcrusher'], surrounding: ['db_farmer_walk', 'reverse_pec_deck'], multiAngle: ['db_incline_curl', 'cable_hammer_curl'] },
    stretches: ['st_wall_bicep', 'st_wrist_flexor']
  },
  {
    id: 'band_bicep_curl', name: '彈力帶二頭彎舉', en: 'Resistance Band Bicep Curl',
    muscle: 'arms', secondary: [], equipment: 'band', type: 'isolation', difficulty: '入門', pose: 'bicep_curl',
    defaultSets: 3, defaultReps: 15, defaultWeight: 0, unit: '下',
    primaryMuscles: ['肱二頭肌'], secondaryMuscles: ['肱肌', '肱橈肌'],
    tags: ['bicepsIsolation'], breathing: '下放吸氣 · 彎舉呼氣',
    guide: {
      setup: '雙腳與肩同寬踩穩彈力帶中段（雙腳站更寬可增阻），反手握緊兩端、手肘固定於體側。',
      concentric: '呼氣屈肘向上彎舉，頂峰抵抗彈力帶最強拉張力停留 1 秒。',
      eccentric: '吸氣緩慢抗阻下放 2–3 秒，避免被彈力帶迅速彈回。'
    },
    mistakes: [
      '踩帶太鬆導致下段完全沒阻力：調整抓握位置縮短帶長使起點就有張力。',
      '頂峰為了撐過最大阻力而後仰聳肩：維持直立，若拉不動改踩單腳。',
      '左右雙手拉起不平均：踩帶位置左右須對稱。'
    ],
    concepts: { antagonist: ['band_tricep_pushdown', 'bw_bench_dip'], surrounding: ['band_pull_apart', 'bw_plank'], multiAngle: ['db_hammer_curl', 'db_incline_curl'] },
    stretches: ['st_wall_bicep', 'st_wrist_flexor']
  },
  {
    id: 'db_tricep_ext', name: '啞鈴過頭三頭臂屈伸', en: 'Overhead Dumbbell Tricep Extension',
    muscle: 'arms', secondary: [], equipment: 'dumbbell', type: 'isolation', difficulty: '入門', pose: 'tricep_overhead',
    defaultSets: 3, defaultReps: 12, defaultWeight: 12, unit: '下',
    primaryMuscles: ['肱三頭肌長頭（最大拉伸位）'], secondaryMuscles: ['肱三頭肌外側頭與內側頭'],
    tags: ['tricepsIsolation'], breathing: '下放吸氣 · 推直呼氣',
    guide: {
      setup: '坐姿或站姿收緊核心，雙手呈鑽石形托住單顆啞鈴內側上端高舉過頭，手肘盡量朝前貼近頭兩側。',
      concentric: '呼氣固定大臂不動，僅伸直前臂將啞鈴垂直推回頭頂上方，擠壓三頭肌 1 秒。',
      eccentric: '吸氣控制 2–3 秒讓前臂向腦後深放，感受腋下延伸至肘部的長頭深度拉長。'
    },
    mistakes: [
      '手肘大幅向兩側外張打開：張力會流失且對肘關節外側造成剪力，應盡量收窄朝前。',
      '為了撐重量下背劇烈反弓挺胸凸肚：肋骨下壓、核心收緊護腰。',
      '下放太淺只彎 60° 就推起：充分屈肘深放才能發揮長頭肌肥大優勢。'
    ],
    concepts: { antagonist: ['db_bicep_curl', 'db_incline_curl'], surrounding: ['db_lat_raise', 'bw_plank'], multiAngle: ['cable_tricep_pushdown', 'db_tricep_kickback'] },
    stretches: ['st_overhead_tricep', 'st_child_pose']
  },
  {
    id: 'db_skullcrusher', name: '啞鈴仰臥臂屈伸', en: 'Lying Dumbbell Skullcrusher',
    muscle: 'arms', secondary: [], equipment: 'dumbbell', type: 'isolation', difficulty: '中階', pose: 'skullcrusher',
    defaultSets: 3, defaultReps: 12, defaultWeight: 10, unit: '下',
    primaryMuscles: ['肱三頭肌長頭', '肱三頭肌外側頭'], secondaryMuscles: ['肱三頭肌內側頭'],
    tags: ['tricepsIsolation'], breathing: '彎曲吸氣 · 伸直呼氣',
    guide: {
      setup: '仰躺平椅雙腳踩實，雙手對握啞鈴高舉於胸上，並將大臂微微「向頭頂方向傾斜約 15°」維持頂端張力。',
      concentric: '呼氣維持大臂微斜角度不動，伸直手肘將啞鈴推回頭頂上方斜線頂點。',
      eccentric: '吸氣控制 3 秒彎曲手肘將啞鈴緩慢下放至雙耳兩側（非額頭正上方更安全且拉伸更深）。'
    },
    mistakes: [
      '大臂完全垂直於地板 90°：頂端伸直時重力全壓在關節上、三頭肌反而鬆懈，微後傾 15° 效果倍增。',
      '手肘大幅左右外擴或隨意前後晃動：肘關節應穩定對準天花板。',
      '下放速度過快撞擊頭部或拉傷肘肌腱：全程慢速可控。'
    ],
    concepts: { antagonist: ['db_hammer_curl', 'db_bicep_curl'], surrounding: ['bw_dead_bug', 'db_rear_fly'], multiAngle: ['cable_tricep_pushdown', 'db_tricep_ext'] },
    stretches: ['st_overhead_tricep', 'st_wrist_extensor']
  },
  {
    id: 'db_tricep_kickback', name: '俯身啞鈴三頭肌後踢', en: 'Dumbbell Tricep Kickback',
    muscle: 'arms', secondary: [], equipment: 'dumbbell', type: 'isolation', difficulty: '入門', pose: 'tricep_kickback',
    defaultSets: 3, defaultReps: 15, defaultWeight: 6, unit: '下',
    primaryMuscles: ['肱三頭肌外側頭與長頭（頂峰縮短位）'], secondaryMuscles: ['後束三角肌（等長維持）'],
    tags: ['tricepsIsolation'], breathing: '收回吸氣 · 後伸呼氣',
    guide: {
      setup: '單手撐椅或俯身平背，將持鈴側的「上臂舉高鎖定至與地面完全平行」並緊貼肋骨，前臂自然垂直地面。',
      concentric: '呼氣上臂紋絲不動，僅伸直手肘將啞鈴向正後方完全打直，頂峰用力停頓擠壓三頭肌 1.5 秒。',
      eccentric: '吸氣慢放回到前臂垂直地面 90° 即止（切勿往前甩動）。'
    },
    mistakes: [
      '重量過重導致上臂垂下來並像盪鞦韆一樣前後甩：此動作極吃輕重量頂峰收縮，寧輕勿甩。',
      '前臂往前收回過頭超過 90°：利用擺動借力會讓三頭肌張力歸零。',
      '拱背或聳肩：保持平背與肩膀後收下沉。'
    ],
    concepts: { antagonist: ['db_concentration_curl', 'db_bicep_curl'], surrounding: ['db_rear_fly', 'bw_bird_dog'], multiAngle: ['db_tricep_ext', 'db_skullcrusher'] },
    stretches: ['st_overhead_tricep', 'st_cross_shoulder']
  },
  {
    id: 'bb_close_bench', name: '窄距槓鈴臥推', en: 'Close-Grip Barbell Bench Press',
    muscle: 'arms', secondary: ['chest', 'shoulders'], equipment: 'barbell', type: 'compound', difficulty: '中階', pose: 'close_bench_press',
    defaultSets: 4, defaultReps: 8, defaultWeight: 45, unit: '下',
    primaryMuscles: ['肱三頭肌（全三頭大重量）'], secondaryMuscles: ['胸大肌內側與中束', '前束三角肌'],
    tags: ['heavyPress', 'push', 'tricepsCompound'], breathing: '下放吸氣 · 推起呼氣',
    guide: {
      setup: '仰躺臥推椅，雙手採「與肩同寬」（非雙手併攏！）握槓，肩胛收緊踩穩雙腳，出槓至胸口正上方。',
      concentric: '呼氣保持手肘貼近身體兩側，由三頭肌強力發力垂直推起至手肘接近伸直。',
      eccentric: '吸氣慢放 2 秒，手肘貼肋骨向腳方向下放至槓鈴輕觸胸骨下緣。'
    },
    mistakes: [
      '雙手握得太窄幾乎碰在一起：不會更練三頭，只會極度扭傷手腕與降低穩定度，與肩同寬最理想。',
      '下放時手肘仍大幅外展成 75°：會變成普通臥推，應保持手肘緊貼軀幹。',
      '大重量砸胸反彈：控制輕觸即起。'
    ],
    concepts: { antagonist: ['bb_bicep_curl', 'bw_chinup'], surrounding: ['cable_face_pull', 'bw_plank'], multiAngle: ['cable_tricep_pushdown', 'db_tricep_ext'] },
    stretches: ['st_overhead_tricep', 'st_door_chest']
  },
  {
    id: 'cable_tricep_pushdown', name: '高滑輪繩索三頭下壓', en: 'Cable Rope Tricep Pushdown',
    muscle: 'arms', secondary: [], equipment: 'cable', type: 'isolation', difficulty: '入門', pose: 'cable_pushdown',
    defaultSets: 3, defaultReps: 14, defaultWeight: 18, unit: '下',
    primaryMuscles: ['肱三頭肌外側頭', '肱三頭肌內側頭'], secondaryMuscles: ['肱三頭肌長頭'],
    tags: ['tricepsIsolation'], breathing: '回放吸氣 · 下壓呼氣',
    guide: {
      setup: '高滑輪掛粗繩，雙手握繩尾端、身體微前傾 10°，雙手肘緊夾身體兩側鎖死為轉軸。',
      concentric: '呼氣向下壓直前臂，接近底端時順勢將繩尾微微「向大腿兩側拉開」深度擠壓三頭肌外側頭 1 秒。',
      eccentric: '吸氣控制回放至前臂略高於水平（約胸口高度），上臂全程紋絲不動。'
    },
    mistakes: [
      '配重太重變成用胸口壓住手肘、整個上半身往下壓借力：應固定軀幹與上臂。',
      '回放時手肘跟著往上飛起來：一離體側背闊肌與肩膀就會介入。',
      '底端沒把手臂完全打直就收回：三頭肌最大收縮就在完全伸肘瞬間。'
    ],
    concepts: { antagonist: ['cable_bicep_curl', 'cable_hammer_curl'], surrounding: ['cable_face_pull', 'cable_woodchop'], multiAngle: ['cable_overhead_tricep', 'db_skullcrusher'] },
    stretches: ['st_overhead_tricep', 'st_wrist_extensor']
  },
  {
    id: 'cable_overhead_tricep', name: '纜繩過頭三頭肌伸展', en: 'Cable Overhead Rope Tricep Extension',
    muscle: 'arms', secondary: [], equipment: 'cable', type: 'isolation', difficulty: '中階', pose: 'cable_overhead_tricep',
    defaultSets: 3, defaultReps: 14, defaultWeight: 16, unit: '下',
    primaryMuscles: ['肱三頭肌長頭（全程張力拉伸）'], secondaryMuscles: ['肱三頭肌外側頭', '核心抗伸展'],
    tags: ['tricepsIsolation'], breathing: '彎曲吸氣 · 前推伸直呼氣',
    guide: {
      setup: '將滑輪調至低位或中位，背對滑輪弓箭步站穩、身體前傾約 30°，雙手舉繩過頭於腦後、手肘朝前。',
      concentric: '呼氣固定手肘位置不動，將前臂向前上方完全伸直並微拉開繩尾，停頓擠壓 1 秒。',
      eccentric: '吸氣對抗纜繩拉力慢速屈肘回腦後，享受三頭長頭極度飽滿的伸展張力。'
    },
    mistakes: [
      '核心沒收緊導致下背過度塌腰：弓箭步踩穩並微收肋骨。',
      '手肘在伸直時跟著往下掉變成推胸：手肘須定在頭側斜上方。',
      '繩索拉太重導致起身就拉傷肩膀：轉身架式時應先將繩索貼胸再舉起。'
    ],
    concepts: { antagonist: ['cable_bicep_curl', 'db_incline_curl'], surrounding: ['cable_pallof_press', 'cable_face_pull'], multiAngle: ['cable_tricep_pushdown', 'db_skullcrusher'] },
    stretches: ['st_overhead_tricep', 'st_child_pose']
  },
  {
    id: 'band_tricep_pushdown', name: '彈力帶三頭肌下壓', en: 'Resistance Band Tricep Pushdown',
    muscle: 'arms', secondary: [], equipment: 'band', type: 'isolation', difficulty: '入門', pose: 'band_pushdown',
    defaultSets: 3, defaultReps: 16, defaultWeight: 0, unit: '下',
    primaryMuscles: ['肱三頭肌外側頭與內側頭'], secondaryMuscles: ['肱三頭肌長頭'],
    tags: ['tricepsIsolation'], breathing: '收回吸氣 · 下壓呼氣',
    guide: {
      setup: '將彈力帶高掛於門錨或單槓，雙手抓帶兩側、手肘緊鎖於肋骨旁、微前傾站穩。',
      concentric: '呼氣向下伸直手肘並在底端微向外展，感受漸增阻力在完全伸直處的強烈收縮。',
      eccentric: '吸氣慢放回到前臂呈 90° 彎曲，保持彈力帶微繃不鬆弛。'
    },
    mistakes: [
      '雙肘沒有固定住隨手臂前後移動：肘關節必須鎖死在體側。',
      '手腕向內或向外歪折：保持手腕中立直推。',
      '收回太快沒有離心控制：2 秒慢放效果遠勝快抽。'
    ],
    concepts: { antagonist: ['band_bicep_curl', 'bw_inverted_row'], surrounding: ['band_pull_apart', 'bw_plank'], multiAngle: ['bw_diamond_pushup', 'bw_bench_dip'] },
    stretches: ['st_overhead_tricep', 'st_wrist_extensor']
  },
  {
    id: 'bw_bench_dip', name: '徒手板凳三頭撐體', en: 'Bodyweight Bench Tricep Dip',
    muscle: 'arms', secondary: ['shoulders', 'chest'], equipment: 'bodyweight', type: 'compound', difficulty: '入門', pose: 'bench_dip',
    defaultSets: 3, defaultReps: 12, defaultWeight: 0, unit: '下',
    primaryMuscles: ['肱三頭肌'], secondaryMuscles: ['前束三角肌', '胸大肌下束'],
    tags: ['tricepsCompound', 'anteriorDelt'], breathing: '下放吸氣 · 撐起呼氣',
    guide: {
      setup: '背對平椅雙手與肩同寬撐於椅緣（指尖朝前），臀部緊貼椅邊移出，雙腳屈膝（入門）或伸直（進階）。',
      concentric: '呼氣三頭肌發力垂直向上推起至手臂伸直，保持沉肩挺胸。',
      eccentric: '吸氣背部緊貼椅緣垂直下放，手肘向正後方彎曲至約 90° 即止。'
    },
    mistakes: [
      '下放過深低於手肘 90°：會對肩關節前囊與喙突造成極大擠壓傷害！',
      '臀部離椅緣太遠往前移：肩膀負荷暴增，背部應幾乎擦著椅緣上下。',
      '聳肩縮脖子：全程主動把肩膀向下推離耳朵。'
    ],
    concepts: { antagonist: ['bw_inverted_row', 'band_bicep_curl'], surrounding: ['bw_plank', 'bw_superman'], multiAngle: ['bw_diamond_pushup', 'db_tricep_ext'] },
    stretches: ['st_overhead_tricep', 'st_door_chest', 'st_wrist_flexor']
  },
  {
    id: 'bw_diamond_pushup', name: '鑽石窄距伏地挺身', en: 'Diamond Close-Grip Push-Up',
    muscle: 'arms', secondary: ['chest', 'shoulders', 'core'], equipment: 'bodyweight', type: 'compound', difficulty: '中階', pose: 'diamond_pushup',
    defaultSets: 3, defaultReps: 12, defaultWeight: 0, unit: '下',
    primaryMuscles: ['肱三頭肌（全三頭）', '胸大肌內側'], secondaryMuscles: ['前束三角肌', '核心肌群'],
    tags: ['push', 'tricepsCompound'], breathing: '下降吸氣 · 推起呼氣',
    guide: {
      setup: '俯臥撐姿勢，雙手食指與大拇指在胸口正下方輕碰成鑽石三角形（或略寬一掌護腕），全身打直收核。',
      concentric: '呼氣用三頭肌與胸內側強力推起至手臂伸直，頂端夾緊手臂後側。',
      eccentric: '吸氣手肘貼近身體斜後彎曲，控制胸骨輕觸手背上方。'
    },
    mistakes: [
      '雙手放太靠前對準臉部：會大幅傷害手腕與肩關節，應對準胸骨正下方。',
      '下放時手肘硬往正兩側張開：應微收靠向肋骨。',
      '核心鬆懈塌腰：若撐不住可改採跪姿鑽石伏地挺身維持完美體線。'
    ],
    concepts: { antagonist: ['bw_chinup', 'bw_inverted_row'], surrounding: ['bw_plank', 'bw_superman'], multiAngle: ['bw_bench_dip', 'bw_pushup'] },
    stretches: ['st_overhead_tricep', 'st_door_chest', 'st_wrist_flexor']
  },
  {
    id: 'db_farmer_walk', name: '啞鈴農夫走路', en: 'Dumbbell Farmer\'s Carry',
    muscle: 'arms', secondary: ['core', 'back', 'legs'], equipment: 'dumbbell', type: 'compound', difficulty: '入門', pose: 'farmer_walk',
    defaultSets: 3, defaultReps: 40, defaultWeight: 20, unit: '秒',
    primaryMuscles: ['前臂屈肌（握力）', '上斜方肌'], secondaryMuscles: ['腹斜肌與核心抗側屈', '臀中肌（步態穩定）', '小腿'],
    tags: ['gripHeavy', 'coreStability'], breathing: '短促穩定核心呼吸',
    guide: {
      setup: '雙手各提一顆大重量啞鈴（深蹲安全拾起），挺胸沉肩收下巴，雙臂自然垂於體側略離大腿防碰撞。',
      concentric: '保持骨盆水平不左右搖晃，以穩定輕快小步幅向前直線行走 30–45 秒，全程捏爆把手。',
      eccentric: '到達終點後維持平背屈髖屈膝穩放回地面，切勿圓腰亂丟。'
    },
    mistakes: [
      '走起來身體左右大幅搖擺（企鵝步）：代表核心與臀中肌沒鎖緊或過重。',
      '圓肩駝背且頭往前探：應始終想像頭頂有一條線拉高、肩胛微後收。'
    ],
    concepts: { antagonist: ['bw_dead_bug', 'bw_glute_bridge'], surrounding: ['db_bicep_curl', 'db_shrug'], multiAngle: ['db_hammer_curl', 'bw_side_plank'] },
    stretches: ['st_wrist_flexor', 'st_wrist_extensor', 'st_neck_side']
  },

  // ===================== LEGS & GLUTES (22) =====================
  {
    id: 'db_goblet_squat', name: '啞鈴高腳杯深蹲', en: 'Dumbbell Goblet Squat',
    muscle: 'legs', secondary: ['core'], equipment: 'dumbbell', type: 'compound', difficulty: '入門', pose: 'goblet_squat',
    defaultSets: 4, defaultReps: 12, defaultWeight: 18, unit: '下',
    primaryMuscles: ['股四頭肌', '臀大肌'], secondaryMuscles: ['大腿內收肌', '核心前側', '上背穩定'],
    tags: ['legCompound'], breathing: '下蹲吸氣 · 站起呼氣',
    guide: {
      setup: '雙手掌心托住單顆啞鈴上端緊貼胸前、手肘朝下，雙腳略寬於肩、腳尖微外八約 15–20°。',
      concentric: '呼氣全腳掌三點踩穩發力蹬起，膝蓋沿腳尖方向推進，頂端夾臀挺直不超伸腰。',
      eccentric: '吸氣同步屈髖屈膝下蹲，保持軀幹直立直到大腿至少平行地面（手肘可輕觸膝蓋內側）。'
    },
    mistakes: [
      '下蹲時腳跟浮起離地：代表踝關節活動度不足，可在腳跟墊薄槓片並多伸展比目魚肌。',
      '膝蓋向內夾（膝內扣）：極易傷膝十字韌帶，起身時主動想像雙腳把地板往兩側撕開。',
      '啞鈴離胸口太遠掉在前面：會拉彎上背，應緊緊抵住胸骨。'
    ],
    concepts: { antagonist: ['db_rdl', 'machine_leg_curl'], surrounding: ['bw_glute_bridge', 'bw_dead_bug'], multiAngle: ['db_bulgarian_split', 'db_walking_lunge'] },
    stretches: ['st_standing_quad', 'st_pigeon', 'st_hip_flexor_lunge']
  },
  {
    id: 'db_rdl', name: '啞鈴羅馬尼亞硬舉', en: 'Dumbbell Romanian Deadlift (RDL)',
    muscle: 'legs', secondary: ['back', 'core'], equipment: 'dumbbell', type: 'compound', difficulty: '中階', pose: 'rdl',
    defaultSets: 4, defaultReps: 10, defaultWeight: 16, unit: '下',
    primaryMuscles: ['腿後側肌群（膕繩肌）', '臀大肌'], secondaryMuscles: ['豎脊肌', '背闊肌（穩定）', '前臂握力'],
    tags: ['hinge', 'spinalLoad', 'gripHeavy'], breathing: '下放吸氣鎖核 · 推髖呼氣',
    guide: {
      setup: '雙腳與髖同寬站直，雙手持啞鈴緊貼大腿前側，沉肩夾緊腋下啟動背闊肌，膝蓋微彎約 15° 鎖定。',
      concentric: '呼氣腳跟踩地、強力夾緊臀部將髖關節「向前推」帶動身體站直，不靠腰部往上拉。',
      eccentric: '吸氣鎖核，想像用臀部向正後方關車門做純髖鉸鏈，啞鈴貼腿滑至小腿中上段、腿後強烈緊繃即止。'
    },
    mistakes: [
      '為了讓啞鈴碰地而彎曲下背拱腰：高度取決於你的腿後柔韌度，臀部推到底不能再後移就該起身！',
      '啞鈴離身體飄太遠：力臂拉長會讓下背承受倍數壓力，全程幾乎貼著腿面滑行。',
      '膝蓋越彎越深做成深蹲：膝角應全程固定微彎不往前推。',
      '啞鈴離大腿過遠懸空下放，讓下背力矩倍增；全程應像「貼著褲管往下刮」一樣緊靠大腿與小腿。'
    ],
    concepts: { antagonist: ['db_goblet_squat', 'machine_leg_ext'], surrounding: ['bw_dead_bug', 'bw_glute_bridge'], multiAngle: ['bb_hip_thrust', 'db_bulgarian_split'] },
    stretches: ['st_seated_hamstring', 'st_figure4', 'st_knee_to_chest']
  },
  {
    id: 'db_bulgarian_split', name: '啞鈴保加利亞分腿蹲', en: 'Dumbbell Bulgarian Split Squat',
    muscle: 'legs', secondary: ['core'], equipment: 'dumbbell', type: 'compound', difficulty: '中階', pose: 'bulgarian_split',
    defaultSets: 3, defaultReps: 10, defaultWeight: 12, unit: '下',
    primaryMuscles: ['臀大肌', '股四頭肌'], secondaryMuscles: ['臀中肌（單腳骨盆穩定）', '大腿內收肌', '核心'],
    tags: ['legCompound', 'unilateral'], breathing: '下蹲吸氣 · 推起呼氣',
    guide: {
      setup: '背對平椅站立，將後腳背輕搭椅面，前腳跨出合適步距使下蹲時小腿接近垂直，重心約 80% 在前腳。',
      concentric: '呼氣前腳全腳掌向下蹬地站起（軀幹微前傾 15° 偏臀、直立偏股四頭），全程控制骨盆不歪斜。',
      eccentric: '吸氣控制 2–3 秒讓後膝朝地面垂直下沉，感受前臀深層拉伸。'
    },
    mistakes: [
      '雙腳站成「走鋼索一直線」導致搖搖晃晃站不穩：雙腳左右應保有與髖同寬的軌道間距。',
      '後腳用力猛蹬幫前腳偷懶：後腳僅輔助平衡，發力幾乎全靠前腿。',
      '前腳步距太短導致膝蓋過度前凸壓迫髕腱：先坐椅伸直單腿量出精準前腳落點。',
      '後腳過度用力蹬凳子借力，應把約 85–90% 體重壓在前腳中足並保持骨盆水平不歪斜。'
    ],
    concepts: { antagonist: ['machine_leg_curl', 'db_rdl'], surrounding: ['bw_side_plank', 'machine_hip_abduction'], multiAngle: ['db_goblet_squat', 'bb_hip_thrust'] },
    stretches: ['st_hip_flexor_lunge', 'st_standing_quad', 'st_pigeon']
  },
  {
    id: 'db_walking_lunge', name: '啞鈴弓箭步跨走', en: 'Dumbbell Walking Lunge',
    muscle: 'legs', secondary: ['core'], equipment: 'dumbbell', type: 'compound', difficulty: '中階', pose: 'lunge',
    defaultSets: 3, defaultReps: 12, defaultWeight: 12, unit: '下',
    primaryMuscles: ['股四頭肌', '臀大肌'], secondaryMuscles: ['腿後側肌群', '臀中肌', '小腿與核心'],
    tags: ['legCompound', 'unilateral'], breathing: '跨步下蹲吸氣 · 推進站起呼氣',
    guide: {
      setup: '站姿雙手各持啞鈴自然垂於體側，挺胸收核、視線平視前方。',
      concentric: '呼氣前腳全腳掌發力將身體向上並微向前推進站直，順勢換另一腳跨步（空間不足可改原地交替後跨步）。',
      eccentric: '吸氣向前跨出穩健一步，垂直下沉至雙膝各呈約 90°，後膝輕觸地面上方 2 公分即止。'
    },
    mistakes: [
      '後膝重重砸地受傷：離心必須減速，輕觸或懸停 2 公分即可。',
      '前腳掌腳跟浮起只用腳尖硬撐：代表步幅太小，應加長步幅讓前腳掌穩踩。',
      '上半身大幅前趴駝背：維持胸口打開、核心緊繃。'
    ],
    concepts: { antagonist: ['db_rdl', 'machine_leg_curl'], surrounding: ['bw_plank', 'db_calf_raise'], multiAngle: ['db_goblet_squat', 'db_step_up'] },
    stretches: ['st_hip_flexor_lunge', 'st_standing_quad', 'st_pigeon']
  },
  {
    id: 'db_sumo_squat', name: '啞鈴相撲寬距深蹲', en: 'Dumbbell Sumo Squat',
    muscle: 'legs', secondary: ['core'], equipment: 'dumbbell', type: 'compound', difficulty: '入門', pose: 'sumo_squat',
    defaultSets: 4, defaultReps: 12, defaultWeight: 20, unit: '下',
    primaryMuscles: ['大腿內收肌群', '臀大肌'], secondaryMuscles: ['股四頭肌', '核心穩定'],
    tags: ['legCompound'], breathing: '下蹲吸氣 · 站起呼氣',
    guide: {
      setup: '雙腳採約 1.5–1.8 倍肩寬大站距、腳尖外展 35–45°，雙手自然垂於兩腿正中央握住單顆大啞鈴頂端。',
      concentric: '呼氣腳掌外側與腳跟發力向上站起，膝蓋始終朝腳尖方向外推，頂端用力夾臀。',
      eccentric: '吸氣軀幹保持盡量直立向下坐深，感受大腿內側與臀部充分伸展。'
    },
    mistakes: [
      '腳尖外八很大但膝蓋卻往內塌陷：膝蓋永遠必須與第二、三腳趾指向同一方向！',
      '上半身過度向前鞠躬：會變成硬舉，相撲深蹲應保持較直立上身。',
      '手臂彎曲把啞鈴提起來：雙臂放鬆垂直向下即可。'
    ],
    concepts: { antagonist: ['machine_hip_abduction', 'db_rdl'], surrounding: ['bw_glute_bridge', 'bw_plank'], multiAngle: ['db_bulgarian_split', 'db_goblet_squat'] },
    stretches: ['st_butterfly', 'st_pigeon', 'st_90_90_hip']
  },
  {
    id: 'db_step_up', name: '啞鈴負重登階', en: 'Dumbbell Box Step-Up',
    muscle: 'legs', secondary: ['core'], equipment: 'dumbbell', type: 'compound', difficulty: '入門', pose: 'step_up',
    defaultSets: 3, defaultReps: 10, defaultWeight: 10, unit: '下',
    primaryMuscles: ['臀大肌', '股四頭肌'], secondaryMuscles: ['臀中肌', '小腿', '核心平衡'],
    tags: ['legCompound', 'unilateral'], breathing: '踏上推起呼氣 · 慢放落地吸氣',
    guide: {
      setup: '面對約膝蓋高度（或略低於膝）的穩固跳箱／平椅，單腳全腳掌踩實箱面，軀幹微前傾使重心移至上方腳。',
      concentric: '呼氣幾乎完全靠上方腿蹬箱站直（後腳腳尖勾起不准偷蹬地借力），頂端穩住 0.5 秒。',
      eccentric: '吸氣慢放 2–3 秒控制身體輕巧落回地面，全程保持上方膝蓋穩定不內晃。'
    },
    mistakes: [
      '下方腳用力蹬地跳上箱子：會讓上方臀腿少做一半功，勾起下方腳尖可杜絕偷蹬。',
      '箱子挑太高導致骨盆歪斜圓腰才能跨上去：大腿低於或平於地面高度即可。',
      '下階時直接自由落體重踩傷膝：慢速下放才是練臀與護膝精髓。'
    ],
    concepts: { antagonist: ['machine_leg_curl', 'db_rdl'], surrounding: ['bw_side_plank', 'db_calf_raise'], multiAngle: ['db_bulgarian_split', 'bb_hip_thrust'] },
    stretches: ['st_pigeon', 'st_standing_quad', 'st_wall_calf_gastroc']
  },
  {
    id: 'db_calf_raise', name: '啞鈴站姿提踵', en: 'Standing Dumbbell Calf Raise',
    muscle: 'legs', secondary: [], equipment: 'dumbbell', type: 'isolation', difficulty: '入門', pose: 'calf_raise',
    defaultSets: 4, defaultReps: 16, defaultWeight: 16, unit: '下',
    primaryMuscles: ['腓腸肌（小腿上段輪廓）'], secondaryMuscles: ['比目魚肌', '足底穩定肌'],
    tags: ['calfIsolation'], breathing: '下放吸氣 · 踮起呼氣',
    guide: {
      setup: '前腳掌踩在穩固階梯或槓片邊緣讓腳跟懸空，膝蓋伸直不鎖死，雙手持啞鈴（或單手扶牆做單腳進階）。',
      concentric: '呼氣以大腳趾球發力高高踮起腳尖至最高點，頂峰用力停頓擠壓小腿 1.5 秒。',
      eccentric: '吸氣慢放 3 秒讓腳跟下沉低於踏板平面，底部「完全停頓 1 秒」消除阿基里斯腱彈性反彈。'
    },
    mistakes: [
      '像彈簧一樣快速上下彈跳：90% 都在靠阿基里斯腱回彈，小腿肌肉幾乎沒長進！底部務必暫停。',
      '只做平地微抬腳跟、行程極短：墊高腳掌拉大底部伸展幅效果倍增。'
    ],
    concepts: { antagonist: ['bw_dead_bug', 'machine_leg_ext'], surrounding: ['db_goblet_squat', 'db_step_up'], multiAngle: ['machine_seated_calf', 'bw_jump_squat'] },
    stretches: ['st_wall_calf_gastroc', 'st_soleus_bent_calf']
  },
  {
    id: 'bb_back_squat', name: '槓鈴背深蹲', en: 'Barbell Back Squat',
    muscle: 'legs', secondary: ['core', 'back'], equipment: 'barbell', type: 'compound', difficulty: '進階', pose: 'back_squat',
    defaultSets: 4, defaultReps: 6, defaultWeight: 70, unit: '下',
    primaryMuscles: ['股四頭肌', '臀大肌', '大腿內收肌'], secondaryMuscles: ['豎脊肌', '腹內壓核心', '腿後側肌群'],
    tags: ['legCompound', 'spinalLoad', 'heavyCompound'], breathing: '頂端深吸鎖核 · 過黏著點呼氣',
    guide: {
      setup: '將槓鈴穩架於上斜方肌（高槓）或後三角肌架（低槓），雙手握緊微下拉槓鈴鎖緊上背，雙腳略寬於肩、腳尖微外展。',
      concentric: '保持全腳掌三點著地，強而有力向上驅動站起，胸部與臀部同步上升不單獨翹屁股。',
      eccentric: '深吸氣入腹繃緊核心，同步屈髖屈膝控制下蹲至髖關節低於膝蓋（至少平行），維持腰椎中立。'
    },
    mistakes: [
      '起身時屁股先往上衝、上半身向前趴成早安式：易傷下背，應保持胸口與臀部同步上升。',
      '底部骨盆嚴重捲曲圓腰（屁股眨眼 Butt Wink）：應調整站距腳尖外八角度或止於保持中立的最大深度。',
      '膝蓋內扣或腳跟離地：主動外推膝蓋對準腳尖並穿平底硬鞋／舉重鞋。',
      '出槓前未吸氣做核心腹內壓（Valsalva 撐肚），蹲到最低點腰椎容易塌陷或眨眼（Butt Wink）。'
    ],
    concepts: { antagonist: ['machine_leg_curl', 'bw_glute_bridge'], surrounding: ['bw_dead_bug', 'bw_plank'], multiAngle: ['db_bulgarian_split', 'machine_leg_ext'] },
    stretches: ['st_standing_quad', 'st_pigeon', 'st_hip_flexor_lunge', 'st_knee_to_chest']
  },
  {
    id: 'bb_front_squat', name: '槓鈴前深蹲', en: 'Barbell Front Squat',
    muscle: 'legs', secondary: ['core', 'back'], equipment: 'barbell', type: 'compound', difficulty: '進階', pose: 'front_squat',
    defaultSets: 4, defaultReps: 6, defaultWeight: 55, unit: '下',
    primaryMuscles: ['股四頭肌（最大強調）', '臀大肌'], secondaryMuscles: ['上背胸椎伸肌', '前側核心', '肩前束'],
    tags: ['legCompound', 'spinalLoad', 'heavyCompound'], breathing: '頂端深吸鎖核 · 站起呼氣',
    guide: {
      setup: '將槓鈴穩置於前三角肌與鎖骨溝槽（非用手腕硬撐），採舉重前架式或雙手交叉固定，雙肘高高抬平指向正前方。',
      concentric: '呼氣手肘用力向上頂高防止槓鈴前滾，雙腿垂直向上驅動站直，軀幹始終近乎垂直地面。',
      eccentric: '吸氣核心緊繃，垂直向下深蹲至全深位置，膝蓋自然前移過腳尖（踝活動度允許下完全安全）。'
    },
    mistakes: [
      '下蹲途中手肘往下掉：一旦手肘低落上背就會圓駝、槓鈴立刻向前滑落！全程高抬手肘。',
      '全手掌死抓槓鈴壓傷手腕：舉重架式只需兩三根指尖輕扣穩定，重量由肩膀承受。',
      '上背力量不足導致前趴：降重強化胸椎伸展與手肘高度控制。'
    ],
    concepts: { antagonist: ['machine_leg_curl', 'bb_hip_thrust'], surrounding: ['bw_dead_bug', 'machine_seated_calf'], multiAngle: ['db_bulgarian_split', 'machine_leg_ext'] },
    stretches: ['st_standing_quad', 'st_wrist_flexor', 'st_soleus_bent_calf']
  },
  {
    id: 'bb_deadlift', name: '槓鈴傳統硬舉', en: 'Conventional Barbell Deadlift',
    muscle: 'legs', secondary: ['back', 'core'], equipment: 'barbell', type: 'compound', difficulty: '進階', pose: 'conv_deadlift',
    defaultSets: 4, defaultReps: 5, defaultWeight: 90, unit: '下',
    primaryMuscles: ['腿後側肌群', '臀大肌', '豎脊肌'], secondaryMuscles: ['背闊肌', '斜方肌', '股四頭肌（起步）', '前臂握力'],
    tags: ['hinge', 'spinalLoad', 'heavyCompound', 'gripHeavy'], breathing: '拉緊前深吸鎖核 · 鎖定站直呼氣',
    guide: {
      setup: '雙腳與髖同寬、槓鈴正對腳掌中線（距脛骨約 2–3 公分），雙手於雙腿外側握槓，先「拉緊槓鈴消除間隙」、沉肩夾緊腋下並抬胸平背。',
      concentric: '想像用雙腳把地板向下踩穿啟動，槓鈴全程貼著小腿與大腿垂直上升，過膝後夾臀推髖鎖定站直。',
      eccentric: '先向後推髖讓槓鈴沿大腿下放，過膝後再順勢屈膝有控制地平放回地面靜止重置。'
    },
    mistakes: [
      '啟動瞬間猛力拉扯導致下背圓拱（弓背硬舉）：極高椎間盤突出風險，務必先拉緊間隙繃直背肌！',
      '頂端鎖定時刻意大幅向後仰腰擠壓腰椎：站直夾緊臀部即為終點。',
      '槓鈴離脛骨太遠往前飄：力矩變長極易傷腰，應幾乎貼腿直線上下。'
    ],
    concepts: { antagonist: ['machine_leg_ext', 'bw_dead_bug'], surrounding: ['bw_plank', 'db_calf_raise'], multiAngle: ['bb_hip_thrust', 'db_bulgarian_split'] },
    stretches: ['st_seated_hamstring', 'st_knee_to_chest', 'st_pigeon', 'st_wrist_flexor']
  },
  {
    id: 'bb_sumo_deadlift', name: '槓鈴相撲寬距硬舉', en: 'Sumo Barbell Deadlift',
    muscle: 'legs', secondary: ['back', 'core'], equipment: 'barbell', type: 'compound', difficulty: '進階', pose: 'sumo_deadlift',
    defaultSets: 4, defaultReps: 5, defaultWeight: 90, unit: '下',
    primaryMuscles: ['臀大肌', '大腿內收肌', '股四頭肌'], secondaryMuscles: ['腿後側肌群', '豎脊肌（較傳統低負載）', '前臂握力'],
    tags: ['hinge', 'spinalLoad', 'heavyCompound', 'gripHeavy'], breathing: '吸氣鎖核 · 蹬腿鎖定呼氣',
    guide: {
      setup: '雙腳大寬站距、腳尖外展 40–45°，雙手垂直向下於「雙腿內側」握槓，主動將膝蓋外推對準腳尖使髖部貼近槓鈴、軀幹更直立。',
      concentric: '雙腳像要把地板向左右兩側撕開般蹬地啟動，待槓鈴離地後迅速推髖夾臀站直鎖定。',
      eccentric: '屈髖同時保持膝蓋外展，沿直線將槓鈴控制下放回地面。'
    },
    mistakes: [
      '離地瞬間膝蓋向內塌陷且臀部先高高翹起（做成寬腳傳統硬舉）：必須有耐心地雙腿外推蹬地。',
      '站得太寬超出自身髖外旋活動度導致膝踝內折：寬度以小腿能垂直地板為黃金標準。',
      '手臂拉扯彎曲：雙臂全程完全打直。',
      '髖部放太低試圖「深蹲式」硬拉，啟動瞬間臀部先翹起反而破壞軀幹直立角度。'
    ],
    concepts: { antagonist: ['machine_leg_ext', 'bw_dead_bug'], surrounding: ['machine_hip_abduction', 'bw_plank'], multiAngle: ['bb_hip_thrust', 'machine_leg_curl'] },
    stretches: ['st_butterfly', 'st_pigeon', 'st_90_90_hip']
  },
  {
    id: 'bb_hip_thrust', name: '槓鈴臀推', en: 'Barbell Hip Thrust',
    muscle: 'legs', secondary: ['core'], equipment: 'barbell', type: 'compound', difficulty: '中階', pose: 'hip_thrust',
    defaultSets: 4, defaultReps: 10, defaultWeight: 60, unit: '下',
    primaryMuscles: ['臀大肌（最高肌電活化）'], secondaryMuscles: ['腿後側肌群', '股四頭肌', '核心肌群'],
    tags: ['glute', 'hinge'], breathing: '下放吸氣 · 頂推夾臀呼氣',
    guide: {
      setup: '上背肩胛骨下緣穩靠平椅邊緣，槓鈴套上厚保護墊置於髖摺痕處，雙腳與肩同寬、微外八，頂端時小腿須垂直地面。',
      concentric: '呼氣腳跟發力將骨盆垂直向上推至肩、髖、膝呈水平桌面，頂端收下巴並做微骨盆後傾強力夾臀 1.5 秒。',
      eccentric: '吸氣保持下巴微收、肋骨不外翻，讓上半身隨骨盆像鉸鏈般整體控制下放。'
    },
    mistakes: [
      '頂推時抬頭往天花板看且腰部過度反弓：壓力全跑去下背腰椎！全程眼神看前方膝蓋、收肋骨。',
      '雙腳放太近（全用股四頭）或太遠（腿後抽筋）：以頂端時小腿呈 90° 垂直地面為準。',
      '雙膝向內夾：可於膝上套迷你彈力帶微外推加強臀中肌募集。',
      '全程抬頭仰望天花板導致腰椎代償過度反弓，正確做法是「視線緊盯前方、下巴微收、肋骨下壓」。'
    ],
    concepts: { antagonist: ['machine_leg_ext', 'db_goblet_squat'], surrounding: ['machine_hip_abduction', 'bw_dead_bug'], multiAngle: ['db_bulgarian_split', 'db_rdl'] },
    stretches: ['st_pigeon', 'st_figure4', 'st_hip_flexor_lunge']
  },
  {
    id: 'bb_good_morning', name: '槓鈴早安式屈體', en: 'Barbell Good Morning',
    muscle: 'legs', secondary: ['back', 'core'], equipment: 'barbell', type: 'compound', difficulty: '進階', pose: 'good_morning',
    defaultSets: 3, defaultReps: 10, defaultWeight: 35, unit: '下',
    primaryMuscles: ['腿後側肌群', '豎脊肌', '臀大肌'], secondaryMuscles: ['核心抗屈曲', '上背穩定'],
    tags: ['hinge', 'spinalLoad', 'heavyCompound'], breathing: '屈體吸氣鎖核 · 推髖站直呼氣',
    guide: {
      setup: '槓鈴穩架於低槓位後三角肌上（勿壓頸椎！），雙腳與肩同寬、微屈膝、核心深吸氣鎖穩。',
      concentric: '呼氣用臀部與腿後肌群發力將髖向前推帶回直立姿勢，上背始終挺直。',
      eccentric: '吸氣將臀部大幅向後推做髖鉸鏈，軀幹平直前傾至接近與地面呈 30–45°、腿後緊繃即止。'
    },
    mistakes: [
      '槓鈴架太高壓在頸椎上：前傾時槓鈴會滑向後腦勺非常危險，應架在肩胛後三角肌上。',
      '貪重導致腰部彎曲駝背：此動作力臂極長，宜選比深蹲輕許多的重量精準控背。',
      '沒有設安全護槓就挑戰大重量：在深蹲架內設好腰高護槓最安心。',
      '選用過重負荷或無護槓架保護下做到力竭，早安式屬於後側鏈輔助強化動作，應以中等重量精準控制為先。'
    ],
    concepts: { antagonist: ['machine_leg_ext', 'bw_dead_bug'], surrounding: ['bw_plank', 'db_calf_raise'], multiAngle: ['bb_hip_thrust', 'machine_leg_curl'] },
    stretches: ['st_seated_hamstring', 'st_knee_to_chest', 'st_cat_cow']
  },
  {
    id: 'machine_leg_press', name: '45 度腿推舉機', en: '45-Degree Angled Leg Press',
    muscle: 'legs', secondary: [], equipment: 'machine', type: 'compound', difficulty: '入門', pose: 'leg_press',
    defaultSets: 4, defaultReps: 12, defaultWeight: 100, unit: '下',
    primaryMuscles: ['股四頭肌', '臀大肌'], secondaryMuscles: ['大腿內收肌', '腿後側肌群'],
    tags: ['legCompound'], breathing: '下放吸氣 · 蹬推呼氣',
    guide: {
      setup: '下背與臀部完全貼死靠墊，雙腳踩踏板中下段（偏股四頭）或偏高微寬（偏臀腿後），解鎖安全桿並握緊兩側扶手。',
      concentric: '呼氣全腳掌均勻蹬推踏板向上，頂端保留膝蓋微彎（絕不完全鎖死超伸！）。',
      eccentric: '吸氣控制 2–3 秒慢放至膝蓋接近胸口且下背「絕不離開靠墊」的最大深度。'
    },
    mistakes: [
      '頂端把雙膝完全打直鎖死：大重量腿推最恐怖的風險（膝反折傷），務必留微彎！',
      '下放太深導致臀部與下背捲離靠墊：會對腰椎造成極大壓迫，臀部貼墊即為深度底線。',
      '雙手推膝蓋幫忙蹬起：代表超重，應降重並緊握座椅兩側握把穩定骨盆。'
    ],
    concepts: { antagonist: ['machine_leg_curl', 'db_rdl'], surrounding: ['machine_seated_calf', 'machine_hip_abduction'], multiAngle: ['machine_leg_ext', 'db_bulgarian_split'] },
    stretches: ['st_standing_quad', 'st_pigeon', 'st_hip_flexor_lunge']
  },
  {
    id: 'machine_leg_ext', name: '坐姿腿部伸展機', en: 'Seated Leg Extension Machine',
    muscle: 'legs', secondary: [], equipment: 'machine', type: 'isolation', difficulty: '入門', pose: 'leg_extension',
    defaultSets: 3, defaultReps: 14, defaultWeight: 35, unit: '下',
    primaryMuscles: ['股四頭肌（含股直肌完整縮短）'], secondaryMuscles: [],
    tags: ['quadIsolation'], breathing: '下放吸氣 · 踢直呼氣',
    guide: {
      setup: '調整靠背使膝窩貼緣且「膝關節軸心完全對齊機械轉軸」，滾筒墊調至腳踝正上方脛骨下緣，雙手拉緊扶手固定臀部。',
      concentric: '呼氣平滑向上踢直雙腿至完全伸展，頂峰用力停頓擠壓股四頭肌 1.5 秒。',
      eccentric: '吸氣控制 3 秒慢放回 90°（不讓配重片落地撞擊），維持股四頭肌持續灼燒。'
    },
    mistakes: [
      '靠背沒調好導致膝蓋偏離機械軸心：會造成膝關節異常剪力不適。',
      '猛力往上踢甩借慣性：應平順啟動、頂峰停頓、慢放控制。'
    ],
    concepts: { antagonist: ['machine_leg_curl', 'db_rdl'], surrounding: ['machine_seated_calf', 'bw_plank'], multiAngle: ['machine_leg_press', 'bb_back_squat'] },
    stretches: ['st_standing_quad', 'st_hip_flexor_lunge']
  },
  {
    id: 'machine_leg_curl', name: '俯臥腿後勾機', en: 'Lying Machine Leg Curl',
    muscle: 'legs', secondary: [], equipment: 'machine', type: 'isolation', difficulty: '入門', pose: 'leg_curl',
    defaultSets: 4, defaultReps: 12, defaultWeight: 30, unit: '下',
    primaryMuscles: ['腿後側肌群（股二頭肌、半腱肌、半膜肌）'], secondaryMuscles: ['腓腸肌（輔助屈膝）'],
    tags: ['hamstringIsolation'], breathing: '下放吸氣 · 勾起呼氣',
    guide: {
      setup: '俯臥讓膝蓋剛好落在椅墊邊緣外側對準轉軸，滾筒壓在阿基里斯腱上方，主動將骨盆恥骨壓緊墊面、雙手抓握把手。',
      concentric: '呼氣腳尖微勾（減少小腿抽筋）將滾筒平滑勾向臀部，頂端擠壓腿後側 1 秒。',
      eccentric: '吸氣控制 3 秒慢放至腿接近伸直，全程保持髖部緊貼椅墊不翹起。'
    },
    mistakes: [
      '一用力勾起屁股就高高翹離椅墊：會讓下背代償並瞬間減弱腿後收縮，全程把骨盆壓進墊子！',
      '下放太快到底端猛拉膝蓋：慢速離心可大幅強化腿後肌防拉傷能力。',
      '腳跟過猛甩動撞臀部：追求平順可控行程。'
    ],
    concepts: { antagonist: ['machine_leg_ext', 'machine_leg_press'], surrounding: ['machine_seated_calf', 'bw_glute_bridge'], multiAngle: ['db_rdl', 'bb_hip_thrust'] },
    stretches: ['st_seated_hamstring', 'st_supine_hamstring']
  },
  {
    id: 'machine_seated_calf', name: '坐姿提踵機', en: 'Seated Calf Raise Machine',
    muscle: 'legs', secondary: [], equipment: 'machine', type: 'isolation', difficulty: '入門', pose: 'seated_calf',
    defaultSets: 4, defaultReps: 15, defaultWeight: 30, unit: '下',
    primaryMuscles: ['比目魚肌（小腿深層寬度與耐力）'], secondaryMuscles: ['腓腸肌'],
    tags: ['calfIsolation'], breathing: '下沉吸氣 · 踮起呼氣',
    guide: {
      setup: '坐穩將膝蓋彎曲 90°（屈膝可放鬆腓腸肌，精準鎖定比目魚肌），前腳掌踩踏板、壓墊穩壓大腿下端近膝上方。',
      concentric: '呼氣以大腳趾球下壓將腳跟高高推起，頂端停頓 1.5 秒。',
      eccentric: '吸氣控制 3 秒緩慢將腳跟下沉到最低點並完全停頓 1 秒消除彈跳。'
    },
    mistakes: [
      '快速抖腳式彈跳：全靠肌腱彈性完全白練，底部與頂部務必各停頓。',
      '壓墊壓得太靠後到大腿中段：應置於膝蓋上方一點位置力臂最精準。'
    ],
    concepts: { antagonist: ['machine_leg_ext', 'bw_dead_bug'], surrounding: ['machine_leg_press', 'machine_leg_curl'], multiAngle: ['db_calf_raise', 'db_step_up'] },
    stretches: ['st_soleus_bent_calf', 'st_wall_calf_gastroc']
  },
  {
    id: 'machine_hip_abduction', name: '坐姿髖外展機', en: 'Seated Hip Abduction Machine',
    muscle: 'legs', secondary: [], equipment: 'machine', type: 'isolation', difficulty: '入門', pose: 'hip_abduction',
    defaultSets: 3, defaultReps: 16, defaultWeight: 40, unit: '下',
    primaryMuscles: ['臀中肌', '臀小肌', '臀大肌上束'], secondaryMuscles: ['闊筋膜張肌'],
    tags: ['glute'], breathing: '收回吸氣 · 外展呼氣',
    guide: {
      setup: '坐穩雙膝外側貼緊擋墊，保持脊椎中立（微前傾坐姿可更精準對準臀大肌上緣與臀中肌）。',
      concentric: '呼氣用臀部外側力量將雙腿平穩向兩側推開至最大幅度，頂峰停頓 1.5 秒感受上臀痠脹。',
      eccentric: '吸氣控制 3 秒慢速收回（避免配重片撞擊），保持持續張力。'
    },
    mistakes: [
      '用大腿甩力猛推又放掉任配重砸回：外展機最重慢速控制與頂峰停頓。',
      '前傾時把腰彎成圓背：若要前傾，應從髖關節直背前折。'
    ],
    concepts: { antagonist: ['db_sumo_squat', 'bb_sumo_deadlift'], surrounding: ['bb_hip_thrust', 'db_bulgarian_split'], multiAngle: ['bw_glute_bridge', 'db_step_up'] },
    stretches: ['st_pigeon', 'st_figure4', 'st_90_90_hip']
  },
  {
    id: 'kb_swing', name: '俄式壺鈴擺盪', en: 'Russian Kettlebell Swing',
    muscle: 'legs', secondary: ['back', 'core'], equipment: 'kettlebell', type: 'compound', difficulty: '中階', pose: 'kb_swing',
    defaultSets: 4, defaultReps: 15, defaultWeight: 16, unit: '下',
    primaryMuscles: ['臀大肌', '腿後側肌群（爆發髖鉸鏈）'], secondaryMuscles: ['豎脊肌', '背闊肌', '核心與前臂握力'],
    tags: ['hinge', 'plyometric', 'gripHeavy'], breathing: '後擺吸氣 · 夾臀甩起短促呼氣',
    guide: {
      setup: '壺鈴置於雙腳前方約一腳長處，屈髖平背雙手握把微傾斜壺鈴，先向兩腿之間高位「發球後擺」啟動。',
      concentric: '當手腕貼近鼠蹊部時爆發式夾臀向前彈髖、同時繃緊股四頭與核心，讓壺鈴靠慣性自然「浮起」至胸口高度（手臂不往上提）。',
      eccentric: '保持站直耐心等壺鈴下落，直到前臂快碰到鼠蹊部最後一刻才順勢屈髖緩衝後擺。'
    },
    mistakes: [
      '做成「深蹲＋前平舉」：擺盪是水平髖鉸鏈而非上下深蹲，手臂只是連接繩索絕不可用肩硬舉！',
      '壺鈴還沒落下來就提早彎腰駝背：會讓下背承受拉扯，要「玩躲貓貓」等前臂碰胯才屈髖。',
      '頂端向後過度仰腰挺肚子：應像站姿棒式一樣垂直鎖死核心。',
      '在頂端過度後仰挺肚擠壓腰椎，頂峰應像「站姿棒式」一樣同時夾緊臀部與收緊核心煞停。'
    ],
    concepts: { antagonist: ['kb_goblet_squat', 'bw_dead_bug'], surrounding: ['bw_plank', 'kb_clean_press'], multiAngle: ['bw_glute_bridge', 'db_bulgarian_split'] },
    stretches: ['st_seated_hamstring', 'st_hip_flexor_lunge', 'st_child_pose']
  },
  {
    id: 'kb_goblet_squat', name: '壺鈴高腳杯深蹲', en: 'Kettlebell Goblet Squat',
    muscle: 'legs', secondary: ['core'], equipment: 'kettlebell', type: 'compound', difficulty: '入門', pose: 'goblet_squat',
    defaultSets: 4, defaultReps: 12, defaultWeight: 16, unit: '下',
    primaryMuscles: ['股四頭肌', '臀大肌'], secondaryMuscles: ['核心前側', '上背穩定', '內收肌'],
    tags: ['legCompound'], breathing: '下蹲吸氣 · 站起呼氣',
    guide: {
      setup: '雙手握住壺鈴兩側提把角（倒握或正握球體），緊貼胸骨、手肘朝下，雙腳略寬於肩站穩。',
      concentric: '呼氣全腳掌發力向上站直，夾臀不鎖死腰椎。',
      eccentric: '吸氣控制下蹲至大腿低於平行，手肘順勢滑入雙膝內側可幫助外推膝蓋。'
    },
    mistakes: [
      '壺鈴垂在肚臍前拉垮上背：必須高捧於胸前鎖緊上背。',
      '膝蓋往內塌陷：雙肘微頂膝內側提醒膝蓋對齊腳尖。',
      '腳跟離地重心前衝：重心穩落全腳掌中心。'
    ],
    concepts: { antagonist: ['kb_swing', 'db_rdl'], surrounding: ['bw_plank', 'kb_gorilla_row'], multiAngle: ['db_bulgarian_split', 'bw_glute_bridge'] },
    stretches: ['st_standing_quad', 'st_pigeon', 'st_butterfly']
  },
  {
    id: 'bw_glute_bridge', name: '徒手臀橋 / 單腳臀橋', en: 'Bodyweight Glute Bridge',
    muscle: 'legs', secondary: ['core'], equipment: 'bodyweight', type: 'isolation', difficulty: '入門', pose: 'glute_bridge',
    defaultSets: 3, defaultReps: 16, defaultWeight: 0, unit: '下',
    primaryMuscles: ['臀大肌'], secondaryMuscles: ['腿後側肌群', '核心深層穩定'],
    tags: ['glute', 'hinge', 'unilateral'], breathing: '下放吸氣 · 頂起呼氣',
    guide: {
      setup: '仰躺屈膝、腳跟距臀約一手掌距離，雙腳與髖同寬，先做微骨盆後傾把下背壓貼地板。',
      concentric: '呼氣腳跟踩地、靠臀大肌發力將骨盆推起至肩髖膝成一直線，頂端用力夾臀停頓 2 秒（進階可抬起單腿執行）。',
      eccentric: '吸氣緩慢逐節放回墊面輕觸即起，不完全卸力。'
    },
    mistakes: [
      '為了頂更高把肋骨大幅外翻拱腰：會變成練下背且腰痠，到直線停住夾臀即可。',
      '雙腳放太遠導致大腿後側立刻抽筋：將腳跟拉近臀部一點即可把主導權還給臀肌。'
    ],
    concepts: { antagonist: ['bw_jump_squat', 'db_goblet_squat'], surrounding: ['bw_dead_bug', 'bw_bird_dog'], multiAngle: ['bb_hip_thrust', 'db_bulgarian_split'] },
    stretches: ['st_figure4', 'st_pigeon', 'st_hip_flexor_lunge']
  },
  {
    id: 'bw_jump_squat', name: '徒手跳躍深蹲', en: 'Bodyweight Plyometric Jump Squat',
    muscle: 'legs', secondary: ['core'], equipment: 'bodyweight', type: 'compound', difficulty: '中階', pose: 'jump_squat',
    defaultSets: 3, defaultReps: 12, defaultWeight: 0, unit: '下',
    primaryMuscles: ['股四頭肌', '臀大肌', '小腿（爆發伸展）'], secondaryMuscles: ['核心動態穩定', '腿後側肌群'],
    tags: ['plyometric', 'legCompound'], breathing: '下蹲吸氣 · 起跳呼氣',
    guide: {
      setup: '雙腳與肩同寬站立，雙臂自然垂放準備配合擺動。',
      concentric: '快速屈髖半蹲蓄力並後擺雙臂，隨即呼氣爆發蹬地全力向上跳起，空中身體伸展成直線。',
      eccentric: '落地瞬間前腳掌先著地並「立刻柔順過渡全腳掌＋屈髖屈膝吸收衝擊」（落地聲音越靜越護膝）。'
    },
    mistakes: [
      '直腿硬邦邦落地發出巨響：膝半月板與關節軟骨承受巨大衝擊，務必如貓咪般安靜屈膝緩衝！',
      '落地或起跳時雙膝內扣：極高前十字韌帶受傷風險，全程維持膝對腳尖。',
      '疲勞後仍硬撐高次數：爆發動作以高品質、高起跳為原則，疲勞變形即停止。'
    ],
    concepts: { antagonist: ['bw_glute_bridge', 'machine_leg_curl'], surrounding: ['bw_plank', 'bw_dead_bug'], multiAngle: ['db_walking_lunge', 'db_calf_raise'] },
    stretches: ['st_standing_quad', 'st_wall_calf_gastroc', 'st_soleus_bent_calf']
  },

  // ===================== CORE (16) =====================
  {
    id: 'bw_plank', name: '前臂棒式核心支撐', en: 'Forearm Plank Hold',
    muscle: 'core', secondary: ['shoulders'], equipment: 'bodyweight', type: 'isolation', difficulty: '入門', pose: 'plank',
    defaultSets: 3, defaultReps: 45, defaultWeight: 0, unit: '秒',
    primaryMuscles: ['腹直肌', '腹橫肌（深層抗伸展）'], secondaryMuscles: ['前鋸肌', '臀大肌', '股四頭肌'],
    tags: ['coreFatigue'], breathing: '穩定深長鼻吸口吐（不憋氣）',
    guide: {
      setup: '前臂撐墊使手肘位於肩膀正下方，雙腳併攏或微開，頭、肩、臀、腳跟成一直線。',
      concentric: '主動夾緊臀部、微捲尾骨（骨盆後傾），同時想像「手肘往腳尖拉、腳尖往手肘推」創造全身等長張力。',
      eccentric: '倒數結束時先雙膝輕跪落地再放鬆上半身，保持全程呼吸順暢。'
    },
    mistakes: [
      '腰部向下塌陷成吊橋狀：核心完全偷懶、壓力全壓在腰椎上，一旦塌腰應立刻結束該組。',
      '臀部翹太高成山峰狀：會大幅減輕腹肌張力。',
      '抬頭看前方計時器或聳肩壓頸：視線應看雙手之間墊面、推開肩胛。',
      '過度追求撐 3–5 分鐘卻已塌腰聳肩，不如縮短為 30–45 秒「全力夾臀＋手肘向腳尖對拉」的高張力棒式。'
    ],
    concepts: { antagonist: ['bw_superman', 'bw_glute_bridge'], surrounding: ['bw_side_plank', 'bw_bird_dog'], multiAngle: ['bw_dead_bug', 'bw_hollow_hold'] },
    stretches: ['st_cobra', 'st_child_pose']
  },
  {
    id: 'bw_side_plank', name: '側棒式支撐', en: 'Side Forearm Plank',
    muscle: 'core', secondary: ['shoulders', 'legs'], equipment: 'bodyweight', type: 'isolation', difficulty: '入門', pose: 'side_plank',
    defaultSets: 3, defaultReps: 35, defaultWeight: 0, unit: '秒',
    primaryMuscles: ['腹內斜肌與腹外斜肌', '腰方肌'], secondaryMuscles: ['臀中肌（下側骨盆支撐）', '肩袖穩定肌'],
    tags: ['coreStability'], breathing: '保持均勻順暢呼吸',
    guide: {
      setup: '側臥以單側前臂撐地、手肘正對肩下方，雙腳前後交錯或疊放，身體從側面看呈筆直一線。',
      concentric: '呼氣用下側側腹與臀中肌把骨盆高高推離地面，維持上下肩與骨盆垂直地板不前倒，停留目標秒數後換邊。',
      eccentric: '時間到時有控制地緩慢放下髖部回墊面，避免重摔肩膀。'
    },
    mistakes: [
      '骨盆慢慢往下掉垮成香蕉形：代表側腹失力，可改為屈膝側棒式維持直線。',
      '手肘沒放在肩下而是太靠外：會拉扯肩關節造成不適。',
      '身體往前轉或往後倒：上側手叉腰或高舉天花板幫助確認身體垂直。'
    ],
    concepts: { antagonist: ['bw_bird_dog', 'bw_superman'], surrounding: ['bw_glute_bridge', 'db_bulgarian_split'], multiAngle: ['bw_plank', 'cable_pallof_press'] },
    stretches: ['st_side_bend', 'st_supine_twist']
  },
  {
    id: 'bw_dead_bug', name: '死蟲式核心抗伸展', en: 'Bodyweight Dead Bug',
    muscle: 'core', secondary: [], equipment: 'bodyweight', type: 'isolation', difficulty: '入門', pose: 'dead_bug',
    defaultSets: 3, defaultReps: 12, defaultWeight: 0, unit: '下',
    primaryMuscles: ['腹橫肌（深層護腰）', '腹直肌'], secondaryMuscles: ['髂腰肌（動態控制）', '骨盆底肌'],
    tags: ['coreStability'], breathing: '延伸呼氣 · 收回吸氣',
    guide: {
      setup: '仰躺雙臂垂直指天、雙腿抬起屈膝呈 90° 桌面位，將整個下背「緊緊壓貼地板不留一絲空隙」。',
      concentric: '呼氣緩慢同步將對側手臂向頭後、對側腿向前方打直延伸至接近地面 5 公分，過程中下背絕不可浮起。',
      eccentric: '吸氣穩定收回起始桌面位，立刻換另一組對側手腳交替執行。'
    },
    mistakes: [
      '腿一伸直下背就立刻拱起懸空：這是 90% 人的錯！若壓不住，腿伸向斜上方 45° 即可。',
      '速度做太快像在空中亂蹬腳踏車：放慢到每下 3 秒才能深層激活腹橫肌。',
      '動作時憋氣臉紅：延展時長呼氣能大幅幫助肋骨下壓鎖核心。'
    ],
    concepts: { antagonist: ['bw_superman', 'bw_bird_dog'], surrounding: ['bw_glute_bridge', 'bb_back_squat'], multiAngle: ['bw_plank', 'bw_hollow_hold'] },
    stretches: ['st_cobra', 'st_supine_twist']
  },
  {
    id: 'bw_bird_dog', name: '鳥狗式', en: 'Quadruped Bird Dog',
    muscle: 'core', secondary: ['back', 'legs'], equipment: 'bodyweight', type: 'isolation', difficulty: '入門', pose: 'bird_dog',
    defaultSets: 3, defaultReps: 12, defaultWeight: 0, unit: '下',
    primaryMuscles: ['多裂肌與豎脊肌（脊椎深層穩定）', '腹橫肌'], secondaryMuscles: ['臀大肌', '後束三角肌'],
    tags: ['coreStability'], breathing: '延伸呼氣 · 收回吸氣',
    guide: {
      setup: '四足跪姿手腕在肩下、膝蓋在髖下，脊椎中立平直（想像背上放著一杯水不能灑）。',
      concentric: '呼氣緩慢同時向前伸直右手、向正後方蹬直左腿至與身體成一水平線，頂端夾臀收腹停頓 2 秒。',
      eccentric: '吸氣控制收回不晃動骨盆，換對側手腳交替（進階可於腹下輕碰肘膝）。'
    },
    mistakes: [
      '後腿踢太高導致腰部猛烈下塌反弓：腳跟向後牆「蹬長」而非向上「踢高」，與身體平齊即可。',
      '抬腿時骨盆大幅向一側翻轉歪斜：想像骨盆像水平儀始終朝向地面。',
      '頭抬太高往前看：視線直視雙手正下方保持頸椎延伸。'
    ],
    concepts: { antagonist: ['bw_dead_bug', 'bw_plank'], surrounding: ['bw_glute_bridge', 'bw_side_plank'], multiAngle: ['bw_superman', 'cable_pallof_press'] },
    stretches: ['st_cat_cow', 'st_child_pose']
  },
  {
    id: 'bw_bicycle_crunch', name: '慢速單車式捲腹', en: 'Slow-Controlled Bicycle Crunch',
    muscle: 'core', secondary: [], equipment: 'bodyweight', type: 'isolation', difficulty: '中階', pose: 'bicycle_crunch',
    defaultSets: 3, defaultReps: 20, defaultWeight: 0, unit: '下',
    primaryMuscles: ['腹外斜肌與腹內斜肌', '腹直肌'], secondaryMuscles: ['髂腰肌'],
    tags: ['coreFatigue'], breathing: '每側轉體均勻呼氣',
    guide: {
      setup: '仰躺下背貼地、雙手輕觸耳側（絕不十指交扣抱頭），雙腿離地屈膝 90°。',
      concentric: '呼氣捲起肩胛離地，以「胸口與肩膀」（而非手肘）主動轉向對側抬起的膝蓋，同時另一腿伸直懸空，停頓 0.5 秒。',
      eccentric: '平順切換至另一側，全程保持慢節奏與下背貼穩。'
    },
    mistakes: [
      '雙手用力向前猛掰脖子：極易拉傷頸椎，雙手僅輕放耳旁即可。',
      '像騎快車一樣瘋狂亂晃求次數：速度越快腹斜肌張力越低，放慢速度立刻見效。',
      '只是左右甩手肘碰膝蓋、肩膀卻沒離開地面：必須確實捲腹抬起上背。'
    ],
    concepts: { antagonist: ['bw_superman', 'bw_glute_bridge'], surrounding: ['bw_side_plank', 'bw_bird_dog'], multiAngle: ['bw_reverse_crunch', 'bw_plank'] },
    stretches: ['st_cobra', 'st_side_bend', 'st_supine_twist']
  },
  {
    id: 'bw_reverse_crunch', name: '反向捲腹', en: 'Lying Reverse Crunch',
    muscle: 'core', secondary: [], equipment: 'bodyweight', type: 'isolation', difficulty: '入門', pose: 'reverse_crunch',
    defaultSets: 3, defaultReps: 15, defaultWeight: 0, unit: '下',
    primaryMuscles: ['腹直肌下段'], secondaryMuscles: ['腹橫肌', '腹斜肌'],
    tags: ['coreFatigue'], breathing: '下放吸氣 · 捲起骨盆呼氣',
    guide: {
      setup: '仰躺平墊或平椅，雙手自然壓於體側穩定上身，雙膝彎曲 90° 抬起離地。',
      concentric: '呼氣用下腹力量將「尾骨與下背捲離地面」，把膝蓋往胸口額頭方向捲收，頂端停頓 1 秒。',
      eccentric: '吸氣極慢速 3 秒逐節將下背與骨盆放回墊面（下背始終貼實，腳不重摔）。'
    },
    mistakes: [
      '靠大腿猛甩動量把屁股拋離地面：完全沒練到下腹，應由靜止緩慢捲起。',
      '只上下擺動雙腿、骨盆完全黏在地板沒捲起來：那是在練髖屈肌而非腹直肌！',
      '下放腿太低導致腰部拱起痠痛：下背一感覺要離地即停止下放。'
    ],
    concepts: { antagonist: ['bw_superman', 'bw_glute_bridge'], surrounding: ['bw_dead_bug', 'bw_bird_dog'], multiAngle: ['bw_bicycle_crunch', 'cable_crunch'] },
    stretches: ['st_cobra', 'st_hip_flexor_lunge']
  },
  {
    id: 'bw_russian_twist', name: '俄羅斯轉體', en: 'Seated Russian Twist',
    muscle: 'core', secondary: [], equipment: 'bodyweight', type: 'isolation', difficulty: '中階', pose: 'russian_twist',
    defaultSets: 3, defaultReps: 20, defaultWeight: 0, unit: '下',
    primaryMuscles: ['腹外斜肌與腹內斜肌'], secondaryMuscles: ['腹直肌', '髖屈肌（等長支撐）'],
    tags: ['coreRotation', 'coreFatigue'], breathing: '每側旋轉時短促呼氣',
    guide: {
      setup: '坐於墊上屈膝（腳跟輕點地較護腰，進階可微離地），挺胸打直背部向後傾斜約 45°，雙手於胸前合握（可持啞鈴／壺鈴）。',
      concentric: '呼氣固定骨盆不動，轉動「胸椎與整個肩膀」將雙手帶向一側髖旁，感受腹斜肌絞緊。',
      eccentric: '受控轉過中線換至另一側，視線隨雙手自然轉動。'
    },
    mistakes: [
      '腰部大幅圓駝成 C 字型：在腰椎屈曲下做旋轉對椎間盤最危險！務必挺胸直背。',
      '胸口不動只是左右快速揮舞手臂點地：應確實旋轉整個胸廓。',
      '雙腳跟著左右劇烈甩動抵消阻力：下半身要像釘住一樣穩固。'
    ],
    concepts: { antagonist: ['bw_bird_dog', 'bw_superman'], surrounding: ['bw_glute_bridge', 'bw_plank'], multiAngle: ['cable_woodchop', 'bw_side_plank'] },
    stretches: ['st_supine_twist', 'st_side_bend', 'st_cobra']
  },
  {
    id: 'bw_v_up', name: 'V 字兩頭起摺疊捲腹', en: 'Bodyweight V-Up',
    muscle: 'core', secondary: [], equipment: 'bodyweight', type: 'compound', difficulty: '進階', pose: 'v_up',
    defaultSets: 3, defaultReps: 12, defaultWeight: 0, unit: '下',
    primaryMuscles: ['腹直肌（上下段同步）'], secondaryMuscles: ['腹橫肌', '股四頭肌與髖屈肌'],
    tags: ['coreFatigue'], breathing: '展開吸氣 · 摺疊呼氣',
    guide: {
      setup: '仰躺呈微空心姿勢，雙臂伸直高舉過頭、雙腿併攏伸直微離地，下背壓貼墊面。',
      concentric: '呼氣腹部強烈發力同時抬起上半身與雙腿在空中折成 V 字，指尖盡量觸碰腳尖。',
      eccentric: '吸氣極力控制 2 秒緩慢展開回低空懸停，不讓手腳重摔地板。'
    },
    mistakes: [
      '下放時腰部啪地拱起離地：若核心撐不住應改為屈膝團身捲腹（Tuck-Up）。',
      '用雙手猛力往前甩動借慣性起身：應以腹肌帶動同步起落。',
      '頸部過度前折擠壓喉嚨：保持視線看腳尖方向即可。'
    ],
    concepts: { antagonist: ['bw_superman', 'bw_glute_bridge'], surrounding: ['bw_bird_dog', 'bw_side_plank'], multiAngle: ['bw_hollow_hold', 'bw_plank'] },
    stretches: ['st_cobra', 'st_seated_hamstring']
  },
  {
    id: 'bw_hollow_hold', name: '空心支撐', en: 'Gymnastic Hollow Body Hold',
    muscle: 'core', secondary: [], equipment: 'bodyweight', type: 'isolation', difficulty: '中階', pose: 'hollow_hold',
    defaultSets: 3, defaultReps: 30, defaultWeight: 0, unit: '秒',
    primaryMuscles: ['腹直肌', '腹橫肌（極致抗伸展）'], secondaryMuscles: ['前鋸肌', '髖屈肌與股四頭肌'],
    tags: ['coreFatigue'], breathing: '淺而穩定的橫膈膜呼吸',
    guide: {
      setup: '仰躺先抱膝把整個下背緊緊壓實地板，收緊肋骨將肩胛骨捲離地面約 5 公分。',
      concentric: '保持下背紋絲不動貼死地面，緩慢將雙臂貼耳向後伸直、雙腿併攏向前伸低至約離地 20 公分呈淺香蕉弧形並靜止撐住。',
      eccentric: '若下背出現任何空隙立刻抬高腿部角度或微屈膝，時間到後先收膝再放下頭肩。'
    },
    mistakes: [
      '雙腿放太低導致下背懸空透風：核心瞬間失效且傷腰！抬高腿到 45° 壓實腰部才有效。',
      '肩膀完全躺平在地板上只抬腳：必須捲起上背肩胛才構成完整空心張力。',
      '憋氣憋到頭暈：學會繃緊腹壁同時維持順暢短呼吸。'
    ],
    concepts: { antagonist: ['bw_superman', 'bw_bird_dog'], surrounding: ['bw_pullup', 'bw_pushup'], multiAngle: ['bw_plank', 'bw_dead_bug'] },
    stretches: ['st_cobra', 'st_hip_flexor_lunge']
  },
  {
    id: 'bw_mountain_climber', name: '登山者核心動態提膝', en: 'Mountain Climbers',
    muscle: 'core', secondary: ['shoulders', 'legs'], equipment: 'bodyweight', type: 'compound', difficulty: '入門', pose: 'mountain_climber',
    defaultSets: 3, defaultReps: 35, defaultWeight: 0, unit: '秒',
    primaryMuscles: ['腹直肌', '腹斜肌', '深層核心'], secondaryMuscles: ['前束三角肌（支撐）', '髖屈肌', '股四頭肌'],
    tags: ['coreFatigue', 'plyometric'], breathing: '配合提膝節奏均勻快呼氣',
    guide: {
      setup: '高棒式撐地，雙手正對肩膀下方、手指張開推穩地面，全身呈筆直斜線。',
      concentric: '保持骨盆高度完全穩定不上下跳動，交替將左右膝蓋朝胸口方向有控制地快速提起（或斜向對側手肘加強腹斜肌）。',
      eccentric: '腿向後收回時仍維持緊繃高棒式不塌腰，持續穩定節奏至計時結束。'
    },
    mistakes: [
      '越跑屁股翹得越高成倒 V 字：腹肌張力歸零，應時刻壓低骨盆維持平板線。',
      '重心一直往後飄、肩膀跑到雙手後面：肩關節始終要垂直對齊手腕正上方。',
      '速度狂衝卻亂踩塌腰：穩定控制比盲目求快有效十倍。'
    ],
    concepts: { antagonist: ['bw_superman', 'bw_glute_bridge'], surrounding: ['bw_side_plank', 'bw_bird_dog'], multiAngle: ['bw_plank', 'bw_bicycle_crunch'] },
    stretches: ['st_cobra', 'st_hip_flexor_lunge', 'st_wrist_flexor']
  },
  {
    id: 'bw_ab_wheel', name: '健腹輪跪姿滾動', en: 'Kneeling Ab Wheel Rollout',
    muscle: 'core', secondary: ['back', 'shoulders'], equipment: 'bodyweight', type: 'compound', difficulty: '進階', pose: 'ab_wheel',
    defaultSets: 3, defaultReps: 10, defaultWeight: 0, unit: '下',
    primaryMuscles: ['腹直肌（極致離心抗伸展）', '腹橫肌'], secondaryMuscles: ['背闊肌', '前鋸肌', '三頭肌長頭'],
    tags: ['coreFatigue'], breathing: '滾出吸氣鎖核 · 拉回呼氣',
    guide: {
      setup: '雙膝跪於軟墊，雙手握穩健腹輪置於肩正下方，先「微拱貓背＋夾臀做骨盆後傾」鎖死下背保護機制。',
      concentric: '呼氣用腹肌與背闊肌下壓力量像捲地毯一樣將身體與滾輪順暢拉回（臀部不先往後坐偷懶）。',
      eccentric: '吸氣維持骨盆後傾，手臂與臀部同步向前推出滾輪延伸至腰部能保持不塌的最大距離。'
    },
    mistakes: [
      '推出底端下背猛然下塌成反弓：最容易閃腰！初學者可面向牆壁設止擋距離循序漸進。',
      '拉回時屁股先瘋狂往後坐到腳跟、雙臂拖著輪子回來：完全沒用到腹肌！',
      '起始就塌腰翹屁股：必須全程維持骨盆微後傾。',
      '滾出時一開始就塌腰（骨盆前傾）而非維持「微拱貓背＋夾臀」的骨盆後傾姿態，極易拉傷下背。'
    ],
    concepts: { antagonist: ['bw_superman', 'bw_glute_bridge'], surrounding: ['bw_bird_dog', 'bw_side_plank'], multiAngle: ['bw_plank', 'bw_hollow_hold'] },
    stretches: ['st_cobra', 'st_child_pose', 'st_hip_flexor_lunge']
  },
  {
    id: 'pullup_hanging_leg_raise', name: '單槓懸垂直腿舉腿', en: 'Hanging Straight Leg Raise',
    muscle: 'core', secondary: ['arms'], equipment: 'pullup_bar', type: 'compound', difficulty: '進階', pose: 'hanging_leg_raise',
    defaultSets: 3, defaultReps: 10, defaultWeight: 0, unit: '下',
    primaryMuscles: ['腹直肌（全段含下腹）'], secondaryMuscles: ['髂腰肌', '前臂握力', '背闊肌（穩定防晃）'],
    tags: ['coreFatigue', 'gripHeavy'], breathing: '下放吸氣 · 捲腹舉腿呼氣',
    guide: {
      setup: '正手與肩同寬握緊單槓，肩胛微下沉固定（活躍懸吊），雙腿併攏伸直完全靜止不晃動。',
      concentric: '呼氣不只是抬腿到 90°，關鍵在於「捲起骨盆讓尾骨朝上」把雙腿舉向單槓，感受腹直肌劇烈擠壓。',
      eccentric: '吸氣極力控制 2–3 秒緩慢下放，避免身體像鐘擺一樣前後劇烈晃動。'
    },
    mistakes: [
      '只抬到水平 90° 且骨盆完全沒捲動：90% 負荷落在髖屈肌而非腹直肌。',
      '前後大幅甩盪借慣性把腿拋上去：在底端完全停穩 0.5 秒消除慣性。',
      '握力先沒力導致手滑：可使用助力帶或改在羅馬椅／屈膝舉腿執行。',
      '只把雙腿舉到 90° 就放下而沒有做「骨盆後傾捲起」，這樣大多只練到髖屈肌而非下腹直肌。'
    ],
    concepts: { antagonist: ['bw_superman', 'bw_glute_bridge'], surrounding: ['dip_chest', 'bw_bird_dog'], multiAngle: ['pullup_hanging_knee_raise', 'bw_plank'] },
    stretches: ['st_cobra', 'st_hip_flexor_lunge', 'st_wrist_flexor']
  },
  {
    id: 'pullup_hanging_knee_raise', name: '單槓懸垂屈膝捲腹', en: 'Hanging Knee Raise',
    muscle: 'core', secondary: ['arms'], equipment: 'pullup_bar', type: 'compound', difficulty: '中階', pose: 'hanging_knee_raise',
    defaultSets: 3, defaultReps: 14, defaultWeight: 0, unit: '下',
    primaryMuscles: ['腹直肌下段'], secondaryMuscles: ['腹斜肌', '前臂握力', '髖屈肌'],
    tags: ['coreFatigue', 'gripHeavy'], breathing: '下放吸氣 · 捲膝呼氣',
    guide: {
      setup: '雙手穩握單槓、肩胛微下壓靜止懸吊，雙膝併攏。',
      concentric: '呼氣屈膝同時主動捲起骨盆，將雙膝高高收向胸口（可左右微偏加強腹斜肌），頂端停頓 1 秒。',
      eccentric: '吸氣慢放 2 秒回垂腿位且不晃動軀幹。'
    },
    mistakes: [
      '只抬膝蓋到大腿水平、下背沒捲起：要看到骨盆向上翻轉才真正練到下腹。',
      '身體前後大幅搖擺借力：放慢下放速度並在底部瞬間煞車。',
      '雙肩完全鬆垮掛在耳朵旁：微收肩胛護肩更穩。'
    ],
    concepts: { antagonist: ['bw_superman', 'bw_glute_bridge'], surrounding: ['bw_pushup', 'bw_bird_dog'], multiAngle: ['bw_plank', 'bw_side_plank'] },
    stretches: ['st_cobra', 'st_hip_flexor_lunge', 'st_wrist_flexor']
  },
  {
    id: 'cable_crunch', name: '高滑輪跪姿繩索捲腹', en: 'Kneeling Cable Rope Crunch',
    muscle: 'core', secondary: [], equipment: 'cable', type: 'isolation', difficulty: '中階', pose: 'cable_crunch',
    defaultSets: 4, defaultReps: 14, defaultWeight: 25, unit: '下',
    primaryMuscles: ['腹直肌（最佳漸進超負荷肌肥大）'], secondaryMuscles: ['腹斜肌'],
    tags: ['coreFatigue'], breathing: '上回吸氣 · 捲腹呼氣',
    guide: {
      setup: '高滑輪掛粗繩，跪於墊上距滑輪約一步，雙手將繩尾「鎖死在雙耳或太陽穴旁」（全程手臂不動），臀部固定停在大腿上方。',
      concentric: '呼氣固定臀部不動，純粹彎曲胸腰椎把「肋骨往骨盆恥骨方向捲收」（像捲蝦米），頂端強烈擠壓腹肌 1 秒。',
      eccentric: '吸氣控制脊椎逐節展開回到微挺胸拉伸位，維持纜繩張力。'
    },
    mistakes: [
      '直背對著地面磕頭鞠躬（髖鉸鏈屈髖）：那是在練髖屈肌，必須明顯看到上背圓捲縮短肋骨到骨盆距離！',
      '每次下拉屁股就順勢坐到腳跟借體重：臀部應全程像釘子一樣鎖定高跪位。',
      '雙手猛力往下扯繩索：手臂只是掛鉤，全程緊貼耳側不動。'
    ],
    concepts: { antagonist: ['bw_superman', 'bw_bird_dog'], surrounding: ['cable_face_pull', 'cable_pallof_press'], multiAngle: ['cable_woodchop', 'bw_reverse_crunch'] },
    stretches: ['st_cobra', 'st_child_pose']
  },
  {
    id: 'cable_woodchop', name: '纜繩斜向伐木旋轉', en: 'High-to-Low Cable Woodchopper',
    muscle: 'core', secondary: ['shoulders', 'legs'], equipment: 'cable', type: 'compound', difficulty: '中階', pose: 'woodchop',
    defaultSets: 3, defaultReps: 12, defaultWeight: 14, unit: '下',
    primaryMuscles: ['腹外斜肌與腹內斜肌（爆發旋轉）'], secondaryMuscles: ['腹橫肌', '肩袖與胸椎旋轉肌', '臀肌'],
    tags: ['coreRotation'], breathing: '回放吸氣 · 斜切呼氣',
    guide: {
      setup: '高滑輪掛單把，側身雙腳略寬於肩站穩，雙手交疊握把於滑輪側高處，雙臂保持近乎伸直。',
      concentric: '呼氣由核心與髖部旋轉發力，將把手沿對角線斜切至對側膝蓋外側，同時外側腳跟順勢旋轉跟進保護膝蓋。',
      eccentric: '吸氣慢速對抗配重控制回到高起始位，全程手臂不彎曲拉扯。'
    },
    mistakes: [
      '只用手臂硬拉、胸口完全沒旋轉：雙臂應像兩根木棍鎖定在胸前，跟隨胸廓整體轉動。',
      '腳掌死黏地板硬轉膝蓋：外側腳跟必須配合旋轉卸除膝關節扭轉壓力。',
      '回放太快被配重拉傷腰：離心控制對核心防扭傷至關重要。'
    ],
    concepts: { antagonist: ['cable_pallof_press', 'bw_bird_dog'], surrounding: ['cable_face_pull', 'bw_glute_bridge'], multiAngle: ['cable_crunch', 'bw_side_plank'] },
    stretches: ['st_supine_twist', 'st_side_bend', 'st_open_book']
  },
  {
    id: 'cable_pallof_press', name: '纜繩帕洛夫抗旋轉推舉', en: 'Cable Pallof Press (Anti-Rotation)',
    muscle: 'core', secondary: ['shoulders'], equipment: 'cable', type: 'isolation', difficulty: '入門', pose: 'pallof_press',
    defaultSets: 3, defaultReps: 12, defaultWeight: 12, unit: '下',
    primaryMuscles: ['腹橫肌', '腹內外斜肌（深層抗旋轉穩定）'], secondaryMuscles: ['臀中肌', '肩胛穩定肌'],
    tags: ['coreStability'], breathing: '收回吸氣 · 前推對抗呼氣',
    guide: {
      setup: '滑輪調至胸口高度掛單把，側身向外踏出兩步拉出側向張力，雙腳與肩同寬微屈膝、雙手合握把手貼緊胸骨正中。',
      concentric: '呼氣抵抗纜繩將你往側面拉轉的力量，把雙手沿正前方「筆直推出」至完全打直，頂端靜止對抗 2 秒且身體紋絲不動。',
      eccentric: '吸氣緩慢沿正中線收回胸口，完成單邊次數後轉身換另一側。'
    },
    mistakes: [
      '推出時雙手被纜繩拉偏斜向滑輪側：代表重量過重或核心沒繃緊，應確保雙手始終在胸骨正前方直線移動。',
      '聳肩或身體向反方向傾斜硬抗：保持直立沉肩，用腹斜肌與臀肌靜態鎖死。',
      '推得太快沒在最遠端停頓：最遠端力臂最長，停頓 2 秒效果翻倍。'
    ],
    concepts: { antagonist: ['cable_woodchop', 'bw_bird_dog'], surrounding: ['cable_face_pull', 'db_bulgarian_split'], multiAngle: ['cable_crunch', 'bw_side_plank'] },
    stretches: ['st_supine_twist', 'st_side_bend']
  },
  {
    id: 'bb_ez_curl', name: 'W 曲桿二頭彎舉', en: 'EZ-Bar Bicep Curl',
    muscle: 'arms', secondary: [], equipment: 'barbell', type: 'isolation', difficulty: '入門', pose: 'ez_bicep_curl',
    defaultSets: 3, defaultReps: 10, defaultWeight: 22.5, unit: '下',
    primaryMuscles: ['肱二頭肌（長頭與短頭）', '肱肌'], secondaryMuscles: ['肱橈肌', '前臂屈肌'],
    tags: ['bicepsIsolation', 'gripHeavy'], breathing: '下放吸氣 · 彎舉呼氣',
    guide: {
      setup: '站姿雙腳與肩同寬，雙手自然握住 W 曲桿斜角握把（半旋後握距大幅減輕腕關節扭轉壓力），上臂輕貼肋骨兩側。',
      concentric: '呼氣保持上臂定點不動，平滑彎曲手肘將曲桿舉至胸前高點，頂峰擠壓二頭肌停留 1 秒。',
      eccentric: '吸氣控制 2.5–3 秒緩慢下放至手臂接近伸直（保持微張力不完全卸力）。'
    },
    mistakes: [
      '上舉時身體大幅後仰甩腰借動量：應收緊臀腹並略降重量。',
      '手肘在後半段往前大幅抬起：會讓前束三角肌接手負荷。',
      '握距過窄且聳肩：選擇最符合手腕自然垂角的位置並全程沉肩。'
    ],
    concepts: { antagonist: ['cable_tricep_pushdown', 'machine_tricep_dip'], surrounding: ['db_farmer_walk', 'cable_face_pull'], multiAngle: ['db_incline_curl', 'db_hammer_curl'] },
    stretches: ['st_wall_bicep', 'st_wrist_flexor']
  },
  {
    id: 'machine_tricep_dip', name: '機械坐姿三頭下壓', en: 'Seated Tricep Dip Machine',
    muscle: 'arms', secondary: ['chest', 'shoulders'], equipment: 'machine', type: 'compound', difficulty: '入門', pose: 'seated_tricep_dip',
    defaultSets: 3, defaultReps: 12, defaultWeight: 40, unit: '下',
    primaryMuscles: ['肱三頭肌（外側頭與內側頭）'], secondaryMuscles: ['胸大肌下束', '前束三角肌'],
    tags: ['tricepsCompound', 'push', 'anteriorDelt'], breathing: '回升吸氣 · 下壓呼氣',
    guide: {
      setup: '調整椅高使雙手握把位於胸下緣兩側，背靠椅墊並扣穩安全帶（若有），保持挺胸、手肘內收貼近身體。',
      concentric: '呼氣以三頭肌發力將把手平穩垂直下壓至手臂接近伸直，底端停頓 1 秒擠壓三頭肌外側頭。',
      eccentric: '吸氣慢放 2–3 秒讓把手回升至手肘呈 90° 左右（避免肩頭過度上聳造成肩前側拉扯）。'
    },
    mistakes: [
      '回放太高導致肩膀聳到耳朵旁：容易壓迫肩峰前側肌腱，上臂平行地面即可停止回放。',
      '手肘過度向外打開：應將手肘朝向正後方以精準鎖定三頭肌。',
      '重量過重導致臀部浮離座椅借體重下壓：改用穩重配重或扣緊大腿固定帶。'
    ],
    concepts: { antagonist: ['machine_preacher_curl', 'bb_ez_curl'], surrounding: ['cable_face_pull', 'band_pull_apart'], multiAngle: ['cable_overhead_tricep', 'cable_tricep_pushdown'] },
    stretches: ['st_overhead_tricep', 'st_door_chest']
  },
  {
    id: 'bb_rdl', name: '槓鈴羅馬尼亞硬舉', en: 'Barbell Romanian Deadlift (RDL)',
    muscle: 'legs', secondary: ['back', 'core'], equipment: 'barbell', type: 'compound', difficulty: '中階', pose: 'rdl',
    defaultSets: 4, defaultReps: 8, defaultWeight: 60, unit: '下',
    primaryMuscles: ['腿後側膕繩肌', '臀大肌'], secondaryMuscles: ['豎脊肌', '背闊肌（鎖槓）', '前臂握力'],
    tags: ['hinge', 'spinalLoad', 'heavyCompound', 'gripHeavy'], breathing: '頂端深吸鎖核（腹內壓）· 推髖過半後呼氣',
    guide: {
      setup: '雙腳與髖同寬、正握槓鈴與肩同寬，肩胛下沉用背闊肌把槓鈴「拉向大腿前側」，膝蓋微彎 15° 並全程固定此角度。',
      concentric: '呼氣在腿後側強烈拉伸處，主動夾緊臀部向前推髖站直，頂端骨盆回正不刻意後折腰。',
      eccentric: '吸氣鎖緊核心，想像臀部水平向後方牆面推去，槓鈴緊貼大腿與脛骨直線滑落至膝蓋下方（約小腿中上段）。'
    },
    mistakes: [
      '槓鈴遠離雙腿往前飄出：力矩瞬間放大數倍，下背壓力暴增；應全程貼腿滑行。',
      '過度追求槓片觸地而拱背彎腰：當臀部不再能往後推即達個人最大幅度，切勿犧牲脊椎中立。',
      '膝蓋越彎越多變成深蹲：膝角應固定微彎，動作核心是「髖部水平折疊」。',
      '刻意低頭看鏡子或抬頭仰望造成頸椎過度折曲，應讓視線隨軀幹角度自然看向斜前方地板。'
    ],
    concepts: { antagonist: ['machine_leg_ext', 'bw_dead_bug'], surrounding: ['bw_side_plank', 'machine_hip_abduction'], multiAngle: ['machine_leg_curl', 'bb_hip_thrust'] },
    stretches: ['st_seated_hamstring', 'st_pigeon', 'st_knee_to_chest']
  },
  {
    id: 'machine_hack_squat', name: '45° 哈克深蹲機', en: '45-Degree Hack Squat Machine',
    muscle: 'legs', secondary: ['core'], equipment: 'machine', type: 'compound', difficulty: '中階', pose: 'hack_squat',
    defaultSets: 4, defaultReps: 10, defaultWeight: 60, unit: '下',
    primaryMuscles: ['股四頭肌（極深屈膝負荷）'], secondaryMuscles: ['臀大肌', '大腿內收肌'],
    tags: ['legCompound', 'heavyCompound'], breathing: '下蹲吸氣 · 蹬起呼氣',
    guide: {
      setup: '背部與臀部完全貼緊斜躺背墊，雙肩卡實肩墊；雙腳置於踏板中下段（略窄於肩、腳尖微外展），解開兩側安全插銷。',
      concentric: '呼氣全腳掌均勻蹬推踏板（重心不倒向腳尖），穩定伸直膝蓋至微彎不鎖死。',
      eccentric: '吸氣控制 3 秒慢速深蹲至大腿低於平行（全程確保下背與尾骨緊貼靠墊不捲起）。'
    },
    mistakes: [
      '下蹲到底端時尾骨捲起離墊（屁股眨眼）：會讓腰椎在斜軌壓力下受剪力，應控制幅度或調整腳位略上移。',
      '腳跟浮起只用前腳掌推：膝蓋剪力暴增，可穿舉重鞋或調整腳位讓全腳掌踩實。',
      '蹬起頂端完全鎖死膝蓋關節：維持微屈保留股四頭持續張力並保護膝關節。'
    ],
    concepts: { antagonist: ['machine_leg_curl', 'bb_hip_thrust'], surrounding: ['machine_hip_abduction', 'db_calf_raise'], multiAngle: ['db_bulgarian_split', 'machine_leg_ext'] },
    stretches: ['st_standing_quad', 'st_hip_flexor_lunge', 'st_soleus_bent_calf']
  },
  {
    id: 'cable_glute_kickback', name: '低滑輪單腳後踢', en: 'Cable Glute Kickback',
    muscle: 'legs', secondary: ['core'], equipment: 'cable', type: 'isolation', difficulty: '入門', pose: 'cable_glute_kickback',
    defaultSets: 3, defaultReps: 15, defaultWeight: 10, unit: '下',
    primaryMuscles: ['臀大肌（頂峰孤立收縮）'], secondaryMuscles: ['腿後側膕繩肌', '臀中肌（支撐側穩定）'],
    tags: ['glute', 'unilateral'], breathing: '收回吸氣 · 後踢呼氣',
    guide: {
      setup: '滑輪置於最低處繫上踝帶，面向龍門架雙手扶穩立柱，軀幹微前傾 20–30°、核心收緊固定下背，支撐膝微彎。',
      concentric: '呼氣由臀大肌主動驅動將負重腿向後上方伸展（可微外展 15° 更貼合臀大肌肌纖維），頂端夾臀停頓 1 秒。',
      eccentric: '吸氣控制 2.5 秒緩慢回收到支撐腳旁，全程保持骨盆水平不翻轉。'
    },
    mistakes: [
      '為了踢得很高而過度塌腰反弓下背：臀大肌伸髖幅度有限，超過約 30° 幾乎全是腰椎代償。',
      '用甩腿動量把纜繩踢出去：減輕配重，專注慢速頂峰擠壓臀肌。',
      '骨盆向踢腿側打開旋轉：保持雙側髂骨朝向正前方。'
    ],
    concepts: { antagonist: ['machine_leg_ext', 'bw_dead_bug'], surrounding: ['machine_hip_abduction', 'bw_side_plank'], multiAngle: ['bb_hip_thrust', 'db_rdl'] },
    stretches: ['st_pigeon', 'st_figure4', 'st_hip_flexor_lunge']
  },
  {
    id: 'machine_ab_crunch', name: '固定機械坐姿捲腹', en: 'Seated Ab Crunch Machine',
    muscle: 'core', secondary: [], equipment: 'machine', type: 'isolation', difficulty: '入門', pose: 'seated_ab_crunch',
    defaultSets: 3, defaultReps: 15, defaultWeight: 25, unit: '下',
    primaryMuscles: ['腹直肌（上段與中段）'], secondaryMuscles: ['腹斜肌'],
    tags: ['coreFatigue'], breathing: '回放吸氣 · 捲腹呼氣',
    guide: {
      setup: '調整座椅高度使機械轉軸對齊下胸／上腹位置，雙腳輕鬆勾住腳墊，雙手輕握肩上把手（切勿用手臂硬拉）。',
      concentric: '呼氣將肋骨向骨盆方向「捲曲折疊」，想像胸口貼近肚臍，頂峰擠壓腹直肌停留 1 秒。',
      eccentric: '吸氣控制 2.5 秒緩慢打開軀幹回起始位（配重片不落地），維持腹肌恆定張力。'
    },
    mistakes: [
      '靠雙手與背闊肌用力往下拉把手：手只是固定點，核心發力應來自脊椎彎曲捲動。',
      '用髖屈肌硬勾腳墊把整個直背往前鞠躬：背部必須做出明顯「捲曲」而非直挺前傾。',
      '動作過快靠慣性彈跳：慢速離心控制才能避免下背不適並雕出清晰腹肌。'
    ],
    concepts: { antagonist: ['bw_bird_dog', 'bw_superman'], surrounding: ['cable_pallof_press', 'bw_side_plank'], multiAngle: ['pullup_hanging_leg_raise', 'bw_dead_bug'] },
    stretches: ['st_cobra', 'st_child_pose']
  }
];


// =========================================================================
// EXERCISE DATABASE PART 3: POWER / PLYOMETRICS (12) + CARDIO / CONDITIONING (14) = 26
// Total Library: 120 + 26 = 146 Verified Encyclopedia Exercises
// Every exercise has: primaryMuscles, secondaryMuscles, energySystem, impactLevel,
// guide: { setup, concentric, eccentric }, mistakes (>= 3), concepts, stretches.
// =========================================================================
const EXERCISES_PART3_HYBRID = [
  // ===================== POWER / PLYOMETRICS (12) =====================
  {
    id: 'plyo_box_jump', name: '跳箱', en: 'Box Jump',
    muscle: 'power', secondary: ['legs', 'core'], equipment: 'cardio_eq', type: 'power', difficulty: '中階', pose: 'plyo_box_jump',
    defaultSets: 4, defaultReps: 5, defaultWeight: 0, unit: '下',
    energySystem: 'ATP-PC 磷酸原爆發（休 2–3 分）', impactLevel: 'high',
    primaryMuscles: ['股四頭肌', '臀大肌', '小腿腓腸肌'], secondaryMuscles: ['膕繩肌', '核心穩定肌'],
    tags: ['plyometric', 'cnsHeavy', 'powerCompound', 'legPower'], breathing: '下蹲蓄力吸氣 · 躍起呼氣',
    guide: {
      setup: '面向高度適中（約膝下至膝高）之穩固跳箱站立，雙腳與肩同寬、距離箱緣約 30–40 公分，核心微收。',
      concentric: '雙臂向後擺動同時快速四分之一屈髖下蹲，隨即雙臂猛力向前上方擺起，完成踝、膝、髖三關節爆發伸展躍上箱頂。',
      eccentric: '以運動員微蹲姿「輕聲安靜落地」（雙膝對準腳尖不內扣），站直完全控制後「單腳一步步走下」箱子，切勿直接跳下。'
    },
    mistakes: [
      '追求過高跳箱而大幅收腿「蹲死在箱上」：應追求重心垂直高度與安靜落地，而非比軟骨功。',
      '落地雙膝內扣或發出巨響：代表臀中肌與離心緩衝不足，易傷前十字韌帶。',
      '做完直接從箱頂跳回地面重複：會大幅增加阿基里斯腱負荷，務必改為走下重置每一下。',
      '跳上箱後直接高速向後跳下落地造成阿基里斯腱與膝關節過度衝擊，每下完成務必「一步步走下來」。'
    ],
    concepts: { antagonist: ['db_rdl', 'machine_leg_curl'], surrounding: ['bw_glute_bridge', 'bw_plank'], multiAngle: ['plyo_broad_jump', 'plyo_lateral_bound'] },
    stretches: ['st_standing_quad', 'st_wall_calf_gastroc', 'st_hip_flexor_lunge']
  },
  {
    id: 'plyo_broad_jump', name: '立定跳遠', en: 'Standing Broad Jump',
    muscle: 'power', secondary: ['legs', 'core'], equipment: 'bodyweight', type: 'power', difficulty: '入門', pose: 'plyo_broad_jump',
    defaultSets: 4, defaultReps: 5, defaultWeight: 0, unit: '下',
    energySystem: 'ATP-PC 水平爆發（休 2 分）', impactLevel: 'high',
    primaryMuscles: ['臀大肌', '股四頭肌', '膕繩肌'], secondaryMuscles: ['小腿三頭肌', '核心穩定肌'],
    tags: ['plyometric', 'cnsHeavy', 'powerCompound', 'legPower'], breathing: '蓄力吸氣 · 飛躍呼氣',
    guide: {
      setup: '雙腳與髖同寬站於防滑平面，腳尖朝前，挺胸視線看向前上方約 45° 落點。',
      concentric: '臀部快速向後推、雙臂向後深擺蓄力，緊接著強力蹬地配合雙臂前揮，將身體向前上方水平投射。',
      eccentric: '雙腳同時著地並順勢屈髖屈膝緩衝（臀部後坐），穩停 1 秒確認不前傾或後倒，再走回起點做下一跳。'
    },
    mistakes: [
      '起跳前蹲得過深停留太久：會流失牽張縮短循環（SSC）彈性能量，應快速流暢反彈。',
      '落地膝蓋僵直用腳跟硬煞車：衝擊力直接灌進膝關節與腰椎，應以中前足過渡並主動屈髖吸震。',
      '雙臂忘記擺動：上肢擺動可貢獻約 15–20% 跳躍距離與空中平衡。'
    ],
    concepts: { antagonist: ['bb_hip_thrust', 'machine_leg_curl'], surrounding: ['bw_dead_bug', 'db_calf_raise'], multiAngle: ['plyo_box_jump', 'plyo_lateral_bound'] },
    stretches: ['st_seated_hamstring', 'st_standing_quad', 'st_soleus_bent_calf']
  },
  {
    id: 'plyo_lateral_bound', name: '側向滑冰跳', en: 'Skater Lateral Bound',
    muscle: 'power', secondary: ['legs', 'core'], equipment: 'bodyweight', type: 'power', difficulty: '中階', pose: 'plyo_skater_bound',
    defaultSets: 4, defaultReps: 8, defaultWeight: 0, unit: '下',
    energySystem: '側向彈力與單腿穩定（休 90 秒）', impactLevel: 'medium',
    primaryMuscles: ['臀中肌', '臀大肌', '股四頭肌'], secondaryMuscles: ['大腿內收肌', '踝關節穩定肌'],
    tags: ['plyometric', 'powerCompound', 'legPower', 'unilateral'], breathing: '推蹬呼氣 · 穩定吸氣',
    guide: {
      setup: '單腳微蹲站立、重心壓於支撐腳中足，軀幹微前傾保持核心緊繃，對側手自然前擺。',
      concentric: '支撐腳外側強力蹬地，將身體水平側跳至另一側，追求「跳遠與穩定」而非盲目跳高。',
      eccentric: '對側單腳落地瞬間主動屈髖微蹲吸震，膝蓋對準第二腳趾穩停 1 秒（無晃動）再向反方向爆發蹬出。'
    },
    mistakes: [
      '落地時支撐膝蓋明顯內扣：表示臀中肌控制不足，應先縮短跳距把穩定停頓做好。',
      '左右連跳速度過快變成原地小碎步：會失去單腿爆發與制動訓練意義。',
      '上半身過度左右搖晃代償：應保持肋骨對齊骨盆，用髖部帶動發力。'
    ],
    concepts: { antagonist: ['machine_hip_abduction', 'db_bulgarian_split'], surrounding: ['bw_side_plank', 'db_calf_raise'], multiAngle: ['plyo_broad_jump', 'plyo_box_jump'] },
    stretches: ['st_pigeon', 'st_figure4', 'st_90_90_hip']
  },
  {
    id: 'plyo_depth_drop', name: '跳深緩衝落地', en: 'Depth Drop Landing',
    muscle: 'power', secondary: ['legs', 'core'], equipment: 'cardio_eq', type: 'power', difficulty: '進階', pose: 'plyo_depth_drop',
    defaultSets: 3, defaultReps: 5, defaultWeight: 0, unit: '下',
    energySystem: '離心制動與肌腱剛性（休 2 分）', impactLevel: 'high',
    primaryMuscles: ['股四頭肌', '臀大肌', '阿基里斯腱與小腿'], secondaryMuscles: ['核心穩定肌', '膕繩肌'],
    tags: ['plyometric', 'cnsHeavy', 'legPower'], breathing: '踏出吸氣 · 落地穩停呼氣',
    guide: {
      setup: '站立於低至中高度箱子（30–45 公分）邊緣，雙手自然預備於胸前，核心鎖定。',
      concentric: '一腳向前平踏離箱「自然落下」（切勿往上跳起增加過高墜落高度），空中微抬腳尖準備著地。',
      eccentric: '雙腳同時輕落地面，瞬間屈髖屈膝吸收衝擊並「定格凍結 2 秒」於完美運動員微蹲姿，確認零晃動。'
    },
    mistakes: [
      '選太高箱子（超過 60 公分）導致落地深蹲到底：會失去急停制動張力並過載膝蓋。',
      '雙腳一前一後不同步著地：衝擊力集中單側關節，容易扭傷腳踝。',
      '落地後急著站起來沒有定格檢視：失去神經控制矯正的價值。',
      '跳箱高度選得太高導致落地時雙腳發出巨響且膝蓋內扣，安全高度應確保落地安靜無聲且可控。'
    ],
    concepts: { antagonist: ['bb_hip_thrust', 'db_rdl'], surrounding: ['bw_glute_bridge', 'bw_plank'], multiAngle: ['plyo_box_jump', 'plyo_broad_jump'] },
    stretches: ['st_soleus_bent_calf', 'st_standing_quad', 'st_wall_calf_gastroc']
  },
  {
    id: 'plyo_clap_pushup', name: '爆發推離伏地挺身', en: 'Plyometric Push-Up',
    muscle: 'power', secondary: ['chest', 'shoulders', 'arms'], equipment: 'bodyweight', type: 'power', difficulty: '進階', pose: 'plyo_pushup',
    defaultSets: 4, defaultReps: 5, defaultWeight: 0, unit: '下',
    energySystem: '上肢推擊爆發（休 2 分）', impactLevel: 'high',
    primaryMuscles: ['胸大肌', '肱三頭肌'], secondaryMuscles: ['前束三角肌', '核心與前鋸肌'],
    tags: ['plyometric', 'cnsHeavy', 'powerCompound', 'heavyPress', 'upperPower'], breathing: '下放吸氣 · 推離爆發呼氣',
    guide: {
      setup: '採標準伏地挺身平板姿，雙手略寬於肩、指尖微外展，全身從頭到腳跟呈剛性直線（初學可用高箱上斜降低衝擊）。',
      concentric: '有控制下放至胸口距地約一拳，隨即以最大速度用力推地，讓雙掌明確離開地面騰空（不強求拍手）。',
      eccentric: '落掌瞬間手肘微彎主動緩衝吸震並順暢銜接下放，切勿鎖死手肘硬接地面。'
    },
    mistakes: [
      '為了拍手而讓臀部塌腰或抬屁股代償：破壞上肢力量傳導並擠壓腰椎。',
      '速度變慢後還勉強硬撐做到力竭：爆發訓練一旦推離高度明顯下降就應結束該組。',
      '手腕垂直僵直硬撞地面：應以掌根與前掌彈性緩衝，手腕不適時可改用藥球胸前推拋。'
    ],
    concepts: { antagonist: ['cable_face_pull', 'band_pull_apart'], surrounding: ['bw_plank', 'db_rear_fly'], multiAngle: ['medball_chest_pass', 'medball_slam'] },
    stretches: ['st_door_chest', 'st_wrist_flexor', 'st_overhead_tricep']
  },
  {
    id: 'medball_slam', name: '藥球過頭砸地', en: 'Medicine Ball Overhead Slam',
    muscle: 'power', secondary: ['core', 'back', 'shoulders'], equipment: 'cardio_eq', type: 'power', difficulty: '入門', pose: 'medball_slam',
    defaultSets: 4, defaultReps: 8, defaultWeight: 6, unit: '下',
    energySystem: '全身無氧爆發（休 90 秒）', impactLevel: 'low',
    primaryMuscles: ['背闊肌', '腹直肌與核心'], secondaryMuscles: ['肩部三角肌', '臀腿髖伸肌群'],
    tags: ['powerCompound', 'coreFatigue', 'upperPower'], breathing: '高舉吸氣 · 砸球猛力呼氣',
    guide: {
      setup: '雙腳與肩同寬站立，雙手捧住無反彈軟式藥球（4–10kg）置於胸前，核心啟動。',
      concentric: '順暢將藥球高舉過頭頂並微踮腳尖伸展全身，隨即啟動核心捲腹與背闊肌下壓，同時屈髖下蹲將球狠狠砸向雙腳正前方地面。',
      eccentric: '保持背部平直屈髖蹲下撿球（勿圓背彎腰），迅速起身銜接下一次全力高舉下砸。'
    },
    mistakes: [
      '只用手臂甩球而身體直立不動：發力效率大減，應把核心與髖部折疊力量串聯進砸球。',
      '砸完圓背彎腰硬撿球：容易在疲勞時閃到下背，務必保持中立脊柱蹲下拾球。',
      '誤用高彈跳橡膠藥球砸向臉前：有反彈撞臉風險，務必確認使用沙袋型無彈藥球（Slam Ball）。'
    ],
    concepts: { antagonist: ['kb_swing', 'bw_glute_bridge'], surrounding: ['cable_face_pull', 'bw_dead_bug'], multiAngle: ['medball_rot_throw', 'medball_chest_pass'] },
    stretches: ['st_child_pose', 'st_cobra', 'st_cat_cow']
  },
  {
    id: 'medball_rot_throw', name: '藥球側向旋轉拋投', en: 'Rotational Med Ball Throw',
    muscle: 'power', secondary: ['core', 'legs', 'shoulders'], equipment: 'cardio_eq', type: 'power', difficulty: '中階', pose: 'medball_rot_throw',
    defaultSets: 4, defaultReps: 6, defaultWeight: 5, unit: '下',
    energySystem: '旋轉爆發力（左右各 6 下 · 休 90 秒）', impactLevel: 'low',
    primaryMuscles: ['腹內外斜肌', '臀部旋轉肌群'], secondaryMuscles: ['胸大肌', '肩部穩定肌'],
    tags: ['powerCompound', 'upperPower', 'unilateral'], breathing: '蓄力吸氣 · 轉體拋出呼氣',
    guide: {
      setup: '側身面向堅固實心牆面約 2 公尺站立，雙腳略寬於肩採微蹲運動員姿，雙手持藥球置於遠牆側髖旁。',
      concentric: '後腳掌蹬地轉髖發起力量，依序帶動骨盆、核心胸椎與雙臂，將藥球橫向全力拋撞牆面。',
      eccentric: '接住反彈藥球並順勢向後側髖部緩衝蓄力，避免純用腰椎硬扭，完成單側次數後換邊。'
    },
    mistakes: [
      '後腳跟死釘地面不動、全靠扭腰發力：極易造成腰椎剪力拉傷，後腳一定要配合轉髖旋轉。',
      '選球太重導致拋投動作變慢：旋轉爆發追求速度，3–6kg 遠比 12kg 慢推有效。',
      '手臂先甩出而髖部還沒轉：破壞下肢到上肢的動力鏈順序。'
    ],
    concepts: { antagonist: ['cable_pallof_press', 'bw_side_plank'], surrounding: ['bw_bird_dog', 'db_bulgarian_split'], multiAngle: ['medball_slam', 'medball_chest_pass'] },
    stretches: ['st_supine_twist', 'st_open_book', 'st_90_90_hip']
  },
  {
    id: 'medball_chest_pass', name: '藥球胸前推拋', en: 'Med Ball Chest Pass',
    muscle: 'power', secondary: ['chest', 'arms', 'shoulders'], equipment: 'cardio_eq', type: 'power', difficulty: '入門', pose: 'medball_rot_throw',
    defaultSets: 4, defaultReps: 8, defaultWeight: 5, unit: '下',
    energySystem: '上肢水平推爆發（休 90 秒）', impactLevel: 'low',
    primaryMuscles: ['胸大肌', '肱三頭肌'], secondaryMuscles: ['前束三角肌', '核心穩定肌'],
    tags: ['powerCompound', 'upperPower'], breathing: '收球吸氣 · 推拋呼氣',
    guide: {
      setup: '正面面向實心牆約 2 公尺，採前後微弓箭步或穩定運動員站姿，雙手捧藥球貼近胸口、手肘微收約 45°。',
      concentric: '核心收緊配合後腳微蹬，以最大速度將藥球自胸前直線向前推出撞牆，雙臂完整延伸。',
      eccentric: '張開雙手接回反彈球，順勢將球收至胸口吸震緩衝，立即銜接下一次全力推拋。'
    },
    mistakes: [
      '手肘過度高舉外展成 90° 推球：會增加肩前壓力並降低推擊力道。',
      '推球時身體過度後仰或聳肩：代表核心沒鎖定，力量從中段漏掉。',
      '距離牆壁太近來不及緩衝接球：建議至少保持 1.5–2 公尺安全距離。'
    ],
    concepts: { antagonist: ['cable_seated_row', 'band_pull_apart'], surrounding: ['cable_face_pull', 'bw_plank'], multiAngle: ['plyo_clap_pushup', 'medball_slam'] },
    stretches: ['st_door_chest', 'st_cross_shoulder', 'st_overhead_tricep']
  },
  {
    id: 'bb_power_clean', name: '槓鈴高翻', en: 'Barbell Power Clean',
    muscle: 'power', secondary: ['legs', 'back', 'shoulders'], equipment: 'barbell', type: 'power', difficulty: '進階', pose: 'power_clean',
    defaultSets: 5, defaultReps: 3, defaultWeight: 50, unit: '下',
    energySystem: 'ATP-PC 全身奧舉爆發（休 2.5–3 分）', impactLevel: 'medium',
    primaryMuscles: ['臀大肌', '膕繩肌', '股四頭肌', '上斜方肌'], secondaryMuscles: ['豎脊肌', '前臂與核心'],
    tags: ['powerCompound', 'cnsHeavy', 'spinalLoad', 'gripHeavy', 'heavyCompound', 'legPower'], breathing: '拉前深吸鎖核心 · 爆發翻接呼氣',
    guide: {
      setup: '雙腳與髖同寬站於槓前，採比肩略寬正握（建議鉤握），屈髖微蹲使肩膀略超槓面、背部完全繃直。',
      concentric: '第一段穩拉至過膝後，立即猛力伸髖伸膝聳肩（三關節爆發）讓槓貼身垂直上衝，迅速閃身翻肘將槓穩接於鎖骨前三角架位。',
      eccentric: '微蹲緩衝吸收接槓重量後完全站直，有控制將槓放回大腿前側再安全下放至地面，每下重新擺好架勢。'
    },
    mistakes: [
      '還沒伸髖就急著用手臂彎舉硬拉槓鈴：失去下肢爆發力且極易拉傷二頭肌腱。',
      '槓鈴離身體太遠向前盪出（撞大腿後飛出去）：應讓槓鈴垂直貼近身體直線上升。',
      '接槓時手肘朝下導致手腕硬撐重量：手肘必須迅速向前上方頂高，由三角肌前束承接。',
      '接槓時雙腳未果斷外移至接槓深蹲站距、手肘翻轉太慢，槓鈴容易砸在手腕或胸口。'
    ],
    concepts: { antagonist: ['bw_plank', 'cable_face_pull'], surrounding: ['bw_dead_bug', 'db_farmer_walk'], multiAngle: ['kb_snatch', 'db_hang_high_pull'] },
    stretches: ['st_wrist_flexor', 'st_hip_flexor_lunge', 'st_seated_hamstring']
  },
  {
    id: 'kb_snatch', name: '單臂壺鈴抓舉', en: 'Single-Arm Kettlebell Snatch',
    muscle: 'power', secondary: ['legs', 'back', 'shoulders'], equipment: 'kettlebell', type: 'power', difficulty: '進階', pose: 'kb_snatch',
    defaultSets: 4, defaultReps: 6, defaultWeight: 16, unit: '下',
    energySystem: '單邊爆發與心肺（左右各 6 下 · 休 2 分）', impactLevel: 'low',
    primaryMuscles: ['臀大肌', '膕繩肌', '肩部三角肌'], secondaryMuscles: ['核心抗旋肌群', '背闊肌', '前臂握力'],
    tags: ['powerCompound', 'cnsHeavy', 'gripHeavy', 'overheadPress', 'unilateral'], breathing: '擺盪吸氣 · 頂端鎖定銳利呼氣',
    guide: {
      setup: '雙腳略寬於肩站立，單手持壺鈴從雙腿間往後做髖鉸鏈擺盪蓄力，背部平直、對側手臂自然外展平衡。',
      concentric: '臀部爆發前推帶起壺鈴，待壺鈴上飄過胸高時手肘微拉貼近身體，順勢「手掌向前上方穿過把手」輕柔鎖定於過頭垂直線。',
      eccentric: '頂端穩停瞬間隨即翻腕引導壺鈴貼身向下落回雙腿間（切勿向前遠拋），順勢接下一次髖鉸鏈擺盪。'
    },
    mistakes: [
      '壺鈴翻過手腕時重重砸在前臂背面：表示手腕沒有提早放鬆穿把，應在胸高就主動「出拳穿過」把手。',
      '用深蹲上下蹲取代髖鉸鏈後推：應以臀部前後折疊為動力核心。',
      '過頭鎖定時肋骨外翻、下背過度反弓：頂端務必收緊腹肌與臀肌固定骨盆。',
      '頂端未及時「穿拳（Punch through）」導致壺鈴翻過手腕重重砸在手背上，需在胸前高點順勢將拳頭插向天花板。'
    ],
    concepts: { antagonist: ['bw_dead_bug', 'db_chest_supported_row'], surrounding: ['cable_face_pull', 'bw_side_plank'], multiAngle: ['kb_swing', 'db_hang_high_pull'] },
    stretches: ['st_seated_hamstring', 'st_child_pose', 'st_wrist_extensor']
  },
  {
    id: 'db_hang_high_pull', name: '啞鈴懸垂高拉', en: 'Dumbbell Hang High Pull',
    muscle: 'power', secondary: ['legs', 'back', 'shoulders'], equipment: 'dumbbell', type: 'power', difficulty: '中階', pose: 'hang_high_pull',
    defaultSets: 4, defaultReps: 5, defaultWeight: 16, unit: '下',
    energySystem: '三關節爆發入門（休 2 分）', impactLevel: 'low',
    primaryMuscles: ['臀大肌', '上斜方肌', '三角肌'], secondaryMuscles: ['股四頭肌', '膕繩肌', '前臂握力'],
    tags: ['powerCompound', 'cnsHeavy', 'gripHeavy', 'impingementRisk'], breathing: '屈髖吸氣 · 爆發高拉呼氣',
    guide: {
      setup: '雙手持啞鈴置於大腿前側，雙腳與髖同寬，膝微彎、臀部後推使啞鈴懸垂於膝蓋上方，脊柱保持中立。',
      concentric: '雙腳猛力蹬地、臀部爆發前頂同時聳肩，順著慣性由手肘向上高拉帶起啞鈴至胸口高度（手肘略高於手腕）。',
      eccentric: '不需在頂端久停，順暢控制啞鈴沿大腿前側滑回懸垂蓄力位，維持動作節奏連貫。'
    },
    mistakes: [
      '變成慢速手臂直立划船：重量動力應有 70% 來自下肢伸髖爆發，手臂只是順勢引導。',
      '拉起時身體過度後仰擠壓腰椎：核心與臀部應在頂端直線鎖定而非後折。',
      '啞鈴離身體太遠往前畫大圓：會大幅拉扯下背，應讓啞鈴貼近褲縫垂直上拉。'
    ],
    concepts: { antagonist: ['bw_plank', 'db_rear_fly'], surrounding: ['cable_face_pull', 'bw_glute_bridge'], multiAngle: ['bb_power_clean', 'kb_snatch'] },
    stretches: ['st_levator_scap', 'st_seated_hamstring', 'st_child_pose']
  },
  {
    id: 'sled_power_push', name: '雪橇推', en: 'Sled Power Push',
    muscle: 'power', secondary: ['legs', 'core'], equipment: 'cardio_eq', type: 'power', difficulty: '入門', pose: 'sled_push',
    defaultSets: 5, defaultReps: 15, defaultWeight: 40, unit: '秒',
    energySystem: '無離心衝擊衝刺爆發（休 2 分）', impactLevel: 'low',
    primaryMuscles: ['股四頭肌', '臀大肌', '小腿腓腸肌'], secondaryMuscles: ['核心抗伸展肌群', '肩帶穩定肌'],
    tags: ['powerCompound', 'legPower'], breathing: '強力短促節奏呼吸',
    guide: {
      setup: '雙手緊握雪橇高把或中把，手臂微彎或伸直鎖定肩胛，身體前傾約 45°，核心繃緊如傾斜平板。',
      concentric: '以強勁且快速的步伐用力向後蹬地推進（每步大腿高抬、腳掌中前足強力向後扒地），加速推動雪橇前進 15–25 公尺。',
      eccentric: '因雪橇阻力幾乎無離心煞車衝擊，抵達終點後緩慢收步減速，充分休息 90–120 秒再推下一趟。'
    },
    mistakes: [
      '臀部過高、身體幾乎水平折腰推：會讓下背承受剪力，身體應從頭到後腳跟成一條斜直線。',
      '只用小碎步墊腳尖走而沒完整伸髖蹬地：無法發揮臀腿水平推力。',
      '負重過重導致幾乎推不動卡在原地：爆發衝刺負重應能維持流暢加速步頻。'
    ],
    concepts: { antagonist: ['cardio_sled_drag', 'db_rdl'], surrounding: ['bw_plank', 'bw_glute_bridge'], multiAngle: ['plyo_broad_jump', 'cardio_zone2_run'] },
    stretches: ['st_wall_calf_gastroc', 'st_hip_flexor_lunge', 'st_standing_quad']
  },

  // ===================== CARDIO / CONDITIONING (14) =====================
  {
    id: 'cardio_zone2_run', name: '戶外跑步', en: 'Outdoor Running',
    muscle: 'cardio', secondary: ['legs'], equipment: 'bodyweight', type: 'cardio', mode: 'cardio', difficulty: '入門', pose: 'cardio_outdoor_run',
    defaultSets: 1, defaultReps: 30, defaultWeight: 0, defaultZone: 2, unit: '分',
    energySystem: 'Zone 2 基礎耐力與心輸出量', impactLevel: 'medium',
    fatigueMuscles: ['legs'],
    primaryMuscles: ['心肺有氧系統', '股四頭肌', '小腿肌群'], secondaryMuscles: ['臀中肌', '膕繩肌', '核心穩定肌'],
    tags: ['zone2', 'aerobic', 'runningImpact'], breathing: '均勻腹式呼吸（約 3 步吸 3 步吐）',
    guide: {
      setup: '跑步前先做 3 分鐘動態踝髖熱身，維持軀幹微前傾（由腳踝而非折腰）、雙肩下沉放鬆、步頻目標 170–180 步/分。',
      concentric: '以「可輕鬆交談但略微喘氣」的配速持續奔跑 25–45 分鐘，心率穩定維持在最大心率 60–70%（Zone 2）。',
      eccentric: '著地點落在身體重心正下方以減少煞車衝擊，結束前 3 分鐘轉為快走緩和心率。'
    },
    mistakes: [
      '一開始衝太快變成「垃圾區間（Zone 3）」：不夠慢無法累積高有氧量、又不夠快刺激最大攝氧量，還大幅拖慢重訓恢復。',
      '跨大步腳跟著地（Overstriding）：會對膝蓋與脛骨產生巨大反作用力，應改小步高步頻。',
      '在大重量練腿日當天上午先長跑：容易消耗肌糖原影響深蹲表現，建議錯開日或分早晚相隔 6 小時。'
    ],
    concepts: { antagonist: ['cardio_rowing_erg', 'cardio_swimming_free'], surrounding: ['plyo_lateral_bound', 'db_calf_raise'], multiAngle: ['cardio_treadmill_run', 'cardio_zone2_run'] },
    stretches: ['st_wall_calf_gastroc', 'st_standing_quad', 'st_pigeon']
  },
  {
    id: 'cardio_rowing_erg', name: '划船機', en: 'Rowing Machine',
    muscle: 'cardio', secondary: ['legs', 'back', 'core'], equipment: 'cardio_eq', type: 'cardio', mode: 'cardio', difficulty: '入門', pose: 'cardio_row',
    defaultSets: 1, defaultReps: 20, defaultWeight: 0, defaultZone: 3, unit: '分',
    energySystem: '85% 全身肌群低衝擊有氧／間歇', impactLevel: 'low',
    fatigueMuscles: ['legs', 'back'],
    primaryMuscles: ['心肺有氧系統', '股四頭肌', '背闊肌'], secondaryMuscles: ['膕繩肌', '核心', '肱二頭肌'],
    tags: ['cardioLowImpact', 'aerobic'], breathing: '蹬拉呼氣 · 回槳吸氣',
    guide: {
      setup: '風阻檔位設於 4–6（阻力係數約 115–130，切勿直接開 10），腳帶固定於前腳掌最寬處，雙手輕握把手、背部打直微前傾。',
      concentric: '嚴格遵守「60% 腿 → 20% 軀幹 → 20% 手」順序：先雙腿全力蹬直，接著身體微後仰至 11 點鐘，最後雙手平拉把手至肋骨下緣。',
      eccentric: '完全反向回槳：「先伸直手臂 → 軀幹前傾至 1 點鐘 → 最後才屈膝滑向前方」，避免把手撞到提早彎起的膝蓋。'
    },
    mistakes: [
      '風阻直接調到最高 10 檔：反而會讓動作變慢變笨重並大幅增加下背壓力，奧運選手平時多用 4–6 檔。',
      '手臂先發力拉、腿還沒蹬直：變成純練二頭與下背，浪費全身 85% 肌群的高效燃脂優勢。',
      '回槳時太早彎膝蓋導致把手繞過膝蓋上下起伏：應養成「手先過膝、再屈膝」的流暢直線軌跡。',
      '回漿時太早屈膝導致膝蓋頂到拉柄、手臂被迫繞過膝蓋，回程口訣必須是「先伸手→再前傾→最後屈膝」。'
    ],
    concepts: { antagonist: ['cardio_treadmill_run', 'cardio_spin_bike'], surrounding: ['bw_plank', 'cable_face_pull'], multiAngle: ['cardio_assault_bike', 'cardio_battle_ropes'] },
    stretches: ['st_child_pose', 'st_seated_hamstring', 'st_cat_cow']
  },
  {
    id: 'cardio_assault_bike', name: '風扇單車', en: 'Air / Assault Bike',
    muscle: 'cardio', secondary: ['legs', 'chest', 'back'], equipment: 'cardio_eq', type: 'cardio', mode: 'cardio', difficulty: '中階', pose: 'cardio_bike',
    defaultSets: 6, defaultReps: 1, defaultWeight: 0, defaultZone: 5, unit: '分',
    energySystem: '上下肢同步無氧 HIIT / Tabata', impactLevel: 'low',
    fatigueMuscles: ['legs', 'shoulders'],
    primaryMuscles: ['心肺爆發系統', '股四頭肌', '胸背推拉肌群'], secondaryMuscles: ['三角肌', '核心穩定肌'],
    tags: ['cardioLowImpact', 'hiit'], breathing: '強力節奏呼氣 · 間歇期深腹式回氣',
    guide: {
      setup: '將椅高調至腳踏至最低點時膝蓋保留微彎（約 15–20°），雙手握穩連動推拉手把，核心微收。',
      concentric: '風扇阻力會隨轉速指數放大：踩踏同時上下肢協調一推一拉手把，適合 20 秒全力 / 40 秒慢踩或 10 分鐘 EMOM 衝刺。',
      eccentric: '高強度衝刺段落後切勿馬上停腳，繼續低速輕踩 30–60 秒幫助下肢靜脈回流排酸。'
    },
    mistakes: [
      '椅高調太低導致膝蓋過度折疊發力：易引起髕骨前側不適。',
      '衝刺時雙肩聳高、上半身大幅左右搖晃：應穩定軀幹，讓胸背推拉與腿部踩踏形成高效合力。',
      '剛開始第一輪就用 100% 死力把乳酸爆滿：多輪間歇應控制在 85–90% 可持續配速。'
    ],
    concepts: { antagonist: ['cardio_treadmill_run', 'cardio_elliptical'], surrounding: ['bw_plank', 'bw_glute_bridge'], multiAngle: ['cardio_rowing_erg', 'cardio_battle_ropes'] },
    stretches: ['st_standing_quad', 'st_door_chest', 'st_hip_flexor_lunge']
  },
  {
    id: 'cardio_spin_bike', name: '室內飛輪', en: 'Indoor Cycling',
    muscle: 'cardio', secondary: ['legs'], equipment: 'cardio_eq', type: 'cardio', mode: 'cardio', difficulty: '入門', pose: 'spin_bike',
    defaultSets: 1, defaultReps: 35, defaultWeight: 0, defaultZone: 2, unit: '分',
    energySystem: 'Zone 2–3 零衝擊有氧耐力', impactLevel: 'low',
    fatigueMuscles: ['legs'],
    primaryMuscles: ['心肺有氧系統', '股四頭肌'], secondaryMuscles: ['臀大肌', '膕繩肌', '小腿肌群'],
    tags: ['cardioLowImpact', 'zone2', 'aerobic'], breathing: '均勻深長有氧呼吸',
    guide: {
      setup: '座椅高度對齊站立時的骨盆髂骨頂端，把手高度略高於或平齊坐墊，確保脊柱自然延伸且膝蓋在最低點微彎。',
      concentric: '保持穩定踏頻 75–90 RPM，調整適中阻力讓踩踏圓滑有張力（不空踩也不死踩），持續騎行 30–45 分鐘。',
      eccentric: '結束前調降阻力輕踩 3–5 分鐘降溫，並於下車後針對股四頭與髖屈肌進行伸展。'
    },
    mistakes: [
      '阻力開為零空轉猛踩：膝關節缺乏控制且無法有效拉高心輸出量。',
      '上身整個趴壓在手把上把重量壓在手腕：應由核心支撐軀幹，雙手輕扶手把即可。'
    ],
    concepts: { antagonist: ['cardio_rowing_erg', 'cardio_swimming_free'], surrounding: ['bw_glute_bridge', 'bw_dead_bug'], multiAngle: ['cardio_treadmill_run', 'cardio_elliptical'] },
    stretches: ['st_hip_flexor_lunge', 'st_standing_quad', 'st_figure4']
  },
  {
    id: 'cardio_stair_climber', name: '登階機', en: 'Stair Climber',
    muscle: 'cardio', secondary: ['legs'], equipment: 'cardio_eq', type: 'cardio', mode: 'cardio', difficulty: '中階', pose: 'cardio_stair',
    defaultSets: 1, defaultReps: 20, defaultWeight: 0, defaultZone: 3, unit: '分',
    energySystem: 'Zone 2–3 心肺與臀腿耐力', impactLevel: 'low',
    fatigueMuscles: ['legs'],
    primaryMuscles: ['心肺系統', '臀大肌', '股四頭肌'], secondaryMuscles: ['小腿肌群', '核心穩定肌'],
    tags: ['cardioLowImpact', 'aerobic', 'unilateral'], breathing: '穩步規律呼吸',
    guide: {
      setup: '選擇能保持抬頭挺胸的階梯速度（初學 4–6 檔），雙手僅「指尖輕觸扶手維持平衡」，切勿把手臂撐在面板上。',
      concentric: '全腳掌完整踩上每一個階梯，以腳跟與中足發力向上蹬起（啟動臀大肌），保持核心收緊不駝背。',
      eccentric: '維持穩定節奏避免急促跺步，結束前降速慢走 2 分鐘緩和下肢充血。'
    },
    mistakes: [
      '雙肘死趴在機器扶手上承擔一半體重：大幅降低熱量與臀腿訓練效益，寧可調慢 2 檔並保持挺胸。',
      '只用腳尖踮腳登階：會讓小腿快速抽筋痠痛，臀肌幾乎無感。',
      '登階時骨盆過度左右傾斜晃動：需刻意收緊核心與臀中肌穩定骨盆。'
    ],
    concepts: { antagonist: ['cardio_rowing_erg', 'cardio_battle_ropes'], surrounding: ['bw_glute_bridge', 'bw_side_plank'], multiAngle: ['cardio_treadmill_run', 'cardio_spin_bike'] },
    stretches: ['st_hip_flexor_lunge', 'st_wall_calf_gastroc', 'st_pigeon']
  },
  {
    id: 'cardio_elliptical', name: '滑步機', en: 'Elliptical',
    muscle: 'cardio', secondary: ['legs', 'arms'], equipment: 'cardio_eq', type: 'cardio', mode: 'cardio', difficulty: '入門', pose: 'cardio_elliptical',
    defaultSets: 1, defaultReps: 30, defaultWeight: 0, defaultZone: 2, unit: '分',
    energySystem: 'Zone 2 關節零衝擊全身恢復有氧', impactLevel: 'low',
    fatigueMuscles: ['legs'],
    primaryMuscles: ['心肺有氧系統', '股四頭肌', '臀大肌'], secondaryMuscles: ['背闊肌', '胸肌', '小腿'],
    tags: ['cardioLowImpact', 'zone2', 'aerobic'], breathing: '平穩順暢鼻吸口吐',
    guide: {
      setup: '雙腳全掌穩踏踏板、雙手握住活動推拉桿，調整適中阻力避免雙腳被慣性甩動，保持抬頭挺胸。',
      concentric: '上下肢主動推拉配合，感受全腳掌踩踏帶動圓滑橢圓軌跡，非常適合重訓腿日後隔天的主動恢復（Zone 1–2）。',
      eccentric: '最後 3 分鐘調低阻力慢速滑行冷卻，確認踏板完全停穩後再下車。'
    },
    mistakes: [
      '阻力調太輕靠機器慣性空轉：心率拉不上來且容易讓膝蓋過度超伸。',
      '踮著腳尖滑行：會使前腳掌發麻與小腿緊繃，應盡量讓腳跟保持接觸踏板。'
    ],
    concepts: { antagonist: ['cardio_rowing_erg', 'cardio_swimming_free'], surrounding: ['bw_plank', 'bw_bird_dog'], multiAngle: ['cardio_treadmill_run', 'cardio_spin_bike'] },
    stretches: ['st_standing_quad', 'st_hip_flexor_lunge', 'st_wall_calf_gastroc']
  },
  {
    id: 'cardio_jump_rope', name: '跳繩', en: 'Jump Rope Conditioning',
    muscle: 'cardio', secondary: ['legs', 'shoulders'], equipment: 'cardio_eq', type: 'cardio', mode: 'cardio', difficulty: '中階', pose: 'cardio_jump_rope',
    defaultSets: 5, defaultReps: 2, defaultWeight: 0, defaultZone: 4, unit: '分',
    energySystem: '協調性、踝剛性與高效率燃脂', impactLevel: 'high',
    fatigueMuscles: ['legs'],
    primaryMuscles: ['心肺系統', '小腿腓腸肌與比目魚肌'], secondaryMuscles: ['前臂與手腕', '核心與肩穩定肌'],
    tags: ['hiit', 'plyometric', 'runningImpact'], breathing: '短促輕快鼻吸口吐',
    guide: {
      setup: '單腳踩繩中段，兩端握把高度達腋下左右即為標準長度；雙肘貼近肋骨兩側，前臂微向外展。',
      concentric: '純以「手腕畫小圓」轉動跳繩，雙腳前腳掌輕盈離地僅 2–4 公分（切勿跳太高或大幅後勾小腿），維持彈性節奏。',
      eccentric: '前足輕觸地面瞬間微屈膝吸震並反彈，初學建議採 1 分鐘跳 / 30 秒休累積總時間。'
    },
    mistakes: [
      '整個手臂大風車揮動甩繩：會快速累垮肩膀且讓繩弧高度不穩容易絆腳。',
      '起跳過高並用腳跟重重落地：對脛骨與膝蓋衝擊極大，應追求「低、輕、靜」的彈性小跳。',
      '在無緩震的堅硬水泥地上長時間硬跳：建議選擇橡膠墊或木質地板保護腳踝與脛骨。'
    ],
    concepts: { antagonist: ['cardio_rowing_erg', 'cardio_battle_ropes'], surrounding: ['bw_plank', 'db_calf_raise'], multiAngle: ['cardio_burpee', 'cardio_shadow_box'] },
    stretches: ['st_wall_calf_gastroc', 'st_soleus_bent_calf', 'st_wrist_flexor']
  },
  {
    id: 'cardio_battle_ropes', name: '戰繩', en: 'Battle Ropes',
    muscle: 'cardio', secondary: ['shoulders', 'core', 'back'], equipment: 'cardio_eq', type: 'cardio', mode: 'cardio', difficulty: '中階', pose: 'cardio_battle_rope',
    defaultSets: 6, defaultReps: 1, defaultWeight: 0, defaultZone: 4, unit: '分',
    energySystem: '上肢無氧糖解 HIIT（30 秒全力 / 30 秒休）', impactLevel: 'low',
    fatigueMuscles: ['shoulders', 'core'],
    primaryMuscles: ['心肺無氧系統', '三角肌', '核心抗旋肌群'], secondaryMuscles: ['前臂握力', '背闊肌', '股四頭肌等長支撐'],
    tags: ['cardioLowImpact', 'hiit', 'gripHeavy'], breathing: '隨波浪節奏強力短呼氣（勿憋氣）',
    guide: {
      setup: '雙腳略寬於肩採穩定四分之一深蹲運動員姿，核心收緊、肩胛下壓，雙手自然握住戰繩末端並留些許鬆弛弧度。',
      concentric: '以雙肩與核心帶動雙臂快速交替上下抽動，目標讓連續均勻的波浪一路傳導至遠端錨點。',
      eccentric: '每組全力維持 20–30 秒後放下戰繩調整呼吸 30–45 秒，全程保持下肢穩固不隨繩子晃動。'
    },
    mistakes: [
      '站得直挺挺且身體大幅前後晃動：失去核心穩定訓練並容易讓腰椎代償痠痛。',
      '把戰繩拉得死緊毫無餘量：無法產生流暢波浪，應往前跨半步讓繩子自然呈微弧垂地。',
      '全力甩繩時全程憋氣：會使血壓飆升且 15 秒就力竭，務必保持有節奏呼氣。'
    ],
    concepts: { antagonist: ['cardio_treadmill_run', 'cardio_spin_bike'], surrounding: ['cable_face_pull', 'bw_glute_bridge'], multiAngle: ['cardio_assault_bike', 'cardio_rowing_erg'] },
    stretches: ['st_cross_shoulder', 'st_wrist_flexor', 'st_child_pose']
  },
  {
    id: 'cardio_burpee', name: '波比跳', en: 'Burpee Conditioning',
    muscle: 'cardio', secondary: ['legs', 'chest', 'core'], equipment: 'bodyweight', type: 'cardio', mode: 'cardio', difficulty: '中階', pose: 'cardio_burpee',
    defaultSets: 5, defaultReps: 1, defaultWeight: 0, defaultZone: 5, unit: '分',
    energySystem: '零器材全身極限 HIIT / Tabata', impactLevel: 'high',
    fatigueMuscles: ['legs', 'chest', 'core'],
    primaryMuscles: ['心肺爆發系統', '股四頭肌', '胸大肌與核心'], secondaryMuscles: ['三角肌', '肱三頭肌', '小腿'],
    tags: ['hiit', 'plyometric', 'coreFatigue'], breathing: '下蹲吸氣 · 躍起呼氣',
    guide: {
      setup: '雙腳與肩同寬站立於防滑墊上，核心收緊預備。',
      concentric: '快速屈髖下蹲雙掌撐地 → 雙腳向後跳成穩定平板（不可塌腰）→ 依能力加做或省略伏地挺身 → 雙腳收跳回雙手外側並垂直輕躍起。',
      eccentric: '落地屈膝緩衝即刻銜接下一輪，若體能下降或膝蓋敏感可改用「單腳依序後退步（無跳躍波比）」保持安全與節奏。'
    },
    mistakes: [
      '雙腳後跳成平板時腰部嚴重下塌折腰：是波比跳最常見的下背傷害主因，後跳瞬間務必夾臀鎖腹。',
      '收腿時腳掌沒踩平而膝蓋頂過腳尖過多：收腿時雙腳應略寬於手掌外緣全掌著地。',
      '追求極速而全程姿勢鬆散：維持穩定每分鐘 10–15 下標準動作比 25 下塌腰更安全有效。'
    ],
    concepts: { antagonist: ['cardio_treadmill_run', 'cardio_elliptical'], surrounding: ['bw_plank', 'bw_dead_bug'], multiAngle: ['cardio_jump_rope', 'cardio_shadow_box'] },
    stretches: ['st_cobra', 'st_standing_quad', 'st_door_chest']
  },
  {
    id: 'cardio_shadow_box', name: '空擊拳擊', en: 'Shadow Boxing',
    muscle: 'cardio', secondary: ['shoulders', 'core', 'legs'], equipment: 'bodyweight', type: 'cardio', mode: 'cardio', difficulty: '入門', pose: 'cardio_shadow_box',
    defaultSets: 5, defaultReps: 3, defaultWeight: 0, defaultZone: 4, unit: '分',
    energySystem: '高敏捷上肢旋轉心肺（3 分鐘 × 5 回合）', impactLevel: 'low',
    fatigueMuscles: ['shoulders', 'core'],
    primaryMuscles: ['心肺協調系統', '三角肌', '核心旋轉肌群'], secondaryMuscles: ['肱三頭肌', '小腿步法肌群'],
    tags: ['cardioLowImpact', 'hiit'], breathing: '每次出拳短促銳利呼氣',
    guide: {
      setup: '採前後微錯位拳擊站姿，雙拳護於下巴兩側、下巴微收、重心落於前腳掌保持輕盈彈性。',
      concentric: '以 2–3 分鐘為一回合組合刺拳、直拳、勾拳與閃躲移動，出拳力量由腳掌轉髖帶動，而非單靠手臂前推。',
      eccentric: '每次出拳瞬間保留手肘微彎切勿過度超伸鎖死，迅速收拳回下巴防護，回合間休 60 秒。'
    },
    mistakes: [
      '空擊用力過猛把肘關節完全甩直鎖死：沒有沙包吸收反作用力，極易拉傷肘關節後方肌腱。',
      '出拳時雙手垂在腰部不回防且身體僵硬不動：失去核心與步法協調訓練。',
      '雙肩緊繃聳起出拳：2 分鐘內肩頸就會僵硬痠痛，應放鬆肩帶、在擊出末端瞬間發力。'
    ],
    concepts: { antagonist: ['cardio_treadmill_run', 'cardio_spin_bike'], surrounding: ['cable_face_pull', 'bw_side_plank'], multiAngle: ['cardio_battle_ropes', 'cardio_jump_rope'] },
    stretches: ['st_cross_shoulder', 'st_open_book', 'st_wall_calf_gastroc']
  },
  {
    id: 'cardio_sled_drag', name: '倒退雪橇', en: 'Backward Sled Drag',
    muscle: 'cardio', secondary: ['legs'], equipment: 'cardio_eq', type: 'cardio', mode: 'cardio', difficulty: '入門', pose: 'sled_drag',
    defaultSets: 5, defaultReps: 2, defaultWeight: 30, defaultZone: 3, unit: '分',
    energySystem: '護膝股四頭耐力與低衝擊代謝體能', impactLevel: 'low',
    fatigueMuscles: ['legs'],
    primaryMuscles: ['股四頭肌內側頭 (VMO)', '心肺代謝系統'], secondaryMuscles: ['脛前肌', '核心穩定肌'],
    tags: ['cardioLowImpact', 'aerobic'], breathing: '深沉均勻節奏呼吸',
    guide: {
      setup: '面對雪橇，雙手緊握拖繩或綁腰帶向後微傾，手臂伸直拉緊繩索，核心收緊。',
      concentric: '以「腳尖先著地、滾動至腳跟並完全伸直膝蓋」的步伐穩定倒退拖行，持續感受到股四頭肌極佳充血但膝蓋零刺痛。',
      eccentric: '因幾乎無離心損傷，常作為膝蓋強化復健與重訓後的低干擾下肢代謝收尾，每趟 1–2 分鐘。'
    },
    mistakes: [
      '倒退時膝蓋一直彎著沒完全伸直：無法充分啟動股四頭肌內側頭（VMO）護膝效益。',
      '用雙手猛拉繩索彎舉取代腿部倒走：手臂只需保持固定張力，動力全由雙腿向後拉動。',
      '負重過重導致每步只挪動幾公分且腰部後折：應選能維持穩定連貫步伐的中等負重。'
    ],
    concepts: { antagonist: ['db_rdl', 'machine_leg_curl'], surrounding: ['bw_glute_bridge', 'bw_plank'], multiAngle: ['sled_power_push', 'cardio_treadmill_run'] },
    stretches: ['st_standing_quad', 'st_hip_flexor_lunge', 'st_soleus_bent_calf']
  },
  {
    id: 'cardio_swimming_free', name: '自由式游泳', en: 'Freestyle Swimming',
    muscle: 'cardio', secondary: ['back', 'shoulders', 'core'], equipment: 'bodyweight', type: 'cardio', mode: 'cardio', difficulty: '中階', pose: 'cardio_swim',
    defaultSets: 1, defaultReps: 30, defaultWeight: 0, defaultZone: 2, unit: '分',
    energySystem: '零關節衝擊全身心肺與恢復有氧', impactLevel: 'low',
    fatigueMuscles: ['back', 'shoulders'],
    primaryMuscles: ['心肺有氧系統', '背闊肌', '肩部旋轉肌群'], secondaryMuscles: ['核心抗旋肌群', '股四頭肌與臀部'],
    tags: ['cardioLowImpact', 'zone2', 'aerobic'], breathing: '水中緩慢呼氣 · 轉頭側吸氣',
    guide: {
      setup: '保持身體呈水平流線型浮於水面，視線看池底而非正前方，核心微收維持臀部不下沉。',
      concentric: '手臂前伸入水後採「高肘抱水」由背闊肌向後推水至大腿旁，同時配合髖部帶動的輕快小幅打水。',
      eccentric: '推水結束後自然轉體提肘移臂入水，利用雙側換氣維持肩關節平衡，連續游動 20–40 分鐘。'
    },
    mistakes: [
      '抬頭直視前方游泳：會讓下半身嚴重下沉增加阻力並壓迫頸椎。',
      '手臂入水時越過身體中線交叉劃水：易造成肩峰夾擠與身體左右蛇行。',
      '只在大腿膝蓋彎曲硬踢水：正確打水應由髖部發動、膝蓋僅微彎如鞭狀輕拍。'
    ],
    concepts: { antagonist: ['cardio_treadmill_run', 'cardio_spin_bike'], surrounding: ['cable_face_pull', 'band_pull_apart'], multiAngle: ['cardio_rowing_erg', 'cardio_elliptical'] },
    stretches: ['st_door_chest', 'st_child_pose', 'st_open_book']
  }
];


// =========================================================================
// FITLOGIC PRO 8.5 EVERYDAY / AMATEUR / ADVANCED AMATEUR EXPANSION (24 EXERCISES)
//  - 8 Everyday & Conditioning Cardio Staples (Treadmill Flat Run, Brisk Walk,
//    Hiking, Jumping Jacks, High Knees, Outdoor Bike, Breaststroke, Shuttle Run)
//  - 16 Everyday, Gym Amateur & Advanced Amateur Strength/Core Staples
// Total Base Library: 146 + 24 = 170 Complete Biomechanical Exercises
// =========================================================================
const EXERCISES_PART4_EVERYDAY = [
  // ===================== EVERYDAY & CONDITIONING CARDIO (+8 -> 22) =====================
  {
    id: 'cardio_treadmill_run', name: '跑步機', en: 'Treadmill',
    muscle: 'cardio', secondary: ['legs'], equipment: 'cardio_eq', type: 'cardio', mode: 'cardio', difficulty: '入門', pose: 'cardio_run',
    defaultSets: 1, defaultReps: 30, defaultWeight: 0, defaultZone: 2, unit: '分',
    energySystem: '日常有氧慢跑 · 穩定配速心肺', impactLevel: 'medium',
    fatigueMuscles: ['legs'],
    primaryMuscles: ['心肺有氧系統', '股四頭肌', '小腿肌群'], secondaryMuscles: ['臀大肌', '膕繩肌', '核心穩定肌'],
    tags: ['zone2', 'aerobic', 'runningImpact'], breathing: '均勻規律呼吸（約 3 步吸 3 步吐）',
    guide: {
      setup: '將跑步機坡度設為 1%（模擬戶外空氣阻力並減輕平跑膝蓋壓力），速度由 6.0–8.5 km/h 輕鬆配速起步，保持目視前方不低頭看面板。',
      concentric: '維持每分鐘 170 步左右的輕快小步頻，中前足或全腳掌自然落地於重心正下方，雙臂彎曲 90 度前後輕鬆擺動。',
      eccentric: '跑完前 3–5 分鐘逐步降至 4.5 km/h 慢走降溫，切勿於高速跑帶上直接雙腳跨停。'
    },
    mistakes: [
      '跑步機坡度長期設 0% 且步幅過大跨步煞車：容易造成前膝與脛骨壓力上升。',
      '一邊跑步一邊低頭滑手機或雙手扶住握把：破壞自然步態與骨盆穩定，容易引起肩頸僵硬。',
      '跑完立刻按緊急停止站著不動：下肢靜脈血液驟降易頭暈，務必保留 3 分鐘慢走冷卻。'
    ],
    concepts: { antagonist: ['cardio_rowing_erg', 'cardio_spin_bike'], surrounding: ['bw_wall_sit', 'db_calf_raise'], multiAngle: ['cardio_zone2_run', 'cardio_treadmill_run'] },
    stretches: ['st_wall_calf_gastroc', 'st_standing_quad', 'st_hip_flexor_lunge']
  },
  {
    id: 'cardio_hiking', name: '行山健行', en: 'Hiking',
    muscle: 'cardio', secondary: ['legs', 'core'], equipment: 'bodyweight', type: 'cardio', mode: 'cardio', difficulty: '入門', pose: 'cardio_hiking',
    defaultSets: 1, defaultReps: 45, defaultWeight: 0, defaultZone: 2, unit: '分',
    energySystem: 'Zone 2–3 戶外長程心肺與臀腿耐力', impactLevel: 'low',
    fatigueMuscles: ['legs'],
    primaryMuscles: ['心肺有氧系統', '臀大肌', '股四頭肌'], secondaryMuscles: ['小腿肌群', '足踝穩定肌', '核心'],
    tags: ['cardioLowImpact', 'zone2', 'aerobic'], breathing: '隨上坡步頻深沉規律呼吸',
    guide: {
      setup: '選擇防滑抓地鞋款並適當補充水分，上坡時重心微微前傾、縮短步幅以全腳掌踩實路面，善用臀部推蹬減少膝蓋負擔。',
      concentric: '上坡段穩定推進將心率維持於 Zone 2–3 區間；若有攜帶登山杖可分擔約 20% 膝關節壓力。',
      eccentric: '下坡段為股四頭肌離心負荷高峰，務必保持微屈膝、小步輕踩，避免直膝硬煞車傷膝。'
    },
    mistakes: [
      '下坡衝太快且膝蓋打直鎖死踩地：下山對膝蓋衝擊可達體重 3–4 倍，極易引發跑者膝。',
      '上坡一步跨兩階硬扯膝蓋：會讓大腿前側提早抽筋力竭，應採小碎步穩步攀升。',
      '長程行山忽略電解質與水分補給：高溫下極易導致小腿抽筋與疲勞。'
    ],
    concepts: { antagonist: ['cardio_rowing_erg', 'cardio_swimming_free'], surrounding: ['db_step_up', 'bw_wall_sit'], multiAngle: ['cardio_zone2_run', 'cardio_stair_climber'] },
    stretches: ['st_standing_quad', 'st_wall_calf_gastroc', 'st_pigeon']
  },
  {
    id: 'cardio_jumping_jacks', name: '開合跳', en: 'Jumping Jacks',
    muscle: 'cardio', secondary: ['legs', 'shoulders'], equipment: 'bodyweight', type: 'cardio', mode: 'cardio', difficulty: '入門', pose: 'cardio_jumping_jacks',
    defaultSets: 4, defaultReps: 2, defaultWeight: 0, defaultZone: 3, unit: '分',
    energySystem: '居家零器材全身燃脂與動態暖身', impactLevel: 'medium',
    fatigueMuscles: ['legs', 'shoulders'],
    primaryMuscles: ['心肺代謝系統', '小腿肌群', '三角肌'], secondaryMuscles: ['大腿內收與外展肌', '核心穩定肌'],
    tags: ['aerobic', 'runningImpact'], breathing: '跳開吸氣／或每兩次跳動規律呼氣（勿憋氣）',
    guide: {
      setup: '雙腳併攏站立、雙手自然置於身體兩側，核心微收、膝蓋保持微彎彈性。',
      concentric: '前腳掌輕盈彈跳，雙腳向外打開略寬於肩，同時雙臂由身體兩側流暢畫弧舉過頭頂輕碰或接近平行。',
      eccentric: '順勢跳回併攏起始姿，落地保持腳踝與膝蓋微彎柔和吸震；若膝蓋不適可改做「單腳輪流側點（無跳躍開合跳）」。'
    },
    mistakes: [
      '雙腳僵硬直膝重重跺地：對膝蓋與足底筋膜衝擊過大，應全程以前腳掌輕彈落地。',
      '落地時雙膝向內塌陷（膝外翻）：需刻意將膝蓋對準第二腳趾方向。'
    ],
    concepts: { antagonist: ['cardio_shadow_box', 'cardio_rowing_erg'], surrounding: ['bw_plank', 'bw_air_squat'], multiAngle: ['cardio_high_knees', 'cardio_jump_rope'] },
    stretches: ['st_wall_calf_gastroc', 'st_cross_shoulder', 'st_standing_quad']
  },
  {
    id: 'cardio_high_knees', name: '高抬腿', en: 'High Knees',
    muscle: 'cardio', secondary: ['legs', 'core'], equipment: 'bodyweight', type: 'cardio', mode: 'cardio', difficulty: '中階', pose: 'cardio_high_knees',
    defaultSets: 5, defaultReps: 1, defaultWeight: 0, defaultZone: 4, unit: '分',
    energySystem: '居家高效率 HIIT / Tabata 心肺與髖屈肌衝刺', impactLevel: 'high',
    fatigueMuscles: ['legs', 'core'],
    primaryMuscles: ['心肺無氧系統', '髂腰肌與髖屈肌', '核心肌群'], secondaryMuscles: ['股四頭肌', '小腿肌群'],
    tags: ['hiit', 'plyometric', 'runningImpact'], breathing: '短促有節奏口呼氣',
    guide: {
      setup: '雙腳與髖同寬站立、軀幹保持直立微前傾，雙手置於腰際或自然呈跑步擺臂姿勢。',
      concentric: '前腳掌快速彈性蹬地，輪流將左右膝蓋主動抬高至與髖同高（大腿平行地面），對側手臂同步有力擺動，每組衝刺 30–45 秒。',
      eccentric: '落地輕巧安靜並瞬間反彈銜接下一腳，組間休息 20–30 秒。'
    },
    mistakes: [
      '為了把膝蓋抬高而整個人向後仰躺：失去核心控制並增加下背壓力，應保持軀幹挺直。',
      '全腳掌重踩地板發出巨大聲響：改用前腳掌彈性著地可大幅提升步頻並保護關節。',
      '雙手僵直不動只靠腿抬：積極配合擺臂能顯著提高心率與協調效率。'
    ],
    concepts: { antagonist: ['cardio_battle_ropes', 'cardio_shadow_box'], surrounding: ['bw_plank', 'bw_dead_bug'], multiAngle: ['cardio_jumping_jacks', 'cardio_burpee'] },
    stretches: ['st_hip_flexor_lunge', 'st_wall_calf_gastroc', 'st_standing_quad']
  },
  {
    id: 'cardio_outdoor_bike', name: '戶外單車', en: 'Outdoor Cycling',
    muscle: 'cardio', secondary: ['legs'], equipment: 'cardio_eq', type: 'cardio', mode: 'cardio', difficulty: '入門', pose: 'cardio_outdoor_bike',
    defaultSets: 1, defaultReps: 45, defaultWeight: 0, defaultZone: 2, unit: '分',
    energySystem: 'Zone 2 戶外長距離耐力與低衝擊有氧', impactLevel: 'low',
    fatigueMuscles: ['legs'],
    primaryMuscles: ['心肺有氧系統', '股四頭肌', '臀大肌'], secondaryMuscles: ['膕繩肌', '小腿肌群', '核心穩定肌'],
    tags: ['cardioLowImpact', 'zone2', 'aerobic'], breathing: '穩定深沉規律呼吸',
    guide: {
      setup: '配戴安全帽並將坐墊調至腳踏最低點時膝蓋微彎約 25–30 度；雙手輕握把手、手肘微彎吸收路面震動，肩膀自然放鬆。',
      concentric: '保持穩定高迴轉速（75–90 RPM），透過適當變速檔位讓平路與緩坡皆維持在順暢的 Zone 2–3 心率區間。',
      eccentric: '每 20 分鐘適時補水並微調握姿舒緩手腕壓力，結束前 5 分鐘切輕齒比輕鬆踩踏緩和。'
    },
    mistakes: [
      '坐墊調太低且重踩高齒比慢速硬撐：大幅增加膝蓋髕骨壓力，應調輕檔位拉高轉速。',
      '雙肘鎖死把全身重量死壓在車把上：容易造成手掌發麻與肩頸痠痛，應由核心分擔上半身支撐。',
      '騎行後完全不伸展髖屈肌與大腿前側：長時間屈髖易造成下背緊繃。'
    ],
    concepts: { antagonist: ['cardio_rowing_erg', 'cardio_swimming_free'], surrounding: ['bw_glute_bridge', 'bw_bird_dog'], multiAngle: ['cardio_spin_bike', 'cardio_elliptical'] },
    stretches: ['st_hip_flexor_lunge', 'st_standing_quad', 'st_seated_hamstring']
  },
  {
    id: 'cardio_swimming_breast', name: '蛙式游泳', en: 'Breaststroke Swimming',
    muscle: 'cardio', secondary: ['legs', 'chest', 'back'], equipment: 'bodyweight', type: 'cardio', mode: 'cardio', difficulty: '入門', pose: 'cardio_breaststroke',
    defaultSets: 1, defaultReps: 30, defaultWeight: 0, defaultZone: 2, unit: '分',
    energySystem: '零關節衝擊入門全身有氧與恢復', impactLevel: 'low',
    fatigueMuscles: ['legs', 'chest'],
    primaryMuscles: ['心肺有氧系統', '大腿內收肌與股四頭肌', '胸大肌與背闊肌'], secondaryMuscles: ['三角肌', '核心穩定肌'],
    tags: ['cardioLowImpact', 'zone2', 'aerobic'], breathing: '水下呼氣 · 抱水抬頭吸氣',
    guide: {
      setup: '身體呈流線型平浮於水面，雙臂前伸併攏、雙腿伸直，全程保持放鬆流暢節奏（划手 → 抬頭吸氣 → 伸臂收腿 → 蹬夾滑行）。',
      concentric: '雙手向外向後輕柔抱水帶起上半身吸氣，緊接著雙腳外翻勾腳掌向外向後畫弧蹬夾水，並充分享受 1–2 秒身體伸直滑行。',
      eccentric: '避免急促連續無滑行踢水，維持 20–40 分鐘平穩 Zone 2 有氧。'
    },
    mistakes: [
      '全程把頭抬在水面上游「抬頭蛙」：會讓頸椎過度後仰緊繃且下半身嚴重下沉，大幅增加阻力與腰痛風險。',
      '划手與蹬腿同時一起做：互相抵消推進力，正確節奏為「先划手、後蹬腿、再滑行」。',
      '雙膝已有內側不適時過度猛力外翻夾水：蛙泳蹬夾對膝內側副韌帶有扭轉張力，不適時可改游自由式。'
    ],
    concepts: { antagonist: ['cardio_treadmill_run', 'cardio_spin_bike'], surrounding: ['bw_plank', 'cable_face_pull'], multiAngle: ['cardio_swimming_free', 'cardio_elliptical'] },
    stretches: ['st_door_chest', 'st_butterfly', 'st_child_pose']
  },
  {
    id: 'cardio_shuttle_run', name: '折返跑', en: 'Shuttle Run',
    muscle: 'cardio', secondary: ['legs', 'core'], equipment: 'bodyweight', type: 'cardio', mode: 'cardio', difficulty: '中階', pose: 'shuttle_run',
    defaultSets: 6, defaultReps: 1, defaultWeight: 0, defaultZone: 5, unit: '分',
    energySystem: '球類／混合體能加速減速與變向爆發心肺', impactLevel: 'high',
    fatigueMuscles: ['legs', 'core'],
    primaryMuscles: ['心肺無氧系統', '臀肌與股四頭肌', '小腿與足踝穩定肌'], secondaryMuscles: ['膕繩肌', '核心抗旋肌群'],
    tags: ['hiit', 'plyometric', 'runningImpact', 'cnsHeavy'], breathing: '加速短促強力呼氣 · 轉向瞬間微收核心',
    guide: {
      setup: '於平坦防滑場地擺放相距 10–20 公尺的兩個標記點（如 5-10-5 或 20 公尺折返），先完成 5 分鐘動態暖身與腳踝激活。',
      concentric: '以低重心運動員姿啟動全力加速衝刺至對側標記，抵達前最後 2–3 步主動降低重心碎步減速、外側腳切地轉向再爆發加速折返。',
      eccentric: '每趟高強度折返約 20–40 秒，組間完整步行恢復 60–90 秒以維持高動作敏捷品質。'
    },
    mistakes: [
      '未減速高重心急停硬轉膝蓋：對前十字韌帶（ACL）與腳踝風險極高，變向時務必先壓低臀部重心。',
      '穿厚底慢跑鞋或底紋磨平的鞋子急停折返：鞋底過厚易側翻扭傷腳踝，建議改穿穩定訓練鞋或球鞋。',
      '大重量腿日之後馬上排折返衝刺：下肢疲勞會讓減速控制崩潰，建議獨立日或重訓前輕量暖身執行。'
    ],
    concepts: { antagonist: ['cardio_rowing_erg', 'cardio_battle_ropes'], surrounding: ['plyo_lateral_bound', 'bw_side_plank'], multiAngle: ['cardio_zone2_run', 'plyo_broad_jump'] },
    stretches: ['st_wall_calf_gastroc', 'st_pigeon', 'st_seated_hamstring']
  },

  // ===================== EVERYDAY, AMATEUR & ADVANCED STRENGTH / CORE (+16 -> 136) =====================
  {
    id: 'bw_knee_pushup', name: '跪姿伏地挺身', en: 'Knee Push-Up',
    muscle: 'chest', secondary: ['shoulders', 'arms', 'core'], equipment: 'bodyweight', type: 'compound', difficulty: '入門', pose: 'bw_knee_pushup',
    defaultSets: 3, defaultReps: 12, defaultWeight: 0, unit: '下',
    fatigueMuscles: ['chest', 'shoulders', 'arms'],
    primaryMuscles: ['胸大肌', '肱三頭肌'], secondaryMuscles: ['三角肌前束', '核心肌群'],
    tags: ['push', 'chestCompound', 'anteriorDelt', 'horizontalPush'], breathing: '下放吸氣 · 推起呼氣',
    guide: {
      setup: '雙膝跪於軟墊上（可微交叉雙腳離地或腳尖輕點），雙掌撐地略寬於肩，從頭頂、肩膀、臀部到膝蓋保持一條直線，切勿翹屁股。',
      concentric: '胸口穩步推離地面至雙臂伸直（手肘不完全鎖死），感受胸大肌向內收緊推起。',
      eccentric: '手肘向身體兩側後方內收約 45 度，控制 2 秒將胸口緩緩下放至接近地面。'
    },
    mistakes: [
      '臀部高高翹起變成「四足跪姿點頭」：身體幾乎沒承重，完全練不到胸肌與核心。',
      '雙肘向外張開成 90 度 T 字型：易造成肩峰夾擠與手腕不適。',
      '腰部下塌折腰：核心未收緊，下放前應先微微夾臀鎖腹。'
    ],
    concepts: { antagonist: ['bw_inverted_row', 'band_pull_apart'], surrounding: ['bw_plank', 'bw_dead_bug'], multiAngle: ['bw_incline_pushup', 'bw_pushup'] },
    stretches: ['st_door_chest', 'st_cross_shoulder', 'st_wrist_flexor']
  },
  {
    id: 'machine_incline_press', name: '機械坐姿上斜推胸', en: 'Machine Incline Chest Press',
    muscle: 'chest', secondary: ['shoulders', 'arms'], equipment: 'machine', type: 'compound', difficulty: '入門', pose: 'seated_incline_press',
    defaultSets: 4, defaultReps: 10, defaultWeight: 30, unit: '下',
    fatigueMuscles: ['chest', 'shoulders', 'arms'],
    primaryMuscles: ['上胸肌（鎖骨束）', '三角肌前束'], secondaryMuscles: ['肱三頭肌'],
    tags: ['push', 'chestCompound', 'anteriorDelt', 'horizontalPush', 'heavyPress'], breathing: '下放吸氣 · 前上推起呼氣',
    guide: {
      setup: '調整座椅高度使握把與胸口中上緣齊平，肩胛骨後收下壓緊貼背墊，雙腳穩踩地面。',
      concentric: '沿著固定斜上軌道穩定推出，專注鎖骨下方上胸肌收縮，推至頂端保留微彎不聳肩。',
      eccentric: '控制 2–3 秒緩慢回放至上胸充分拉伸，保持張力不讓配重片重砸碰撞。'
    },
    mistakes: [
      '座椅調太高導致握把落於下胸：失去上斜針對上胸的刺激角度。',
      '推至末端肩膀往前頂離靠墊：變成練前三角與圓肩代償，應保持肩胛骨穩貼椅背。',
      '重量過重靠慣性猛撞彈起：降低上胸張力並增加肩關節壓力。'
    ],
    concepts: { antagonist: ['machine_row', 'cable_seated_row'], surrounding: ['cable_face_pull', 'band_pull_apart'], multiAngle: ['machine_chest_press', 'db_incline_press'] },
    stretches: ['st_door_chest', 'st_cross_shoulder', 'st_overhead_tricep']
  },
  {
    id: 'machine_assisted_pullup', name: '輔助引體向上機', en: 'Assisted Pull-Up Machine',
    muscle: 'back', secondary: ['arms', 'shoulders'], equipment: 'machine', type: 'compound', difficulty: '入門', pose: 'assisted_pullup',
    defaultSets: 4, defaultReps: 10, defaultWeight: 25, unit: '下',
    fatigueMuscles: ['back', 'arms'],
    primaryMuscles: ['背闊肌', '大圓肌'], secondaryMuscles: ['肱二頭肌', '中下斜方肌', '核心'],
    tags: ['pull', 'verticalPull', 'gripHeavy'], breathing: '拉起呼氣 · 下放吸氣',
    guide: {
      setup: '插上適當輔助配重（數字越大越輕鬆；隨著進步逐步調小輔助重），雙手正握寬於肩，雙膝穩跪於輔助踏墊上，核心收緊。',
      concentric: '先啟動肩胛骨下沉，想像將雙肘往身體兩側肋骨下方拉動，把胸口拉向握把高度並短暫頂峰夾背。',
      eccentric: '花 2–3 秒有控制地伸直雙臂回到完全懸垂拉伸位，再進行下一下。'
    },
    mistakes: [
      '全程聳肩只用手臂二頭肌硬把下巴湊上去：背闊肌幾乎無感，應先做肩胛下壓再屈肘。',
      '下放只放一半就急著拉起：錯過背闊肌最黃金的底部拉伸張力。',
      '結束後直接放腳讓配重墊高速彈飛回頂：下機時務必雙手抓緊扶手，緩慢讓踏墊上升歸位。'
    ],
    concepts: { antagonist: ['machine_chest_press', 'db_ohp'], surrounding: ['cable_face_pull', 'bw_plank'], multiAngle: ['bw_pullup', 'cable_lat_pulldown'] },
    stretches: ['st_child_pose', 'st_side_bend', 'st_wall_bicep']
  },
  {
    id: 'bw_back_extension', name: '羅馬椅背部伸展', en: '45° Back Extension',
    muscle: 'back', secondary: ['legs'], equipment: 'bodyweight', type: 'compound', difficulty: '入門', pose: 'bw_back_ext',
    defaultSets: 3, defaultReps: 12, defaultWeight: 0, unit: '下',
    fatigueMuscles: ['back', 'legs'],
    primaryMuscles: ['豎脊肌（下背）', '臀大肌', '膕繩肌'], secondaryMuscles: ['核心後側穩定肌'],
    tags: ['pull', 'hinge'], breathing: '下彎吸氣 · 夾臀挺起呼氣',
    guide: {
      setup: '調整羅馬椅墊高度使其恰好卡於「骨盆／髖關節摺痕下方」（讓骨盆能自由前屈），雙腳穩固定於腳踏與護墊間，雙手抱胸。',
      concentric: '以臀大肌與腿後側收縮發力將軀幹拉起，至「頭部、背部與雙腿呈一直線」即停止（切勿過度向後反折腰椎）。',
      eccentric: '保持背部平直或微收上背，緩慢以髖部為軸前屈下放 2–3 秒感受膕繩肌與臀部拉伸。'
    },
    mistakes: [
      '頂端刻意過度向後反弓挺腰：嚴重壓迫腰椎小面關節，只要身體打直與腿呈 180 度即可。',
      '靠墊調得太高頂在腹部：限制髖關節活動，被迫只用腰椎彎曲代償。',
      '雙手抱頭死命拉扯頸部：應改雙手交叉抱胸或於胸前懷抱槓片漸進負重。'
    ],
    concepts: { antagonist: ['bw_crunch', 'bw_plank'], surrounding: ['bw_bird_dog', 'bw_glute_bridge'], multiAngle: ['db_rdl', 'bb_good_morning'] },
    stretches: ['st_child_pose', 'st_seated_hamstring', 'st_cat_cow']
  },
  {
    id: 'bb_landmine_press', name: '地雷管單臂斜推', en: 'Single-Arm Landmine Press',
    muscle: 'shoulders', secondary: ['chest', 'arms', 'core'], equipment: 'barbell', type: 'compound', difficulty: '中階', pose: 'landmine_press',
    defaultSets: 3, defaultReps: 10, defaultWeight: 20, unit: '下',
    fatigueMuscles: ['shoulders', 'chest', 'core'],
    primaryMuscles: ['三角肌前束', '上胸肌', '前鋸肌'], secondaryMuscles: ['肱三頭肌', '核心抗旋肌群'],
    tags: ['push', 'verticalPush', 'coreFatigue', 'overheadPress', 'anteriorDelt', 'unilateral'], breathing: '下放吸氣 · 斜前上推呼氣',
    guide: {
      setup: '將槓鈴一端固定於地雷管座或牆角，站姿或高跪姿單手持槓端於同側肩前，手肘自然收於身體前側，核心與臀部收緊抗旋轉。',
      concentric: '沿著約 45 度弧線順暢向前上方推出，頂端可順勢輕微前伸肩胛（啟動前鋸肌穩定肩胛骨），對肩峰夾擠者極度友善。',
      eccentric: '有控制地回放槓端回肩前，全程保持軀幹直立不歪斜扭轉。'
    },
    mistakes: [
      '推起時腰部大幅向後仰借力：核心鬆掉，應收緊腹肌與臀肌鎖定骨盆中立位。',
      '站得離槓鈴太遠導致起始軌跡過平：身體略微前傾貼近槓端，確保推舉角度自然流暢。',
      '單側推起時身體整個向左或右傾斜：刻意對抗旋轉才是地雷管推舉的核心精華。'
    ],
    concepts: { antagonist: ['cable_single_arm_row', 'cable_face_pull'], surrounding: ['bw_side_plank', 'cable_pallof_press'], multiAngle: ['db_ohp', 'db_incline_press'] },
    stretches: ['st_cross_shoulder', 'st_door_chest', 'st_overhead_tricep']
  },
  {
    id: 'dip_tricep', name: '雙槓直身三頭撐體', en: 'Parallel Bar Tricep Dip',
    muscle: 'arms', secondary: ['chest', 'shoulders'], equipment: 'pullup_bar', type: 'compound', difficulty: '中階', pose: 'dip_tricep',
    defaultSets: 3, defaultReps: 10, defaultWeight: 0, unit: '下',
    fatigueMuscles: ['arms', 'chest', 'shoulders'],
    primaryMuscles: ['肱三頭肌（長頭／外側頭／內側頭）'], secondaryMuscles: ['下胸肌', '三角肌前束'],
    tags: ['push', 'anteriorDelt', 'elbowStress', 'tricepsCompound', 'heavyPress'], breathing: '下放吸氣 · 推起呼氣',
    guide: {
      setup: '選擇較窄間距之雙槓，雙手穩握撐起身體，保持軀幹「盡量垂直地面」、雙肘緊貼身體兩側向正後方彎曲（不同於練胸的前傾張肘）。',
      concentric: '以肱三頭肌發力垂直向上推起至手臂接近伸直，感受手臂後側強烈充血收縮。',
      eccentric: '控制 2 秒垂直下放至上臂約平行地面（手肘 90 度），切勿下沉過深造成肩前側拉扯。'
    },
    mistakes: [
      '下放太深肩膀整個聳起壓迫肩前關節囊：應主動下壓肩胛並控制下放深度於手肘 90 度。',
      '身體過度前後擺盪借力：可微屈膝交疊小腿並收緊核心穩住下肢。',
      '手肘向外張開導致壓力轉移至肩膀與胸肌：練三頭務必讓雙肘朝正後方貼身滑動。'
    ],
    concepts: { antagonist: ['bw_chinup', 'db_hammer_curl'], surrounding: ['cable_face_pull', 'bw_plank'], multiAngle: ['cable_tricep_pushdown', 'bw_bench_dip'] },
    stretches: ['st_overhead_tricep', 'st_door_chest', 'st_wrist_flexor']
  },
  {
    id: 'db_wrist_curl', name: '啞鈴坐姿前臂腕彎舉', en: 'Seated Dumbbell Wrist Curl',
    muscle: 'arms', secondary: [], equipment: 'dumbbell', type: 'isolation', difficulty: '入門', pose: 'wrist_curl',
    defaultSets: 3, defaultReps: 15, defaultWeight: 8, unit: '下',
    fatigueMuscles: ['arms'],
    primaryMuscles: ['前臂屈腕肌群'], secondaryMuscles: ['手部握力肌群'],
    tags: ['pull', 'gripHeavy'], breathing: '下放吸氣 · 捲起呼氣',
    guide: {
      setup: '坐於平凳邊緣，前臂穩靠於大腿上方、掌心朝上，將手腕剛好伸出膝蓋前端以確保完整活動角度。',
      concentric: '緩慢讓啞鈴順著手指微張滾動至指節（增加拉伸幅度），再收握並純粹以手腕向上捲起至頂峰收縮 1 秒。',
      eccentric: '控制 2 秒緩慢下放，避免前臂離開大腿借力甩動。'
    },
    mistakes: [
      '選太重啞鈴導致整個前臂抬起來做彎舉：改用輕中等重量專注前臂泵感。',
      '動作過快上下猛甩傷害腕關節韌帶：全程應保持慢速控制。'
    ],
    concepts: { antagonist: ['db_hammer_curl'], surrounding: ['db_farmer_walk'], multiAngle: ['cable_hammer_curl', 'db_bicep_curl'] },
    stretches: ['st_wrist_flexor', 'st_wall_bicep']
  },
  {
    id: 'bw_air_squat', name: '徒手標準深蹲', en: 'Bodyweight Air Squat',
    muscle: 'legs', secondary: ['core'], equipment: 'bodyweight', type: 'compound', difficulty: '入門', pose: 'air_squat',
    defaultSets: 3, defaultReps: 15, defaultWeight: 0, unit: '下',
    fatigueMuscles: ['legs'],
    primaryMuscles: ['股四頭肌', '臀大肌'], secondaryMuscles: ['膕繩肌', '核心穩定肌', '小腿'],
    tags: ['legCompound', 'kneeDominant'], breathing: '下蹲吸氣 · 站起呼氣',
    guide: {
      setup: '雙腳與肩同寬或略寬、腳尖自然外展 15–30 度，抬頭挺胸、核心收緊，雙手可前平舉平衡重心。',
      concentric: '全腳掌（腳跟、大拇指球、小趾球三點）均勻踩穩地面，臀腿同步發力垂直站起並在頂端自然夾臀。',
      eccentric: '髖膝同步啟動向後下方坐落，保持膝蓋對準腳尖方向，下蹲至大腿平行地面或個人活動度最深無圓背處。'
    },
    mistakes: [
      '下蹲時雙膝嚴重向內夾（膝內翻）：應主動把膝蓋微微往外撐開對齊第二三腳趾。',
      '重心過度前傾導致腳跟離地：踝關節活動度不足，可先於腳跟墊薄墊並加強小腿伸展。',
      '蹲到底部嚴重圓背（屁股眨眼）：下蹲深度以能保持脊椎中立平直為基準。'
    ],
    concepts: { antagonist: ['bw_glute_bridge', 'db_rdl'], surrounding: ['bw_plank', 'bw_side_plank'], multiAngle: ['db_goblet_squat', 'bw_wall_sit'] },
    stretches: ['st_standing_quad', 'st_pigeon', 'st_wall_calf_gastroc']
  },
  {
    id: 'bw_wall_sit', name: '靠牆靜蹲', en: 'Isometric Wall Sit',
    muscle: 'legs', secondary: ['core'], equipment: 'bodyweight', type: 'isolation', difficulty: '入門', pose: 'bw_wall_sit',
    defaultSets: 3, defaultReps: 45, defaultWeight: 0, unit: '秒',
    fatigueMuscles: ['legs'],
    primaryMuscles: ['股四頭肌（等長收縮與髕腱強化）'], secondaryMuscles: ['臀大肌', '核心穩定肌'],
    tags: ['cardioLowImpact', 'quadIsolation'], breathing: '平穩深長呼吸（切勿憋氣）',
    guide: {
      setup: '背部平貼於穩固牆面，雙腳與肩同寬向前跨出約 50–60 公分，沿牆緩緩滑下至大腿平行地面、膝蓋呈 90 度（小腿垂直地面）。',
      concentric: '全腳掌緊踩地面（腳跟受力為主），雙手自然垂放或抱胸（切勿手撐膝蓋），穩定維持 30–60 秒感受股四頭肌燃燒與髕腱等長強化。',
      eccentric: '結束時雙手輕推牆面輔助起身，切勿直接癱坐地面。'
    },
    mistakes: [
      '雙手死壓在大腿或膝蓋上分擔體重：大幅削減訓練效果。',
      '雙腳站得離牆太近導致膝蓋過度超前且腳跟浮起：調整腳位使小腿與地面垂直最護膝。'
    ],
    concepts: { antagonist: ['bw_glute_bridge', 'machine_seated_leg_curl'], surrounding: ['bw_plank', 'db_calf_raise'], multiAngle: ['bw_air_squat', 'machine_leg_ext'] },
    stretches: ['st_standing_quad', 'st_hip_flexor_lunge', 'st_wall_calf_gastroc']
  },
  {
    id: 'smith_squat', name: '史密斯機深蹲', en: 'Smith Machine Squat',
    muscle: 'legs', secondary: ['core'], equipment: 'machine', type: 'compound', difficulty: '入門', pose: 'smith_squat',
    defaultSets: 4, defaultReps: 10, defaultWeight: 40, unit: '下',
    fatigueMuscles: ['legs'],
    primaryMuscles: ['股四頭肌', '臀大肌'], secondaryMuscles: ['膕繩肌', '大腿內收肌'],
    tags: ['legCompound', 'kneeDominant', 'spinalLoad'], breathing: '下蹲吸氣核心加壓 · 推起過黏滯點呼氣',
    guide: {
      setup: '將史密斯槓架於上斜方肌，雙腳依固定軌道特性「略微往前踩約半個腳掌」（讓下蹲時軀幹能更直立集中刺激股四頭肌），解鎖安全鉤。',
      concentric: '全腳掌發力向上推起，頂端保留膝蓋微彎維持股四頭肌持續張力；組間務必扣緊安全掛鉤。',
      eccentric: '控制 2–3 秒垂直下蹲至大腿低於平行，善用固定軌跡的穩定優勢專注肌肉發力。'
    },
    mistakes: [
      '雙腳踩在槓鈴正下方完全不前移：固定直軌會迫使下背過度代償與腳跟浮起。',
      '忘記設定史密斯機兩側下方的安全限位擋塊：力竭時缺乏底部保護。',
      '頂端大力鎖死膝關節並甩腰休息：易累積關節磨損。',
      '盲目套用自由槓深蹲站位把腳放在槓鈴正下方，導致下蹲時腰背被垂直軌道卡死，史密斯深蹲雙腳應略微前移半步。'
    ],
    concepts: { antagonist: ['machine_seated_leg_curl', 'db_rdl'], surrounding: ['bw_plank', 'machine_hip_abduction'], multiAngle: ['bb_back_squat', 'machine_hack_squat'] },
    stretches: ['st_standing_quad', 'st_hip_flexor_lunge', 'st_pigeon']
  },
  {
    id: 'machine_seated_leg_curl', name: '坐姿腿後勾機', en: 'Seated Leg Curl Machine',
    muscle: 'legs', secondary: [], equipment: 'machine', type: 'isolation', difficulty: '入門', pose: 'seated_leg_curl',
    defaultSets: 4, defaultReps: 12, defaultWeight: 35, unit: '下',
    fatigueMuscles: ['legs'],
    primaryMuscles: ['膕繩肌（股二頭肌、半腱肌、半膜肌）'], secondaryMuscles: ['腓腸肌'],
    tags: ['pull', 'hamstringIsolation'], breathing: '下勾呼氣 · 伸直吸氣',
    guide: {
      setup: '調整靠背使膝關節轉軸對準機器軸心，將大腿上方壓墊「牢牢壓緊大腿」固定骨盆（坐姿屈髖能讓膕繩肌處於更長拉伸位，肌肥大研究證實效果更勝俯臥腿後勾）。',
      concentric: '腳尖微勾，以大腿後側主動將小腿滾墊向椅下全力捲收至最底端，頂峰停頓擠壓 1 秒。',
      eccentric: '控制 2–3 秒緩慢伸直雙腿至接近打直，充分感受腿後側拉長張力。'
    },
    mistakes: [
      '大腿上方固定壓墊沒壓緊導致下勾時屁股浮起來：嚴重分散張力並讓下背代償。',
      '靠背太靠後或太靠前讓膝蓋與軸心錯位：動作軌道卡頓且膝蓋不適。',
      '下放過快讓配重片砰一聲撞到底：喪失最關鍵的離心增肌刺激。'
    ],
    concepts: { antagonist: ['machine_leg_ext', 'machine_hack_squat'], surrounding: ['bw_glute_bridge', 'db_calf_raise'], multiAngle: ['machine_leg_curl', 'bb_rdl'] },
    stretches: ['st_seated_hamstring', 'st_supine_hamstring', 'st_wall_calf_gastroc']
  },
  {
    id: 'machine_hip_adduction', name: '坐姿髖內收機', en: 'Seated Hip Adduction Machine',
    muscle: 'legs', secondary: [], equipment: 'machine', type: 'isolation', difficulty: '入門', pose: 'hip_add',
    defaultSets: 3, defaultReps: 15, defaultWeight: 30, unit: '下',
    fatigueMuscles: ['legs'],
    primaryMuscles: ['大腿內收大肌／長肌／短肌'], secondaryMuscles: ['骨盆底穩定肌'],
    tags: ['cardioLowImpact'], breathing: '內夾呼氣 · 打開吸氣',
    guide: {
      setup: '調整起始開合角度至大腿內側感覺舒適微拉開（切勿一開始就扯到極限），背部貼緊椅背、雙手輕扶兩側握把。',
      concentric: '平穩將雙腿向中線併攏夾緊，於最內側停頓 1 秒感受大腿內側收縮（內收大肌同時是深蹲底部伸髖的關鍵助手）。',
      eccentric: '控制 2–3 秒緩慢讓雙腿向外張開回起始位，避免配重瞬間拉扯鼠蹊部。'
    },
    mistakes: [
      '剛開始就調到最極限角度又插太重：極易拉傷大腿內側鼠蹊部肌腱。',
      '夾攏時上半身彎腰駝背借力：應保持軀幹穩定靠在椅背上。'
    ],
    concepts: { antagonist: ['machine_hip_abduction'], surrounding: ['bw_glute_bridge', 'bw_plank'], multiAngle: ['db_sumo_squat', 'bb_sumo_deadlift'] },
    stretches: ['st_butterfly', 'st_pigeon']
  },
  {
    id: 'bb_trap_bar_deadlift', name: '六角槓硬舉', en: 'Trap Bar / Hex Bar Deadlift',
    muscle: 'legs', secondary: ['back', 'core', 'arms'], equipment: 'barbell', type: 'compound', difficulty: '中階', pose: 'trap_bar_deadlift',
    defaultSets: 4, defaultReps: 6, defaultWeight: 70, unit: '下',
    fatigueMuscles: ['legs', 'back', 'core'],
    primaryMuscles: ['股四頭肌', '臀大肌', '膕繩肌'], secondaryMuscles: ['豎脊肌', '斜方肌', '前臂握力'],
    tags: ['pull', 'hinge', 'spinalLoad', 'heavyCompound', 'gripHeavy', 'cnsHeavy', 'legCompound'], breathing: '起身前深吸氣腹內壓鎖定 · 站直呼氣',
    guide: {
      setup: '站入六角槓中央、雙腳與髖同寬，屈髖微屈膝對握兩側把手（初學可優先用高把手減少下背剪力），胸口挺起、拉緊槓身消除空隙。',
      concentric: '雙腳用力踩穿地板，臀腿同步發力垂直向上站直，頂端自然夾臀挺胸（不後仰折腰）；因重心與身體重合，腰椎剪力大幅低於直槓硬舉。',
      eccentric: '先屈髖再順勢屈膝垂直下放六角槓完全觸地靜止，重新穩固核心再拉下一一下。'
    },
    mistakes: [
      '把六角槓拉成純直腿硬舉或純垂直深蹲：應介於深蹲與硬舉之間的自然髖膝配合角度。',
      '起拉瞬間臀部先猛抬導致背部圓拱：務必先鎖緊背闊肌與核心再穩步踩地離地。',
      '觸地反彈連續急拉：每一下觸地停頓 0.5 秒重置姿勢最安全有效。',
      '手掌未握在兩側把手的正中點，導致六角槓前後傾斜晃動，影響垂直發力軌跡。'
    ],
    concepts: { antagonist: ['bb_bench_press', 'bb_ohp'], surrounding: ['bw_plank', 'db_farmer_walk'], multiAngle: ['bb_deadlift', 'bb_back_squat'] },
    stretches: ['st_seated_hamstring', 'st_child_pose', 'st_pigeon']
  },
  {
    id: 'db_single_leg_rdl', name: '啞鈴單腳羅馬尼亞硬舉', en: 'Single-Leg Dumbbell RDL',
    muscle: 'legs', secondary: ['back', 'core'], equipment: 'dumbbell', type: 'compound', difficulty: '中階', pose: 'single_leg_rdl',
    defaultSets: 3, defaultReps: 10, defaultWeight: 12, unit: '下',
    fatigueMuscles: ['legs', 'core'],
    primaryMuscles: ['膕繩肌', '臀大肌', '臀中肌（骨盆穩定）'], secondaryMuscles: ['足踝穩定肌', '核心抗旋肌群'],
    tags: ['pull', 'hinge', 'unilateral', 'lowerBack', 'gripHeavy'], breathing: '前俯吸氣 · 推髖起身呼氣',
    guide: {
      setup: '對側單手或雙手持啞鈴，重心移至支撐腳（膝蓋微彎鎖定 15 度），若平衡較弱可讓後腳尖輕點地面做「B-Stance 輔助單腳」起步。',
      concentric: '以支撐腿的臀大肌與腿後側發力向前推髖，將上半身拉回直立位，全程保持骨盆水平不向無支撐側翻開。',
      eccentric: '臀部向正後方平移、後腿如蹺蹺板般自然向後延伸打直，保持背部平直直到腿後明顯緊繃即停止下放。'
    },
    mistakes: [
      '懸空腿那一側的骨盆往上翻開旋轉：務必刻意讓懸空腳腳尖朝正下方地板，才能真正訓練到臀中肌穩定。',
      '過度彎腰只求啞鈴碰到地板：背部一圓拱就立刻停止，活動度以膕繩肌拉伸極限為準。',
      '站姿晃動完全無法控制時還硬拿重啞鈴：先用徒手或手輕扶椅背建立動作軌跡再漸進負重。',
      '懸空後腳的骨盆過度向外翻開（開髖），應刻意讓後腳腳尖朝正下方、保持雙側骨盆水平如桌面。'
    ],
    concepts: { antagonist: ['db_bulgarian_split', 'db_step_up'], surrounding: ['bw_side_plank', 'bw_glute_bridge'], multiAngle: ['db_rdl', 'bb_rdl'] },
    stretches: ['st_seated_hamstring', 'st_pigeon', 'st_wall_calf_gastroc']
  },
  {
    id: 'bw_crunch', name: '徒手標準捲腹', en: 'Bodyweight Abdominal Crunch',
    muscle: 'core', secondary: [], equipment: 'bodyweight', type: 'isolation', difficulty: '入門', pose: 'bw_crunch',
    defaultSets: 3, defaultReps: 15, defaultWeight: 0, unit: '下',
    fatigueMuscles: ['core'],
    primaryMuscles: ['腹直肌上段'], secondaryMuscles: ['腹斜肌'],
    tags: ['coreFatigue', 'cardioLowImpact'], breathing: '捲起呼氣擠壓 · 下放吸氣',
    guide: {
      setup: '仰臥於軟墊上、雙膝彎曲雙腳平踩地面，下背輕貼地板，雙手輕扶耳側或交叉放於胸前（切勿雙手十指扣緊抱頭）。',
      concentric: '呼氣同時想像將「胸骨肋骨往骨盆恥骨方向捲近」，只要讓上背與肩胛骨離地約 15–20 公分即達頂峰收縮，停頓 1 秒（無須像傳統仰臥起坐整個人坐起）。',
      eccentric: '控制 2 秒緩慢逐節放回肩胛骨，保持腹部持續張力不完全癱軟。'
    },
    mistakes: [
      '雙手猛力拉扯後腦勺借力起身：極易拉傷頸椎，視線應斜上方看天花板、下巴與胸口保持一顆拳頭距離。',
      '坐得太高變成傳統仰臥起坐（Sit-up）：下半段全由髖屈肌代償並壓迫腰椎，只需捲起肩胛骨即最有效。',
      '下放時頭肩砰一聲砸回墊子借反彈力：放慢離心節奏才是腹肌炸裂的關鍵。'
    ],
    concepts: { antagonist: ['bw_back_extension', 'bw_superman'], surrounding: ['bw_plank', 'bw_dead_bug'], multiAngle: ['bw_reverse_crunch', 'cable_crunch'] },
    stretches: ['st_cobra', 'st_cat_cow', 'st_child_pose']
  },
  {
    id: 'db_suitcase_carry', name: '單手行李箱負重行走', en: 'Single-Arm Suitcase Carry',
    muscle: 'core', secondary: ['arms', 'shoulders', 'legs'], equipment: 'dumbbell', type: 'compound', difficulty: '中階', pose: 'suitcase_carry',
    defaultSets: 3, defaultReps: 30, defaultWeight: 18, unit: '秒',
    fatigueMuscles: ['core', 'arms'],
    primaryMuscles: ['腹斜肌（對側抗側屈）', '腰方肌', '核心深層穩定肌'], secondaryMuscles: ['前臂握力', '臀中肌', '上斜方肌'],
    tags: ['coreFatigue', 'gripHeavy', 'cardioLowImpact', 'unilateral'], breathing: '短促腹壓呼吸保持軀幹直立',
    guide: {
      setup: '僅以「單手」提起一只中重啞鈴或壺鈴（如提重行李箱般置於體側），刻意對抗單側重力保持雙肩完全水平、身體絕不偏向負重側或反向歪斜。',
      concentric: '核心收緊、目光平視前方，以穩定俐落的步伐向前行走 25–40 秒（約 20–30 公尺），換手執行對稱組數。',
      eccentric: '抵達終點時屈髖屈膝平穩放下啞鈴，避免單手歪腰直接丟地上。'
    },
    mistakes: [
      '身體明顯向提重那側歪斜或向另一側過度補償傾倒：這代表重量太重或核心沒鎖住，應照鏡子維持雙肩一字水平。',
      '啞鈴貼在大腿外側摩擦走路：應將手微離大腿 3–5 公分並下壓肩胛。',
      '走太快導致身體左右搖晃像企鵝：放慢步頻、每步踩實最能深度啟動腹斜肌與臀中肌。'
    ],
    concepts: { antagonist: ['bw_back_extension', 'bw_bird_dog'], surrounding: ['bw_side_plank', 'cable_pallof_press'], multiAngle: ['db_farmer_walk', 'bw_plank'] },
    stretches: ['st_child_pose', 'st_wrist_flexor', 'st_open_book']
  },
  {
    id: 'machine_decline_press', name: '固定機械下斜推胸', en: 'Decline Chest Press (Machine)',
    muscle: 'chest', secondary: ['shoulders', 'arms'], equipment: 'machine', type: 'compound', difficulty: '基礎', pose: 'machine_chest_press',
    defaultSets: 3, defaultReps: 10, defaultWeight: 45, unit: '下',
    fatigueMuscles: ['chest', 'shoulders', 'arms'],
    primaryMuscles: ['胸大肌下束（下胸）'], secondaryMuscles: ['肱三頭肌', '三角肌前束'],
    tags: ['push', 'chestCompound', 'heavyPress'], breathing: '下放吸氣 · 推出呼氣',
    guide: {
      setup: '調整座椅高度使握把對準胸下緣，肩胛收緊平貼背墊，雙腳穩踩地面。',
      concentric: '沿器械軌跡向下前方推出至手臂微彎不鎖死，頂端感受下胸夾緊收縮。',
      eccentric: '控制 2–3 秒緩慢回放，手肘不超過身體後方過多以免壓迫肩前側。'
    },
    mistakes: ['聳肩代償導致上斜方緊繃。', '推到底手肘完全鎖死造成關節受力。', '回放過快失去離心張力。'],
    concepts: { antagonist: ['machine_row', 'cable_seated_row'], surrounding: ['cable_face_pull', 'reverse_pec_deck'], multiAngle: ['machine_incline_press', 'pec_deck_fly'] },
    stretches: ['st_door_chest', 'st_open_book', 'st_overhead_tricep']
  },
  {
    id: 'machine_lat_pulldown', name: '固定機械高拉背／下拉機', en: 'Lat Pulldown (Machine)',
    muscle: 'back', secondary: ['arms', 'shoulders'], equipment: 'machine', type: 'compound', difficulty: '基礎', pose: 'lat_pulldown',
    defaultSets: 4, defaultReps: 10, defaultWeight: 50, unit: '下',
    primaryMuscles: ['背闊肌', '大圓肌'], secondaryMuscles: ['肱二頭肌', '菱形肌', '下斜方肌'],
    tags: ['pull', 'backCompound', 'verticalPull'], breathing: '回放吸氣 · 下拉呼氣',
    guide: {
      setup: '調整腿墊鎖緊大腿，握住上方獨立分動或連動握把，先沉肩啟動肩胛下壓。',
      concentric: '想像手肘朝肋骨兩側向下拉動，挺胸將握把拉至胸上緣高度停留 1 秒。',
      eccentric: '有控制地向上伸展回放，讓背闊肌充分拉長但不聳肩脫位。'
    },
    mistakes: ['身體過度後仰借力變成划船。', '只用手臂二頭肌硬拉未先沉肩。', '回放瞬間直接讓配重片撞擊失去張力。'],
    concepts: { antagonist: ['machine_shoulder_press', 'machine_incline_press'], surrounding: ['cable_face_pull', 'reverse_pec_deck'], multiAngle: ['machine_row', 'machine_tbar_row'] },
    stretches: ['st_child_pose', 'st_thread_needle', 'st_wall_bicep']
  },
  {
    id: 'machine_belt_squat', name: '皮帶式深蹲機', en: 'Belt Squat (Machine)',
    muscle: 'legs', secondary: ['core'], equipment: 'machine', type: 'compound', difficulty: '中階', pose: 'back_squat',
    defaultSets: 4, defaultReps: 10, defaultWeight: 60, unit: '下',
    primaryMuscles: ['股四頭肌', '臀大肌'], secondaryMuscles: ['大腿內收肌', '膕繩肌'],
    tags: ['legCompound', 'quadDominant'], breathing: '下蹲吸氣 · 蹬起呼氣',
    guide: {
      setup: '將負重皮帶固定於骨盆髖部，雙腳踏穩防滑平台、屈膝蹲姿掛上連桿，雙手輕扶前方把手、軀幹保持直立。',
      concentric: '由底部蹲姿啟動，腳掌發力蹬穿踏板向上站起至頂峰鎖定（膝微彎不鎖死），感受股四頭與臀部強烈收縮。',
      eccentric: '全程免去肩背與腰椎壓力，可專注股四頭與臀部離心控制 2–3 秒。'
    },
    mistakes: ['雙手死拉把手代償腿部發力。', '下蹲時膝蓋內扣或腳跟離地。', '皮帶位置過高壓迫腰部而非骨盆。'],
    concepts: { antagonist: ['machine_leg_curl', 'machine_hip_thrust'], surrounding: ['machine_hip_abduction', 'machine_seated_calf'], multiAngle: ['machine_hack_squat', 'machine_leg_press'] },
    stretches: ['st_standing_quad', 'st_pigeon', 'st_hip_flexor_lunge']
  },
  {
    id: 'machine_v_squat', name: 'V 字深蹲機', en: 'V-Squat (Machine)',
    muscle: 'legs', secondary: ['core'], equipment: 'machine', type: 'compound', difficulty: '中階', pose: 'hack_squat',
    defaultSets: 4, defaultReps: 10, defaultWeight: 60, unit: '下',
    primaryMuscles: ['股四頭肌', '臀大肌'], secondaryMuscles: ['膕繩肌', '小腿穩定肌'],
    tags: ['legCompound', 'quadDominant'], breathing: '下蹲吸氣 · 蹬起呼氣',
    guide: {
      setup: '背部平貼背墊（面朝外偏股四頭；面朝內可偏臀腿），肩墊靠實、解除安全鎖扣，雙腳與肩同寬踩穩踏板。',
      concentric: '沿弧形軌道控制下蹲至髖低於膝或平行，腳掌全腳發力蹬起至膝蓋微彎不鎖死。',
      eccentric: '下放保持 2–3 秒節奏，骨盆緊貼背墊不翻起（避免屁股眨眼）。'
    },
    mistakes: ['頂端膝蓋完全鎖死承受剪力。', '下蹲過深導致下背離開靠墊。', '雙腳站位過高或過低未對齊個人活動度。'],
    concepts: { antagonist: ['machine_leg_curl', 'machine_hip_thrust'], surrounding: ['machine_hip_abduction', 'machine_seated_calf'], multiAngle: ['machine_belt_squat', 'machine_leg_press'] },
    stretches: ['st_standing_quad', 'st_pigeon', 'st_seated_hamstring']
  },
  {
    id: 'machine_hip_thrust', name: '固定機械臀推／臀橋機', en: 'Hip Thrust (Machine)',
    muscle: 'legs', secondary: ['core'], equipment: 'machine', type: 'compound', difficulty: '基礎', pose: 'hip_thrust',
    defaultSets: 4, defaultReps: 12, defaultWeight: 60, unit: '下',
    primaryMuscles: ['臀大肌（最高孤立活化）'], secondaryMuscles: ['膕繩肌', '股四頭肌', '核心肌群'],
    tags: ['glute', 'hinge'], breathing: '下放吸氣 · 頂推夾臀呼氣',
    guide: {
      setup: '上背肩胛下緣靠穩靠墊，將安全帶或軟墊固定於骨盆髖摺線處，雙腳踩穩踏板使頂端小腿呈 90°。',
      concentric: '腳跟發力垂直上推骨盆至軀幹與大腿呈一直線，頂端主動夾臀並微骨盆後傾停留 1 秒。',
      eccentric: '保持視線看向前方、肋骨下壓不折腰，有控制地折髖下放回起始位。'
    },
    mistakes: ['頂端過度反弓下背導致腰椎痠痛。', '仰頭看天花板使肋骨外翻失去核心張力。', '雙腳離臀過遠變成膕繩肌抽筋主導。'],
    concepts: { antagonist: ['machine_leg_ext', 'bw_dead_bug'], surrounding: ['machine_hip_abduction', 'bw_plank'], multiAngle: ['machine_glute_kickback', 'db_bulgarian_split'] },
    stretches: ['st_pigeon', 'st_figure4', 'st_hip_flexor_lunge']
  },
  {
    id: 'machine_glute_kickback', name: '固定機械腿後踢機', en: 'Glute Kickback (Machine)',
    muscle: 'legs', secondary: ['core'], equipment: 'machine', type: 'isolation', difficulty: '基礎', pose: 'cable_glute_kickback',
    defaultSets: 3, defaultReps: 12, defaultWeight: 30, unit: '下',
    primaryMuscles: ['臀大肌（單側孤立雕塑）'], secondaryMuscles: ['膕繩肌', '臀中肌（支撐側穩定）'],
    tags: ['glute'], breathing: '收回吸氣 · 後蹬夾臀呼氣',
    guide: {
      setup: '雙手握穩前方把手、上身前傾穩定骨盆，單腳踩實踏板或靠緊阻力墊。',
      concentric: '以臀大肌發力將工作腳向後上方蹬出至髖部完全伸展，頂端停留 1 秒收縮臀部。',
      eccentric: '緩慢有控制地收回踏板，全程保持骨盆水平不翻轉、下背不反弓代償。'
    },
    mistakes: ['後踢過高導致腰椎反弓代償。', '靠慣性猛甩踏板而非臀肌主動發力。', '骨盆向工作側大幅翻開。'],
    concepts: { antagonist: ['machine_leg_ext', 'bw_dead_bug'], surrounding: ['machine_hip_abduction', 'bw_side_plank'], multiAngle: ['machine_hip_thrust', 'db_rdl'] },
    stretches: ['st_pigeon', 'st_figure4', 'st_90_90_hip']
  },
  {
    id: 'machine_torso_rotation', name: '機械軀幹旋轉', en: 'Torso Rotation (Machine)',
    muscle: 'core', secondary: ['back'], equipment: 'machine', type: 'isolation', difficulty: '基礎', pose: 'russian_twist',
    defaultSets: 3, defaultReps: 12, defaultWeight: 25, unit: '下',
    primaryMuscles: ['腹內外斜肌'], secondaryMuscles: ['腹直肌', '深層核心穩定肌'],
    tags: ['coreFatigue', 'coreStability', 'coreRotation'], breathing: '回正吸氣 · 旋轉呼氣',
    guide: {
      setup: '設定起始旋轉角度（先左後右對稱訓練），坐穩或跪穩固定下半身，雙手握穩前方把手並保持胸椎挺直。',
      concentric: '收緊腹斜肌帶動軀幹平穩旋轉至中線略過位置，避免僅用手臂或頸部甩動。',
      eccentric: '控制 2 秒緩慢回放至起始張力點，切忌讓配重片重摔回彈。'
    },
    mistakes: ['負荷過重導致下背扭轉拉傷。', '雙手硬拉把手而非核心腹斜肌發力。', '動作過快利用慣性甩動。'],
    concepts: { antagonist: ['bw_back_extension', 'bw_bird_dog'], surrounding: ['bw_plank', 'cable_pallof_press'], multiAngle: ['machine_ab_crunch', 'cable_woodchop'] },
    stretches: ['st_supine_twist', 'st_cat_cow', 'st_child_pose']
  }
];



// =========================================================================
// EXERCISE DATABASE PART 5: ADVANCED & FUNCTIONAL SPECIALTY (13 NEW IN v9.0)
// =========================================================================
const EXERCISES_PART5_ADVANCED = [
  // --- 腿臀進階／防傷 (5) ---
  {
    id: 'bw_nordic_curl', name: '北歐腿後彎舉', en: 'Nordic Hamstring Curl',
    muscle: 'legs', secondary: ['core'], equipment: 'bodyweight', type: 'isolation', difficulty: '進階', pose: 'leg_curl',
    defaultSets: 3, defaultReps: 7, defaultWeight: 0, unit: '下',
    primaryMuscles: ['膕繩肌（離心強化）'], secondaryMuscles: ['臀大肌', '腓腸肌', '核心'],
    tags: ['hinge', 'hamstring', 'eccentric', 'injury_prevention'],
    breathing: '慢速前傾離心吸氣 · 推回或拉起呼氣',
    guide: {
      setup: '雙膝跪於軟墊，請同伴壓緊腳踝或將腳跟卡入穩定固定座，髖關節完全打直並夾緊臀部。',
      concentric: '到達最低可控點後雙手輕推地面緩衝，利用膕繩肌發力順勢拉回起始跪姿。',
      eccentric: '核心鎖緊、身體從膝蓋到肩膀呈一直線，極慢速 3–4 秒抵抗重力向前傾倒。'
    },
    mistakes: ['髖部折彎撅屁股，導致膕繩肌張力大減。', '下放太快直接砸地，失去最關鍵的離心訓練效益。', '下背過度反弓代償。'],
    concepts: { antagonist: ['machine_leg_ext', 'bb_back_squat'], surrounding: ['bw_glute_bridge', 'bw_copenhagen_plank'], multiAngle: ['machine_leg_curl', 'machine_seated_leg_curl', 'bb_rdl'] }, conceptNote: '公認降低腿後肌群拉傷風險 50% 以上的離心強化王牌。',
    stretches: ['st_seated_hamstring', 'st_supine_hamstring', 'st_smr_hamstring']
  },
  {
    id: 'bw_pistol_squat', name: '手槍單腳深蹲', en: 'Pistol Squat',
    muscle: 'legs', secondary: ['core'], equipment: 'bodyweight', type: 'compound', difficulty: '進階', pose: 'squat',
    defaultSets: 3, defaultReps: 7, defaultWeight: 0, unit: '下',
    primaryMuscles: ['股四頭肌', '臀大肌'], secondaryMuscles: ['臀中肌（骨盆穩定）', '踝關節活動度', '核心'],
    tags: ['squat', 'unilateral', 'calisthenics', 'balance', 'legCompound'],
    breathing: '下蹲吸氣 · 單腳蹬起呼氣',
    guide: {
      setup: '單腳站穩，另一腿向前伸直抬離地面，雙手前平舉作平衡配重。',
      concentric: '支撐腳全腳掌踩實發力蹬起，膝蓋對準第二腳趾切勿內扣，回到直立。',
      eccentric: '控制臀部向後下方深蹲到底，維持懸空腳不觸地且腳跟不離地。'
    },
    mistakes: ['支撐腳腳跟離地導致膝壓暴增（可墊薄槓片改善踝活動度）。', '下蹲時膝蓋明顯內塌。', '底部失去控制直接坐倒。'],
    concepts: { antagonist: ['bb_hip_thrust'], surrounding: ['band_monster_walk', 'db_calf_raise'], multiAngle: ['db_bulgarian_split', 'db_step_up', 'bw_air_squat'] }, conceptNote: '極致單腿相對肌力、平衡與踝髖活動度綜合指標。',
    stretches: ['st_soleus_bent_calf', 'st_pigeon', 'st_standing_quad']
  },
  {
    id: 'bw_sissy_squat', name: '西斯深蹲', en: 'Sissy Squat',
    muscle: 'legs', secondary: ['core'], equipment: 'bodyweight', type: 'isolation', difficulty: '進階', pose: 'squat',
    defaultSets: 3, defaultReps: 13, defaultWeight: 0, unit: '下', tempo: '3-1-1-0',
    primaryMuscles: ['股四頭肌（股直肌極致拉伸）'], secondaryMuscles: ['核心抗伸展', '小腿穩定'],
    tags: ['squat', 'quad', 'stretch_mediated', 'quadIsolation'],
    breathing: '後仰下放吸氣 · 股四頭收縮拉起呼氣',
    guide: {
      setup: '單手輕扶深蹲架或固定柱保持平衡，雙腳與肩同寬，主動夾緊臀部保持髖部伸直。',
      concentric: '以股四頭肌主導發力伸直膝蓋，順勢將身體從下傾位拉回直立。',
      eccentric: '踮起腳跟、膝蓋向前推進的同時軀幹整體向後仰，膝蓋至肩膀保持一條直線。'
    },
    mistakes: ['彎腰折髖變成普通深蹲，失去股直肌拉伸效果。', '膝蓋不適時硬做到底（建議循序增加深度）。', '速度過快在底部彈震。'],
    concepts: { antagonist: ['machine_leg_curl', 'bw_nordic_curl'], surrounding: ['bw_tibialis_raise'], multiAngle: ['machine_leg_ext', 'db_heel_elevated_goblet', 'machine_hack_squat'] }, conceptNote: '在伸髖狀態下深屈膝，唯一能讓股直肌達到全行程拉伸的經典動作。',
    stretches: ['st_standing_quad', 'st_hip_flexor_lunge', 'st_smr_quad']
  },
  {
    id: 'bb_zercher_squat', name: '澤奇深蹲', en: 'Zercher Squat',
    muscle: 'legs', secondary: ['core', 'back'], equipment: 'barbell', type: 'compound', difficulty: '進階', pose: 'squat',
    defaultSets: 4, defaultReps: 8, defaultWeight: 40, unit: '下',
    primaryMuscles: ['股四頭肌', '臀大肌'], secondaryMuscles: ['上背豎脊肌', '核心前側', '二頭肌等長'],
    tags: ['squat', 'barbell', 'anterior_load', 'spinalLoad', 'legCompound', 'heavyCompound'],
    breathing: '深吸氣腹內壓鎖緊下蹲 · 站起後段呼氣',
    guide: {
      setup: '將槓鈴置於深蹲架約胸下高度，雙手肘窩夾緊槓鈴（可加護墊），雙手互握貼近胸前。',
      concentric: '抬高胸口與手肘，雙腳穩健蹬地直立，避免上背前垮。',
      eccentric: '屈髖屈膝垂直下蹲至手肘接近大腿內側，全程保持核心剛性。'
    },
    mistakes: ['手肘下垂導致槓鈴前滑與嚴重駝背。', '起步重量過大讓肘窩疼痛難以專注下肢發力。', '下蹲時膝蓋內夾。'],
    concepts: { antagonist: ['bb_rdl', 'bb_good_morning'], surrounding: ['bw_dead_bug', 'cable_pallof_press'], multiAngle: ['bb_front_squat', 'bb_back_squat', 'db_goblet_squat'] }, conceptNote: '前側低重心負重迫使軀幹極度直立，同時打造鋼鐵上背與核心剛性。',
    stretches: ['st_hip_flexor_lunge', 'st_child_pose', 'st_smr_rhomboids']
  },
  {
    id: 'cable_pull_through', name: '纜繩胯下硬舉', en: 'Cable Pull-Through',
    muscle: 'legs', secondary: ['back', 'core'], equipment: 'cable', type: 'compound', difficulty: '入門', pose: 'rdl',
    defaultSets: 3, defaultReps: 14, defaultWeight: 25, unit: '下',
    primaryMuscles: ['臀大肌', '膕繩肌'], secondaryMuscles: ['下背穩定肌群', '核心'],
    tags: ['hinge', 'glute', 'low_back_friendly'],
    breathing: '屈髖向後吸氣 · 夾臀伸髖呼氣',
    guide: {
      setup: '滑輪調至最低位並裝上繩索，背對機器跨步站在繩索上方，雙手從胯下伸出緊握繩結，往前走兩步拉出張力。',
      concentric: '臀部向前推進夾緊站直，手臂全程伸直只當掛鉤，切勿用手拉繩。',
      eccentric: '微彎膝蓋，屁股順著纜繩拉力向後水平折疊至腿後有明顯拉伸感。'
    },
    mistakes: ['用手臂彎舉拉繩索而非用臀部推動。', '站直時過度挺腰後仰擠壓下背。', '蹲得太深變成深蹲而非髖鉸鏈。'],
    concepts: { antagonist: ['machine_leg_ext'], surrounding: ['bw_glute_bridge', 'band_clamshell'], multiAngle: ['kb_swing', 'bb_hip_thrust', 'bb_rdl'] }, conceptNote: '零脊柱垂直壓迫、張力方向完美對準伸髖軌跡的練臀與髖鉸鏈入門首選。',
    stretches: ['st_pigeon', 'st_seated_hamstring', 'st_smr_piriformis']
  },

  // --- 核心與脊椎控制 (4) ---
  {
    id: 'bw_copenhagen_plank', name: '哥本哈根側棒式', en: 'Copenhagen Plank',
    muscle: 'core', secondary: ['legs'], equipment: 'bodyweight', type: 'isolation', difficulty: '進階', pose: 'side_plank',
    defaultSets: 3, defaultReps: 28, defaultWeight: 0, unit: '秒',
    primaryMuscles: ['大腿內收肌群', '腹斜肌'], secondaryMuscles: ['核心深層穩定', '肩胛穩定'],
    tags: ['core', 'anti_lateral', 'adductor', 'injury_prevention', 'coreFatigue'],
    breathing: '保持均勻鼻吸口吐，切勿憋氣',
    guide: {
      setup: '側臥於長凳旁，下方前臂撐地（手肘在肩正下方），將上方小腿內側（進階放腳踝、入門放膝蓋）架在凳面上。',
      concentric: '上方大腿內側發力下壓凳面，將骨盆與下方腿抬離地面，身體從頭到腳呈一條直線。',
      eccentric: '穩定維持骨盆不掉、不前後旋轉，時間到後緩慢放下換邊。'
    },
    mistakes: ['骨盆下沉或身體向後翻轉。', '入門就放腳踝導致鼠蹊部過度拉扯（應先從屈膝放膝蓋開始）。', '支撐側肩膀聳肩壓迫。'],
    concepts: { antagonist: ['machine_hip_abduction', 'band_monster_walk'], surrounding: ['bw_side_plank', 'bw_dead_bug'], multiAngle: ['machine_hip_adduction', 'db_lateral_lunge'] }, conceptNote: '職業足球與跑步界公認預防腹股溝拉傷的第一名側向核心動作。',
    stretches: ['st_butterfly', 'st_side_bend', 'st_smr_adductor']
  },
  {
    id: 'bw_dragon_flag', name: '龍旗', en: 'Dragon Flag',
    muscle: 'core', secondary: ['back'], equipment: 'bodyweight', type: 'compound', difficulty: '進階', pose: 'reverse_crunch',
    defaultSets: 3, defaultReps: 7, defaultWeight: 0, unit: '下',
    primaryMuscles: ['腹直肌（全段極限負荷）'], secondaryMuscles: ['背闊肌穩定', '髖屈肌', '臀大肌'],
    tags: ['core', 'anti_extension', 'calisthenics', 'coreFatigue'],
    breathing: '下放前深吸鎖核心 · 下放與拉起時短促控氣呼氣',
    guide: {
      setup: '仰臥於穩固臥推凳，雙手向後緊抓頭頂後方凳緣，只有上背與肩胛接觸凳面（切勿用頸椎承重）。',
      concentric: '全身繃緊成一塊剛性木板，向上舉起至接近垂直位置（入門可先縮腿或單腿）。',
      eccentric: '夾緊臀部與核心，極慢速 3–4 秒將身體整體筆直下放至接近凳面不觸碰。'
    },
    mistakes: ['下放時腰部反弓折斷（代表負荷過大，應退階單腿或屈膝）。', '把重量壓在脖子上而非上背肩胛。', '髖部折彎變成普通舉腿。'],
    concepts: { antagonist: ['bw_back_extension', 'bw_superman'], surrounding: ['bw_dead_bug', 'bw_hollow_hold'], multiAngle: ['bw_ab_wheel', 'pullup_hanging_leg_raise', 'cable_crunch'] }, conceptNote: '李小龍經典標誌動作，將抗伸展核心張力推向徒手訓練天花板。',
    stretches: ['st_cobra', 'st_child_pose', 'st_supine_twist']
  },
  {
    id: 'bw_l_sit', name: 'L 字支撐', en: 'L-Sit Hold',
    muscle: 'core', secondary: ['arms', 'shoulders', 'legs'], equipment: 'pullup_bar', type: 'compound', difficulty: '進階', pose: 'hanging_leg_raise',
    defaultSets: 3, defaultReps: 23, defaultWeight: 0, unit: '秒',
    primaryMuscles: ['腹直肌', '髂腰肌與股四頭肌'], secondaryMuscles: ['三頭肌', '下斜方肌壓肩', '前臂握力'],
    tags: ['core', 'calisthenics', 'isometric', 'coreFatigue'],
    breathing: '保持短促平穩呼吸，維持壓肩與繃腹',
    guide: {
      setup: '於單槓、雙槓或地上平行握把支撐身體，主動用力下壓肩膀遠離耳朵。',
      concentric: '雙腿併攏伸直抬起至與軀幹呈 90°「L」字型（入門可單腳伸直或屈膝團身）。',
      eccentric: '維持股四頭繃緊、膝蓋打直與核心穩定至目標秒數，再緩慢放下。'
    },
    mistakes: ['聳肩縮脖子導致肩胛不穩定。', '雙腿下垂低於水平線。', '憋氣臉紅，忘記保持淺而穩的呼吸。'],
    concepts: { antagonist: ['bw_back_extension'], surrounding: ['bw_scapular_pushup', 'bw_dead_bug'], multiAngle: ['bw_hollow_hold', 'pullup_hanging_leg_raise', 'bw_v_up'] }, conceptNote: '同步鍛鍊下壓肩胛穩定度、腹肌靜態耐力與主動抬腿力量的體操基石。',
    stretches: ['st_seated_hamstring', 'st_hip_flexor_lunge', 'st_wrist_flexor']
  },
  {
    id: 'bb_jefferson_curl', name: '傑佛遜捲背', en: 'Jefferson Curl',
    muscle: 'core', secondary: ['back', 'legs'], equipment: 'barbell', type: 'isolation', difficulty: '中階', pose: 'rdl',
    defaultSets: 3, defaultReps: 8, defaultWeight: 10, unit: '下', tempo: '4-1-2-0',
    primaryMuscles: ['豎脊肌（節段控制）', '膕繩肌深度拉伸'], secondaryMuscles: ['深層核心', '小腿後側'],
    tags: ['mobility', 'spine', 'posterior_chain', 'spinalLoad', 'lowerBack'],
    breathing: '逐節下捲緩慢呼氣 · 逐節捲回吸氣',
    guide: {
      setup: '站在穩固木箱或踏板邊緣，雙腳併攏膝蓋保持伸直，雙手握輕重量啞鈴或空槓（切忌大重量）。',
      concentric: '從最底端反向依序由下背、中背、上背到頭部，一節一節緩慢捲回直立。',
      eccentric: '先收下巴，再依序讓頸椎、胸椎、腰椎像串珠般一節節緩慢向下捲曲，感受整個後側鏈延展。'
    },
    mistakes: ['急著上大重量（本動作強調輕重量慢速控制，絕非大重量硬舉）。', '速度過快直接折腰下去，沒有逐節控制。', '急性椎間盤突出或下背疼痛期請先避免。'],
    concepts: { antagonist: ['bw_ab_wheel'], surrounding: ['bw_dead_bug', 'bw_bird_dog'], multiAngle: ['bb_rdl', 'bb_good_morning', 'db_rdl'] }, conceptNote: '透過極輕負荷教會脊椎在屈曲角度下保持可控張力，大幅提升後側鏈柔韌度。',
    stretches: ['st_cat_cow', 'st_child_pose', 'st_seated_hamstring']
  },

  // --- 全身功能／體操 (4) ---
  {
    id: 'kb_turkish_getup', name: '壺鈴土耳其起身', en: 'Kettlebell Turkish Get-Up',
    muscle: 'power', secondary: ['shoulders', 'core', 'legs'], equipment: 'kettlebell', type: 'compound', difficulty: '進階', pose: 'ohp',
    defaultSets: 3, defaultReps: 4, defaultWeight: 12, unit: '下', tempo: '慢速控制',
    primaryMuscles: ['肩袖與肩部動態穩定', '全核心控制'], secondaryMuscles: ['臀腿單邊發力', '胸椎與髖活動度'],
    tags: ['full_body', 'kettlebell', 'stability', 'shoulder_health', 'overheadPress', 'coreFatigue', 'anteriorDelt'],
    breathing: '每個轉換階段吸氣穩核、發力推起時呼氣',
    guide: {
      setup: '仰躺單手握壺鈴垂直舉向天花板，手肘鎖直、視線全程緊盯壺鈴，同側屈膝踩地。',
      concentric: '依序完成：翻身撐肘 → 撐掌 → 挺髖穿腿至高跪姿 → 站起直立，全程保持手臂垂直地面。',
      eccentric: '以完全相反的步驟（後弓步 → 手撐地 → 穿腿坐下 → 撐肘躺回）慢速受控回到地面。'
    },
    mistakes: ['視線離開壺鈴導致肩關節失穩。', '為了站起來而彎曲手肘或聳肩。', '動作過快跳過停頓檢查點。'],
    concepts: { antagonist: ['cable_woodchop'], surrounding: ['bw_side_plank', 'cable_external_rotation'], multiAngle: ['kb_windmill', 'db_suitcase_carry', 'db_farmer_walk'] }, conceptNote: '一招串聯仰躺到站立的七大動作模式，全方位打造無懈可擊的肩部穩定與全身協調。',
    stretches: ['st_world_greatest', 'st_open_book', 'st_90_90_hip']
  },
  {
    id: 'bw_handstand_pushup', name: '倒立撐', en: 'Handstand Push-Up',
    muscle: 'shoulders', secondary: ['arms', 'core'], equipment: 'bodyweight', type: 'compound', difficulty: '進階', pose: 'pike_pushup',
    defaultSets: 3, defaultReps: 7, defaultWeight: 0, unit: '下',
    primaryMuscles: ['三角肌前束與中束', '肱三頭肌'], secondaryMuscles: ['上斜方肌', '核心抗伸展'],
    tags: ['vertical_push', 'calisthenics', 'overhead', 'overheadPress', 'anteriorDelt', 'heavyPress'],
    breathing: '受控下放吸氣 · 全力垂直推起呼氣',
    guide: {
      setup: '面對或背對牆壁進入靠牆倒立（建議頭頂下方放軟墊），雙手略寬於肩、核心與臀部夾緊不塌腰。',
      concentric: '雙手用力垂直推地，手肘內收約 45° 向前而非完全外展，推回完全鎖直倒立。',
      eccentric: '受控慢速下放至頭頂輕觸雙手前方三角點（形成三點支撐而非與雙手一直線）。'
    },
    mistakes: ['下背過度反弓成香蕉腰。', '頭頂直落在雙手連線中間導致肩關節壓力過大。', '下放失去控制直接撞擊頭頂。'],
    concepts: { antagonist: ['bw_pullup', 'cable_lat_pulldown'], surrounding: ['cable_face_pull', 'cable_external_rotation'], multiAngle: ['bw_pike_pushup', 'db_ohp', 'bb_ohp'] }, conceptNote: '等同自身體重的極限垂直推舉，徒手練出飽滿立體肩部的終極目標。',
    stretches: ['st_wrist_flexor', 'st_overhead_tricep', 'st_child_pose']
  },
  {
    id: 'bw_muscle_up', name: '雙力臂', en: 'Muscle-Up',
    muscle: 'power', secondary: ['back', 'chest', 'arms', 'core'], equipment: 'pullup_bar', type: 'power', difficulty: '進階', pose: 'pullup',
    defaultSets: 4, defaultReps: 4, defaultWeight: 0, unit: '下',
    primaryMuscles: ['背闊肌（高拉爆發）', '胸大肌與三頭肌（過槓推起）'], secondaryMuscles: ['前臂與假握力', '核心擺動控制'],
    tags: ['vertical_pull', 'vertical_push', 'calisthenics', 'explosive', 'overheadPress', 'anteriorDelt', 'gripHeavy', 'verticalPull', 'backCompound'],
    breathing: '起拉前吸氣 · 爆發高拉過槓與推起時呼氣',
    guide: {
      setup: '雙手略寬於肩緊握單槓（力量式可用假握），核心繃緊準備進行高拉爆發。',
      concentric: '爆發力將胸口甚至下腹拉向單槓，順勢快速翻腕將上身壓過槓上，最後像直槓撐體般推直雙臂。',
      eccentric: '受控將身體降回槓下，維持張力緩衝落回懸垂位，避免急墜拉傷肩關節。'
    },
    mistakes: ['單手先過槓（雞翅式）造成單邊肩肘極高受傷風險。', '基礎爆發引體高度不足就硬甩。', '翻腕太慢卡在胸口無法過渡。'],
    concepts: { antagonist: ['dip_tricep'], surrounding: ['bw_scapular_pullup', 'iso_dead_hang'], multiAngle: ['bw_pullup', 'bw_chinup', 'machine_assisted_pullup'] }, conceptNote: '街頭健身指標動作，完美結合垂直爆發拉、過渡轉換與直槓推力。',
    stretches: ['st_door_chest', 'st_child_pose', 'st_wrist_flexor']
  },
  {
    id: 'bb_clean_and_jerk', name: '挺舉', en: 'Clean and Jerk',
    muscle: 'power', secondary: ['legs', 'shoulders', 'back', 'core'], equipment: 'barbell', type: 'power', difficulty: '進階', pose: 'power_clean',
    defaultSets: 5, defaultReps: 3, defaultWeight: 40, unit: '下', tempo: 'X-0-X-0',
    primaryMuscles: ['下肢三關節爆發（髖膝踝）', '上肢過頭鎖定'], secondaryMuscles: ['斜方肌與上背', '核心剛性'],
    tags: ['olympic', 'powerCompound', 'full_body', 'explosive', 'spinalLoad', 'overheadPress', 'gripHeavy', 'heavyCompound'],
    breathing: '提槓前深吸腹壓 · 接槓與上挺鎖定後呼氣',
    guide: {
      setup: '槓鈴置於腳掌中線上方，標準硬舉起手勢，背部挺直、胸口抬起。',
      concentric: '第一段爆發伸髖高翻將槓鈴接於前肩架位；站穩後微屈膝蓄力再爆發蹬起上挺（分腿或半蹲接槓），雙臂完全鎖直過頭。',
      eccentric: '穩定控制後將槓鈴先落回前肩或安全放回舉重地墊，重整呼吸再做下一反覆。'
    },
    mistakes: ['過早用手臂彎舉拉槓而非靠伸髖爆發加速。', '上挺時沒有下潛接槓變成純肩推。', '接槓時手肘太低導致手腕承受過大壓力。'],
    concepts: { antagonist: ['cable_crunch'], surrounding: ['bw_plank', 'db_farmer_walk'], multiAngle: ['bb_power_clean', 'kb_snatch', 'db_hang_high_pull'] }, conceptNote: '奧林匹克舉重雙王牌之一，能最大化全身神經招募與功率輸出（RFD）。',
    stretches: ['st_world_greatest', 'st_wrist_flexor', 'st_hip_flexor_lunge']
  }
];


// =========================================================================
// EXERCISE DATABASE PART 6: 12 HIGH-UTILITY ESSENTIALS (NEW IN v9.4)
// =========================================================================
const EXERCISES_PART6_ESSENTIALS = [
  // --- 腿臀與護膝激活 (5) ---
  {
    id: 'db_reverse_lunge', name: '後跨步弓箭步', en: 'Reverse Lunge',
    muscle: 'legs', secondary: ['core'], equipment: 'dumbbell', type: 'compound', difficulty: '入門', pose: 'lunge',
    defaultSets: 3, defaultReps: 11, defaultWeight: 12, unit: '下',
    primaryMuscles: ['臀大肌', '股四頭肌'], secondaryMuscles: ['膕繩肌', '臀中肌（骨盆穩定）', '核心'],
    tags: ['lunge', 'unilateral', 'knee_friendly', 'glute', 'legCompound'],
    breathing: '後跨下蹲吸氣 · 前腳蹬起呼氣',
    guide: {
      setup: '雙手持啞鈴垂於身體兩側，雙腳與髖同寬站穩，核心微收挺胸。',
      concentric: '前腳全腳掌踩實發力垂直蹬起，將後腳收回起始位（切勿靠後腳彈跳借力）。',
      eccentric: '單腳向後大步跨出並受控下蹲至雙膝約 90°，前小腿接近垂直地面。'
    },
    mistakes: ['前腳膝蓋明顯內扣或腳跟浮起。', '步距太窄像走鋼索導致重心不穩。', '起身時過度靠後腳尖蹬地而非前腳臀腿發力。'],
    concepts: { antagonist: ['machine_leg_curl'], surrounding: ['band_monster_walk', 'band_clamshell'], multiAngle: ['db_walking_lunge', 'db_bulgarian_split', 'db_step_up'] }, conceptNote: '相較前跨弓箭步大幅降低膝關節剪力，更適合膝蓋敏感者與強化臀大肌。',
    stretches: ['st_hip_flexor_lunge', 'st_pigeon', 'st_standing_quad']
  },
  {
    id: 'bw_cossack_squat', name: '哥薩克側蹲', en: 'Cossack Squat',
    muscle: 'legs', secondary: ['core'], equipment: 'bodyweight', type: 'compound', difficulty: '中階', pose: 'squat',
    defaultSets: 3, defaultReps: 9, defaultWeight: 0, unit: '下',
    primaryMuscles: ['大腿內收肌群', '股四頭肌', '臀大肌'], secondaryMuscles: ['髖關節活動度', '踝背屈', '核心'],
    tags: ['squat', 'frontal_plane', 'mobility', 'unilateral', 'legCompound'],
    breathing: '側蹲下沉吸氣 · 蹬地換邊呼氣',
    guide: {
      setup: '雙腳大幅張開約兩倍肩寬，腳尖微向外展約 30°，雙手前舉維持平衡。',
      concentric: '蹲側全腳掌踩緊發力推回正中（或貼地低重心直接平移換另一側）。',
      eccentric: '重心平移至一側深蹲到底，另一腿保持完全伸直、腳尖可自然朝天勾起。'
    },
    mistakes: ['下蹲側腳跟離地（可先縮小幅度或腳跟墊高）。', '上半身過度前趴駝背。', '蹲側膝蓋往內塌陷沒有對準腳尖方向。'],
    concepts: { antagonist: ['machine_hip_abduction'], surrounding: ['band_monster_walk', 'bw_copenhagen_plank'], multiAngle: ['db_lateral_lunge', 'machine_hip_adduction', 'db_sumo_squat'] }, conceptNote: '少數同時鍛鍊額狀面側向力量、內收肌柔韌度與深層開髖的黃金單腿動作。',
    stretches: ['st_butterfly', 'st_90_90_hip', 'st_smr_adductor']
  },
  {
    id: 'db_heel_elevated_goblet', name: '墊高腳跟高腳杯深蹲', en: 'Heel-Elevated Goblet Squat',
    muscle: 'legs', secondary: ['core'], equipment: 'dumbbell', type: 'compound', difficulty: '入門', pose: 'squat',
    defaultSets: 4, defaultReps: 11, defaultWeight: 16, unit: '下',
    primaryMuscles: ['股四頭肌（全行程拉伸）'], secondaryMuscles: ['臀大肌', '上背核心穩定'],
    tags: ['squat', 'quad', 'ankle_friendly', 'legCompound'],
    breathing: '深蹲到底吸氣 · 垂直蹬起呼氣',
    guide: {
      setup: '雙腳腳跟踩在 2.5–5 kg 槓片或深蹲斜板上，雙手於胸前捧穩啞鈴，手肘自然下垂。',
      concentric: '維持極度直立軀幹，股四頭主導發力垂直推起至膝蓋微留彈性不鎖死。',
      eccentric: '膝蓋順腳尖方向充分前移深蹲至大腿後側貼近小腿，全程不翹尾骨。'
    },
    mistakes: ['腳跟墊高後重心過前導致腳跟滑落。', '啞鈴離胸口太遠造成下背痠痛。', '底部速度過快用關節彈起。'],
    concepts: { antagonist: ['machine_leg_curl', 'bw_nordic_curl'], surrounding: ['db_calf_raise', 'bw_tibialis_raise'], multiAngle: ['machine_hack_squat', 'bw_sissy_squat', 'db_goblet_squat'] }, conceptNote: '透過墊高腳跟解放踝關節限制，讓股四頭肌獲得接近哈克深蹲的極致張力。',
    stretches: ['st_standing_quad', 'st_soleus_bent_calf', 'st_smr_quad']
  },
  {
    id: 'band_monster_walk', name: '彈力帶側走／怪獸走', en: 'Monster Walk',
    muscle: 'legs', secondary: ['core'], equipment: 'band', type: 'isolation', difficulty: '入門', pose: 'squat',
    defaultSets: 3, defaultReps: 18, defaultWeight: 0, unit: '下',
    primaryMuscles: ['臀中肌', '臀小肌'], secondaryMuscles: ['髖外旋肌群', '核心穩定'],
    tags: ['glute', 'activation', 'knee_friendly', 'band'],
    breathing: '保持平順自然呼吸，維持髖部穩定',
    guide: {
      setup: '將迷你彈力帶套於膝蓋上方或腳踝處，呈四分之一半蹲運動員預備姿，雙腳張開拉出張力。',
      concentric: '維持膝蓋對準腳尖，向側面（或斜前方）一小步一小步穩定邁出，感受臀部外側明顯灼熱。',
      eccentric: '跟進腳受控收回但仍保留彈力帶張力，切勿讓雙腳併攏失去阻力。'
    },
    mistakes: ['上半身左右大幅搖擺代償而非用臀外側推開。', '站得太直沒微蹲導致只用到大腿前側。', '腳尖過度外八讓闊筋膜張肌搶功。'],
    concepts: { antagonist: ['machine_hip_adduction', 'bw_copenhagen_plank'], surrounding: ['bw_glute_bridge', 'bw_side_plank'], multiAngle: ['machine_hip_abduction', 'band_clamshell', 'cable_glute_kickback'] }, conceptNote: '深蹲與跑步前最有效的臀中肌喚醒動作，大幅預防膝內扣與跑步膝不適。',
    stretches: ['st_figure4', 'st_pigeon', 'st_smr_piriformis']
  },
  {
    id: 'band_clamshell', name: '彈力帶蚌殼式', en: 'Banded Clamshell',
    muscle: 'legs', secondary: ['core'], equipment: 'band', type: 'isolation', difficulty: '入門', pose: 'glute_bridge',
    defaultSets: 3, defaultReps: 18, defaultWeight: 0, unit: '下',
    primaryMuscles: ['臀中肌', '臀大肌上束'], secondaryMuscles: ['髖深層外旋肌群'],
    tags: ['glute', 'activation', 'rehab', 'band'],
    breathing: '開膝呼氣 · 慢放回原位吸氣',
    guide: {
      setup: '彈力帶套於雙膝上方，側臥屈膝約 45–60°，雙腳腳踝併攏，骨盆垂直地面不向後倒。',
      concentric: '維持雙腳腳掌相貼，用上方臀部外側發力將上方膝蓋像開蚌殼般向上打開，頂峰停留 1 秒。',
      eccentric: '控制 2 秒緩慢合回，在張力完全消失前即進行下一次。'
    },
    mistakes: ['為了把膝蓋打得更高而讓整個骨盆往後翻轉（最重要禁區）。', '下背用力代償扭動。', '速度過快沒有頂峰收縮感。'],
    concepts: { antagonist: ['machine_hip_adduction'], surrounding: ['bw_glute_bridge', 'bw_side_plank'], multiAngle: ['machine_hip_abduction', 'band_monster_walk', 'cable_glute_kickback'] }, conceptNote: '零關節衝擊的臀中肌孤立與復健王牌，新手與久坐族必練。',
    stretches: ['st_figure4', 'st_smr_piriformis']
  },

  // --- 肩袖護肩與引體基礎 (2) ---
  {
    id: 'cable_external_rotation', name: '纜繩肩外旋', en: 'Cable External Rotation',
    muscle: 'shoulders', secondary: ['back'], equipment: 'cable', type: 'isolation', difficulty: '入門', pose: 'face_pull',
    defaultSets: 3, defaultReps: 18, defaultWeight: 5, unit: '下',
    primaryMuscles: ['棘下肌', '小圓肌（肩袖外旋）'], secondaryMuscles: ['三角肌後束', '中下斜方肌'],
    tags: ['shoulder_health', 'rotator_cuff', 'rehab', 'cable', 'rearDelt'],
    breathing: '向外旋轉呼氣 · 慢放還原吸氣',
    guide: {
      setup: '滑輪調至手肘高度，側身站立以外側手握把手，手肘屈曲 90° 並夾緊身側（可夾捲毛巾防外開）。',
      concentric: '以上臂為固定軸心，將前臂平順向外側旋轉拉開至舒適極限，感受肩胛骨後方深層收縮。',
      eccentric: '控制 2–3 秒慢放回腹部前方，全程維持低重量高精準度。'
    },
    mistakes: ['重量太重導致手肘離開身體或靠轉動軀幹硬拉。', '聳肩用上斜方肌代償。', '手腕彎折借力。'],
    concepts: { antagonist: ['db_bench_press', 'machine_chest_press'], surrounding: ['cable_face_pull', 'band_pull_apart', 'bw_prone_ytw'], multiAngle: ['db_rear_fly', 'reverse_pec_deck'] }, conceptNote: '平衡臥推造成的肩內旋緊繃，預防肩峰夾擠與旋轉肌袖發炎的第一道防線。',
    stretches: ['st_cross_shoulder', 'st_sleeper_stretch', 'st_door_chest']
  },
  {
    id: 'bw_scapular_pullup', name: '肩胛引體向上', en: 'Scapular Pull-Up',
    muscle: 'back', secondary: ['shoulders', 'arms'], equipment: 'pullup_bar', type: 'isolation', difficulty: '入門', pose: 'pullup',
    defaultSets: 3, defaultReps: 13, defaultWeight: 0, unit: '下',
    primaryMuscles: ['下斜方肌', '背闊肌起始啟動'], secondaryMuscles: ['菱形肌', '前臂握力'],
    tags: ['vertical_pull', 'scapular', 'calisthenics', 'shoulder_health', 'verticalPull', 'gripHeavy'],
    breathing: '沉肩上提呼氣 · 放鬆回懸垂吸氣',
    guide: {
      setup: '雙手正握單槓略寬於肩，雙臂完全伸直自然懸垂，讓肩膀輕微上提靠近耳朵。',
      concentric: '全程保持雙肘完全打直不彎曲，純靠肩胛骨用力「下壓與微內收」將身體向上提拉數公分，停留 1 秒。',
      eccentric: '受控緩慢放鬆回完全伸展懸垂位，感受背闊與肩胛滑動。'
    },
    mistakes: ['彎曲手肘變成半程引體向上。', '過度後仰甩動身體借力。', '動作太快沒有在頂峰停頓感受下壓感。'],
    concepts: { antagonist: ['db_ohp', 'bw_handstand_pushup'], surrounding: ['iso_dead_hang', 'cable_face_pull'], multiAngle: ['bw_pullup', 'cable_lat_pulldown', 'machine_assisted_pullup'] }, conceptNote: '所有引體向上與下拉動作的第一步啟動機制，徹底告別聳肩練背問題。',
    stretches: ['st_child_pose', 'st_wall_angel', 'st_smr_lats']
  },

  // --- 手臂精雕 (3) ---
  {
    id: 'db_spider_curl', name: '蜘蛛彎舉', en: 'Spider Curl',
    muscle: 'arms', secondary: [], equipment: 'dumbbell', type: 'isolation', difficulty: '中階', pose: 'bicep_curl',
    defaultSets: 3, defaultReps: 11, defaultWeight: 8, unit: '下',
    primaryMuscles: ['肱二頭肌（短頭頂峰收縮）'], secondaryMuscles: ['肱肌', '前臂屈肌'],
    tags: ['bicep', 'isolation', 'strict', 'bicepsIsolation'],
    breathing: '彎舉擠壓呼氣 · 慢放伸直吸氣',
    guide: {
      setup: '將上斜凳調至約 45°，胸口俯貼靠墊，雙手持啞鈴自然垂直向下垂落於身體前方。',
      concentric: '固定上臂垂直不動，純靠屈肘將啞鈴彎舉至最高點，頂峰用力擠壓二頭肌 1 秒。',
      eccentric: '控制 2–3 秒慢放至手臂幾乎完全伸直，不靠慣性甩動。'
    },
    mistakes: ['上臂跟著向後擺動變成划船借力。', '胸口離開靠墊用腰背發力。', '重量過重無法在頂峰停留。'],
    concepts: { antagonist: ['cable_tricep_pushdown', 'db_skullcrusher'], surrounding: ['db_wrist_curl'], multiAngle: ['db_incline_curl', 'machine_preacher_curl', 'db_concentration_curl'] }, conceptNote: '俯臥支撐完全鎖死身體擺動，在二頭肌縮短位提供最高張力，與上斜啞鈴彎舉互補。',
    stretches: ['st_wall_bicep', 'st_wrist_flexor']
  },
  {
    id: 'db_zottman_curl', name: '佐特曼彎舉', en: 'Zottman Curl',
    muscle: 'arms', secondary: [], equipment: 'dumbbell', type: 'isolation', difficulty: '中階', pose: 'bicep_curl',
    defaultSets: 3, defaultReps: 11, defaultWeight: 10, unit: '下',
    primaryMuscles: ['肱二頭肌', '肱橈肌（前臂厚實）'], secondaryMuscles: ['肱肌', '前臂伸肌群'],
    tags: ['bicep', 'forearm', 'eccentric', 'bicepsIsolation'],
    breathing: '正手舉起呼氣 · 翻掌反手慢放吸氣',
    guide: {
      setup: '站姿雙手掌心朝前握啞鈴垂於身側，手肘緊貼軀幹兩側。',
      concentric: '以標準掌心朝上（旋後）姿勢將啞鈴彎舉至肩前頂峰，接著在最高點將雙手翻轉為掌心朝下（旋前）。',
      eccentric: '維持反手（掌心朝下）極慢速 3 秒控制下放回大腿前側，底端再翻回掌心朝上。'
    },
    mistakes: ['反手下放太快浪費了最強的肱橈肌離心刺激。', '手肘在翻腕時大幅前移或外開。', '選用過大重量導致反手階段失控砸下。'],
    concepts: { antagonist: ['cable_tricep_pushdown'], surrounding: ['db_wrist_curl', 'db_reverse_wrist_curl'], multiAngle: ['db_hammer_curl', 'bb_reverse_curl', 'db_bicep_curl'] }, conceptNote: '一動作同時搞定二頭肌向心爆發與前臂／肱橈肌超負荷離心訓練的高效經典。',
    stretches: ['st_wall_bicep', 'st_wrist_flexor', 'st_wrist_extensor']
  },
  {
    id: 'bb_reverse_curl', name: '反手槓鈴彎舉', en: 'Reverse Barbell Curl',
    muscle: 'arms', secondary: [], equipment: 'barbell', type: 'isolation', difficulty: '入門', pose: 'bicep_curl',
    defaultSets: 3, defaultReps: 13, defaultWeight: 15, unit: '下',
    primaryMuscles: ['肱橈肌', '前臂伸肌群'], secondaryMuscles: ['肱肌', '肱二頭肌'],
    tags: ['forearm', 'bicep', 'grip', 'bicepsIsolation', 'gripHeavy'],
    breathing: '反手舉起呼氣 · 控制下放吸氣',
    guide: {
      setup: '雙手與肩同寬、掌心朝下（反握）握住直槓或 W 曲桿，手肘貼近身側、手腕保持中立不折腕。',
      concentric: '保持手背與前臂成一直線，屈肘將槓鈴穩定彎舉至胸前高度，感受前臂外側與上臂交界處飽滿發力。',
      eccentric: '慢放 2–3 秒回大腿前側，切勿甩腰借力。'
    },
    mistakes: ['舉起時手腕向後折曲或向下垂。', '手肘大幅向前抬起借用前三角肌。', '過度追求大重量導致動作變形。'],
    concepts: { antagonist: ['cable_tricep_pushdown', 'db_tricep_ext'], surrounding: ['db_wrist_curl'], multiAngle: ['db_hammer_curl', 'cable_hammer_curl', 'db_zottman_curl'] }, conceptNote: '打造厚實立體前臂與強化硬舉、引體握力耐力的必備手臂收尾動作。',
    stretches: ['st_wrist_extensor', 'st_wrist_flexor']
  },

  // --- 核心抗旋與體能 (2) ---
  {
    id: 'bw_plank_shoulder_tap', name: '棒式交替摸肩', en: 'Plank Shoulder Tap',
    muscle: 'core', secondary: ['shoulders'], equipment: 'bodyweight', type: 'compound', difficulty: '入門', pose: 'plank',
    defaultSets: 3, defaultReps: 18, defaultWeight: 0, unit: '下',
    primaryMuscles: ['腹橫肌', '腹斜肌（抗旋轉）'], secondaryMuscles: ['前鋸肌', '肩胛穩定肌群'],
    tags: ['core', 'anti_rotation', 'bodyweight', 'coreFatigue'],
    breathing: '抬手輕觸時短呼氣 · 落掌時吸氣',
    guide: {
      setup: '高位伏地挺身棒式支撐，雙手在肩正下方，雙腳略寬於肩增加骨盆抗旋轉底座。',
      concentric: '繃緊核心與臀部，緩慢抬起右手輕觸左肩並停留半秒，全程假想下背放了一杯水不可晃動。',
      eccentric: '受控將右手放回地面，再平穩換左手輕觸右肩交替進行。'
    },
    mistakes: ['每摸一次肩屁股就劇烈左右扭動（請把雙腳站寬並放慢速度）。', '腰部塌陷或臀部撅得太高。', '動作過快靠甩動完成。'],
    concepts: { antagonist: ['bw_back_extension'], surrounding: ['bw_dead_bug', 'cable_pallof_press'], multiAngle: ['bw_plank', 'bw_side_plank', 'bw_bear_crawl'] }, conceptNote: '零器材即可高效率建立中段抗旋轉剛性與單臂支撐肩穩定。',
    stretches: ['st_child_pose', 'st_wrist_flexor', 'st_cobra']
  },
  {
    id: 'bw_bear_crawl', name: '熊爬', en: 'Bear Crawl',
    muscle: 'core', secondary: ['shoulders', 'legs'], equipment: 'bodyweight', type: 'compound', difficulty: '中階', pose: 'plank',
    defaultSets: 3, defaultReps: 25, defaultWeight: 0, unit: '秒',
    primaryMuscles: ['全核心抗旋轉穩定', '前鋸肌與肩胛控制'], secondaryMuscles: ['股四頭肌等長耐力', '髖膝協調'],
    tags: ['core', 'full_body', 'conditioning', 'locomotion', 'coreFatigue'],
    breathing: '維持穩定節奏呼吸，核心全程微繃',
    guide: {
      setup: '四足跪姿，手腕在肩下、膝蓋在髖下，核心收緊將雙膝微微抬離地面約 3–5 公分，背部完全平直。',
      concentric: '以「對側手腳同步」小步向前爬行（右手配左腳、左手配右腳），全程保持膝蓋貼近地面不抬高。',
      eccentric: '到達距離後可反向倒退熊爬回到起點，維持骨盆與下背像桌面般平穩。'
    },
    mistakes: ['臀部越爬越高變成倒 V 字。', '同手同腳爬行失去交叉鏈核心整合效果。', '步幅太大導致腰部劇烈晃動。'],
    concepts: { antagonist: ['bw_back_extension'], surrounding: ['bw_dead_bug', 'bw_bird_dog'], multiAngle: ['bw_plank_shoulder_tap', 'bw_mountain_climber', 'bw_plank'] }, conceptNote: '結合原始移動模式、全身代謝燃脂與極致肩核心穩定的功能性神技。',
    stretches: ['st_child_pose', 'st_wrist_flexor', 'st_hip_flexor_lunge']
  },
  {
    id: 'band_leg_curl', name: '彈力帶站姿腿彎舉', en: 'Resistance Band Standing Leg Curl',
    muscle: 'legs', secondary: ['core'], equipment: 'band', type: 'isolation', difficulty: '入門', pose: 'leg_curl',
    defaultSets: 3, defaultReps: 15, defaultWeight: 0, unit: '下',
    primaryMuscles: ['腿後側膕繩肌'], secondaryMuscles: ['小腿腓腸肌', '臀大肌穩定'],
    tags: ['hamstring', 'unilateral', 'homeFriendly', 'hamstringIsolation'], breathing: '勾腿呼氣 · 慢放吸氣',
    guide: {
      setup: '將環狀彈力帶套於雙側腳踝，單腳站穩（可輕扶牆面或椅背保持平衡），核心微收、骨盆中立。',
      concentric: '呼氣固定大腿位置不前移，單側腿後側發力將腳跟往臀部方向勾起至膝蓋約 90°，頂峰停頓 1 秒。',
      eccentric: '吸氣對抗彈力帶拉力控制 2–3 秒緩慢下放回原位，雙側交替完成。'
    },
    mistakes: ['勾腿時骨盆前傾或腰部反弓代償。', '大腿跟著往後擺動變成髖伸而非膝屈。', '下放太快任由彈力帶彈回。'],
    concepts: { antagonist: ['machine_leg_ext', 'bw_air_squat'], surrounding: ['bw_glute_bridge', 'band_monster_walk'], multiAngle: ['machine_leg_curl', 'db_rdl'] },
    stretches: ['st_seated_hamstring', 'st_band_supine_hamstring', 'st_soleus_bent_calf']
  },
  {
    id: 'iso_dead_hang', name: '單槓靜態懸垂（死掛）', en: 'Dead Hang (Isometric)',
    muscle: 'back', secondary: ['arms', 'shoulders'], equipment: 'pullup_bar', type: 'isolation', difficulty: '基礎', pose: 'pullup',
    defaultSets: 3, defaultReps: 45, defaultWeight: 0, unit: '秒', tempo: '等長靜態停留',
    primaryMuscles: ['前臂屈肌（握力）', '背闊肌', '下斜方肌'], secondaryMuscles: ['肩袖與肩帶穩定', '深層核心'],
    tags: ['isometric', 'gripHeavy', 'pull'], breathing: '深長平穩鼻吸口呼，全程不憋氣',
    guide: {
      setup: '雙手正握單槓與肩同寬或略寬，手臂完全伸直雙腳離地懸垂，可選被動減壓（肩自然上提）或主動懸垂（微沉肩胛）。',
      concentric: '維持身體垂直穩定不前後擺盪，手指緊扣單槓感受前臂握力與脊椎溫和牽引減壓。',
      eccentric: '達目標秒數後屈膝有控制地雙腳落地，避免直接放手高處跳落。'
    },
    mistakes: ['憋氣導致血壓上升。', '身體劇烈左右搖晃。', '肩部已有急性夾擠疼痛卻勉強全放鬆懸掛。'],
    concepts: { antagonist: ['bw_pushup', 'db_bench_press'], surrounding: ['bw_scapular_pullup', 'cable_external_rotation'], multiAngle: ['iso_flexed_arm_hang', 'db_farmer_walk'] },
    stretches: ['st_wrist_flexor', 'st_band_lat_stretch', 'st_child_pose']
  },
  {
    id: 'iso_flexed_arm_hang', name: '單槓屈臂懸垂支撐', en: 'Flexed-Arm Hang (Isometric)',
    muscle: 'arms', secondary: ['back', 'core'], equipment: 'pullup_bar', type: 'compound', difficulty: '中階', pose: 'chinup',
    defaultSets: 3, defaultReps: 25, defaultWeight: 0, unit: '秒', tempo: '等長頂峰停留',
    primaryMuscles: ['肱二頭肌', '背闊肌'], secondaryMuscles: ['前臂屈肌（握力）', '腹直肌'],
    tags: ['isometric', 'pull', 'gripHeavy'], breathing: '短促平穩呼吸，核心微繃',
    guide: {
      setup: '採反手或對握握住單槓，踩箱或微跳至下巴高於單槓的頂峰位置（手肘充分屈曲靠近肋骨）。',
      concentric: '全身繃緊、雙腳併攏微前伸，用二頭肌與背闊肌全力對抗重力把下巴穩住於槓上。',
      eccentric: '力竭前控制 3 秒慢速離心下放至手臂伸直落地，切忌突然墜落拉傷手肘。'
    },
    mistakes: ['下巴仰頭硬撐但肩胛聳起。', '雙腿交叉亂踢借力。', '結束時直接放掉張力瞬間墜落。'],
    concepts: { antagonist: ['dip_tricep', 'bw_pushup'], surrounding: ['iso_dead_hang', 'bw_hollow_hold'], multiAngle: ['bw_chinup', 'db_hammer_curl'] },
    stretches: ['st_wall_bicep', 'st_wrist_flexor', 'st_child_pose']
  },
  {
    id: 'iso_glute_bridge_hold', name: '臀橋頂峰靜態支撐', en: 'Isometric Glute Bridge Hold',
    muscle: 'legs', secondary: ['core'], equipment: 'bodyweight', type: 'isolation', difficulty: '入門', pose: 'glute_bridge',
    defaultSets: 3, defaultReps: 40, defaultWeight: 0, unit: '秒', tempo: '等長頂峰停留',
    primaryMuscles: ['臀大肌', '腿後側膕繩肌'], secondaryMuscles: ['豎脊肌（下背）', '腹橫肌'],
    tags: ['isometric', 'gluteFocus', 'homeFriendly', 'glute'], breathing: '頂峰平穩呼氣收肋骨，維持骨盆後傾',
    guide: {
      setup: '仰躺屈膝，雙腳與髖同寬平踩地面、腳跟距臀部約一腳掌距離，雙手平放體側。',
      concentric: '腳跟發力推地將臀部抬至肩、髖、膝呈一直線，夾緊臀部並微收下肋骨防止腰部反弓，靜態停留。',
      eccentric: '計時結束後一節一節緩慢將脊椎與臀部放回瑜珈墊。'
    },
    mistakes: ['過度頂高導致下背反弓痠痛而非臀部發力。', '膝蓋向內塌陷。', '忘記呼吸憋氣。'],
    concepts: { antagonist: ['bw_wall_sit', 'bw_l_sit'], surrounding: ['bw_plank', 'band_clamshell'], multiAngle: ['bb_hip_thrust', 'bw_glute_bridge'] },
    stretches: ['st_figure4', 'st_pigeon', 'st_hip_flexor_lunge']
  },
  // --- v11.6 BIOMECHANICS, PLYOMETRIC STIFFNESS & LOADED MOBILITY (9) ---
  {
    id: 'bw_tibialis_raise', name: '靠牆脛前肌提舉', en: 'Wall Tibialis Raise',
    muscle: 'legs', secondary: [], equipment: 'bodyweight', type: 'isolation', difficulty: '入門', pose: 'calf_raise',
    defaultSets: 3, defaultReps: 20, defaultWeight: 0, unit: '下', tempo: '2-1-1-1',
    primaryMuscles: ['脛前肌'], secondaryMuscles: ['足踝背屈穩定肌'],
    tags: ['rehab', 'cardioLowImpact'], breathing: '勾腳吐氣 · 緩慢下放吸氣',
    guide: {
      setup: '背與臀部貼牆站立，雙腳向前跨出約 1.5–2 腳掌距離、膝蓋全程打直，腳跟撐地。',
      concentric: '吐氣盡最大幅度將腳尖向上勾起（足背屈）朝向脛骨，頂端停頓 1 秒感受小腿前側強烈痠脹。',
      eccentric: '吸氣控制 2 秒緩慢下放腳尖至接近地面（不完全放鬆觸地），保持張力連續完成。'
    },
    mistakes: ['膝蓋微彎代償，失去完整脛前肌行程。', '甩動身體借力或下放過快砸地。', '雙腳離牆太近導致阻力不足，可往前多跨半步加難度。'],
    concepts: { antagonist: ['db_calf_raise', 'db_single_leg_calf_raise'], surrounding: ['machine_seated_calf', 'bw_wall_sit'], multiAngle: ['db_heel_elevated_goblet', 'bw_pistol_squat'] },
    stretches: ['st_smr_tibialis', 'st_soleus_bent_calf', 'st_wall_calf_gastroc']
  },
  {
    id: 'db_reverse_wrist_curl', name: '啞鈴反手前臂腕伸展', en: 'Dumbbell Reverse Wrist Curl',
    muscle: 'arms', secondary: [], equipment: 'dumbbell', type: 'isolation', difficulty: '入門', pose: 'wrist_curl',
    defaultSets: 3, defaultReps: 15, defaultWeight: 4, unit: '下', tempo: '3-0-1-1',
    primaryMuscles: ['前臂伸肌群'], secondaryMuscles: ['肱橈肌'],
    tags: ['forearm', 'gripHeavy'], breathing: '伸腕上翻呼氣 · 慢放吸氣',
    guide: {
      setup: '坐姿將前臂平貼大腿或平椅，掌心朝下（旋前）正握輕啞鈴，手腕懸出椅緣外。',
      concentric: '呼氣僅靠手腕伸展將手背向上翻起至最高點，前臂全程貼穩不離位，頂峰停頓 1 秒。',
      eccentric: '吸氣花 3 秒緩慢控制手腕下放拉伸前臂背側，平衡前臂屈伸肌力預防網球肘。'
    },
    mistakes: ['重量太重導致整個前臂抬離支撐面借力。', '速度太快甩動手腕關節。', '過度追求重量而忽略前臂背側完整伸展與頂峰收縮。'],
    concepts: { antagonist: ['db_wrist_curl', 'db_farmer_walk'], surrounding: ['bb_reverse_curl', 'db_hammer_curl'], multiAngle: ['db_zottman_curl', 'cable_hammer_curl'] },
    stretches: ['st_wrist_extensor', 'st_wrist_flexor', 'st_ball_forearm']
  },
  {
    id: 'bw_scapular_pushup', name: '前鋸肌肩胛伏地挺身', en: 'Scapular Push-Up (Serratus Punch)',
    muscle: 'chest', altMuscles: ['shoulders'], secondary: ['shoulders', 'core'], equipment: 'bodyweight', type: 'isolation', difficulty: '入門', pose: 'pushup',
    defaultSets: 3, defaultReps: 15, defaultWeight: 0, unit: '下', tempo: '2-1-1-1',
    primaryMuscles: ['前鋸肌'], secondaryMuscles: ['胸大肌', '腹橫肌'],
    tags: ['coreStability', 'shoulder_health'], breathing: '推高前引呼氣 · 內收夾背吸氣',
    guide: {
      setup: '高棒式伏地挺身起始姿勢，雙手撐於肩正下方，手肘全程鎖直不彎曲、核心與臀部收緊成一直線。',
      concentric: '呼氣雙手用力推地將上背微微拱高，讓兩側肩胛骨主動向外前引（Protraction）打開，頂端停 1 秒啟動前鋸肌。',
      eccentric: '吸氣保持手臂伸直，受控讓胸口下沉使兩片肩胛骨向脊椎靠攏夾緊（Retraction），絕不塌腰。'
    },
    mistakes: ['手肘彎曲做成半程伏地挺身，失去前鋸肌孤立刺激。', '下放時腰部塌陷或抬頭折頸。', '聳肩把肩膀推向耳朵，應維持肩胛下壓遠離耳朵。'],
    concepts: { antagonist: ['bw_scapular_pullup', 'band_pull_apart'], surrounding: ['cable_face_pull', 'bw_prone_ytw'], multiAngle: ['bw_pushup', 'db_pullover'] },
    stretches: ['st_door_chest', 'st_wall_angel', 'st_child_pose']
  },
  {
    id: 'bw_prone_ytw', name: '俯臥 Y-T-W 肩胛穩定', en: 'Prone Y-T-W Raises',
    muscle: 'shoulders', altMuscles: ['back'], secondary: ['back'], equipment: 'bodyweight', type: 'isolation', difficulty: '入門', pose: 'superman',
    defaultSets: 3, defaultReps: 12, defaultWeight: 0, unit: '下', tempo: '2-0-1-2',
    primaryMuscles: ['下斜方肌', '三角肌後束'], secondaryMuscles: ['中斜方肌', '菱形肌', '肩袖肌群'],
    tags: ['rearDelt', 'shoulder_health'], breathing: '抬臂夾背呼氣 · 下放吸氣',
    guide: {
      setup: '俯臥於瑜珈墊或上斜椅上，額頭微離墊面保持頸椎中立，雙臂依序擺出 Y 字（大拇指朝上）、T 字與 W 字。',
      concentric: '呼氣先主動將肩胛骨向後下方沉收，再帶動雙臂平穩抬離地面，頂峰停留 2 秒感受下斜方與後束收縮。',
      eccentric: '吸氣慢速下放不甩動，強化肩胛上旋力偶並顯著改善圓肩與過頭推穩定度。'
    },
    mistakes: ['過度抬高下背反弓用腰代償，胸口只需貼穩或微離地。', '聳肩用上斜方硬拉手臂。', '盲目拿過重啞鈴導致肩峰夾擠，徒手或 1–2kg 即可。'],
    concepts: { antagonist: ['bw_scapular_pushup', 'db_bench_press'], surrounding: ['cable_external_rotation', 'cable_face_pull'], multiAngle: ['reverse_pec_deck', 'db_rear_fly'] },
    stretches: ['st_door_chest', 'st_open_book', 'st_wall_angel']
  },
  {
    id: 'plyo_pogo_jump', name: '阿基里斯腱彈簧跳（Pogo）', en: 'Pogo Jumps',
    muscle: 'power', secondary: ['legs'], equipment: 'bodyweight', type: 'power', difficulty: '中階', pose: 'jump_squat',
    defaultSets: 4, defaultReps: 15, defaultWeight: 0, unit: '下', tempo: 'X-0-X-0',
    primaryMuscles: ['小腿腓腸肌', '比目魚肌'], secondaryMuscles: ['股四頭肌', '核心穩定肌'],
    tags: ['plyometric', 'powerCompound', 'runningImpact'], breathing: '節奏性短促呼吸，核心全程鎖緊',
    guide: {
      setup: '雙腳與髖同寬站立、膝蓋僅微彎幾乎打直，雙手插腰或自然配合擺臂，保持全身像彈簧般緊繃。',
      concentric: '僅靠足踝與阿基里斯腱彈性瞬間蹬地垂直彈起，騰空時主動勾腳尖（Dorsiflexion）準備下一次觸地。',
      eccentric: '以前腳掌極短觸地時間（<0.2 秒）輕盈回彈，追求「快彈、低噪音、不蹲膝」的肌腱剛性訓練。'
    },
    mistakes: ['膝蓋大幅彎曲變成連續深蹲跳，失去阿基里斯腱彈性剛性刺激。', '腳跟重砸地面發出巨響，代表落地緩衝失控。', '練腿大重量疲勞後才做：應排在課表最前端神經新鮮時執行。'],
    concepts: { antagonist: ['bw_tibialis_raise', 'machine_seated_calf'], surrounding: ['plyo_depth_drop', 'db_single_leg_calf_raise'], multiAngle: ['plyo_box_jump', 'plyo_lateral_bound'] },
    stretches: ['st_wall_calf_gastroc', 'st_soleus_bent_calf', 'st_ball_plantar']
  },
  {
    id: 'kb_windmill', name: '壺鈴／啞鈴風車', en: 'Kettlebell Windmill',
    muscle: 'core', altMuscles: ['shoulders'], secondary: ['shoulders', 'legs'], equipment: 'kettlebell', type: 'compound', difficulty: '進階', pose: 'ohp',
    defaultSets: 3, defaultReps: 8, defaultWeight: 12, unit: '下', tempo: '3-1-2-0',
    primaryMuscles: ['腹斜肌', '腿後側膕繩肌'], secondaryMuscles: ['肩袖穩定肌', '臀中肌', '胸椎伸展肌'],
    tags: ['coreFatigue', 'overheadPress', 'hinge', 'unilateral'], breathing: '下折髖吸氣鎖核 · 推髖起身呼氣',
    guide: {
      setup: '單手將壺鈴推舉過頭鎖定垂直天花板，雙腳微寬於肩、腳尖共同轉向「無負重側」約 45°。',
      concentric: '呼氣夾緊臀部與側腹，將骨盆推回中立站直，視線全程緊盯上方壺鈴保持垂直支撐線。',
      eccentric: '吸氣將負重側臀部往後側方推（髖鉸鏈而非單純側彎腰），空手沿前腿內側滑下，同步感受胸椎旋轉與腿後伸展。'
    },
    mistakes: ['直接把腰往側邊折下去而非往後推髖，容易擠壓腰椎。', '上方手臂彎曲或偏移垂直線，造成肩關節極大壓力。', '初學急著用大重量：先從徒手或 6–8kg 建立肩髖聯動。'],
    concepts: { antagonist: ['bw_side_plank', 'db_suitcase_carry'], surrounding: ['kb_turkish_getup', 'bw_cossack_squat'], multiAngle: ['cable_woodchop', 'cable_pallof_press'] },
    stretches: ['st_side_bend', 'st_open_book', 'st_seated_hamstring']
  },
  {
    id: 'db_lateral_lunge', name: '啞鈴側向弓箭步', en: 'Dumbbell Lateral Lunge',
    muscle: 'legs', secondary: ['core'], equipment: 'dumbbell', type: 'compound', difficulty: '中階', pose: 'lunge',
    defaultSets: 3, defaultReps: 10, defaultWeight: 12, unit: '下', tempo: '3-1-1-0',
    primaryMuscles: ['大腿內收肌', '臀中肌', '股四頭肌'], secondaryMuscles: ['臀大肌', '腿後側膕繩肌', '核心肌群'],
    tags: ['legCompound', 'glute', 'unilateral'], breathing: '側跨下蹲吸氣 · 蹬地回正呼氣',
    guide: {
      setup: '雙手持啞鈴垂於體側（或雙手抱單顆於胸前），雙腳併攏站直、雙腳尖朝正前方。',
      concentric: '呼氣由側跨腿全腳掌發力蹬地推回起始站姿，順暢收緊臀中肌與內收肌。',
      eccentric: '吸氣向側面大跨一步，將臀部往後下方坐進該側髖關節（另一條腿保持伸直、腳掌貼地拉伸內收肌）。'
    },
    mistakes: ['側跨腳膝蓋大幅內扣或腳跟抬起。', '沒有往後推臀、變成單純膝蓋往前頂。', '伸直側腳掌外翻離地，削弱內收肌離心延展效果。'],
    concepts: { antagonist: ['machine_hip_abduction', 'band_monster_walk'], surrounding: ['bw_copenhagen_plank', 'machine_hip_adduction'], multiAngle: ['bw_cossack_squat', 'db_bulgarian_split'] },
    stretches: ['st_butterfly', 'st_smr_adductor', 'st_90_90_hip']
  },
  {
    id: 'smith_bench_press', name: '史密斯機平板臥推', en: 'Smith Machine Flat Bench Press',
    muscle: 'chest', secondary: ['shoulders', 'arms'], equipment: 'machine', type: 'compound', difficulty: '入門', pose: 'bench',
    defaultSets: 4, defaultReps: 10, defaultWeight: 50, unit: '下', tempo: '3-1-1-0',
    primaryMuscles: ['胸大肌中部'], secondaryMuscles: ['三角肌前束', '肱三頭肌'],
    tags: ['heavyPress', 'chestCompound', 'anteriorDelt', 'push'], breathing: '下放吸氣 · 推起呼氣',
    guide: {
      setup: '平椅置於史密斯機正中，調整位置使槓桿垂直落下時剛好對準下胸線（乳頭下方約 1–2 公分），肩胛收緊下沉。',
      concentric: '呼氣專注胸大肌中束發力沿固定軌道推起，頂端不完全鎖死手肘保持持續張力，非常適合安全逼近力竭。',
      eccentric: '吸氣控制 3 秒慢放至接近胸口，手肘與軀幹呈約 45–60° 角保護肩峰。'
    },
    mistakes: ['平椅位置沒對準，導致槓鈴落在鎖骨／頸部位置壓傷肩前側。', '手肘外張成 90° T 字型增加肩夾擠風險。', '忘記設定史密斯機下方安全止擋銷。'],
    concepts: { antagonist: ['machine_row', 'cable_seated_row'], surrounding: ['cable_face_pull', 'bw_scapular_pushup'], multiAngle: ['smith_incline_press', 'pec_deck_fly'] },
    stretches: ['st_door_chest', 'st_open_book', 'st_overhead_tricep']
  },
  {
    id: 'db_single_leg_calf_raise', name: '單腳站姿提踵', en: 'Single-Leg Standing Calf Raise',
    muscle: 'legs', secondary: [], equipment: 'dumbbell', type: 'isolation', difficulty: '入門', pose: 'calf_raise',
    defaultSets: 3, defaultReps: 15, defaultWeight: 10, unit: '下', tempo: '2-2-1-1',
    primaryMuscles: ['小腿腓腸肌'], secondaryMuscles: ['比目魚肌', '足底穩定肌'],
    tags: ['calfIsolation', 'unilateral'], breathing: '踮腳推高呼氣 · 慢放拉伸吸氣',
    guide: {
      setup: '單腳前腳掌踩於階梯或槓片邊緣（同側手持啞鈴、對側手輕扶牆面或深蹲架維持平衡），另一腳懸空。',
      concentric: '呼氣透過大拇趾球發力將腳跟推至最高點，頂峰停頓 1 秒充分收縮腓腸肌。',
      eccentric: '吸氣慢速下放腳跟至低於踏板平面，底部靜止停頓 2 秒消除阿基里斯腱彈震，修正左右小腿肌力不對稱。'
    },
    mistakes: ['底部快速彈震借用肌腱回彈，小腿肌幾乎沒做功。', '腳踝向外翻（小趾受力）而非沿大拇趾球垂直上推。', '膝蓋明顯彎曲失去腓腸肌張力。'],
    concepts: { antagonist: ['bw_tibialis_raise', 'bw_wall_sit'], surrounding: ['plyo_pogo_jump', 'machine_seated_calf'], multiAngle: ['db_calf_raise', 'machine_seated_calf'] },
    stretches: ['st_wall_calf_gastroc', 'st_soleus_bent_calf', 'st_smr_calves']
  },
  // --- v11.7 MACH DRILLS / RUNNING MECHANICS (4) ---
  {
    id: 'mach_a_skip', name: '馬克操 A-Skip 抬腿墊步', en: 'Mach Drill A-Skip',
    muscle: 'power', altMuscles: ['cardio', 'legs'], secondary: ['legs', 'core'], equipment: 'bodyweight', type: 'power', difficulty: '入門', pose: 'jump_squat',
    defaultSets: 3, defaultReps: 20, defaultWeight: 0, unit: '秒', tempo: 'X-0-X-0',
    primaryMuscles: ['髂腰肌（髖屈肌）', '小腿腓腸肌'], secondaryMuscles: ['臀大肌', '核心穩定肌', '脛前肌'],
    tags: ['plyometric', 'powerCompound', 'runningImpact'], breathing: '輕快節奏自然呼吸，核心維持挺直',
    guide: {
      setup: '身體直立微前傾約 3–5°，雙臂屈肘 90° 預備擺臂，核心收緊、目視前方 10 公尺處。',
      concentric: '單腿快速向上提膝至大腿平行地面，同時抬起側腳尖主動勾起（足背屈 Dorsiflexion），支撐腳順勢做一次輕快墊步彈跳，對側手自然前擺。',
      eccentric: '抬起腿主動往骨盆正下方「踩落」以前腳掌／中足著地，建立高步頻與輕盈落地節奏，絕不後仰。'
    },
    mistakes: ['腳尖下垂鬆掉沒勾腳：落地會失去腳踝剛性變成沉重腳跟煞車。', '上半身向後仰試圖把膝蓋抬更高：應保持骨盆中立微前傾。', '當成有氧做到氣喘變形：馬克操是神經技術啟動，每組 15–20 秒保持高品質即可。'],
    concepts: { antagonist: ['bw_tibialis_raise', 'db_rdl'], surrounding: ['plyo_pogo_jump', 'mach_carioca'], multiAngle: ['mach_b_skip', 'mach_straight_leg_bound'] },
    stretches: ['st_hip_flexor_lunge', 'st_wall_calf_gastroc', 'st_soleus_bent_calf']
  },
  {
    id: 'mach_b_skip', name: '馬克操 B-Skip 鞭腿扒地', en: 'Mach Drill B-Skip',
    muscle: 'power', altMuscles: ['cardio', 'legs'], secondary: ['legs', 'core'], equipment: 'bodyweight', type: 'power', difficulty: '中階', pose: 'jump_squat',
    defaultSets: 3, defaultReps: 20, defaultWeight: 0, unit: '秒', tempo: 'X-0-X-0',
    primaryMuscles: ['腿後側膕繩肌', '臀大肌'], secondaryMuscles: ['髂腰肌（髖屈肌）', '小腿腓腸肌', '核心穩定肌'],
    tags: ['plyometric', 'powerCompound', 'runningImpact'], breathing: '配合墊步節奏輕快呼吸',
    guide: {
      setup: '與 A-Skip 相同直立微前傾起始姿勢，雙臂屈肘 90° 配合節奏擺動。',
      concentric: '提膝至大腿水平後，順勢將小腿自然向前甩伸（不刻意用力踢直），保持腳尖勾起準備回抓。',
      eccentric: '立刻啟動腿後側與臀肌向下向後主動「扒地（Pawback）」，讓中足精準落於身體重心正下方，根治跑步跨大步煞車。'
    },
    mistakes: ['用股四頭往前大力踢腿導致膝關節鎖死拉傷腿後肌：前擺應是放鬆慣性、重點在往後扒地。', '落腳點掉在重心前方變成腳跟先煞車。', '骨盆左右晃動失穩：核心與臀中肌全程維持水平。'],
    concepts: { antagonist: ['bw_tibialis_raise', 'machine_leg_ext'], surrounding: ['plyo_pogo_jump', 'mach_a_skip'], multiAngle: ['mach_straight_leg_bound', 'cardio_high_knees'] },
    stretches: ['st_seated_hamstring', 'st_hip_flexor_lunge', 'st_wall_calf_gastroc']
  },
  {
    id: 'mach_straight_leg_bound', name: '馬克操直腿剪刀跑', en: 'Straight-Leg Bounds (Scissors)',
    muscle: 'power', altMuscles: ['cardio', 'legs'], secondary: ['legs', 'core'], equipment: 'bodyweight', type: 'power', difficulty: '中階', pose: 'jump_squat',
    defaultSets: 3, defaultReps: 20, defaultWeight: 0, unit: '秒', tempo: 'X-0-X-0',
    primaryMuscles: ['臀大肌', '腿後側膕繩肌'], secondaryMuscles: ['小腿腓腸肌', '核心穩定肌'],
    tags: ['plyometric', 'powerCompound', 'runningImpact'], breathing: '節奏性短促呼吸，胸口保持高挺',
    guide: {
      setup: '直立站姿，膝蓋保持微鎖幾乎打直、雙腳腳尖主動勾起，雙臂有力前後擺動。',
      concentric: '保持雙腿伸直如剪刀般交替從髖關節發力向下向後「拉地推進」，以前腳掌短觸地快速回彈前進。',
      eccentric: '專注感受臀部與腿後側驅動身體水平推進，軀幹直立不後仰、腳跟不砸地。'
    },
    mistakes: ['身體向後倒、把腳往前甩得太高：失去臀肌水平推進力且易拉傷腿後側。', '膝蓋大幅彎曲失去髖伸主導與阿基里斯腱剛性。', '在未熱身狀態下直接全速猛做：建議排在彈簧跳與 A-Skip 之後。'],
    concepts: { antagonist: ['bw_tibialis_raise', 'bw_wall_sit'], surrounding: ['plyo_pogo_jump', 'mach_a_skip'], multiAngle: ['mach_b_skip', 'plyo_broad_jump'] },
    stretches: ['st_supine_hamstring', 'st_pigeon', 'st_wall_calf_gastroc']
  },
  {
    id: 'mach_carioca', name: '馬克操交叉步橫移（Carioca）', en: 'Carioca / Grapevine Drill',
    muscle: 'power', altMuscles: ['cardio', 'legs'], secondary: ['legs', 'core'], equipment: 'bodyweight', type: 'power', difficulty: '入門', pose: 'lunge',
    defaultSets: 3, defaultReps: 20, defaultWeight: 0, unit: '秒', tempo: 'X-0-X-0',
    primaryMuscles: ['臀中肌', '腹斜肌'], secondaryMuscles: ['大腿內收肌', '小腿腓腸肌', '胸椎旋轉肌'],
    tags: ['plyometric', 'powerCompound', 'runningImpact'], breathing: '自然平順呼吸，肩線保持面向正前方',
    guide: {
      setup: '側身面向行進方向垂直側，雙臂自然微張於體側維持平衡，雙膝微彎保持前腳掌彈性。',
      concentric: '前腳掌輕快側向移動，後腳依序交替從前腳「前方跨過（抬膝旋轉骨盆）」與「後方交叉跨過」，雙肩盡量保持面向正面不動。',
      eccentric: '每 10 秒切換左右行進方向，訓練骨盆與胸椎解離旋轉、髖關節敏捷度與側向防扭傷穩定力。'
    },
    mistakes: ['整個上半身跟著骨盆一起大幅轉動，失去胸腰解離訓練效果。', '雙腳平踩拖地缺乏彈性節奏。', '只練單一方向忘記左右對稱來回。'],
    concepts: { antagonist: ['db_lateral_lunge', 'bw_side_plank'], surrounding: ['plyo_lateral_bound', 'mach_a_skip'], multiAngle: ['cardio_shuttle_run', 'mach_b_skip'] },
    stretches: ['st_90_90_hip', 'st_open_book', 'st_butterfly']
  }
];
