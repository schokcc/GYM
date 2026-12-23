// =========================================================================
// STRETCH & MYOFASCIAL LIBRARY (63) + CURATED PLANS (22) + WORKOUT TEMPLATES
// =========================================================================
const STRETCH_PARTS = [
  { id: 'all', name: '全部', color: '#10b981' },
  { id: 'neck', name: '頸部', color: '#0ea5e9' },
  { id: 'chest_shoulder', name: '胸肩', color: '#f43f5e' },
  { id: 'back', name: '背部', color: '#3b82f6' },
  { id: 'arms', name: '手臂', color: '#6366f1' },
  { id: 'hips_glutes', name: '臀髖', color: '#f59e0b' },
  { id: 'legs', name: '大腿', color: '#10b981' },
  { id: 'calves', name: '小腿足踝', color: '#14b8a6' },
  { id: 'core', name: '核心', color: '#ec4899' }
];

const STRETCHES = [
  // NECK (4) — sensitive small muscles: 25–30s per side
  { id: 'st_neck_side', name: '側頸上斜方伸展', part: 'neck', muscles: ['shoulders', 'back'], duration: 25, sides: true, pose: 'st_neck', level: '舒緩',
    cues: ['坐姿或站姿挺胸，右手輕扶左側頭頂溫和往右側傾。', '左肩主動下沉遠離耳朵，切勿用力硬扳。', '每側停留到換邊提示再換，配合深呼吸。'], breathing: '呼氣時讓對側肩膀更放鬆下沉', caution: '手僅輕放頭側借自然重力，切勿用力硬扳；若出現手臂麻電或頭暈請立即停止。' },
  { id: 'st_levator_scap', name: '提肩胛肌斜下伸展', part: 'neck', muscles: ['shoulders', 'back'], duration: 25, sides: true, pose: 'st_levator_scap', level: '舒緩',
    cues: ['頭向右轉 45° 後低頭看向右側腋下（聞腋下姿勢）。', '右手輕壓後腦勺上方，感受左後頸至肩胛上角拉伸。', '極度適合緩解肩頸僵硬與聳肩痠痛。'], breathing: '深吸 4 秒，呼氣 6 秒釋放頸後緊繃' },
  { id: 'st_chin_tuck', name: '收下巴頸後深層延展', part: 'neck', muscles: ['back'], duration: 30, sides: false, pose: 'st_chin_tuck', level: '舒緩',
    cues: ['水平向後收下巴擠出雙下巴感，同時頭頂像被繩子向上拉長。', '雙手十指交扣輕放後腦勺，溫和低頭拉長枕骨下肌群。', '有助修正烏龜頸與前引頭姿態。'], breathing: '自然平順呼吸，穩定停留到提示音結束', caution: '水平向後收下巴即可，勿猛力低頭壓迫頸椎前側。' },
  { id: 'st_neck_chest_open', name: '鎖骨與頸前肌開展', part: 'neck', muscles: ['chest', 'shoulders'], duration: 25, sides: true, pose: 'st_neck_chest_open', level: '舒緩',
    cues: ['雙手重疊輕壓在左側鎖骨下方固定皮膚。', '頭緩慢向右後上方仰望，感受左前頸胸鎖乳突肌溫和拉長。', '切勿過度後折頸椎，保持溫和張力。'], breathing: '緩慢鼻吸口吐，每側停留到換邊提示', caution: '僅微仰拉伸前頸皮膚與筋膜，頸椎退化或頭暈者勿過度後仰。' },

  // CHEST & SHOULDERS (5)
  { id: 'st_door_chest', name: '門框 / 扶牆胸大肌伸展', part: 'chest_shoulder', muscles: ['chest', 'shoulders'], duration: 25, sides: true, pose: 'st_door_chest', level: '基礎',
    cues: ['前臂垂直靠於牆角或門框，手肘略高於肩或與肩同高。', '同側腳前跨一步，身體緩慢向前與對側微轉。', '感受胸大肌與前肩充分拉開，保持腰部不反弓。'], breathing: '吸氣擴胸，呼氣輕微增加前傾幅度' },
  { id: 'st_open_book', name: '仰臥開書胸椎與胸肌伸展', part: 'chest_shoulder', muscles: ['chest', 'back', 'shoulders'], duration: 30, sides: true, pose: 'st_open_book', level: '基礎',
    cues: ['側臥屈膝併攏（膝蓋緊貼地面不浮起），雙臂向前伸直合掌。', '上方手臂像翻書般劃半圓向身後打開至貼近地面，眼神追隨手指。', '同時釋放緊繃胸肌與僵硬胸椎。'], breathing: '打開時深長呼氣，感受上背貼地' },
  { id: 'st_cross_shoulder', name: '橫臂三角肌後束伸展', part: 'chest_shoulder', muscles: ['shoulders', 'back'], duration: 25, sides: true, pose: 'st_cross_shoulder', level: '舒緩',
    cues: ['右手伸直橫過胸前，左手扣住右手肘外側溫和拉近胸口。', '務必保持右肩下沉，避免聳肩抵消伸展效果。', '有效放鬆練肩或划船後的後三角肌。'], breathing: '均勻呼氣，每側停留到換邊提示' },
  { id: 'st_sleeper_stretch', name: '側臥肩關節內旋伸展', part: 'chest_shoulder', muscles: ['shoulders'], duration: 25, sides: true, pose: 'st_sleeper', level: '進階',
    cues: ['側臥壓住下方肩胛骨，下方手臂向前伸出 90° 並屈肘 90°。', '上方手輕輕將前臂往地面方向按壓，直到肩後側感到溫和拉扯。', '若有肩前側刺痛請立即減輕幅度。'], breathing: '輕柔呼氣，切忌猛壓', caution: '肩峰夾擠急性期請勿硬壓內旋！若肩前側出現夾痛或刺痛請立即停止，改做「仰臥開書」與「靠牆天使」。' },
  { id: 'st_wall_angel', name: '靠牆天使肩胛滑動', part: 'chest_shoulder', muscles: ['shoulders', 'chest', 'back'], duration: 30, sides: false, motion: 'flow', pose: 'st_wall_angel', level: '基礎',
    cues: ['臀部、上背、後腦勺輕靠牆面，下背微收不留過大空隙。', '手肘與手背貼牆呈 W 字，緩慢向上滑至 Y 字再滑回。', '活化下斜方肌並打開前胸緊繃。'], breathing: '上滑呼氣 · 下滑吸氣，跟着計時慢速來回' },

  // BACK (5)
  { id: 'st_child_pose', name: '嬰兒式背闊肌延展', part: 'back', muscles: ['back', 'shoulders', 'core'], duration: 35, sides: false, pose: 'st_child', level: '舒緩',
    cues: ['雙膝微開跪姿，臀部坐向腳跟，雙手盡量向前遠伸。', '額頭輕點瑜珈墊，腋下自然沉向地面。', '可將雙手輪流往左、右側平移 45°，深層伸展單側背闊肌。'], breathing: '吸氣感受背部膨脹，呼氣讓胸口更貼近地面' },
  { id: 'st_cat_cow', name: '貓牛式脊椎流動放鬆', part: 'back', muscles: ['back', 'core'], duration: 35, sides: false, motion: 'flow', pose: 'st_cat_cow', level: '舒緩',
    cues: ['四足跪姿，手腕在肩下、膝蓋在髖下。', '吸氣抬頭塌腹開胸（牛式）；呼氣推地拱背低頭捲尾骨（貓式）。', '逐節活動整個頸椎、胸椎到腰椎。'], breathing: '吸氣牛式 · 呼氣貓式，跟着計時慢速來回' },
  { id: 'st_thread_needle', name: '穿針引線胸椎旋轉', part: 'back', muscles: ['back', 'shoulders'], duration: 30, sides: true, pose: 'st_thread_needle', level: '基礎',
    cues: ['四足跪姿，右手穿過左手與左膝之間滑向遠側，右肩與右臉頰輕放墊上。', '骨盆保持正中不歪斜，左手可向前伸直或輕撐地板微推。', '深度舒緩肩胛骨內側與中背緊繃。'], breathing: '呼氣時讓肩膀與上背自然放鬆下沉' },
  { id: 'st_knee_to_chest', name: '仰臥抱膝下背減壓', part: 'back', muscles: ['back', 'legs'], duration: 35, sides: false, pose: 'st_knee_hug', level: '舒緩',
    cues: ['仰躺於墊上，雙手環抱小腿將雙膝溫和拉向胸口。', '整個下背與薦骨平穩貼地，可輕微左右搖晃按摩腰部肌群。', '硬舉、深蹲或久站後的必備腰椎減壓動作。'], breathing: '深吸緩吐，感受下背完全卸力', caution: '急性椎間盤突出（屈曲痛）者請縮短抱膝幅度或改做瑜珈磚支撐橋式。' },
  { id: 'st_supine_twist', name: '仰臥脊柱扭轉放鬆', part: 'back', muscles: ['back', 'core', 'legs'], duration: 30, sides: true, pose: 'st_supine_twist', level: '舒緩',
    cues: ['仰躺舉起右膝，用左手輕引右膝倒向身體左側。', '右肩保持平貼地面，右手向右展開，視線看向右手指尖。', '同時釋放腰方肌、臀外側與胸椎壓力。'], breathing: '每次呼氣讓膝蓋因重力更接近地面', caution: '急性椎間盤突出或坐骨神經放射痛期間，請減小扭轉角度或改做「瑜珈磚支撐橋式」減壓。' },

  // ARMS (5 — added st_behind_back_bicep!)
  { id: 'st_overhead_tricep', name: '過頭三頭肌伸展', part: 'arms', muscles: ['arms', 'shoulders'], duration: 25, sides: true, pose: 'st_tricep', level: '舒緩',
    cues: ['右手高舉後屈肘，手掌輕貼上背肩胛骨之間。', '左手輕拉右手肘往頭後方與對側微引，肋骨收好不駝背。', '充分拉長三頭肌長頭與肩後囊。'], breathing: '呼氣時輕柔加深伸展，每側停留到換邊提示' },
  { id: 'st_wall_bicep', name: '扶牆反手二頭肌伸展', part: 'arms', muscles: ['arms', 'chest'], duration: 25, sides: true, pose: 'st_wall_bicep', level: '基礎',
    cues: ['側身靠牆，手臂向身後伸直平舉與肩同高，掌心貼牆、指尖朝後。', '固定手掌位置，身體緩慢向遠離牆壁方向微轉。', '感受二頭肌與前臂內側明顯延展。'], breathing: '保持肩膀下沉，平順深呼吸' },
  { id: 'st_behind_back_bicep', name: '站姿背後交握開胸與二頭伸展', part: 'arms', muscles: ['arms', 'chest', 'shoulders'], duration: 30, sides: false, pose: 'st_wall_bicep', level: '舒緩',
    cues: ['自然站立，雙手在身後十指交握、掌心朝向身體並保持手肘微伸直。', '肩胛骨向後下方收攏打開胸口，雙手緩慢向上微抬至微痠張力。', '免扶牆隨時可做，一次拉開二頭肌、前三角肌與前胸。'], breathing: '吸氣挺胸延展，呼氣肩膀下沉不聳肩' },
  { id: 'st_wrist_flexor', name: '前臂屈肌手腕伸展', part: 'arms', muscles: ['arms'], duration: 25, sides: true, pose: 'st_wrist', level: '舒緩',
    cues: ['右手向前伸直、掌心朝前、指尖朝下。', '左手握住右手四指溫和往身體方向拉。', '大幅舒緩引體向上、硬舉與滑鼠鍵盤造成的前臂緊繃。'], breathing: '自然呼吸，手肘保持伸直但不鎖死' },
  { id: 'st_wrist_extensor', name: '前臂伸肌手背下壓伸展', part: 'arms', muscles: ['arms'], duration: 25, sides: true, pose: 'st_wrist_ext', level: '舒緩',
    cues: ['右手向前伸直、手背朝前（掌心朝向自己）、指尖朝下。', '左手輕壓右手背向身體方向溫和回拉，感受前臂外側拉伸。', '預防網球肘與前臂過度疲勞。'], breathing: '均勻呼氣，力道溫和不過痛' },

  // HIPS & GLUTES (5)
  { id: 'st_pigeon', name: '鴿式深層臀部伸展', part: 'hips_glutes', muscles: ['legs', 'back'], duration: 30, sides: true, pose: 'st_pigeon', level: '中階',
    cues: ['前腳小腿斜放於身前，後腳向正後方伸直貼地。', '骨盆保持朝前水平（不向一側坐倒），緩慢俯身以手肘撐地。', '深層釋放臀大肌、臀中肌與緊繃梨狀肌。'], breathing: '深吸 4 秒，呼氣 6 秒讓骨盆沉向墊面', caution: '前腳掌務必主動勾腳（Dorsiflexion）保護膝關節內側韌帶；膝蓋有任何拉扯刺痛者請立刻改做「仰臥四字形臀肌放鬆」。' },
  { id: 'st_figure4', name: '仰臥四字形臀肌放鬆', part: 'hips_glutes', muscles: ['legs', 'back'], duration: 30, sides: true, pose: 'st_figure4', level: '舒緩',
    cues: ['仰躺屈膝，將右腳踝跨放於左大腿膝蓋上方呈「4」字。', '雙手穿過抱住左大腿後側溫和拉向胸口，頭部與下背貼地。', '膝蓋不適者最安全的鴿式替代方案。'], breathing: '呼氣時輕柔拉近，感受右臀深層拉開' },
  { id: 'st_hip_flexor_lunge', name: '跪姿弓箭步髖屈肌伸展', part: 'hips_glutes', muscles: ['legs', 'core'], duration: 30, sides: true, pose: 'st_hip_flexor', level: '基礎',
    cues: ['單膝跪於軟墊，前腳屈膝 90°。關鍵：先「夾緊後側臀部做骨盆後傾」。', '維持直立軀幹整體向前微移，同側手可高舉並微向對側側彎加深。', '徹底釋放久坐與深蹲造成的髂腰肌緊縮。'], breathing: '呼氣時維持夾臀感，勿過度折腰' },
  { id: 'st_butterfly', name: '蝴蝶式大腿內收肌開髖', part: 'hips_glutes', muscles: ['legs'], duration: 35, sides: false, pose: 'st_butterfly', level: '舒緩',
    cues: ['坐姿雙腳腳掌相對併攏，腳跟依柔韌度拉近身體。', '脊椎打直不駝背，手肘輕抵大腿內側溫和下壓同時微前傾。', '打開腹股溝與大腿內側張力。'], breathing: '吸氣拉長脊椎，呼氣微前傾' },
  { id: 'st_90_90_hip', name: '90/90 坐姿髖關節活動伸展', part: 'hips_glutes', muscles: ['legs'], duration: 30, sides: true, pose: 'st_90_90', level: '中階',
    cues: ['坐姿前腳與後腳膝蓋皆彎曲成 90°（前腿外旋、後腿內旋）。', '挺直背部朝前腳脛骨方向緩慢前傾，感受前側臀部深層拉伸。', '全面提升髖關節內外旋活動度。'], breathing: '平穩深呼吸，保持坐骨穩定' },

  // LEGS (4)
  { id: 'st_standing_quad', name: '站姿 / 側臥股四頭肌伸展', part: 'legs', muscles: ['legs'], duration: 25, sides: true, pose: 'st_quad', level: '基礎',
    cues: ['一手扶牆平衡，另一手向後抓同側腳背將腳跟拉近臀部。', '雙膝保持併攏不外開，微微夾臀骨盆後傾即可倍增前側拉伸感。', '膝蓋不適可改為側臥執行。'], breathing: '保持膝蓋朝正下方，均勻呼氣' },
  { id: 'st_seated_hamstring', name: '坐姿單腿腿後側伸展', part: 'legs', muscles: ['legs', 'back'], duration: 25, sides: true, pose: 'st_hamstring', level: '基礎',
    cues: ['坐姿一腿向前伸直、腳尖勾起，另一腿屈膝腳底貼內側大腿。', '背部打直從髖關節折疊向前傾（胸口找大腿而非額頭找膝蓋）。', '避免弓背猛抓腳尖。'], breathing: '吸氣延展背脊，呼氣微加深前傾' },
  { id: 'st_supine_hamstring', name: '仰臥抬腿腿後側伸展', part: 'legs', muscles: ['legs'], duration: 25, sides: true, pose: 'st_supine_hamstring', level: '舒緩',
    cues: ['仰躺舉起單腿，雙手或毛巾環扣大腿後側（膝蓋可微彎）。', '腳跟向天花板方向蹬出並微勾腳尖，對側腿平貼地面。', '完全零腰椎壓力的安全腿後伸展。'], breathing: '呼氣時緩慢將腿輕引向身體' },
  { id: 'st_world_greatest', name: '世界最偉大伸展', part: 'legs', muscles: ['legs', 'back', 'chest', 'shoulders'], duration: 30, sides: true, motion: 'flow', pose: 'st_world_greatest', level: '中階',
    cues: ['高位弓箭步雙手撐於前腳內側，後腿伸直離地。', '內側手肘向下貼近腳踝深開髖，再將該手臂轉向天花板打開胸椎。', '一招串聯髖屈肌、腿後側、內收肌與胸椎。'], breathing: '開胸向上時呼氣，每側跟着計時慢速來回' },

  // CALVES (2)
  { id: 'st_wall_calf_gastroc', name: '推牆直膝腓腸肌伸展', part: 'calves', muscles: ['legs'], duration: 25, sides: true, pose: 'st_calf_wall', level: '舒緩',
    cues: ['雙手推牆呈前後弓步，後腳膝蓋完全打直、腳跟死死踩緊地板。', '雙腳腳尖皆朝正前方不外八，重心前移感受小腿上段拉扯。', '改善小腿緊繃與足底筋膜張力。'], breathing: '保持後腳跟不離地，均勻深呼吸' },
  { id: 'st_soleus_bent_calf', name: '屈膝比目魚肌與足踝伸展', part: 'calves', muscles: ['legs'], duration: 25, sides: true, pose: 'st_soleus_calf', level: '舒緩',
    cues: ['維持推牆站姿但縮短步距，緩慢彎曲「後腳膝蓋」向下沉。', '後腳跟始終貼地，拉伸感會下移至小腿深層近阿基里斯腱處。', '直接提升深蹲踝關節背屈角度。'], breathing: '呼氣時溫和讓膝蓋微向前送' },

  // CORE & FULL BODY (3)
  { id: 'st_cobra', name: '眼鏡蛇式腹直肌伸展', part: 'core', muscles: ['core', 'chest'], duration: 30, sides: false, pose: 'st_cobra', level: '基礎',
    cues: ['俯臥雙手撐於胸側，骨盆與恥骨貼實墊面。', '呼氣溫和推起上半身開胸，肩膀下沉遠離耳朵，視線平視前方。', '若腰部有擠壓感可改為前臂撐地（人面獅身式）。'], breathing: '吸氣延展腹部前側，呼氣放鬆肩頸', caution: '手肘微彎夾近肋骨、主動用上背肌群拉長胸椎，切勿聳肩用雙手把腰椎折凹；腰椎滑脫或伸展痛者改做前臂撐地人面獅身式。' },
  { id: 'st_side_bend', name: '側腰腹斜肌與肋間延展', part: 'core', muscles: ['core', 'back'], duration: 25, sides: true, pose: 'st_side_bend', level: '舒緩',
    cues: ['站姿或跪姿，右手高舉貼耳，向左側畫弧彎曲軀幹。', '保持身體在同一個側面平面，不向前駝背也不歪臀。', '拉開整個腹斜肌、腰方肌與背闊肌外側線。'], breathing: '吸氣把空氣送入拉開的右側肋骨', caution: '保持骨盆正向不前傾折腰，側彎至側腰溫和延展即可。' },
  { id: 'st_happy_baby', name: '快樂嬰兒式骨盆與全身減壓', part: 'core', muscles: ['legs', 'back', 'core'], duration: 35, sides: false, pose: 'st_happy_baby', level: '舒緩',
    cues: ['仰躺屈膝分開，雙手抓腳掌外側或小腿，腳底朝向天花板。', '溫和將雙膝往腋下方向引導，整個尾骨與下背平貼墊面。', '睡前與大重量腿日後絕佳的深度放鬆收尾。'], breathing: '長吸慢吐，全身肌肉完全沉入地板' },

  // FOAM ROLLING / SMR (12 — assigned to real body parts + prop: 'roller')
  { id: 'st_smr_quad', name: '股四頭肌滾筒放鬆', part: 'legs', prop: 'roller', role: 'smr', muscles: ['legs'], duration: 35, sides: true, motion: 'flow', pose: 'st_quad', level: '基礎',
    cues: ['俯臥前臂撐地，將滾筒壓於單側大腿前側，另一腳屈膝外放減壓。', '從髖前側緩慢滾動至膝蓋上方（切勿壓過膝蓋骨），痠痛點可停留 15 秒。', '深蹲、腿推或跑步後極佳的大腿前側排酸動作。'], breathing: '遇痠痛點深吸氣，慢吐 6 秒讓大腿前側鬆開' },
  { id: 'st_smr_itband', name: '髂脛束（大腿外側）滾筒放鬆', part: 'legs', prop: 'roller', role: 'smr', muscles: ['legs'], duration: 35, sides: true, motion: 'flow', pose: 'st_quad', level: '中階',
    cues: ['側臥前臂撐地，身體略微前傾約 15–20°，優先滾壓大腿前外側（股外側肌）與髖外側上緣（闊筋膜張肌 TFL）。', '上方腳踩地分擔體重控制力道，從髖外側緩慢滾至膝上約 5 公分處即可，無需硬壓正外側韌帶。', '以微痠舒張為主，若出現尖銳刺痛請立即減輕體重負荷。'], breathing: '緩慢均勻呼吸，避免因痠痛聳肩憋氣', caution: '現代運動科學證實髂脛束本身為緻密結締組織、暴力重壓易誘發膝外側滑囊發炎；嚴禁直接滾壓膝外側骨突。' },
  { id: 'st_smr_hamstring', name: '腿後側肌群滾筒放鬆', part: 'legs', prop: 'roller', role: 'smr', muscles: ['legs', 'back'], duration: 35, sides: true, motion: 'flow', pose: 'st_hamstring', level: '舒緩',
    cues: ['坐姿雙手於身後撐地抬臀，將滾筒壓於大腿後側，另一腳可疊加增壓或踩地減壓。', '從坐骨下方緩慢滾向膝窩上方，並略微內外轉動腳尖照顧內外側腿後肌。', '硬舉、RDL 與跑步後舒緩腿後緊繃必備。'], breathing: '自然深呼吸，呼氣時讓腿部重量自然沉入滾筒' },
  { id: 'st_smr_piriformis', name: '臀肌與梨狀肌滾筒放鬆', part: 'hips_glutes', prop: 'roller', role: 'smr', muscles: ['legs', 'back'], duration: 35, sides: true, motion: 'flow', pose: 'st_figure4', level: '基礎',
    cues: ['坐上滾筒，將右腳踝跨於左膝呈「4 字型」，重心微向右臀傾斜。', '雙手於後方支撐，小幅度前後滾動按壓臀中肌與深層梨狀肌痠點。', '大幅緩解久坐屁股緊與深蹲臀部僵硬。'], breathing: '痠點停留時長呼氣 5–6 秒' },
  { id: 'st_smr_adductor', name: '大腿內側內收肌滾筒放鬆', part: 'legs', prop: 'roller', role: 'smr', muscles: ['legs'], duration: 35, sides: true, motion: 'flow', pose: 'st_butterfly', level: '基礎',
    cues: ['俯臥前臂撐地，一腿屈膝向外打開 90°，將滾筒縱向壓於大腿內側。', '從鼠蹊部外側緩慢滾至膝蓋內側上方，維持核心微收不塌腰。', '改善寬距深蹲、相撲硬舉後的大腿內側緊繃。'], breathing: '呼氣放鬆髖關節與大腿內側張力' },
  { id: 'st_smr_calves', name: '小腿後側（腓腸／比目魚肌）滾筒放鬆', part: 'calves', prop: 'roller', role: 'smr', muscles: ['legs'], duration: 35, sides: true, motion: 'flow', pose: 'st_calf_wall', level: '舒緩',
    cues: ['坐姿將小腿肚放於滾筒上，雙手撐地微微抬臀（或雙腿交疊增加壓力）。', '從阿基里斯腱上方慢滾至膝窩下方，同步左右旋轉腳尖覆蓋內外側。', '跳繩、跑步與提踵後迅速消腫解緊。'], breathing: '均勻平順呼吸，腳踝保持放鬆' },
  { id: 'st_smr_tibialis', name: '脛前肌（小腿前外側）滾筒放鬆', part: 'calves', prop: 'roller', role: 'smr', muscles: ['legs'], duration: 30, sides: true, motion: 'flow', pose: 'st_soleus_calf', level: '基礎',
    cues: ['四足跪姿，將小腿前外側肌肉壓在滾筒上（避開正前方脛骨硬骨）。', '重心微轉向小腿外側肉厚處，從踝上緩慢滾向膝下。', '預防跑者脛前痛並改善勾腳尖活動度。'], breathing: '緩慢呼吸，切勿直接壓在硬骨頭上' },
  { id: 'st_smr_peroneals', name: '腓骨肌（小腿外側）滾筒放鬆', part: 'calves', prop: 'roller', role: 'smr', muscles: ['legs'], duration: 30, sides: true, motion: 'flow', pose: 'st_soleus_calf', level: '基礎',
    cues: ['側坐支撐，將下方小腿外側貼於滾筒，上方腳踩於前方協助控制壓力。', '從外踝上方緩慢滾動至膝蓋外側下方，遇緊繃點停留 10–15 秒。', '常穿硬鞋、足踝易翻船或跑步族的隱藏放鬆王牌。'], breathing: '深吸緩吐，放鬆腳掌與小腿外側' },
  { id: 'st_smr_lats', name: '背闊肌滾筒放鬆', part: 'back', prop: 'roller', role: 'smr', muscles: ['back', 'shoulders'], duration: 35, sides: true, motion: 'flow', pose: 'st_child', level: '基礎',
    cues: ['側臥並將下方手臂向上伸直貼耳，把滾筒置於腋下後方約一掌寬處。', '微微前後翻轉身體找到背闊肌與大圓肌痠點，小幅度上下滾動。', '引體向上、高位下拉後必做，能立刻提升過頭舉手活動度。'], breathing: '每次呼氣讓腋下與上背更貼近滾筒' },
  { id: 'st_smr_rhomboids', name: '上背菱形肌與胸椎滾筒放鬆', part: 'back', prop: 'roller', role: 'smr', muscles: ['back', 'shoulders'], duration: 40, sides: false, motion: 'flow', pose: 'st_open_book', level: '舒緩',
    cues: ['仰躺將滾筒橫放於肩胛骨中段，雙手抱胸或輕扶後腦勺，微微抬臀。', '從肩胛上緣慢滾至胸椎下緣（切勿滾壓懸空腰椎），可配合輕微後仰開胸。', '久坐駝背與划船日後的黃金胸椎解壓動作。'], breathing: '開胸後仰時深長呼氣，勿過度折腰' },
  { id: 'st_smr_lower_back', name: '下背豎脊肌側傾滾筒放鬆', part: 'back', prop: 'roller', role: 'smr', muscles: ['back', 'core'], duration: 30, sides: true, motion: 'flow', pose: 'st_knee_hug', level: '舒緩',
    cues: ['將滾筒置於下背一側肌肉厚處，身體微向該側傾斜 20–30°（避開正中脊椎棘突）。', '雙腳踩地撐起部分體重，極溫和小幅度上下移動按壓腰方肌與豎脊肌。', '力道務必輕柔，絕不可全身壓直硬滾腰椎。'], breathing: '緩慢深呼吸，切忌用力過猛', caution: '嚴禁全身壓直滾壓正中腰椎棘突！椎間盤突出、腰椎滑脫或骨質疏鬆者請勿滾下背，改以滾臀肌與胸椎伸展取代。' },
  { id: 'st_smr_foot', name: '足底筋膜滾筒放鬆', part: 'calves', prop: 'roller', role: 'smr', muscles: ['legs'], duration: 30, sides: true, motion: 'flow', pose: 'st_calf_wall', level: '舒緩',
    cues: ['站姿（扶牆平衡）或坐姿，單腳足弓踩於迷你滾筒上。', '從腳跟前緣緩慢滾動至前腳掌球部，在足弓痠點輕壓停留 10 秒。', '改善足底緊繃、久站疲勞並釋放整條後側筋膜線張力。'], breathing: '自然呼吸，力道以微痠舒適為原則' },

  // --- 瑜珈磚輔助／加強 (5) ---
  { id: 'st_block_thoracic_fish', name: '瑜珈磚胸椎開胸（魚式支撐）', part: 'chest_shoulder', prop: 'block', replaces: 'st_door_chest', role: 'upgrade', muscles: ['chest', 'back', 'shoulders'], duration: 35, sides: false, motion: 'hold', pose: 'st_open_book', level: '舒緩',
    cues: ['仰躺將瑜珈磚平放（或側立）於雙側肩胛骨正下方，雙腳屈膝踩穩地面。', '頭頂輕放於地板（若頸部懸空不適可再墊一塊磚），雙臂自然向兩側打開。', '臥推日完訓或久坐圓肩的黃金被動開胸動作，自然延展胸大肌與胸椎伸展。'], breathing: '深吸氣感受肋骨擴張，呼氣讓雙肩自然沉向地面', caution: '頸椎前凸不適或有頭暈感時，務必在後腦勺再墊一塊瑜珈磚或毛巾支撐，切勿讓頭部懸空過度後仰。' },
  { id: 'st_block_supported_bridge', name: '瑜珈磚支撐橋式（薦骨減壓）', part: 'hips_glutes', prop: 'block', replaces: 'st_hip_flexor_lunge', role: 'assist', muscles: ['legs', 'core', 'back'], duration: 40, sides: false, motion: 'hold', pose: 'st_hip_flexor', level: '舒緩',
    cues: ['仰躺屈膝踩地抬起臀部，將瑜珈磚平放於薦骨（骨盆扁平處，切勿壓在腰椎）。', '慢慢將骨盆重量交給瑜珈磚，雙臂放鬆置於身體兩側，感受下背與前側髖屈肌減壓。', '大重量深蹲、硬舉後的腰椎被動減壓首選。'], breathing: '腹式深呼吸，每次呼氣徹底放鬆臀部與下背' },
  { id: 'st_block_pigeon', name: '瑜珈磚輔助鴿子式', part: 'hips_glutes', prop: 'block', replaces: 'st_pigeon', role: 'assist', muscles: ['legs'], duration: 30, sides: true, motion: 'hold', pose: 'st_pigeon', level: '基礎',
    cues: ['進入鴿子式，將瑜珈磚墊在前側彎曲腿的臀部下方，使左右骨盆保持水平不歪斜。', '雙手輕撐地面挺直胸口，或視柔軟度前傾加深臀大肌與梨狀肌拉伸。', '髖部較緊時使用瑜珈磚可完全避免膝關節扭轉壓力，安全做到標準角度。'], breathing: '呼氣時讓臀部穩定坐實於瑜珈磚上', caution: '瑜珈磚墊於前側臀部下方維持骨盆水平，前腳保持勾腳護膝；膝內側不適請改做仰臥四字形伸展。' },
  { id: 'st_block_seated_hamstring', name: '瑜珈磚輔助坐姿腿後伸展', part: 'legs', prop: 'block', replaces: 'st_seated_hamstring', role: 'assist', muscles: ['legs'], duration: 30, sides: true, motion: 'hold', pose: 'st_seated_ham', level: '基礎',
    cues: ['坐姿單腿向前伸直、腳尖勾起，將兩塊瑜珈磚直立於伸直腿的小腿兩側。', '雙手掌撐在瑜珈磚頂部，以髖關節為軸保持背部平直微微前傾。', '腿後緊繃者透過瑜珈磚墊高支撐，可專注拉長膕繩肌而不代償圓腰。'], breathing: '吸氣延展脊柱，呼氣由髖部微向前傾' },
  { id: 'st_block_squeeze_bridge', name: '瑜珈磚夾膝臀橋激活', part: 'hips_glutes', prop: 'block', replaces: 'st_happy_baby', role: 'warmup', muscles: ['legs', 'core'], duration: 30, sides: false, motion: 'flow', pose: 'st_hip_flexor', level: '進階',
    cues: ['仰躺屈膝踩地，雙膝之間夾緊一塊瑜珈磚，全程保持內收發力不掉落。', '呼氣夾臀將髖部推至肩—髖—膝呈一直線，頂峰停頓 2 秒後緩慢下放。', '深蹲日前 5 分鐘暖身神器：同步喚醒內收肌、骨盆底與臀大肌，有效防止深蹲膝內扣。'], breathing: '上推夾臀呼氣，下放吸氣' },

  // --- 彈力帶活動度與牽引 (5) ---
  { id: 'st_band_dislocates', name: '彈力帶繞肩開胸', part: 'chest_shoulder', prop: 'band', replaces: 'st_wall_angel', role: 'warmup', muscles: ['shoulders', 'chest'], duration: 35, sides: false, motion: 'flow', pose: 'st_wall_angel', level: '基礎',
    cues: ['雙手寬握長條彈力帶（微張力），手臂全程保持伸直不彎肘。', '吸氣將彈力帶從身前畫大圓舉過頭頂，呼氣緩慢繞至背後再原路返回。', '推日、肩日前最強動態暖身，若過程卡頓請把握距再放寬。'], breathing: '上舉吸氣、繞過頭頂打開胸口時呼氣', caution: '肩關節曾有脫臼史或肩峰夾擠者，握距務必放極寬、僅做到無痛上舉高度，切勿為繞到背後而硬掰聳肩。' },
  { id: 'st_band_supine_hamstring', name: '彈力帶仰臥直腿腿後伸展', part: 'legs', prop: 'band', replaces: 'st_supine_hamstring', role: 'upgrade', muscles: ['legs'], duration: 30, sides: true, motion: 'hold', pose: 'st_supine_ham', level: '基礎',
    cues: ['仰躺將彈力帶套於單側腳掌前緣，雙手穩握帶尾將腿伸直抬向天花板。', '頭與雙肩保持平貼地面，利用彈力帶柔和牽引，可輕微內外旋腳尖伸展不同束腿後肌。', '比徒手更省力、不聳肩，硬舉與跑步日後必做。'], breathing: '每次呼氣溫和拉近 1–2 公分，切忌彈震' },
  { id: 'st_band_hip_distraction', name: '彈力帶髖關節牽引', part: 'hips_glutes', prop: 'band', replaces: 'st_90_90_hip', role: 'warmup', muscles: ['legs'], duration: 30, sides: true, motion: 'flow', pose: 'st_hip_flexor', level: '進階',
    cues: ['將粗彈力帶固定於深蹲架立柱低處，另一端套在單側大腿根部髖關節折痕處。', '採單膝跪姿向張力反方向微移拉出牽引力，雙手扶前膝做小幅度前後與畫圓擺動。', '深蹲前 60 秒解鎖「蹲下去前側卡髖」的經典關節鬆動術。'], breathing: '自然呼吸，配合節奏小幅晃動髖關節' },
  { id: 'st_band_lat_stretch', name: '彈力帶背闊肌牽引伸展', part: 'back', prop: 'band', replaces: 'st_child_pose', role: 'upgrade', muscles: ['back', 'shoulders'], duration: 30, sides: true, motion: 'hold', pose: 'st_child', level: '基礎',
    cues: ['將彈力帶高掛於單槓或立柱，單手穿入帶環握緊，身體向後退並以髖關節前折。', '讓彈力帶順勢將手臂向前上方牽引，同時把同側臀部向後外側推，感受腋下至下背深度拉長。', '比徒手嬰兒式深層 2 倍，引體向上與划船日後首選。'], breathing: '呼氣時讓胸口微沉向地面，加深背闊牽引' },
  { id: 'st_band_ankle_dorsi', name: '彈力帶足踝背屈牽引', part: 'calves', prop: 'band', replaces: 'st_soleus_bent_calf', role: 'upgrade', muscles: ['legs'], duration: 30, sides: true, motion: 'flow', pose: 'st_calf_wall', level: '進階',
    cues: ['將彈力帶低位固定於後方立柱，套在前腳腳踝前側折痕處（確保拉在距骨而非小腿）。', '採單膝跪姿，前腳跟全程貼死地面，有控制地將前膝向腳尖前方推進停頓 2 秒再回正。', '深蹲前與小腿緊繃時使用，立即改善踝關節活動度與下蹲深度。'], breathing: '推膝向前呼氣，回正吸氣' },

  // --- 筋膜球精準激痛點放鬆 (5 — assigned to real body parts) ---
  { id: 'st_ball_pec_minor', name: '筋膜球胸小肌靠牆按壓', part: 'chest_shoulder', prop: 'ball', replaces: 'st_door_chest', role: 'smr', muscles: ['chest', 'shoulders'], duration: 30, sides: true, motion: 'flow', pose: 'st_door_chest', level: '基礎',
    cues: ['面向牆壁，將筋膜球置於鎖骨外側下方、胸口與肩前交界的胸小肌處。', '身體微前傾壓住球體，小幅度畫圓尋找痠點停留 10 秒，並可配合手臂緩慢上下滑動。', '滾筒完全壓不到的深層激痛點，推日完訓與圓肩族必做。'], breathing: '壓到痠點時深長呼氣，讓肩膀自然放鬆' },
  { id: 'st_ball_piriformis', name: '筋膜球梨狀肌深層放鬆', part: 'hips_glutes', prop: 'ball', replaces: 'st_smr_piriformis', role: 'smr', muscles: ['legs'], duration: 30, sides: true, motion: 'flow', pose: 'st_pigeon', level: '基礎',
    cues: ['坐姿將筋膜球置於單側臀部外上深處，雙手在後方撐地控制承重。', '可將同側腳踝翹在對側膝蓋上（翹二郎腿姿勢）打開臀肌，慢速滾壓梨狀肌痠點。', '比滾筒精準 3 倍，專門舒緩硬舉與深蹲後的臀部深層緊繃。'], breathing: '痠痛感控制在 6/10 分，深呼氣切勿憋氣' },
  { id: 'st_ball_rhomboid', name: '筋膜球肩胛內側靠牆滾壓', part: 'back', prop: 'ball', replaces: 'st_smr_rhomboids', role: 'smr', muscles: ['back', 'shoulders'], duration: 30, sides: true, motion: 'flow', pose: 'st_open_book', level: '基礎',
    cues: ['背靠牆站立，將筋膜球夾於脊椎與肩胛骨內緣之間的菱形肌處（避開正中脊椎）。', '同側手臂橫抱對側肩膀以展開肩胛骨，微屈膝上下左右緩慢移動按壓激痛點。', '划船、硬舉日與久坐辦公族釋放上背膏肓痛的首選。'], breathing: '遇到緊繃結節時停留 10 秒並緩慢吐氣' },
  { id: 'st_ball_plantar', name: '筋膜球足底筋膜滾壓', part: 'calves', prop: 'ball', replaces: 'st_smr_foot', role: 'smr', muscles: ['legs'], duration: 30, sides: true, motion: 'flow', pose: 'st_calf_wall', level: '舒緩',
    cues: ['站姿扶牆或坐姿，將筋膜球踩在單腳足弓下方，施以適度體重壓力。', '從腳跟前緣緩慢滾向五指球部，在足弓內側與足跟前痠點輕壓停留並活動腳趾。', '跑步、跳繩與重訓腿日後放鬆足底，可同步提升腿後側柔軟度。'], breathing: '自然平穩呼吸，力道以微痠舒適為準' },
  { id: 'st_ball_forearm', name: '筋膜球前臂屈肌滾壓', part: 'arms', prop: 'ball', replaces: 'st_wrist_flexor', role: 'smr', muscles: ['arms'], duration: 30, sides: true, motion: 'flow', pose: 'st_wrist', level: '基礎',
    cues: ['將筋膜球放在桌面或大腿上，前臂內側（近手肘下方肉厚處）壓在球上。', '用另一隻手輕壓加力，沿著前臂肌腹緩慢前後滾動，同時配合手腕屈伸與張握拳。', '解除大重量硬舉、引體向上與彎舉後的前臂緊繃與網球／高爾夫球肘壓力。'], breathing: '緩慢呼吸，避開直接壓迫手肘骨突處' },

  // --- 筋膜刀 IASTM 淺層筋膜鬆動 (3 — manual opt-in, safe superficial zones) ---
  { id: 'st_iastm_forearm', name: '筋膜刀前臂屈伸肌鬆動', part: 'arms', prop: 'scraper', replaces: 'st_wrist_flexor', role: 'smr', muscles: ['arms'], duration: 25, sides: true, motion: 'flow', pose: 'st_wrist', level: '進階',
    cues: ['先於前臂塗抹乳液或按摩油潤滑；將筋膜刀呈 45° 角沿前臂肌腹由手腕向手肘單向輕推。', '力道保持溫和滑順（微紅發熱即可，切勿暴力出痧），嚴禁刮壓手肘與手腕骨突。', '大重量拉日、引體向上或長期握滑鼠後的深層淺筋膜滑動鬆解。'], breathing: '平穩呼吸，前臂肌肉保持完全放鬆', caution: '臨床禁忌：急性肌肉拉傷 48 小時內、皮膚破損／瘀青、靜脈曲張或服用抗凝血藥物者禁用；切勿刮壓尺骨／橈骨骨突。' },
  { id: 'st_iastm_calf', name: '筋膜刀小腿腓腸肌鬆動', part: 'calves', prop: 'scraper', replaces: 'st_wall_calf_gastroc', role: 'smr', muscles: ['legs'], duration: 30, sides: true, motion: 'flow', pose: 'st_calf_wall', level: '進階',
    cues: ['坐姿屈膝並塗抹乳液潤滑；雙手握住筋膜刀呈 45° 角由阿基里斯腱兩側向小腿肚上方輕推。', '遇到筋膜顆粒感處可短距輕掃 5–8 次，避開膝窩後方血管神經與正前方脛骨。', '跑步、跳繩與腿日後迅速恢復小腿彈性與踝關節活動度。'], breathing: '均勻呼氣，小腿放鬆不緊繃', caution: '臨床禁忌：嚴禁刮壓膝窩後方血管神經束與正前方脛骨；急性拉傷 48 小時內、靜脈曲張或服用抗凝血藥者禁用。' },
  { id: 'st_iastm_quad', name: '筋膜刀股四頭肌外側鬆動', part: 'legs', prop: 'scraper', replaces: 'st_standing_quad', role: 'smr', muscles: ['legs'], duration: 30, sides: true, motion: 'flow', pose: 'st_quad', level: '進階',
    cues: ['坐姿伸直腿部並塗抹乳液潤滑；雙手握刀呈 45° 角從膝蓋上方順著大腿前外側往髖部平緩推刮。', '力道以輕中度舒適滑動為主（不追求瘀青），嚴禁刮壓髕骨與股骨大轉子骨突。', '深蹲、腿推或單車騎行後極佳的大腿前外側筋膜減壓。'], breathing: '緩慢深呼吸，感受表層筋膜溫熱放鬆', caution: '臨床禁忌：嚴禁刮壓髕骨與股骨大轉子骨突；以輕中度順滑鬆動為主（不追求出痧瘀青），急性拉傷或服抗凝血藥者禁用。' },

  // --- 按摩槍震動筋膜放鬆 (6 — pre-workout 20-30s activation / post-workout 40-60s DOMS relief) ---
  { id: 'st_gun_quad', name: '按摩槍股四頭與股外側掃描', part: 'legs', prop: 'gun', replaces: 'st_smr_quad', role: 'smr', muscles: ['legs'], duration: 35, sides: true, motion: 'flow', pose: 'st_quad', level: '舒緩',
    cues: ['坐姿讓大腿完全放鬆，裝上圓球頭、開輕中檔位，以每秒約 2–3 cm 慢速沿股直肌與股外側肌來回掃描。', '遇到緊繃結節可輕停 5–10 秒（單點切勿超過 30 秒），無需額外用力下壓讓震動自然滲透。', '深蹲、腿推或跑步後最省力的排酸方案；練前縮短至 20 秒可快速提升膝髖活動度且不降爆發力。'], breathing: '緩慢鼻吸口吐，大腿全程保持鬆軟不出力', caution: '嚴禁直擊髕骨（膝蓋骨）、股骨大轉子骨突與鼠蹊部血管；急性拉傷 48–72 小時內、瘀青、靜脈曲張或服抗凝血藥者禁用。' },
  { id: 'st_gun_glute', name: '按摩槍臀大肌與梨狀肌放鬆', part: 'hips_glutes', prop: 'gun', replaces: 'st_smr_piriformis', role: 'smr', muscles: ['legs'], duration: 35, sides: true, motion: 'flow', pose: 'st_pigeon', level: '舒緩',
    cues: ['站姿微前傾或側臥放鬆臀部，使用大圓球頭沿臀大肌上外側與臀中肌畫慢弧掃描。', '硬舉、深蹲或久坐後極佳的深層臀肌減壓，避開正後方坐骨神經路徑與薦椎骨面。', '力道以輕中檔位舒適震動為主，出現腿部麻電感請立刻移開。'], breathing: '呼氣時讓臀部肌肉完全沉重放鬆', caution: '嚴禁直擊尾椎、薦椎、髖骨骨突與坐骨神經；若出現下肢放射麻痛請立即停止；單點停留勿超過 30 秒。' },
  { id: 'st_gun_calf', name: '按摩槍小腿腓腸肌與比目魚肌', part: 'calves', prop: 'gun', replaces: 'st_smr_calves', role: 'smr', muscles: ['legs'], duration: 35, sides: true, motion: 'flow', pose: 'st_calf_wall', level: '舒緩',
    cues: ['坐姿屈膝 90° 讓小腿肚完全放鬆，用圓球頭或氣墊頭沿小腿後側肌腹由下往上慢速滑動。', '可微調角度照顧內外側腓腸肌與深層比目魚肌，快速改善踝背屈與跑跳後緊繃。', '檔位保持低至中檔即可，切勿在阿基里斯腱與正前方脛骨上硬打。'], breathing: '自然均勻呼氣，足踝完全放鬆不勾腳', caution: '嚴禁直擊膝窩後方神經血管叢、阿基里斯腱附著點與正前方脛骨；靜脈曲張或急性拉傷者禁用。' },
  { id: 'st_gun_chest', name: '按摩槍胸大肌外側與前束放鬆', part: 'chest_shoulder', prop: 'gun', replaces: 'st_ball_pec_minor', role: 'smr', muscles: ['chest', 'shoulders'], duration: 30, sides: true, motion: 'flow', pose: 'st_door_chest', level: '舒緩',
    cues: ['使用軟氣墊頭或圓球頭開低檔位，由胸骨外側順著胸大肌纖維往肩前側慢速掃描。', '推日後迅速釋放緊繃胸小肌與三角肌前束，幫助肩胛骨回到中立開胸位置。', '切勿把槍頭壓進腋窩深處，力道務必輕柔浮貼肌腹。'], breathing: '吸氣擴胸、呼氣讓肩膀自然下沉', caution: '嚴禁直擊胸骨、鎖骨、肩峰關節面與腋窩臂神經叢；心臟節律器配戴者禁止於胸口使用。' },
  { id: 'st_gun_trap', name: '按摩槍上斜方與提肩胛肌放鬆', part: 'neck', prop: 'gun', replaces: 'st_neck_side', role: 'smr', muscles: ['shoulders', 'back'], duration: 30, sides: true, motion: 'flow', pose: 'st_neck', level: '舒緩',
    cues: ['對側手持槍並換上軟氣墊頭開最低檔，僅輕浮掃描肩膀上緣肉厚的上斜方肌中外側。', '頭可輕微倒向對側拉長肌腹，有效緩解硬舉聳肩、肩推與久坐辦公造成的上背僵硬。', '嚴守「只打肌肉厚處、遠離頸部」原則，震動過大導致頭震即代表位置太靠內或檔位太高。'], breathing: '長呼氣 6 秒，讓被按摩側肩膀自然下墜', caution: '最高安全紅線：絕對嚴禁接觸頸前側（頸動脈竇／氣管）、頸椎骨突與顱底！僅限肩膀上緣厚肉處低檔輕掃。' },
  { id: 'st_gun_forearm', name: '按摩槍前臂屈伸肌群放鬆', part: 'arms', prop: 'gun', replaces: 'st_ball_forearm', role: 'smr', muscles: ['arms'], duration: 30, sides: true, motion: 'flow', pose: 'st_wrist', level: '舒緩',
    cues: ['將前臂平放於大腿或桌面完全放鬆，用小圓頭或氣墊頭開低檔沿前臂內外側肌腹慢速來回掃描。', '大重量硬舉、引體向上、划船與彎舉後迅速解除握力疲勞與網球／高爾夫球肘緊繃。', '遇到特別痠脹處輕停 5 秒並配合緩慢張握拳即可。'], breathing: '平穩深呼吸，手掌與手指自然微彎放鬆', caution: '嚴禁直擊手肘內外上髁骨突、尺神經溝（麻筋）與手腕關節面；單側總時長控制在 30–45 秒內。' }
];

const STRETCH_PLANS = [
  // 5 MIN (5 — exact 300s each)
  { id: 'plan_5_morning', title: '晨間 5 分鐘全身開機喚醒', durationCat: '5', minutes: 5, focus: '全身活動', desc: '起床後快速打開脊椎、胸口與髖部，驅散隔夜僵硬。',
    steps: [{ id: 'st_cat_cow', sec: 50 }, { id: 'st_child_pose', sec: 50 }, { id: 'st_side_bend', sec: 60 }, { id: 'st_hip_flexor_lunge', sec: 70 }, { id: 'st_wall_calf_gastroc', sec: 70 }] },
  { id: 'plan_5_neck', title: '久坐電腦族肩頸 5 分鐘急救', durationCat: '5', minutes: 5, focus: '久坐辦公', desc: '針對低頭螢幕與圓肩設計，安全短時長解除肩頸緊繃。',
    steps: [{ id: 'st_neck_side', sec: 50 }, { id: 'st_levator_scap', sec: 50 }, { id: 'st_chin_tuck', sec: 30 }, { id: 'st_neck_chest_open', sec: 50 }, { id: 'st_door_chest', sec: 60 }, { id: 'st_behind_back_bicep', sec: 60 }] },
  { id: 'plan_5_push', title: '推日練後 5 分鐘胸肩快充', durationCat: '5', minutes: 5, focus: '練後恢復', desc: '臥推、肩推、伏地挺身後的精準拉筋，迅速打開前胸與三頭。',
    steps: [{ id: 'st_door_chest', sec: 70 }, { id: 'st_overhead_tricep', sec: 70 }, { id: 'st_cross_shoulder', sec: 70 }, { id: 'st_behind_back_bicep', sec: 40 }, { id: 'st_child_pose', sec: 50 }] },
  { id: 'plan_5_pull', title: '拉日練後 5 分鐘背與前臂放鬆', durationCat: '5', minutes: 5, focus: '練後恢復', desc: '引體向上、划船後釋放背闊肌、二頭與前臂屈伸肌。',
    steps: [{ id: 'st_child_pose', sec: 50 }, { id: 'st_thread_needle', sec: 70 }, { id: 'st_wall_bicep', sec: 70 }, { id: 'st_wrist_flexor', sec: 55 }, { id: 'st_wrist_extensor', sec: 55 }] },
  { id: 'plan_5_runner_calf', title: '跑者小腿與足踝 5 分鐘速效', durationCat: '5', minutes: 5, focus: '練後恢復', desc: '慢跑、跳繩或久走後快速釋放小腿與前後大腿張力。',
    steps: [{ id: 'st_wall_calf_gastroc', sec: 80 }, { id: 'st_soleus_bent_calf', sec: 80 }, { id: 'st_standing_quad', sec: 70 }, { id: 'st_seated_hamstring', sec: 70 }] },

  // 10 MIN (7 — exact 600s each)
  { id: 'plan_10_chest_thoracic', title: '胸肌開展與胸椎靈活 10 分鐘', durationCat: '10', minutes: 10, focus: '體態改善', desc: '打開緊繃前胸、提升胸椎旋轉角度，讓臥推與過頭推更順暢。',
    steps: [{ id: 'st_door_chest', sec: 80 }, { id: 'st_behind_back_bicep', sec: 50 }, { id: 'st_open_book', sec: 100 }, { id: 'st_wall_angel', sec: 60 }, { id: 'st_thread_needle', sec: 90 }, { id: 'st_child_pose', sec: 80 }, { id: 'st_cross_shoulder', sec: 80 }, { id: 'st_neck_chest_open', sec: 60 }] },
  { id: 'plan_10_lowback', title: '久坐腰痠下背減壓 10 分鐘', durationCat: '10', minutes: 10, focus: '久坐辦公', desc: '釋放過緊髖屈肌與臀部深層，溫和卸除腰椎壓迫感。',
    steps: [{ id: 'st_cat_cow', sec: 60 }, { id: 'st_child_pose', sec: 70 }, { id: 'st_hip_flexor_lunge', sec: 100 }, { id: 'st_figure4', sec: 100 }, { id: 'st_supine_hamstring', sec: 90 }, { id: 'st_supine_twist', sec: 100 }, { id: 'st_knee_to_chest', sec: 80 }] },
  { id: 'plan_10_leg_basic', title: '練腿日臀腿基礎放鬆 10 分鐘', durationCat: '10', minutes: 10, focus: '練後恢復', desc: '深蹲、硬舉後完整覆蓋股四頭、腿後、臀部、髖屈肌與小腿。',
    steps: [{ id: 'st_standing_quad', sec: 80 }, { id: 'st_seated_hamstring', sec: 80 }, { id: 'st_pigeon', sec: 100 }, { id: 'st_hip_flexor_lunge', sec: 90 }, { id: 'st_butterfly', sec: 70 }, { id: 'st_wall_calf_gastroc', sec: 90 }, { id: 'st_knee_to_chest', sec: 90 }] },
  { id: 'plan_10_sleep', title: '睡前 10 分鐘副交感助眠伸展', durationCat: '10', minutes: 10, focus: '睡前助眠', desc: '全墊上溫和動作，配合慢呼氣切換至深層睡眠模式。',
    steps: [{ id: 'st_child_pose', sec: 90 }, { id: 'st_cat_cow', sec: 60 }, { id: 'st_butterfly', sec: 80 }, { id: 'st_figure4', sec: 100 }, { id: 'st_supine_twist', sec: 100 }, { id: 'st_knee_to_chest', sec: 80 }, { id: 'st_happy_baby', sec: 90 }] },
  { id: 'plan_10_core_waist', title: '核心腹斜肌與脊椎流動 10 分鐘', durationCat: '10', minutes: 10, focus: '練後恢復', desc: '腹肌訓練或久坐後舒展腹直肌、側腰與胸腰筋膜。',
    steps: [{ id: 'st_cobra', sec: 60 }, { id: 'st_child_pose', sec: 70 }, { id: 'st_cat_cow', sec: 60 }, { id: 'st_side_bend', sec: 90 }, { id: 'st_open_book', sec: 100 }, { id: 'st_supine_twist', sec: 100 }, { id: 'st_knee_to_chest', sec: 60 }, { id: 'st_happy_baby', sec: 60 }] },
  { id: 'plan_10_foam_lower', title: '下肢滾筒筋膜排酸 10 分鐘', durationCat: '10', minutes: 10, focus: '筋膜放鬆', desc: '腿日或跑步後必做：股四頭、外側髂脛束、臀肌、腿後與小腿全套滾筒。',
    steps: [{ id: 'st_smr_quad', sec: 100 }, { id: 'st_smr_itband', sec: 100 }, { id: 'st_smr_piriformis', sec: 100 }, { id: 'st_smr_hamstring', sec: 100 }, { id: 'st_smr_calves', sec: 110 }, { id: 'st_smr_foot', sec: 90 }] },
  { id: 'plan_10_ball_trigger', title: '筋膜球精準激痛點鬆解 10 分鐘', durationCat: '10', minutes: 10, focus: '筋膜放鬆', desc: '用一顆筋膜球定點解開滾筒壓不到的胸小肌、膏肓、梨狀肌、前臂與足底。',
    steps: [{ id: 'st_ball_pec_minor', sec: 110 }, { id: 'st_ball_rhomboid', sec: 120 }, { id: 'st_ball_piriformis', sec: 130 }, { id: 'st_ball_forearm', sec: 120 }, { id: 'st_ball_plantar', sec: 120 }] },
  { id: 'plan_10_massage_gun', title: '按摩槍全身快速神經恢復 10 分鐘', durationCat: '10', minutes: 10, focus: '筋膜放鬆', desc: '省力高效震動解緊：覆蓋股四頭、臀肌、小腿、胸肩、上斜方與前臂，練後排酸首選。',
    steps: [{ id: 'st_gun_quad', sec: 110 }, { id: 'st_gun_glute', sec: 110 }, { id: 'st_gun_calf', sec: 100 }, { id: 'st_gun_chest', sec: 90 }, { id: 'st_gun_trap', sec: 95 }, { id: 'st_gun_forearm', sec: 95 }] },

  // 15 MIN (6 — exact 900s each)
  { id: 'plan_15_upper_full', title: '上肢推拉日完整 15 分鐘修復', durationCat: '15', minutes: 15, focus: '練後恢復', desc: '胸、背、肩、二頭、三頭、前臂屈伸與頸部全面到位。',
    steps: [{ id: 'st_door_chest', sec: 90 }, { id: 'st_behind_back_bicep', sec: 50 }, { id: 'st_open_book', sec: 100 }, { id: 'st_child_pose', sec: 70 }, { id: 'st_thread_needle', sec: 100 }, { id: 'st_cross_shoulder', sec: 80 }, { id: 'st_overhead_tricep', sec: 80 }, { id: 'st_wall_bicep', sec: 80 }, { id: 'st_wrist_flexor', sec: 60 }, { id: 'st_wrist_extensor', sec: 60 }, { id: 'st_neck_side', sec: 65 }, { id: 'st_levator_scap', sec: 65 }] },
  { id: 'plan_15_lower_deep', title: '深蹲硬舉後 15 分鐘下肢深層修復', durationCat: '15', minutes: 15, focus: '練後恢復', desc: '大重量腿臀與下背負荷後的黃金修復，從髖關節到足踝全放鬆。',
    steps: [{ id: 'st_world_greatest', sec: 110 }, { id: 'st_hip_flexor_lunge', sec: 100 }, { id: 'st_standing_quad', sec: 90 }, { id: 'st_supine_hamstring', sec: 100 }, { id: 'st_pigeon', sec: 110 }, { id: 'st_90_90_hip', sec: 100 }, { id: 'st_butterfly', sec: 70 }, { id: 'st_wall_calf_gastroc', sec: 80 }, { id: 'st_soleus_bent_calf', sec: 80 }, { id: 'st_knee_to_chest', sec: 60 }] },
  { id: 'plan_15_posture', title: '圓肩駝背 15 分鐘體態矯正', durationCat: '15', minutes: 15, focus: '體態改善', desc: '系統化鬆開胸肌、頸前肌與上斜方，活化肩胛回正體態。',
    steps: [{ id: 'st_chin_tuck', sec: 45 }, { id: 'st_neck_chest_open', sec: 70 }, { id: 'st_neck_side', sec: 70 }, { id: 'st_levator_scap', sec: 70 }, { id: 'st_door_chest', sec: 95 }, { id: 'st_behind_back_bicep', sec: 60 }, { id: 'st_wall_angel', sec: 70 }, { id: 'st_open_book', sec: 110 }, { id: 'st_thread_needle', sec: 110 }, { id: 'st_cobra', sec: 60 }, { id: 'st_child_pose', sec: 70 }, { id: 'st_hip_flexor_lunge', sec: 70 }] },
  { id: 'plan_15_cardio_legs', title: '跑步與單車族 15 分鐘下肢放鬆', durationCat: '15', minutes: 15, focus: '練後恢復', desc: '針對耐力有氧最緊的股四頭、腿後、髂腰肌、臀肌與小腿。',
    steps: [{ id: 'st_wall_calf_gastroc', sec: 90 }, { id: 'st_soleus_bent_calf', sec: 90 }, { id: 'st_standing_quad', sec: 100 }, { id: 'st_seated_hamstring', sec: 100 }, { id: 'st_hip_flexor_lunge', sec: 110 }, { id: 'st_figure4', sec: 110 }, { id: 'st_90_90_hip', sec: 100 }, { id: 'st_supine_twist', sec: 110 }, { id: 'st_happy_baby', sec: 90 }] },
  { id: 'plan_15_foam_full', title: '全身滾筒筋膜深層解壓 15 分鐘', durationCat: '15', minutes: 15, focus: '筋膜放鬆', desc: '從上背胸椎、背闊肌、臀腿四面到小腿足底的完整滾筒排酸。',
    steps: [{ id: 'st_smr_rhomboids', sec: 80 }, { id: 'st_smr_lats', sec: 100 }, { id: 'st_smr_piriformis', sec: 110 }, { id: 'st_smr_quad', sec: 110 }, { id: 'st_smr_itband', sec: 100 }, { id: 'st_smr_adductor', sec: 100 }, { id: 'st_smr_hamstring', sec: 110 }, { id: 'st_smr_calves', sec: 110 }, { id: 'st_smr_foot', sec: 80 }] },
  { id: 'plan_15_prop_mobility', title: '瑜珈磚＋彈力帶關節深度開展 15 分鐘', durationCat: '15', minutes: 15, focus: '全身活動', desc: '善用健身房伸展區的瑜珈磚與彈力帶，雙倍提升肩、背、髖與踝活動度。',
    steps: [{ id: 'st_band_dislocates', sec: 60 }, { id: 'st_band_lat_stretch', sec: 100 }, { id: 'st_block_thoracic_fish', sec: 80 }, { id: 'st_band_hip_distraction', sec: 110 }, { id: 'st_block_pigeon', sec: 120 }, { id: 'st_band_supine_hamstring', sec: 110 }, { id: 'st_block_seated_hamstring', sec: 100 }, { id: 'st_band_ankle_dorsi', sec: 110 }, { id: 'st_block_supported_bridge', sec: 110 }] },

  // 20+ MIN (4 — exact 1200s / 1320s)
  { id: 'plan_20_fullbody', title: '全身活動與深度修復 20 分鐘', durationCat: '20+', minutes: 20, focus: '全身活動', desc: '主動恢復日首選，從頭頸、胸背、核心到臀腿足踝一次保養。',
    steps: [{ id: 'st_neck_side', sec: 60 }, { id: 'st_door_chest', sec: 90 }, { id: 'st_cross_shoulder', sec: 80 }, { id: 'st_cat_cow', sec: 60 }, { id: 'st_child_pose', sec: 80 }, { id: 'st_open_book', sec: 100 }, { id: 'st_world_greatest', sec: 110 }, { id: 'st_hip_flexor_lunge', sec: 100 }, { id: 'st_pigeon', sec: 110 }, { id: 'st_seated_hamstring', sec: 100 }, { id: 'st_standing_quad', sec: 90 }, { id: 'st_wall_calf_gastroc', sec: 80 }, { id: 'st_supine_twist', sec: 80 }, { id: 'st_happy_baby', sec: 60 }] },
  { id: 'plan_20_leg_ultimate', title: '大重量腿日 20 分鐘終極恢復', durationCat: '20+', minutes: 20, focus: '練後恢復', desc: '高強度深蹲硬舉後的完整下肢＋下背修復菜單，顯著降低隔日 DOMS。',
    steps: [{ id: 'st_world_greatest', sec: 120 }, { id: 'st_hip_flexor_lunge', sec: 110 }, { id: 'st_standing_quad', sec: 100 }, { id: 'st_seated_hamstring', sec: 100 }, { id: 'st_supine_hamstring', sec: 100 }, { id: 'st_pigeon', sec: 120 }, { id: 'st_figure4', sec: 110 }, { id: 'st_90_90_hip', sec: 100 }, { id: 'st_butterfly', sec: 80 }, { id: 'st_wall_calf_gastroc', sec: 80 }, { id: 'st_soleus_bent_calf', sec: 80 }, { id: 'st_knee_to_chest', sec: 50 }, { id: 'st_happy_baby', sec: 50 }] },
  { id: 'plan_22_hip_pelvis', title: '深度開髖與骨盆平衡修復 22 分鐘', durationCat: '20+', minutes: 22, focus: '體態改善', desc: '全方位處理前、後、內、外四向髖關節張力，找回深蹲深度與輕盈步伐。',
    steps: [{ id: 'st_cat_cow', sec: 70 }, { id: 'st_world_greatest', sec: 130 }, { id: 'st_hip_flexor_lunge', sec: 130 }, { id: 'st_90_90_hip', sec: 130 }, { id: 'st_pigeon', sec: 140 }, { id: 'st_butterfly', sec: 100 }, { id: 'st_standing_quad', sec: 110 }, { id: 'st_supine_hamstring', sec: 120 }, { id: 'st_figure4', sec: 120 }, { id: 'st_supine_twist', sec: 120 }, { id: 'st_knee_to_chest', sec: 70 }, { id: 'st_happy_baby', sec: 80 }] },
  { id: 'plan_20_night_zen', title: '晚間深度靜心助眠拉筋 20 分鐘', durationCat: '20+', minutes: 20, focus: '睡前助眠', desc: '全程溫和停留不急促，釋放神經張力並顯著提升深睡品質。',
    steps: [{ id: 'st_neck_side', sec: 70 }, { id: 'st_neck_chest_open', sec: 70 }, { id: 'st_child_pose', sec: 100 }, { id: 'st_cat_cow', sec: 70 }, { id: 'st_thread_needle', sec: 110 }, { id: 'st_cobra', sec: 70 }, { id: 'st_butterfly', sec: 100 }, { id: 'st_seated_hamstring', sec: 110 }, { id: 'st_figure4', sec: 120 }, { id: 'st_open_book', sec: 120 }, { id: 'st_supine_twist', sec: 110 }, { id: 'st_knee_to_chest', sec: 70 }, { id: 'st_happy_baby', sec: 80 }] }
];

// Ready-to-load Preset Workout Templates (22 Zero-conflict Encyclopedia Plans!)
const WORKOUT_TEMPLATES = [
  // --- 肌力與增肌 (8) ---
  { id: 'tpl_push', cat: 'strength', goal: 'hypertrophy', name: '推日課表（胸＋肩中＋三頭）', desc: '標準推日結構，兼顧中上胸、側三角與三頭孤立。', color: '#f43f5e', ids: ['db_bench_press', 'db_incline_press', 'cable_fly_mid', 'db_lat_raise', 'cable_tricep_pushdown'] },
  { id: 'tpl_pull', cat: 'strength', goal: 'hypertrophy', name: '拉日課表（背＋後束＋二頭）', desc: '垂直下拉與水平划船並重，搭配臉拉護肩。', color: '#0ea5e9', ids: ['cable_lat_pulldown', 'machine_tbar_row', 'cable_single_arm_row', 'cable_face_pull', 'db_incline_curl'] },
  { id: 'tpl_legs', cat: 'strength', goal: 'hypertrophy', name: '腿臀專項（哈克＋臀推＋腿後＋小腿）', desc: '前後側鏈完整覆蓋，兼顧股四頭與臀腿平衡。', color: '#10b981', ids: ['machine_hack_squat', 'bb_hip_thrust', 'db_bulgarian_split', 'machine_leg_curl', 'db_calf_raise'] },
  { id: 'tpl_home_db', cat: 'strength', goal: 'hypertrophy', name: '居家純啞鈴全身高效', desc: '只需一對啞鈴即可完成全身均衡刺激。', color: '#f59e0b', ids: ['db_goblet_squat', 'db_floor_press', 'db_one_arm_row', 'db_lat_raise', 'bw_dead_bug'] },
  { id: 'tpl_upper', cat: 'strength', goal: 'hypertrophy', name: '上肢推拉平衡課表', desc: '推拉拮抗交替安排，提升張力平衡與效率。', color: '#6366f1', ids: ['bb_bench_press', 'cable_seated_row', 'smith_incline_press', 'cable_lat_pulldown', 'cable_face_pull'] },
  { id: 'tpl_shoulders_arms', cat: 'strength', goal: 'hypertrophy', name: '肩部與手臂精雕專項', desc: '三束三角肌與二三頭均衡雕塑，零肩峰壓迫。', color: '#d97706', ids: ['machine_shoulder_press', 'db_lat_raise', 'reverse_pec_deck', 'db_incline_curl', 'cable_tricep_pushdown'] },
  { id: 'tpl_fullbody_gym', cat: 'strength', goal: 'strength', name: '健身房全身複合力量', desc: '高效率三大動作導向，適合每週 3 練重訓者。', color: '#0284c7', ids: ['bb_back_squat', 'smith_incline_press', 'machine_tbar_row', 'db_lat_raise', 'cable_pallof_press'] },
  { id: 'tpl_posture_back', cat: 'strength', goal: 'hypertrophy', name: '久坐族護肩矯正上背', desc: '針對圓肩駝背強化下斜方、菱形肌與肩袖外旋。', color: '#059669', ids: ['cable_lat_pulldown', 'cable_seated_row', 'reverse_pec_deck', 'cable_face_pull', 'bw_bird_dog'] },

  // --- 爆發力專項 (4) ---
  { id: 'tpl_power_lower', cat: 'power', goal: 'power', name: '下肢彈跳與三關節爆發', desc: '先於神經清醒期做跳箱與立定跳遠，再接壺鈴擺盪與高腳杯深蹲。', color: '#f97316', ids: ['plyo_box_jump', 'plyo_broad_jump', 'kb_swing', 'db_goblet_squat', 'bw_plank'] },
  { id: 'tpl_power_upper', cat: 'power', goal: 'power', name: '上肢推擊與旋轉爆發力', desc: '強化胸推速度與核心旋轉發力，適合球類與搏擊運動員。', color: '#ea580c', ids: ['plyo_clap_pushup', 'medball_chest_pass', 'medball_rot_throw', 'medball_slam', 'cable_face_pull'] },
  { id: 'tpl_power_olympic', cat: 'power', goal: 'power', name: '全身競技爆發力（高翻＋雪橇）', desc: '經典全身速率輸出（RFD）課表，建議每組充分休 2–3 分鐘。', color: '#dc2626', ids: ['bb_power_clean', 'sled_power_push', 'medball_rot_throw', 'bw_dead_bug'] },
  { id: 'tpl_runner_strength', cat: 'power', goal: 'power', name: '跑者單腿穩定與彈力強化', desc: '強化步態側向穩定、小腿肌腱剛性與單腿推進力。', color: '#f59e0b', ids: ['plyo_lateral_bound', 'db_bulgarian_split', 'db_rdl', 'db_calf_raise', 'bw_side_plank'] },
  { id: 'tpl_mach_run_warmup', cat: 'power', goal: 'power', name: '跑前馬克操動態喚醒（5 分鐘）', desc: '田徑經典馬克操神經啟動：彈簧跳 → A-Skip → B-Skip → 直腿剪刀跑 → 交叉步，提升步頻與中足剛性。', color: '#ea580c', ids: ['plyo_pogo_jump', 'mach_a_skip', 'mach_b_skip', 'mach_straight_leg_bound', 'mach_carioca'] },

  // --- 心肺與 HIIT 體能 (5) ---
  { id: 'tpl_cardio_z2_45', cat: 'cardio', goal: 'endurance', name: 'Zone 2 粒線體基礎有氧（45分）', desc: '低干擾燃脂經典：30 分跑步機 ＋ 15 分划船機穩定 Zone 2。', color: '#06b6d4', ids: ['cardio_treadmill_run', 'cardio_rowing_erg'] },
  { id: 'tpl_cardio_norwegian_4x4', cat: 'cardio', goal: 'endurance', name: '挪威 4×4 最大攝氧量衝刺', desc: '科學實證提升 VO2max 效率最高的 4 分鐘高強度 / 3 分鐘緩和循環。', color: '#e11d48', intervalPreset: 'norwegian', ids: ['cardio_zone2_run', 'cardio_treadmill_run'] },
  { id: 'tpl_cardio_hiit_12', cat: 'cardio', goal: 'endurance', name: '12 分鐘零器材燃脂 HIIT', desc: '波比跳、空擊拳擊與跳繩交錯，配合間歇計時器高效飆汗。', color: '#db2777', intervalPreset: 'hiit_40_20', ids: ['cardio_jump_rope', 'cardio_shadow_box', 'cardio_burpee'] },
  { id: 'tpl_cardio_erg_tri', cat: 'cardio', goal: 'endurance', name: '健身房三鐵體能循環', desc: '划船機 ＋ 風扇單車 ＋ 雪橇衝刺推，低關節衝擊極致體能考驗。', color: '#0891b2', intervalPreset: 'emom_10', ids: ['sled_power_push', 'cardio_rowing_erg', 'cardio_assault_bike'] },
  { id: 'tpl_cardio_low_impact', cat: 'cardio', goal: 'endurance', name: '護膝零跳躍低衝擊有氧', desc: '膝蓋敏感或重腿隔天首選：倒退雪橇 ＋ 飛輪 ＋ 滑步機。', color: '#0d9488', ids: ['cardio_sled_drag', 'cardio_spin_bike', 'cardio_elliptical'] },

  // --- 肌耐力與代謝循環 (3) ---
  { id: 'tpl_endurance_full', cat: 'endurance', goal: 'endurance', name: '全身肌耐力代謝循環（15–20下）', desc: '高次數短休息（40 秒）強化局部肌肉抗疲勞與代謝耐受。', color: '#10b981', ids: ['db_goblet_squat', 'bw_pushup', 'cable_seated_row', 'db_walking_lunge', 'bw_plank'] },
  { id: 'tpl_endurance_core_grip', cat: 'endurance', goal: 'endurance', name: '核心抗旋與握力耐力專項', desc: '農夫走路搭配抗伸展核心與戰繩，全方位建立中段剛性。', color: '#4f46e5', ids: ['bw_dead_bug', 'bw_plank', 'cable_pallof_press', 'db_farmer_walk', 'cardio_battle_ropes'] },
  { id: 'tpl_core', cat: 'endurance', goal: 'endurance', name: '核心雕刻＋抗旋穩定', desc: '無脊椎過度屈曲的高品質深層核心穩定課表。', color: '#ec4899', ids: ['bw_dead_bug', 'bw_plank', 'cable_pallof_press', 'bw_bird_dog'] },

  // --- 混合體能（重訓＋有氧收尾）& 全民日常 (4) ---
  { id: 'tpl_hybrid_push_hiit', cat: 'hybrid', goal: 'hypertrophy', name: '上肢推拉 ＋ 戰繩 HIIT 收尾', desc: '先完成上肢複合主訓，最後接 6 分鐘戰繩間歇不干擾力量。', color: '#7c3aed', intervalPreset: 'tabata', ids: ['db_bench_press', 'cable_seated_row', 'db_lat_raise', 'cardio_battle_ropes'] },
  { id: 'tpl_hybrid_legs_z2', cat: 'hybrid', goal: 'hypertrophy', name: '下肢肌力 ＋ Zone 2 斜坡排酸', desc: '腿臀重訓後接 20 分鐘跑步機低衝擊斜坡快走，促循環兼累積有氧量。', color: '#0284c7', ids: ['machine_hack_squat', 'bb_hip_thrust', 'machine_seated_leg_curl', 'cardio_treadmill_run'] },
  { id: 'tpl_hybrid_upper_run', cat: 'hybrid', goal: 'recomp', name: '上肢推拉 ＋ Zone 2 跑步', desc: '上肢重訓後接 25–35 分鐘 Zone 2 跑步，低干擾增肌同時累積有氧基礎。建議完訓後做胸椎與髖屈肌伸展。', color: '#0ea5e9', ids: ['db_bench_press', 'cable_seated_row', 'db_lat_raise', 'cardio_zone2_run'] },
  { id: 'tpl_hybrid_legs_row', cat: 'hybrid', goal: 'cut', name: '下肢肌力 ＋ 划船機 Zone 2', desc: '腿臀主訓後接 15–20 分鐘划船機穩定 Zone 2，低衝擊全身代謝。完訓優先放鬆髖屈肌與腿後。', color: '#0891b2', ids: ['machine_hack_squat', 'bb_hip_thrust', 'machine_leg_curl', 'cardio_rowing_erg'] },
  { id: 'tpl_everyday_home_bw', cat: 'endurance', goal: 'endurance', name: '全民居家零器材入門（20 分）', desc: '完全免器材，涵蓋深蹲、跪姿伏地挺身、臀橋、捲腹與開合跳。', color: '#059669', ids: ['bw_air_squat', 'bw_knee_pushup', 'bw_glute_bridge', 'bw_crunch', 'cardio_jumping_jacks'] },
  { id: 'tpl_everyday_run_rope', cat: 'cardio', goal: 'endurance', name: '日常輕鬆跑跳燃脂（30 分）', desc: '戶外輕鬆慢跑 ＋ 節奏跳繩 ＋ 靠牆靜蹲護膝與核心支撐。', color: '#0891b2', ids: ['cardio_zone2_run', 'cardio_jump_rope', 'bw_wall_sit', 'bw_plank'] },
  { id: 'tpl_isometric_strength', cat: 'endurance', goal: 'endurance', name: '靜態等長肌力與肌腱強化（20 分）', desc: '低關節衝擊的等長靜態專項：靠牆靜蹲護膝、單槓死掛減壓握力、臀橋頂峰、棒式與哥本哈根內收支撐。', color: '#7c3aed', ids: ['bw_wall_sit', 'iso_dead_hang', 'iso_glute_bridge_hold', 'bw_plank', 'bw_copenhagen_plank'] }
];

// =========================================================================
// POSTURE & PAIN CONCERN REHAB GUIDES (v12.4 — Symptom-Driven 3-Stage Flow)
// =========================================================================
const POSTURE_CONCERNS = [
  {
    id: 'pelvic_tilt',
    title: '骨盆前傾（久坐腰痠）',
    subtitle: '久坐起身下背緊、站久腰椎過度前凸',
    color: '#0284c7',
    redFlag: '若伴隨下肢放射麻痛、腳無力或大小便異常，請先就醫評估，勿自行強行訓練。',
    evidence: '靜態骨盆角度與疼痛未必 1:1 畫上等號，重點在於恢復髖屈肌活動度、臀大肌發力感與核心抗伸展控制。',
    stretchIds: ['st_hip_flexor_lunge', 'st_child_pose', 'st_cat_cow'],
    exerciseIds: ['bw_glute_bridge', 'bw_dead_bug', 'db_rdl'],
    stages: [
      { step: '1. 放鬆緊繃', desc: '先鬆開長期縮短的髖屈肌與下背豎脊肌，降低腰椎前拉張力。' },
      { step: '2. 啟動控制', desc: '練習骨盆後傾、死蟲式核心貼地與臀橋夾臀，找回腹臀協同。' },
      { step: '3. 強化後鏈', desc: '加入輕重量羅馬尼亞硬舉，建立日常彎腰與搬物時的髖鉸鏈保護。' }
    ]
  },
  {
    id: 'rounded_shoulders',
    title: '圓肩與駝背（胸緊背弱）',
    subtitle: '長期看電腦滑手機、肩胛前引卡卡',
    color: '#059669',
    redFlag: '若抬手伴隨尖銳夾擠痛、夜間痛醒或手臂發麻，建議先由物理治療師或醫師檢查肩袖。',
    evidence: '單純拉胸效果短暫，必須結合胸椎伸展／旋轉活動度，加上下斜方與肩外旋肌力才能長期維持挺拔。',
    stretchIds: ['st_door_chest', 'st_open_book', 'st_wall_angel'],
    exerciseIds: ['cable_face_pull', 'bw_prone_ytw', 'cable_seated_row'],
    stages: [
      { step: '1. 開展胸椎與胸肌', desc: '門框開胸搭配仰臥開書與靠牆天使，恢復胸椎伸展與肩胛滑動。' },
      { step: '2. 啟動肩袖與中下斜方', desc: '用臉拉與俯臥 Y-T-W 喚醒外旋肌群，改善肩胛翼狀與內扣。' },
      { step: '3. 強化水平拉', desc: '坐姿划船刻意在頂峰停留 1 秒收緊肩胛骨，鞏固上背支撐力。' }
    ]
  },
  {
    id: 'forward_head',
    title: '頭前傾與肩頸緊繃',
    subtitle: '低頭族頸後痠脹、斜方肌硬如石頭',
    color: '#0ea5e9',
    redFlag: '若出現雙手麻木、步態不穩、劇烈頭痛或暈眩，請立即就醫排除頸椎神經壓迫。',
    evidence: '過度按摩緊繃斜方肌只會暫時舒服，配合鎖骨前側開展與肩胛前鋸肌／上背穩定訓練才能治本。',
    stretchIds: ['st_neck_side', 'st_neck_chest_open', 'st_ball_rhomboid'],
    exerciseIds: ['bw_scapular_pushup', 'band_pull_apart', 'bw_prone_ytw'],
    stages: [
      { step: '1. 舒緩肩頸表層張力', desc: '溫和側頸伸展、鎖骨前側開展與筋膜球滾壓肩胛內側（避開頸椎骨）。' },
      { step: '2. 重建肩胛底座', desc: '前鋸肌伏地挺身讓肩胛貼合胸廓，減少上斜方代償聳肩。' },
      { step: '3. 強化上背耐力', desc: '彈力帶水平拉開與俯臥 Y-T-W，建立支撐頭部的後側肌群耐力。' }
    ]
  },
  {
    id: 'knee_valgus',
    title: '膝蓋內夾（深蹲／落地代償）',
    subtitle: '深蹲起身或單腳下階時膝蓋往內扣',
    color: '#7c3aed',
    redFlag: '若伴隨膝關節卡鎖、明顯腫脹或急性扭傷後不穩，請先停止負重並就醫檢查韌帶／半月板。',
    evidence: '膝蓋內夾常源自足踝背屈受限與臀中肌外旋控制不足，改善踝關節活動度＋單腳穩定訓練最直接有效。',
    stretchIds: ['st_soleus_bent_calf', 'st_butterfly', 'st_90_90_hip'],
    exerciseIds: ['machine_hip_abduction', 'bw_glute_bridge', 'db_bulgarian_split'],
    stages: [
      { step: '1. 解鎖足踝與內收', desc: '屈膝比目魚肌伸展改善踝背屈，蝴蝶式與 90/90 鬆開緊繃內收與髖囊。' },
      { step: '2. 喚醒臀中肌外旋', desc: '坐姿髖外展與臀橋刻意保持膝蓋朝向腳尖外側，建立骨盆側向穩定。' },
      { step: '3. 單腳對位控制', desc: '輕負重保加利亞分腿蹲慢放 3 秒，全程盯緊膝蓋對準第二腳趾。' }
    ]
  },
  {
    id: 'lower_back_stiff',
    title: '久坐反覆下背緊繃',
    subtitle: '久坐後腰部悶緊、彎腰活動受限',
    color: '#d97706',
    redFlag: '若伴隨坐骨神經痛、腳底發麻、夜間靜止劇痛或外傷史，請優先就醫影像評估。',
    evidence: '臨床指引顯示「適度溫和活動＋核心穩定」比完全臥床休息更能加速下背不適恢復並降低復發率。',
    stretchIds: ['st_ball_piriformis', 'st_cat_cow', 'st_supine_twist'],
    exerciseIds: ['bw_bird_dog', 'bw_dead_bug', 'bw_plank'],
    stages: [
      { step: '1. 釋放深層臀髖張力', desc: '筋膜球鬆開梨狀肌，搭配貓牛式與仰臥脊柱扭轉溫和潤滑腰椎。' },
      { step: '2. 脊柱中立抗旋', desc: '鳥狗式與死蟲式以「骨盆不動」為原則，重新編程深層腹橫肌保護。' },
      { step: '3. 等長核心支撐', desc: '短時間高品質前臂棒式（20–30 秒/組），提升日常久坐耐力。' }
    ]
  },
  {
    id: 'anterior_knee',
    title: '上下樓膝前不適（髕骨壓力）',
    subtitle: '上下樓梯、久坐起身或蹲下時膝蓋前方痠軟',
    color: '#e11d48',
    redFlag: '若膝蓋出現明顯紅腫熱痛、積水或突然軟腳無力，請先就醫確認軟骨與肌腱狀態。',
    evidence: '髕股關節疼痛（PFPS）一線實證建議結合「等長止痛負荷（靠牆靜蹲）＋髖外展/臀肌分擔＋股四頭漸進強化」。',
    stretchIds: ['st_standing_quad', 'st_smr_quad', 'st_soleus_bent_calf'],
    exerciseIds: ['bw_wall_sit', 'bw_tibialis_raise', 'bw_glute_bridge'],
    stages: [
      { step: '1. 降低大腿前側張力', desc: '滾筒與伸展放鬆股四頭肌與小腿，減輕髕骨肌腱牽拉壓力。' },
      { step: '2. 等長負荷與脛前強化', desc: '低角度靠牆靜蹲（無痛範圍 30 秒）搭配靠牆脛前肌提舉，強化吸震能力。' },
      { step: '3. 臀肌分擔膝蓋受力', desc: '透過臀橋強化髖伸展發力，讓上下樓梯與蹲站由臀腿共同分擔。' }
    ]
  }
];

