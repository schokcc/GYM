// FitLogic Pro v9.6 — 100% Verified Media Map (246/246 built-in movements!)
// Sources: free-exercise-db (Unlicense), RepDB (repdb.co), workout-guide & Open-Exercise-Art (CC BY-SA 4.0), Custom Flat Illustrations
const EXERCISE_MEDIA_MAP = {
  "db_bench_press": {
    "src": "gl",
    "frames": [
      "assets/anim/db_bench_press_0.webp",
      "assets/anim/db_bench_press_1.webp"
    ],
    "fallbackFrames": [
      "https://cdn.jsdelivr.net/gh/yuhonas/free-exercise-db@main/exercises/Dumbbell_Bench_Press/0.jpg",
      "https://cdn.jsdelivr.net/gh/yuhonas/free-exercise-db@main/exercises/Dumbbell_Bench_Press/1.jpg"
    ]
  },
  "db_incline_press": {
    "src": "fe",
    "frames": [
      "https://cdn.jsdelivr.net/gh/yuhonas/free-exercise-db@main/exercises/Incline_Dumbbell_Press/0.jpg",
      "https://cdn.jsdelivr.net/gh/yuhonas/free-exercise-db@main/exercises/Incline_Dumbbell_Press/1.jpg"
    ]
  },
  "db_decline_press": {
    "src": "fe",
    "frames": [
      "https://cdn.jsdelivr.net/gh/yuhonas/free-exercise-db@main/exercises/Decline_Dumbbell_Bench_Press/0.jpg",
      "https://cdn.jsdelivr.net/gh/yuhonas/free-exercise-db@main/exercises/Decline_Dumbbell_Bench_Press/1.jpg"
    ]
  },
  "db_fly": {
    "src": "fe",
    "frames": [
      "https://cdn.jsdelivr.net/gh/yuhonas/free-exercise-db@main/exercises/Dumbbell_Flyes/0.jpg",
      "https://cdn.jsdelivr.net/gh/yuhonas/free-exercise-db@main/exercises/Dumbbell_Flyes/1.jpg"
    ]
  },
  "db_incline_fly": {
    "src": "fe",
    "frames": [
      "https://cdn.jsdelivr.net/gh/yuhonas/free-exercise-db@main/exercises/Incline_Dumbbell_Flyes/0.jpg",
      "https://cdn.jsdelivr.net/gh/yuhonas/free-exercise-db@main/exercises/Incline_Dumbbell_Flyes/1.jpg"
    ]
  },
  "db_squeeze_press": {
    "src": "rp",
    "frames": [
      "https://cdn.jsdelivr.net/gh/RepDB/exercise-dataset@main/images/flat/db-svend-press-start.webp",
      "https://cdn.jsdelivr.net/gh/RepDB/exercise-dataset@main/images/flat/db-svend-press-peak.webp"
    ]
  },
  "bb_bench_press": {
    "src": "fe",
    "frames": [
      "https://cdn.jsdelivr.net/gh/yuhonas/free-exercise-db@main/exercises/Barbell_Bench_Press_-_Medium_Grip/0.jpg",
      "https://cdn.jsdelivr.net/gh/yuhonas/free-exercise-db@main/exercises/Barbell_Bench_Press_-_Medium_Grip/1.jpg"
    ]
  },
  "bb_incline_press": {
    "src": "fe",
    "frames": [
      "https://cdn.jsdelivr.net/gh/yuhonas/free-exercise-db@main/exercises/Barbell_Incline_Bench_Press_-_Medium_Grip/0.jpg",
      "https://cdn.jsdelivr.net/gh/yuhonas/free-exercise-db@main/exercises/Barbell_Incline_Bench_Press_-_Medium_Grip/1.jpg"
    ]
  },
  "bb_decline_press": {
    "src": "fe",
    "frames": [
      "https://cdn.jsdelivr.net/gh/yuhonas/free-exercise-db@main/exercises/Decline_Barbell_Bench_Press/0.jpg",
      "https://cdn.jsdelivr.net/gh/yuhonas/free-exercise-db@main/exercises/Decline_Barbell_Bench_Press/1.jpg"
    ]
  },
  "smith_bench_press": {
    "src": "fe",
    "frames": [
      "https://cdn.jsdelivr.net/gh/yuhonas/free-exercise-db@main/exercises/Smith_Machine_Bench_Press/0.jpg",
      "https://cdn.jsdelivr.net/gh/yuhonas/free-exercise-db@main/exercises/Smith_Machine_Bench_Press/1.jpg"
    ]
  },
  "cable_fly_high": {
    "src": "fe",
    "frames": [
      "https://cdn.jsdelivr.net/gh/yuhonas/free-exercise-db@main/exercises/Cable_Crossover/0.jpg",
      "https://cdn.jsdelivr.net/gh/yuhonas/free-exercise-db@main/exercises/Cable_Crossover/1.jpg"
    ]
  },
  "cable_fly_low": {
    "src": "fe",
    "frames": [
      "https://cdn.jsdelivr.net/gh/yuhonas/free-exercise-db@main/exercises/Low_Cable_Crossover/0.jpg",
      "https://cdn.jsdelivr.net/gh/yuhonas/free-exercise-db@main/exercises/Low_Cable_Crossover/1.jpg"
    ]
  },
  "cable_fly_mid": {
    "src": "custom",
    "frames": [
      "assets/custom/cable_fly_mid_0.webp",
      "assets/custom/cable_fly_mid_1.webp"
    ]
  },
  "machine_chest_press": {
    "src": "fe",
    "frames": [
      "https://cdn.jsdelivr.net/gh/yuhonas/free-exercise-db@main/exercises/Machine_Bench_Press/0.jpg",
      "https://cdn.jsdelivr.net/gh/yuhonas/free-exercise-db@main/exercises/Machine_Bench_Press/1.jpg"
    ]
  },
  "pec_deck_fly": {
    "src": "fe",
    "frames": [
      "https://cdn.jsdelivr.net/gh/yuhonas/free-exercise-db@main/exercises/Butterfly/0.jpg",
      "https://cdn.jsdelivr.net/gh/yuhonas/free-exercise-db@main/exercises/Butterfly/1.jpg"
    ]
  },
  "bw_pushup": {
    "src": "gl",
    "frames": [
      "assets/anim/bw_pushup_0.webp",
      "assets/anim/bw_pushup_1.webp"
    ],
    "fallbackFrames": [
      "https://cdn.jsdelivr.net/gh/yuhonas/free-exercise-db@main/exercises/Pushups/0.jpg",
      "https://cdn.jsdelivr.net/gh/yuhonas/free-exercise-db@main/exercises/Pushups/1.jpg"
    ]
  },
  "bw_incline_pushup": {
    "src": "fe",
    "frames": [
      "https://cdn.jsdelivr.net/gh/yuhonas/free-exercise-db@main/exercises/Incline_Push-Up/0.jpg",
      "https://cdn.jsdelivr.net/gh/yuhonas/free-exercise-db@main/exercises/Incline_Push-Up/1.jpg"
    ]
  },
  "bw_decline_pushup": {
    "src": "fe",
    "frames": [
      "https://cdn.jsdelivr.net/gh/yuhonas/free-exercise-db@main/exercises/Decline_Push-Up/0.jpg",
      "https://cdn.jsdelivr.net/gh/yuhonas/free-exercise-db@main/exercises/Decline_Push-Up/1.jpg"
    ]
  },
  "dip_chest": {
    "src": "fe",
    "frames": [
      "https://cdn.jsdelivr.net/gh/yuhonas/free-exercise-db@main/exercises/Dips_-_Chest_Version/0.jpg",
      "https://cdn.jsdelivr.net/gh/yuhonas/free-exercise-db@main/exercises/Dips_-_Chest_Version/1.jpg"
    ]
  },
  "db_one_arm_row": {
    "src": "gl",
    "frames": [
      "assets/anim/db_one_arm_row_0.webp",
      "assets/anim/db_one_arm_row_1.webp"
    ],
    "fallbackFrames": [
      "https://cdn.jsdelivr.net/gh/yuhonas/free-exercise-db@main/exercises/One-Arm_Dumbbell_Row/0.jpg",
      "https://cdn.jsdelivr.net/gh/yuhonas/free-exercise-db@main/exercises/One-Arm_Dumbbell_Row/1.jpg"
    ]
  },
  "db_bent_row": {
    "src": "fe",
    "frames": [
      "https://cdn.jsdelivr.net/gh/yuhonas/free-exercise-db@main/exercises/Bent_Over_Two-Dumbbell_Row/0.jpg",
      "https://cdn.jsdelivr.net/gh/yuhonas/free-exercise-db@main/exercises/Bent_Over_Two-Dumbbell_Row/1.jpg"
    ]
  },
  "db_chest_supported_row": {
    "src": "fe",
    "frames": [
      "https://cdn.jsdelivr.net/gh/yuhonas/free-exercise-db@main/exercises/Dumbbell_Incline_Row/0.jpg",
      "https://cdn.jsdelivr.net/gh/yuhonas/free-exercise-db@main/exercises/Dumbbell_Incline_Row/1.jpg"
    ]
  },
  "db_pullover": {
    "src": "fe",
    "frames": [
      "https://cdn.jsdelivr.net/gh/yuhonas/free-exercise-db@main/exercises/Bent-Arm_Dumbbell_Pullover/0.jpg",
      "https://cdn.jsdelivr.net/gh/yuhonas/free-exercise-db@main/exercises/Bent-Arm_Dumbbell_Pullover/1.jpg"
    ]
  },
  "db_shrug": {
    "src": "fe",
    "frames": [
      "https://cdn.jsdelivr.net/gh/yuhonas/free-exercise-db@main/exercises/Dumbbell_Shrug/0.jpg",
      "https://cdn.jsdelivr.net/gh/yuhonas/free-exercise-db@main/exercises/Dumbbell_Shrug/1.jpg"
    ]
  },
  "bb_bent_row": {
    "src": "fe",
    "frames": [
      "https://cdn.jsdelivr.net/gh/yuhonas/free-exercise-db@main/exercises/Bent_Over_Barbell_Row/0.jpg",
      "https://cdn.jsdelivr.net/gh/yuhonas/free-exercise-db@main/exercises/Bent_Over_Barbell_Row/1.jpg"
    ]
  },
  "bb_pendlay_row": {
    "src": "rp",
    "frames": [
      "https://cdn.jsdelivr.net/gh/RepDB/exercise-dataset@main/images/flat/pendlay-row-start.webp",
      "https://cdn.jsdelivr.net/gh/RepDB/exercise-dataset@main/images/flat/pendlay-row-peak.webp"
    ]
  },
  "bw_pullup": {
    "src": "gl",
    "frames": [
      "assets/anim/bw_pullup_0.webp",
      "assets/anim/bw_pullup_1.webp"
    ],
    "fallbackFrames": [
      "https://cdn.jsdelivr.net/gh/yuhonas/free-exercise-db@main/exercises/Pullups/0.jpg",
      "https://cdn.jsdelivr.net/gh/yuhonas/free-exercise-db@main/exercises/Pullups/1.jpg"
    ]
  },
  "bw_chinup": {
    "src": "fe",
    "frames": [
      "https://cdn.jsdelivr.net/gh/yuhonas/free-exercise-db@main/exercises/Chin-Up/0.jpg",
      "https://cdn.jsdelivr.net/gh/yuhonas/free-exercise-db@main/exercises/Chin-Up/1.jpg"
    ]
  },
  "bw_inverted_row": {
    "src": "fe",
    "frames": [
      "https://cdn.jsdelivr.net/gh/yuhonas/free-exercise-db@main/exercises/Inverted_Row/0.jpg",
      "https://cdn.jsdelivr.net/gh/yuhonas/free-exercise-db@main/exercises/Inverted_Row/1.jpg"
    ]
  },
  "cable_lat_pulldown": {
    "src": "gl",
    "frames": [
      "assets/anim/cable_lat_pulldown_0.webp",
      "assets/anim/cable_lat_pulldown_1.webp"
    ],
    "fallbackFrames": [
      "https://cdn.jsdelivr.net/gh/yuhonas/free-exercise-db@main/exercises/Wide-Grip_Lat_Pulldown/0.jpg",
      "https://cdn.jsdelivr.net/gh/yuhonas/free-exercise-db@main/exercises/Wide-Grip_Lat_Pulldown/1.jpg"
    ]
  },
  "cable_close_pulldown": {
    "src": "fe",
    "frames": [
      "https://cdn.jsdelivr.net/gh/yuhonas/free-exercise-db@main/exercises/Close-Grip_Front_Lat_Pulldown/0.jpg",
      "https://cdn.jsdelivr.net/gh/yuhonas/free-exercise-db@main/exercises/Close-Grip_Front_Lat_Pulldown/1.jpg"
    ]
  },
  "cable_straight_arm_pulldown": {
    "src": "fe",
    "frames": [
      "https://cdn.jsdelivr.net/gh/yuhonas/free-exercise-db@main/exercises/Straight-Arm_Pulldown/0.jpg",
      "https://cdn.jsdelivr.net/gh/yuhonas/free-exercise-db@main/exercises/Straight-Arm_Pulldown/1.jpg"
    ]
  },
  "cable_seated_row": {
    "src": "fe",
    "frames": [
      "https://cdn.jsdelivr.net/gh/yuhonas/free-exercise-db@main/exercises/Seated_Cable_Rows/0.jpg",
      "https://cdn.jsdelivr.net/gh/yuhonas/free-exercise-db@main/exercises/Seated_Cable_Rows/1.jpg"
    ]
  },
  "machine_row": {
    "src": "rp",
    "frames": [
      "https://cdn.jsdelivr.net/gh/RepDB/exercise-dataset@main/images/flat/chest-supported-machine-row-start.webp",
      "https://cdn.jsdelivr.net/gh/RepDB/exercise-dataset@main/images/flat/chest-supported-machine-row-peak.webp"
    ]
  },
  "kb_gorilla_row": {
    "src": "fe",
    "frames": [
      "https://cdn.jsdelivr.net/gh/yuhonas/free-exercise-db@main/exercises/Alternating_Kettlebell_Row/0.jpg",
      "https://cdn.jsdelivr.net/gh/yuhonas/free-exercise-db@main/exercises/Alternating_Kettlebell_Row/1.jpg"
    ]
  },
  "band_pull_apart": {
    "src": "fe",
    "frames": [
      "https://cdn.jsdelivr.net/gh/yuhonas/free-exercise-db@main/exercises/Band_Pull_Apart/0.jpg",
      "https://cdn.jsdelivr.net/gh/yuhonas/free-exercise-db@main/exercises/Band_Pull_Apart/1.jpg"
    ]
  },
  "bw_superman": {
    "src": "fe",
    "frames": [
      "https://cdn.jsdelivr.net/gh/yuhonas/free-exercise-db@main/exercises/Superman/0.jpg",
      "https://cdn.jsdelivr.net/gh/yuhonas/free-exercise-db@main/exercises/Superman/1.jpg"
    ]
  },
  "db_ohp": {
    "src": "gl",
    "frames": [
      "assets/anim/db_ohp_0.webp",
      "assets/anim/db_ohp_1.webp"
    ],
    "fallbackFrames": [
      "https://cdn.jsdelivr.net/gh/yuhonas/free-exercise-db@main/exercises/Dumbbell_Shoulder_Press/0.jpg",
      "https://cdn.jsdelivr.net/gh/yuhonas/free-exercise-db@main/exercises/Dumbbell_Shoulder_Press/1.jpg"
    ]
  },
  "db_arnold_press": {
    "src": "fe",
    "frames": [
      "https://cdn.jsdelivr.net/gh/yuhonas/free-exercise-db@main/exercises/Arnold_Dumbbell_Press/0.jpg",
      "https://cdn.jsdelivr.net/gh/yuhonas/free-exercise-db@main/exercises/Arnold_Dumbbell_Press/1.jpg"
    ]
  },
  "db_lat_raise": {
    "src": "gl",
    "frames": [
      "assets/anim/db_lat_raise_0.webp",
      "assets/anim/db_lat_raise_1.webp"
    ],
    "fallbackFrames": [
      "https://cdn.jsdelivr.net/gh/yuhonas/free-exercise-db@main/exercises/Side_Lateral_Raise/0.jpg",
      "https://cdn.jsdelivr.net/gh/yuhonas/free-exercise-db@main/exercises/Side_Lateral_Raise/1.jpg"
    ]
  },
  "db_front_raise": {
    "src": "fe",
    "frames": [
      "https://cdn.jsdelivr.net/gh/yuhonas/free-exercise-db@main/exercises/Front_Dumbbell_Raise/0.jpg",
      "https://cdn.jsdelivr.net/gh/yuhonas/free-exercise-db@main/exercises/Front_Dumbbell_Raise/1.jpg"
    ]
  },
  "db_rear_fly": {
    "src": "fe",
    "frames": [
      "https://cdn.jsdelivr.net/gh/yuhonas/free-exercise-db@main/exercises/Seated_Bent-Over_Rear_Delt_Raise/0.jpg",
      "https://cdn.jsdelivr.net/gh/yuhonas/free-exercise-db@main/exercises/Seated_Bent-Over_Rear_Delt_Raise/1.jpg"
    ]
  },
  "db_upright_row": {
    "src": "fe",
    "frames": [
      "https://cdn.jsdelivr.net/gh/yuhonas/free-exercise-db@main/exercises/Standing_Dumbbell_Upright_Row/0.jpg",
      "https://cdn.jsdelivr.net/gh/yuhonas/free-exercise-db@main/exercises/Standing_Dumbbell_Upright_Row/1.jpg"
    ]
  },
  "bb_ohp": {
    "src": "fe",
    "frames": [
      "https://cdn.jsdelivr.net/gh/yuhonas/free-exercise-db@main/exercises/Barbell_Shoulder_Press/0.jpg",
      "https://cdn.jsdelivr.net/gh/yuhonas/free-exercise-db@main/exercises/Barbell_Shoulder_Press/1.jpg"
    ]
  },
  "bb_push_press": {
    "src": "fe",
    "frames": [
      "https://cdn.jsdelivr.net/gh/yuhonas/free-exercise-db@main/exercises/Push_Press/0.jpg",
      "https://cdn.jsdelivr.net/gh/yuhonas/free-exercise-db@main/exercises/Push_Press/1.jpg"
    ]
  },
  "cable_lat_raise": {
    "src": "rp",
    "frames": [
      "https://cdn.jsdelivr.net/gh/RepDB/exercise-dataset@main/images/flat/cable-lateral-raise-start.webp",
      "https://cdn.jsdelivr.net/gh/RepDB/exercise-dataset@main/images/flat/cable-lateral-raise-peak.webp"
    ]
  },
  "cable_face_pull": {
    "src": "fe",
    "frames": [
      "https://cdn.jsdelivr.net/gh/yuhonas/free-exercise-db@main/exercises/Face_Pull/0.jpg",
      "https://cdn.jsdelivr.net/gh/yuhonas/free-exercise-db@main/exercises/Face_Pull/1.jpg"
    ]
  },
  "cable_rear_cross": {
    "src": "fe",
    "frames": [
      "https://cdn.jsdelivr.net/gh/yuhonas/free-exercise-db@main/exercises/Cable_Rear_Delt_Fly/0.jpg",
      "https://cdn.jsdelivr.net/gh/yuhonas/free-exercise-db@main/exercises/Cable_Rear_Delt_Fly/1.jpg"
    ]
  },
  "machine_shoulder_press": {
    "src": "fe",
    "frames": [
      "https://cdn.jsdelivr.net/gh/yuhonas/free-exercise-db@main/exercises/Machine_Shoulder_Military_Press/0.jpg",
      "https://cdn.jsdelivr.net/gh/yuhonas/free-exercise-db@main/exercises/Machine_Shoulder_Military_Press/1.jpg"
    ]
  },
  "reverse_pec_deck": {
    "src": "fe",
    "frames": [
      "https://cdn.jsdelivr.net/gh/yuhonas/free-exercise-db@main/exercises/Reverse_Machine_Flyes/0.jpg",
      "https://cdn.jsdelivr.net/gh/yuhonas/free-exercise-db@main/exercises/Reverse_Machine_Flyes/1.jpg"
    ]
  },
  "kb_clean_press": {
    "src": "fe",
    "frames": [
      "https://cdn.jsdelivr.net/gh/yuhonas/free-exercise-db@main/exercises/One-Arm_Kettlebell_Clean/0.jpg",
      "https://cdn.jsdelivr.net/gh/yuhonas/free-exercise-db@main/exercises/One-Arm_Kettlebell_Clean/1.jpg"
    ]
  },
  "band_lat_raise": {
    "src": "fe",
    "frames": [
      "https://cdn.jsdelivr.net/gh/yuhonas/free-exercise-db@main/exercises/Lateral_Raise_-_With_Bands/0.jpg",
      "https://cdn.jsdelivr.net/gh/yuhonas/free-exercise-db@main/exercises/Lateral_Raise_-_With_Bands/1.jpg"
    ]
  },
  "bw_pike_pushup": {
    "src": "rp",
    "frames": [
      "https://cdn.jsdelivr.net/gh/RepDB/exercise-dataset@main/images/flat/pike-push-ups-start.webp",
      "https://cdn.jsdelivr.net/gh/RepDB/exercise-dataset@main/images/flat/pike-push-ups-peak.webp"
    ]
  },
  "smith_incline_press": {
    "src": "fe",
    "frames": [
      "https://cdn.jsdelivr.net/gh/yuhonas/free-exercise-db@main/exercises/Smith_Machine_Incline_Bench_Press/0.jpg",
      "https://cdn.jsdelivr.net/gh/yuhonas/free-exercise-db@main/exercises/Smith_Machine_Incline_Bench_Press/1.jpg"
    ]
  },
  "cable_single_arm_row": {
    "src": "rp",
    "frames": [
      "https://cdn.jsdelivr.net/gh/RepDB/exercise-dataset@main/images/flat/one-arm-seated-cable-row-start.webp",
      "https://cdn.jsdelivr.net/gh/RepDB/exercise-dataset@main/images/flat/one-arm-seated-cable-row-peak.webp"
    ]
  },
  "machine_tbar_row": {
    "src": "fe",
    "frames": [
      "https://cdn.jsdelivr.net/gh/yuhonas/free-exercise-db@main/exercises/Lying_T-Bar_Row/0.jpg",
      "https://cdn.jsdelivr.net/gh/yuhonas/free-exercise-db@main/exercises/Lying_T-Bar_Row/1.jpg"
    ]
  },
  "db_bicep_curl": {
    "src": "fe",
    "frames": [
      "https://cdn.jsdelivr.net/gh/yuhonas/free-exercise-db@main/exercises/Dumbbell_Bicep_Curl/0.jpg",
      "https://cdn.jsdelivr.net/gh/yuhonas/free-exercise-db@main/exercises/Dumbbell_Bicep_Curl/1.jpg"
    ]
  },
  "db_hammer_curl": {
    "src": "fe",
    "frames": [
      "https://cdn.jsdelivr.net/gh/yuhonas/free-exercise-db@main/exercises/Hammer_Curls/0.jpg",
      "https://cdn.jsdelivr.net/gh/yuhonas/free-exercise-db@main/exercises/Hammer_Curls/1.jpg"
    ]
  },
  "db_incline_curl": {
    "src": "fe",
    "frames": [
      "https://cdn.jsdelivr.net/gh/yuhonas/free-exercise-db@main/exercises/Incline_Dumbbell_Curl/0.jpg",
      "https://cdn.jsdelivr.net/gh/yuhonas/free-exercise-db@main/exercises/Incline_Dumbbell_Curl/1.jpg"
    ]
  },
  "db_concentration_curl": {
    "src": "fe",
    "frames": [
      "https://cdn.jsdelivr.net/gh/yuhonas/free-exercise-db@main/exercises/Concentration_Curls/0.jpg",
      "https://cdn.jsdelivr.net/gh/yuhonas/free-exercise-db@main/exercises/Concentration_Curls/1.jpg"
    ]
  },
  "bb_bicep_curl": {
    "src": "fe",
    "frames": [
      "https://cdn.jsdelivr.net/gh/yuhonas/free-exercise-db@main/exercises/Barbell_Curl/0.jpg",
      "https://cdn.jsdelivr.net/gh/yuhonas/free-exercise-db@main/exercises/Barbell_Curl/1.jpg"
    ]
  },
  "cable_bicep_curl": {
    "src": "fe",
    "frames": [
      "https://cdn.jsdelivr.net/gh/yuhonas/free-exercise-db@main/exercises/Standing_Biceps_Cable_Curl/0.jpg",
      "https://cdn.jsdelivr.net/gh/yuhonas/free-exercise-db@main/exercises/Standing_Biceps_Cable_Curl/1.jpg"
    ]
  },
  "cable_hammer_curl": {
    "src": "fe",
    "frames": [
      "https://cdn.jsdelivr.net/gh/yuhonas/free-exercise-db@main/exercises/Cable_Hammer_Curls_-_Rope_Attachment/0.jpg",
      "https://cdn.jsdelivr.net/gh/yuhonas/free-exercise-db@main/exercises/Cable_Hammer_Curls_-_Rope_Attachment/1.jpg"
    ]
  },
  "machine_preacher_curl": {
    "src": "fe",
    "frames": [
      "https://cdn.jsdelivr.net/gh/yuhonas/free-exercise-db@main/exercises/Machine_Preacher_Curls/0.jpg",
      "https://cdn.jsdelivr.net/gh/yuhonas/free-exercise-db@main/exercises/Machine_Preacher_Curls/1.jpg"
    ]
  },
  "db_tricep_ext": {
    "src": "fe",
    "frames": [
      "https://cdn.jsdelivr.net/gh/yuhonas/free-exercise-db@main/exercises/Standing_Dumbbell_Triceps_Extension/0.jpg",
      "https://cdn.jsdelivr.net/gh/yuhonas/free-exercise-db@main/exercises/Standing_Dumbbell_Triceps_Extension/1.jpg"
    ]
  },
  "db_skullcrusher": {
    "src": "rp",
    "frames": [
      "https://cdn.jsdelivr.net/gh/RepDB/exercise-dataset@main/images/flat/db-skull-crusher-start.webp",
      "https://cdn.jsdelivr.net/gh/RepDB/exercise-dataset@main/images/flat/db-skull-crusher-peak.webp"
    ]
  },
  "db_tricep_kickback": {
    "src": "fe",
    "frames": [
      "https://cdn.jsdelivr.net/gh/yuhonas/free-exercise-db@main/exercises/Tricep_Dumbbell_Kickback/0.jpg",
      "https://cdn.jsdelivr.net/gh/yuhonas/free-exercise-db@main/exercises/Tricep_Dumbbell_Kickback/1.jpg"
    ]
  },
  "bb_close_bench": {
    "src": "fe",
    "frames": [
      "https://cdn.jsdelivr.net/gh/yuhonas/free-exercise-db@main/exercises/Close-Grip_Barbell_Bench_Press/0.jpg",
      "https://cdn.jsdelivr.net/gh/yuhonas/free-exercise-db@main/exercises/Close-Grip_Barbell_Bench_Press/1.jpg"
    ]
  },
  "cable_tricep_pushdown": {
    "src": "fe",
    "frames": [
      "https://cdn.jsdelivr.net/gh/yuhonas/free-exercise-db@main/exercises/Triceps_Pushdown_-_Rope_Attachment/0.jpg",
      "https://cdn.jsdelivr.net/gh/yuhonas/free-exercise-db@main/exercises/Triceps_Pushdown_-_Rope_Attachment/1.jpg"
    ]
  },
  "cable_overhead_tricep": {
    "src": "fe",
    "frames": [
      "https://cdn.jsdelivr.net/gh/yuhonas/free-exercise-db@main/exercises/Cable_Rope_Overhead_Triceps_Extension/0.jpg",
      "https://cdn.jsdelivr.net/gh/yuhonas/free-exercise-db@main/exercises/Cable_Rope_Overhead_Triceps_Extension/1.jpg"
    ]
  },
  "bw_bench_dip": {
    "src": "fe",
    "frames": [
      "https://cdn.jsdelivr.net/gh/yuhonas/free-exercise-db@main/exercises/Bench_Dips/0.jpg",
      "https://cdn.jsdelivr.net/gh/yuhonas/free-exercise-db@main/exercises/Bench_Dips/1.jpg"
    ]
  },
  "bw_diamond_pushup": {
    "src": "fe",
    "frames": [
      "https://cdn.jsdelivr.net/gh/yuhonas/free-exercise-db@main/exercises/Push-Ups_-_Close_Triceps_Position/0.jpg",
      "https://cdn.jsdelivr.net/gh/yuhonas/free-exercise-db@main/exercises/Push-Ups_-_Close_Triceps_Position/1.jpg"
    ]
  },
  "db_farmer_walk": {
    "src": "custom",
    "frames": [
      "assets/custom/farmer_walk_0.webp"
    ]
  },
  "db_goblet_squat": {
    "src": "rp",
    "frames": [
      "https://cdn.jsdelivr.net/gh/RepDB/exercise-dataset@main/images/flat/db-goblet-squat-start.webp",
      "https://cdn.jsdelivr.net/gh/RepDB/exercise-dataset@main/images/flat/db-goblet-squat-peak.webp"
    ]
  },
  "db_rdl": {
    "src": "rp",
    "frames": [
      "https://cdn.jsdelivr.net/gh/RepDB/exercise-dataset@main/images/flat/dumbbell-romanian-deadlift-start.webp",
      "https://cdn.jsdelivr.net/gh/RepDB/exercise-dataset@main/images/flat/dumbbell-romanian-deadlift-peak.webp"
    ]
  },
  "db_bulgarian_split": {
    "src": "rp",
    "frames": [
      "https://cdn.jsdelivr.net/gh/RepDB/exercise-dataset@main/images/flat/bulgarian-split-squat-start.webp",
      "https://cdn.jsdelivr.net/gh/RepDB/exercise-dataset@main/images/flat/bulgarian-split-squat-peak.webp"
    ]
  },
  "db_walking_lunge": {
    "src": "fe",
    "frames": [
      "https://cdn.jsdelivr.net/gh/yuhonas/free-exercise-db@main/exercises/Dumbbell_Lunges/0.jpg",
      "https://cdn.jsdelivr.net/gh/yuhonas/free-exercise-db@main/exercises/Dumbbell_Lunges/1.jpg"
    ]
  },
  "db_sumo_squat": {
    "src": "rp",
    "frames": [
      "https://cdn.jsdelivr.net/gh/RepDB/exercise-dataset@main/images/flat/db-sumo-squat-start.webp",
      "https://cdn.jsdelivr.net/gh/RepDB/exercise-dataset@main/images/flat/db-sumo-squat-peak.webp"
    ]
  },
  "db_step_up": {
    "src": "fe",
    "frames": [
      "https://cdn.jsdelivr.net/gh/yuhonas/free-exercise-db@main/exercises/Dumbbell_Step_Ups/0.jpg",
      "https://cdn.jsdelivr.net/gh/yuhonas/free-exercise-db@main/exercises/Dumbbell_Step_Ups/1.jpg"
    ]
  },
  "db_calf_raise": {
    "src": "fe",
    "frames": [
      "https://cdn.jsdelivr.net/gh/yuhonas/free-exercise-db@main/exercises/Standing_Dumbbell_Calf_Raise/0.jpg",
      "https://cdn.jsdelivr.net/gh/yuhonas/free-exercise-db@main/exercises/Standing_Dumbbell_Calf_Raise/1.jpg"
    ]
  },
  "bb_back_squat": {
    "src": "gl",
    "frames": [
      "assets/anim/bb_back_squat_0.webp",
      "assets/anim/bb_back_squat_1.webp"
    ],
    "fallbackFrames": [
      "https://cdn.jsdelivr.net/gh/yuhonas/free-exercise-db@main/exercises/Barbell_Full_Squat/0.jpg",
      "https://cdn.jsdelivr.net/gh/yuhonas/free-exercise-db@main/exercises/Barbell_Full_Squat/1.jpg"
    ]
  },
  "bb_front_squat": {
    "src": "fe",
    "frames": [
      "https://cdn.jsdelivr.net/gh/yuhonas/free-exercise-db@main/exercises/Front_Barbell_Squat/0.jpg",
      "https://cdn.jsdelivr.net/gh/yuhonas/free-exercise-db@main/exercises/Front_Barbell_Squat/1.jpg"
    ]
  },
  "bb_deadlift": {
    "src": "gl",
    "frames": [
      "assets/anim/bb_deadlift_0.webp",
      "assets/anim/bb_deadlift_1.webp"
    ],
    "fallbackFrames": [
      "https://cdn.jsdelivr.net/gh/yuhonas/free-exercise-db@main/exercises/Barbell_Deadlift/0.jpg",
      "https://cdn.jsdelivr.net/gh/yuhonas/free-exercise-db@main/exercises/Barbell_Deadlift/1.jpg"
    ]
  },
  "bb_sumo_deadlift": {
    "src": "fe",
    "frames": [
      "https://cdn.jsdelivr.net/gh/yuhonas/free-exercise-db@main/exercises/Sumo_Deadlift/0.jpg",
      "https://cdn.jsdelivr.net/gh/yuhonas/free-exercise-db@main/exercises/Sumo_Deadlift/1.jpg"
    ]
  },
  "bb_hip_thrust": {
    "src": "gl",
    "frames": [
      "assets/anim/bb_hip_thrust_0.webp",
      "assets/anim/bb_hip_thrust_1.webp"
    ],
    "fallbackFrames": [
      "https://cdn.jsdelivr.net/gh/yuhonas/free-exercise-db@main/exercises/Barbell_Hip_Thrust/0.jpg",
      "https://cdn.jsdelivr.net/gh/yuhonas/free-exercise-db@main/exercises/Barbell_Hip_Thrust/1.jpg"
    ]
  },
  "bb_good_morning": {
    "src": "fe",
    "frames": [
      "https://cdn.jsdelivr.net/gh/yuhonas/free-exercise-db@main/exercises/Good_Morning/0.jpg",
      "https://cdn.jsdelivr.net/gh/yuhonas/free-exercise-db@main/exercises/Good_Morning/1.jpg"
    ]
  },
  "machine_leg_press": {
    "src": "gl",
    "frames": [
      "assets/anim/machine_leg_press_0.webp",
      "assets/anim/machine_leg_press_1.webp"
    ],
    "fallbackFrames": [
      "https://cdn.jsdelivr.net/gh/yuhonas/free-exercise-db@main/exercises/Leg_Press/0.jpg",
      "https://cdn.jsdelivr.net/gh/yuhonas/free-exercise-db@main/exercises/Leg_Press/1.jpg"
    ]
  },
  "machine_leg_ext": {
    "src": "fe",
    "frames": [
      "https://cdn.jsdelivr.net/gh/yuhonas/free-exercise-db@main/exercises/Leg_Extensions/0.jpg",
      "https://cdn.jsdelivr.net/gh/yuhonas/free-exercise-db@main/exercises/Leg_Extensions/1.jpg"
    ]
  },
  "machine_leg_curl": {
    "src": "fe",
    "frames": [
      "https://cdn.jsdelivr.net/gh/yuhonas/free-exercise-db@main/exercises/Lying_Leg_Curls/0.jpg",
      "https://cdn.jsdelivr.net/gh/yuhonas/free-exercise-db@main/exercises/Lying_Leg_Curls/1.jpg"
    ]
  },
  "machine_seated_calf": {
    "src": "fe",
    "frames": [
      "https://cdn.jsdelivr.net/gh/yuhonas/free-exercise-db@main/exercises/Seated_Calf_Raise/0.jpg",
      "https://cdn.jsdelivr.net/gh/yuhonas/free-exercise-db@main/exercises/Seated_Calf_Raise/1.jpg"
    ]
  },
  "machine_hip_abduction": {
    "src": "fe",
    "frames": [
      "https://cdn.jsdelivr.net/gh/yuhonas/free-exercise-db@main/exercises/Thigh_Abductor/0.jpg",
      "https://cdn.jsdelivr.net/gh/yuhonas/free-exercise-db@main/exercises/Thigh_Abductor/1.jpg"
    ]
  },
  "kb_swing": {
    "src": "rp",
    "frames": [
      "https://cdn.jsdelivr.net/gh/RepDB/exercise-dataset@main/images/flat/kettlebell-swing-start.webp",
      "https://cdn.jsdelivr.net/gh/RepDB/exercise-dataset@main/images/flat/kettlebell-swing-peak.webp"
    ]
  },
  "kb_goblet_squat": {
    "src": "fe",
    "frames": [
      "https://cdn.jsdelivr.net/gh/yuhonas/free-exercise-db@main/exercises/Goblet_Squat/0.jpg",
      "https://cdn.jsdelivr.net/gh/yuhonas/free-exercise-db@main/exercises/Goblet_Squat/1.jpg"
    ]
  },
  "bw_glute_bridge": {
    "src": "rp",
    "frames": [
      "https://cdn.jsdelivr.net/gh/RepDB/exercise-dataset@main/images/flat/glute-bridge-start.webp",
      "https://cdn.jsdelivr.net/gh/RepDB/exercise-dataset@main/images/flat/glute-bridge-peak.webp"
    ]
  },
  "bw_jump_squat": {
    "src": "fe",
    "frames": [
      "https://cdn.jsdelivr.net/gh/yuhonas/free-exercise-db@main/exercises/Freehand_Jump_Squat/0.jpg",
      "https://cdn.jsdelivr.net/gh/yuhonas/free-exercise-db@main/exercises/Freehand_Jump_Squat/1.jpg"
    ]
  },
  "bw_plank": {
    "src": "fe",
    "frames": [
      "https://cdn.jsdelivr.net/gh/yuhonas/free-exercise-db@main/exercises/Plank/0.jpg",
      "https://cdn.jsdelivr.net/gh/yuhonas/free-exercise-db@main/exercises/Plank/1.jpg"
    ]
  },
  "bw_side_plank": {
    "src": "rp",
    "frames": [
      "https://cdn.jsdelivr.net/gh/RepDB/exercise-dataset@main/images/flat/side-plank-main.webp"
    ]
  },
  "bw_dead_bug": {
    "src": "fe",
    "frames": [
      "https://cdn.jsdelivr.net/gh/yuhonas/free-exercise-db@main/exercises/Dead_Bug/0.jpg",
      "https://cdn.jsdelivr.net/gh/yuhonas/free-exercise-db@main/exercises/Dead_Bug/1.jpg"
    ]
  },
  "bw_bird_dog": {
    "src": "rp",
    "frames": [
      "https://cdn.jsdelivr.net/gh/RepDB/exercise-dataset@main/images/flat/bird-dog-start.webp",
      "https://cdn.jsdelivr.net/gh/RepDB/exercise-dataset@main/images/flat/bird-dog-peak.webp"
    ]
  },
  "bw_bicycle_crunch": {
    "src": "rp",
    "frames": [
      "https://cdn.jsdelivr.net/gh/RepDB/exercise-dataset@main/images/flat/bicycle-crunch-start.webp",
      "https://cdn.jsdelivr.net/gh/RepDB/exercise-dataset@main/images/flat/bicycle-crunch-peak.webp"
    ]
  },
  "bw_reverse_crunch": {
    "src": "fe",
    "frames": [
      "https://cdn.jsdelivr.net/gh/yuhonas/free-exercise-db@main/exercises/Reverse_Crunch/0.jpg",
      "https://cdn.jsdelivr.net/gh/yuhonas/free-exercise-db@main/exercises/Reverse_Crunch/1.jpg"
    ]
  },
  "bw_russian_twist": {
    "src": "fe",
    "frames": [
      "https://cdn.jsdelivr.net/gh/yuhonas/free-exercise-db@main/exercises/Russian_Twist/0.jpg",
      "https://cdn.jsdelivr.net/gh/yuhonas/free-exercise-db@main/exercises/Russian_Twist/1.jpg"
    ]
  },
  "bw_v_up": {
    "src": "fe",
    "frames": [
      "https://cdn.jsdelivr.net/gh/yuhonas/free-exercise-db@main/exercises/Jackknife_Sit-Up/0.jpg",
      "https://cdn.jsdelivr.net/gh/yuhonas/free-exercise-db@main/exercises/Jackknife_Sit-Up/1.jpg"
    ]
  },
  "bw_hollow_hold": {
    "src": "rp",
    "frames": [
      "https://cdn.jsdelivr.net/gh/RepDB/exercise-dataset@main/images/flat/hollow-body-hold-main.webp"
    ]
  },
  "bw_mountain_climber": {
    "src": "fe",
    "frames": [
      "https://cdn.jsdelivr.net/gh/yuhonas/free-exercise-db@main/exercises/Mountain_Climbers/0.jpg",
      "https://cdn.jsdelivr.net/gh/yuhonas/free-exercise-db@main/exercises/Mountain_Climbers/1.jpg"
    ]
  },
  "bw_ab_wheel": {
    "src": "fe",
    "frames": [
      "https://cdn.jsdelivr.net/gh/yuhonas/free-exercise-db@main/exercises/Ab_Roller/0.jpg",
      "https://cdn.jsdelivr.net/gh/yuhonas/free-exercise-db@main/exercises/Ab_Roller/1.jpg"
    ]
  },
  "pullup_hanging_leg_raise": {
    "src": "fe",
    "frames": [
      "https://cdn.jsdelivr.net/gh/yuhonas/free-exercise-db@main/exercises/Hanging_Leg_Raise/0.jpg",
      "https://cdn.jsdelivr.net/gh/yuhonas/free-exercise-db@main/exercises/Hanging_Leg_Raise/1.jpg"
    ]
  },
  "pullup_hanging_knee_raise": {
    "src": "rp",
    "frames": [
      "https://cdn.jsdelivr.net/gh/RepDB/exercise-dataset@main/images/flat/hanging-knee-raise-start.webp",
      "https://cdn.jsdelivr.net/gh/RepDB/exercise-dataset@main/images/flat/hanging-knee-raise-peak.webp"
    ]
  },
  "cable_crunch": {
    "src": "fe",
    "frames": [
      "https://cdn.jsdelivr.net/gh/yuhonas/free-exercise-db@main/exercises/Cable_Crunch/0.jpg",
      "https://cdn.jsdelivr.net/gh/yuhonas/free-exercise-db@main/exercises/Cable_Crunch/1.jpg"
    ]
  },
  "cable_woodchop": {
    "src": "fe",
    "frames": [
      "https://cdn.jsdelivr.net/gh/yuhonas/free-exercise-db@main/exercises/Standing_Cable_Wood_Chop/0.jpg",
      "https://cdn.jsdelivr.net/gh/yuhonas/free-exercise-db@main/exercises/Standing_Cable_Wood_Chop/1.jpg"
    ]
  },
  "cable_pallof_press": {
    "src": "fe",
    "frames": [
      "https://cdn.jsdelivr.net/gh/yuhonas/free-exercise-db@main/exercises/Pallof_Press/0.jpg",
      "https://cdn.jsdelivr.net/gh/yuhonas/free-exercise-db@main/exercises/Pallof_Press/1.jpg"
    ]
  },
  "bb_ez_curl": {
    "src": "fe",
    "frames": [
      "https://cdn.jsdelivr.net/gh/yuhonas/free-exercise-db@main/exercises/EZ-Bar_Curl/0.jpg",
      "https://cdn.jsdelivr.net/gh/yuhonas/free-exercise-db@main/exercises/EZ-Bar_Curl/1.jpg"
    ]
  },
  "machine_tricep_dip": {
    "src": "fe",
    "frames": [
      "https://cdn.jsdelivr.net/gh/yuhonas/free-exercise-db@main/exercises/Dip_Machine/0.jpg",
      "https://cdn.jsdelivr.net/gh/yuhonas/free-exercise-db@main/exercises/Dip_Machine/1.jpg"
    ]
  },
  "bb_rdl": {
    "src": "fe",
    "frames": [
      "https://cdn.jsdelivr.net/gh/yuhonas/free-exercise-db@main/exercises/Romanian_Deadlift/0.jpg",
      "https://cdn.jsdelivr.net/gh/yuhonas/free-exercise-db@main/exercises/Romanian_Deadlift/1.jpg"
    ]
  },
  "machine_hack_squat": {
    "src": "fe",
    "frames": [
      "https://cdn.jsdelivr.net/gh/yuhonas/free-exercise-db@main/exercises/Hack_Squat/0.jpg",
      "https://cdn.jsdelivr.net/gh/yuhonas/free-exercise-db@main/exercises/Hack_Squat/1.jpg"
    ]
  },
  "cable_glute_kickback": {
    "src": "fe",
    "frames": [
      "https://cdn.jsdelivr.net/gh/yuhonas/free-exercise-db@main/exercises/Glute_Kickback/0.jpg",
      "https://cdn.jsdelivr.net/gh/yuhonas/free-exercise-db@main/exercises/Glute_Kickback/1.jpg"
    ]
  },
  "machine_ab_crunch": {
    "src": "fe",
    "frames": [
      "https://cdn.jsdelivr.net/gh/yuhonas/free-exercise-db@main/exercises/Ab_Crunch_Machine/0.jpg",
      "https://cdn.jsdelivr.net/gh/yuhonas/free-exercise-db@main/exercises/Ab_Crunch_Machine/1.jpg"
    ]
  },
  "plyo_box_jump": {
    "src": "fe",
    "frames": [
      "https://cdn.jsdelivr.net/gh/yuhonas/free-exercise-db@main/exercises/Front_Box_Jump/0.jpg",
      "https://cdn.jsdelivr.net/gh/yuhonas/free-exercise-db@main/exercises/Front_Box_Jump/1.jpg"
    ]
  },
  "plyo_broad_jump": {
    "src": "fe",
    "frames": [
      "https://cdn.jsdelivr.net/gh/yuhonas/free-exercise-db@main/exercises/Standing_Long_Jump/0.jpg",
      "https://cdn.jsdelivr.net/gh/yuhonas/free-exercise-db@main/exercises/Standing_Long_Jump/1.jpg"
    ]
  },
  "plyo_lateral_bound": {
    "src": "fe",
    "frames": [
      "https://cdn.jsdelivr.net/gh/yuhonas/free-exercise-db@main/exercises/Lateral_Bound/0.jpg",
      "https://cdn.jsdelivr.net/gh/yuhonas/free-exercise-db@main/exercises/Lateral_Bound/1.jpg"
    ]
  },
  "plyo_depth_drop": {
    "src": "fe",
    "frames": [
      "https://cdn.jsdelivr.net/gh/yuhonas/free-exercise-db@main/exercises/Depth_Jump_Leap/0.jpg",
      "https://cdn.jsdelivr.net/gh/yuhonas/free-exercise-db@main/exercises/Depth_Jump_Leap/1.jpg"
    ]
  },
  "plyo_clap_pushup": {
    "src": "fe",
    "frames": [
      "https://cdn.jsdelivr.net/gh/yuhonas/free-exercise-db@main/exercises/Plyo_Push-up/0.jpg",
      "https://cdn.jsdelivr.net/gh/yuhonas/free-exercise-db@main/exercises/Plyo_Push-up/1.jpg"
    ]
  },
  "medball_slam": {
    "src": "rp",
    "frames": [
      "https://cdn.jsdelivr.net/gh/RepDB/exercise-dataset@main/images/flat/medicine-ball-slam-start.webp",
      "https://cdn.jsdelivr.net/gh/RepDB/exercise-dataset@main/images/flat/medicine-ball-slam-peak.webp"
    ]
  },
  "medball_rot_throw": {
    "src": "rp",
    "frames": [
      "https://cdn.jsdelivr.net/gh/RepDB/exercise-dataset@main/images/flat/medicine-ball-side-throw-start.webp",
      "https://cdn.jsdelivr.net/gh/RepDB/exercise-dataset@main/images/flat/medicine-ball-side-throw-peak.webp"
    ]
  },
  "medball_chest_pass": {
    "src": "fe",
    "frames": [
      "https://cdn.jsdelivr.net/gh/yuhonas/free-exercise-db@main/exercises/Medicine_Ball_Chest_Pass/0.jpg",
      "https://cdn.jsdelivr.net/gh/yuhonas/free-exercise-db@main/exercises/Medicine_Ball_Chest_Pass/1.jpg"
    ]
  },
  "bb_power_clean": {
    "src": "fe",
    "frames": [
      "https://cdn.jsdelivr.net/gh/yuhonas/free-exercise-db@main/exercises/Power_Clean/0.jpg",
      "https://cdn.jsdelivr.net/gh/yuhonas/free-exercise-db@main/exercises/Power_Clean/1.jpg"
    ]
  },
  "kb_snatch": {
    "src": "fe",
    "frames": [
      "https://cdn.jsdelivr.net/gh/yuhonas/free-exercise-db@main/exercises/One-Arm_Kettlebell_Snatch/0.jpg",
      "https://cdn.jsdelivr.net/gh/yuhonas/free-exercise-db@main/exercises/One-Arm_Kettlebell_Snatch/1.jpg"
    ]
  },
  "db_hang_high_pull": {
    "src": "fe",
    "frames": [
      "https://cdn.jsdelivr.net/gh/yuhonas/free-exercise-db@main/exercises/Kettlebell_Sumo_High_Pull/0.jpg",
      "https://cdn.jsdelivr.net/gh/yuhonas/free-exercise-db@main/exercises/Kettlebell_Sumo_High_Pull/1.jpg"
    ]
  },
  "sled_power_push": {
    "src": "fe",
    "frames": [
      "https://cdn.jsdelivr.net/gh/yuhonas/free-exercise-db@main/exercises/Sled_Push/0.jpg",
      "https://cdn.jsdelivr.net/gh/yuhonas/free-exercise-db@main/exercises/Sled_Push/1.jpg"
    ]
  },
  "cardio_zone2_run": {
    "src": "custom",
    "frames": [
      "assets/custom/outdoor_run.webp"
    ]
  },
  "cardio_rowing_erg": {
    "src": "fe",
    "frames": [
      "https://cdn.jsdelivr.net/gh/yuhonas/free-exercise-db@main/exercises/Rowing_Stationary/0.jpg",
      "https://cdn.jsdelivr.net/gh/yuhonas/free-exercise-db@main/exercises/Rowing_Stationary/1.jpg"
    ]
  },
  "cardio_assault_bike": {
    "src": "fe",
    "frames": [
      "https://cdn.jsdelivr.net/gh/yuhonas/free-exercise-db@main/exercises/Air_Bike/0.jpg",
      "https://cdn.jsdelivr.net/gh/yuhonas/free-exercise-db@main/exercises/Air_Bike/1.jpg"
    ]
  },
  "cardio_spin_bike": {
    "src": "fe",
    "frames": [
      "https://cdn.jsdelivr.net/gh/yuhonas/free-exercise-db@main/exercises/Bicycling_Stationary/0.jpg",
      "https://cdn.jsdelivr.net/gh/yuhonas/free-exercise-db@main/exercises/Bicycling_Stationary/1.jpg"
    ]
  },
  "cardio_stair_climber": {
    "src": "rp",
    "frames": [
      "https://cdn.jsdelivr.net/gh/RepDB/exercise-dataset@main/images/flat/stair-climber-main.webp"
    ]
  },
  "cardio_elliptical": {
    "src": "fe",
    "frames": [
      "https://cdn.jsdelivr.net/gh/yuhonas/free-exercise-db@main/exercises/Elliptical_Trainer/0.jpg",
      "https://cdn.jsdelivr.net/gh/yuhonas/free-exercise-db@main/exercises/Elliptical_Trainer/1.jpg"
    ]
  },
  "cardio_jump_rope": {
    "src": "fe",
    "frames": [
      "https://cdn.jsdelivr.net/gh/yuhonas/free-exercise-db@main/exercises/Rope_Jumping/0.jpg",
      "https://cdn.jsdelivr.net/gh/yuhonas/free-exercise-db@main/exercises/Rope_Jumping/1.jpg"
    ]
  },
  "cardio_battle_ropes": {
    "src": "rp",
    "frames": [
      "https://cdn.jsdelivr.net/gh/RepDB/exercise-dataset@main/images/flat/battle-rope-double-slam-start.webp",
      "https://cdn.jsdelivr.net/gh/RepDB/exercise-dataset@main/images/flat/battle-rope-double-slam-peak.webp"
    ]
  },
  "cardio_burpee": {
    "src": "custom",
    "frames": [
      "assets/custom/burpee_0.webp",
      "assets/custom/burpee_1.webp",
      "assets/custom/burpee_2.webp"
    ],
    "frameLabels": [
      "1. 站姿預備",
      "2. 後跳高棒式",
      "3. 伏地挺身"
    ]
  },
  "cardio_sled_drag": {
    "src": "fe",
    "frames": [
      "https://cdn.jsdelivr.net/gh/yuhonas/free-exercise-db@main/exercises/Backward_Drag/0.jpg",
      "https://cdn.jsdelivr.net/gh/yuhonas/free-exercise-db@main/exercises/Backward_Drag/1.jpg"
    ]
  },
  "cardio_treadmill_run": {
    "src": "fe",
    "frames": [
      "https://cdn.jsdelivr.net/gh/yuhonas/free-exercise-db@main/exercises/Jogging_Treadmill/0.jpg",
      "https://cdn.jsdelivr.net/gh/yuhonas/free-exercise-db@main/exercises/Jogging_Treadmill/1.jpg"
    ]
  },
  "cardio_hiking": {
    "src": "fe",
    "frames": [
      "https://cdn.jsdelivr.net/gh/yuhonas/free-exercise-db@main/exercises/Trail_Running_Walking/0.jpg",
      "https://cdn.jsdelivr.net/gh/yuhonas/free-exercise-db@main/exercises/Trail_Running_Walking/1.jpg"
    ]
  },
  "cardio_jumping_jacks": {
    "src": "rp",
    "frames": [
      "https://cdn.jsdelivr.net/gh/RepDB/exercise-dataset@main/images/flat/jumping-jacks-start.webp",
      "https://cdn.jsdelivr.net/gh/RepDB/exercise-dataset@main/images/flat/jumping-jacks-peak.webp"
    ]
  },
  "cardio_high_knees": {
    "src": "rp",
    "frames": [
      "https://cdn.jsdelivr.net/gh/RepDB/exercise-dataset@main/images/flat/high-knees-main.webp"
    ]
  },
  "cardio_outdoor_bike": {
    "src": "rp",
    "frames": [
      "https://cdn.jsdelivr.net/gh/RepDB/exercise-dataset@main/images/flat/cycling-main.webp"
    ]
  },
  "bw_knee_pushup": {
    "src": "rp",
    "frames": [
      "https://cdn.jsdelivr.net/gh/RepDB/exercise-dataset@main/images/flat/knee-push-ups-start.webp",
      "https://cdn.jsdelivr.net/gh/RepDB/exercise-dataset@main/images/flat/knee-push-ups-peak.webp"
    ]
  },
  "machine_incline_press": {
    "src": "fe",
    "frames": [
      "https://cdn.jsdelivr.net/gh/yuhonas/free-exercise-db@main/exercises/Leverage_Incline_Chest_Press/0.jpg",
      "https://cdn.jsdelivr.net/gh/yuhonas/free-exercise-db@main/exercises/Leverage_Incline_Chest_Press/1.jpg"
    ]
  },
  "machine_assisted_pullup": {
    "src": "fe",
    "frames": [
      "https://cdn.jsdelivr.net/gh/yuhonas/free-exercise-db@main/exercises/Band_Assisted_Pull-Up/0.jpg",
      "https://cdn.jsdelivr.net/gh/yuhonas/free-exercise-db@main/exercises/Band_Assisted_Pull-Up/1.jpg"
    ]
  },
  "bw_back_extension": {
    "src": "fe",
    "frames": [
      "https://cdn.jsdelivr.net/gh/yuhonas/free-exercise-db@main/exercises/Hyperextensions_Back_Extensions/0.jpg",
      "https://cdn.jsdelivr.net/gh/yuhonas/free-exercise-db@main/exercises/Hyperextensions_Back_Extensions/1.jpg"
    ]
  },
  "bb_landmine_press": {
    "src": "rp",
    "frames": [
      "https://cdn.jsdelivr.net/gh/RepDB/exercise-dataset@main/images/flat/one-arm-landmine-press-start.webp",
      "https://cdn.jsdelivr.net/gh/RepDB/exercise-dataset@main/images/flat/one-arm-landmine-press-peak.webp"
    ]
  },
  "dip_tricep": {
    "src": "fe",
    "frames": [
      "https://cdn.jsdelivr.net/gh/yuhonas/free-exercise-db@main/exercises/Dips_-_Triceps_Version/0.jpg",
      "https://cdn.jsdelivr.net/gh/yuhonas/free-exercise-db@main/exercises/Dips_-_Triceps_Version/1.jpg"
    ]
  },
  "db_wrist_curl": {
    "src": "fe",
    "frames": [
      "https://cdn.jsdelivr.net/gh/yuhonas/free-exercise-db@main/exercises/Palms-Up_Dumbbell_Wrist_Curl_Over_A_Bench/0.jpg",
      "https://cdn.jsdelivr.net/gh/yuhonas/free-exercise-db@main/exercises/Palms-Up_Dumbbell_Wrist_Curl_Over_A_Bench/1.jpg"
    ]
  },
  "bw_air_squat": {
    "src": "fe",
    "frames": [
      "https://cdn.jsdelivr.net/gh/yuhonas/free-exercise-db@main/exercises/Bodyweight_Squat/0.jpg",
      "https://cdn.jsdelivr.net/gh/yuhonas/free-exercise-db@main/exercises/Bodyweight_Squat/1.jpg"
    ]
  },
  "bw_wall_sit": {
    "src": "rp",
    "frames": [
      "https://cdn.jsdelivr.net/gh/RepDB/exercise-dataset@main/images/flat/wall-sit-main.webp"
    ]
  },
  "smith_squat": {
    "src": "fe",
    "frames": [
      "https://cdn.jsdelivr.net/gh/yuhonas/free-exercise-db@main/exercises/Smith_Machine_Squat/0.jpg",
      "https://cdn.jsdelivr.net/gh/yuhonas/free-exercise-db@main/exercises/Smith_Machine_Squat/1.jpg"
    ]
  },
  "machine_seated_leg_curl": {
    "src": "fe",
    "frames": [
      "https://cdn.jsdelivr.net/gh/yuhonas/free-exercise-db@main/exercises/Seated_Leg_Curl/0.jpg",
      "https://cdn.jsdelivr.net/gh/yuhonas/free-exercise-db@main/exercises/Seated_Leg_Curl/1.jpg"
    ]
  },
  "machine_hip_adduction": {
    "src": "fe",
    "frames": [
      "https://cdn.jsdelivr.net/gh/yuhonas/free-exercise-db@main/exercises/Thigh_Adductor/0.jpg",
      "https://cdn.jsdelivr.net/gh/yuhonas/free-exercise-db@main/exercises/Thigh_Adductor/1.jpg"
    ]
  },
  "bb_trap_bar_deadlift": {
    "src": "rp",
    "frames": [
      "https://cdn.jsdelivr.net/gh/RepDB/exercise-dataset@main/images/flat/hex-bar-deadlift-start.webp",
      "https://cdn.jsdelivr.net/gh/RepDB/exercise-dataset@main/images/flat/hex-bar-deadlift-peak.webp"
    ]
  },
  "db_single_leg_rdl": {
    "src": "rp",
    "frames": [
      "https://cdn.jsdelivr.net/gh/RepDB/exercise-dataset@main/images/flat/one-arm-single-leg-dumbbell-romanian-deadlift-start.webp",
      "https://cdn.jsdelivr.net/gh/RepDB/exercise-dataset@main/images/flat/one-arm-single-leg-dumbbell-romanian-deadlift-peak.webp"
    ]
  },
  "bw_crunch": {
    "src": "fe",
    "frames": [
      "https://cdn.jsdelivr.net/gh/yuhonas/free-exercise-db@main/exercises/Crunches/0.jpg",
      "https://cdn.jsdelivr.net/gh/yuhonas/free-exercise-db@main/exercises/Crunches/1.jpg"
    ]
  },
  "db_suitcase_carry": {
    "src": "rp",
    "frames": [
      "https://cdn.jsdelivr.net/gh/RepDB/exercise-dataset@main/images/flat/suitcase-carry-main.webp"
    ]
  },
  "machine_decline_press": {
    "src": "fe",
    "frames": [
      "https://cdn.jsdelivr.net/gh/yuhonas/free-exercise-db@main/exercises/Leverage_Decline_Chest_Press/0.jpg",
      "https://cdn.jsdelivr.net/gh/yuhonas/free-exercise-db@main/exercises/Leverage_Decline_Chest_Press/1.jpg"
    ]
  },
  "machine_lat_pulldown": {
    "src": "fe",
    "frames": [
      "https://cdn.jsdelivr.net/gh/yuhonas/free-exercise-db@main/exercises/Wide-Grip_Lat_Pulldown/0.jpg",
      "https://cdn.jsdelivr.net/gh/yuhonas/free-exercise-db@main/exercises/Wide-Grip_Lat_Pulldown/1.jpg"
    ]
  },
  "machine_hip_thrust": {
    "src": "fe",
    "frames": [
      "https://cdn.jsdelivr.net/gh/yuhonas/free-exercise-db@main/exercises/Barbell_Hip_Thrust/0.jpg",
      "https://cdn.jsdelivr.net/gh/yuhonas/free-exercise-db@main/exercises/Barbell_Hip_Thrust/1.jpg"
    ]
  },
  "machine_glute_kickback": {
    "src": "fe",
    "frames": [
      "https://cdn.jsdelivr.net/gh/yuhonas/free-exercise-db@main/exercises/Glute_Kickback/0.jpg",
      "https://cdn.jsdelivr.net/gh/yuhonas/free-exercise-db@main/exercises/Glute_Kickback/1.jpg"
    ]
  },
  "machine_torso_rotation": {
    "src": "fe",
    "frames": [
      "https://cdn.jsdelivr.net/gh/yuhonas/free-exercise-db@main/exercises/Pallof_Press_With_Rotation/0.jpg",
      "https://cdn.jsdelivr.net/gh/yuhonas/free-exercise-db@main/exercises/Pallof_Press_With_Rotation/1.jpg"
    ]
  },
  "bw_nordic_curl": {
    "src": "rp",
    "frames": [
      "https://cdn.jsdelivr.net/gh/RepDB/exercise-dataset@main/images/flat/nordic-hamstring-curl-start.webp",
      "https://cdn.jsdelivr.net/gh/RepDB/exercise-dataset@main/images/flat/nordic-hamstring-curl-peak.webp"
    ]
  },
  "bw_pistol_squat": {
    "src": "rp",
    "frames": [
      "https://cdn.jsdelivr.net/gh/RepDB/exercise-dataset@main/images/flat/pistol-squat-start.webp",
      "https://cdn.jsdelivr.net/gh/RepDB/exercise-dataset@main/images/flat/pistol-squat-peak.webp"
    ]
  },
  "bw_sissy_squat": {
    "src": "fe",
    "frames": [
      "https://cdn.jsdelivr.net/gh/yuhonas/free-exercise-db@main/exercises/Weighted_Sissy_Squat/0.jpg",
      "https://cdn.jsdelivr.net/gh/yuhonas/free-exercise-db@main/exercises/Weighted_Sissy_Squat/1.jpg"
    ]
  },
  "bb_zercher_squat": {
    "src": "fe",
    "frames": [
      "https://cdn.jsdelivr.net/gh/yuhonas/free-exercise-db@main/exercises/Zercher_Squats/0.jpg",
      "https://cdn.jsdelivr.net/gh/yuhonas/free-exercise-db@main/exercises/Zercher_Squats/1.jpg"
    ]
  },
  "cable_pull_through": {
    "src": "fe",
    "frames": [
      "https://cdn.jsdelivr.net/gh/yuhonas/free-exercise-db@main/exercises/Pull_Through/0.jpg",
      "https://cdn.jsdelivr.net/gh/yuhonas/free-exercise-db@main/exercises/Pull_Through/1.jpg"
    ]
  },
  "bw_copenhagen_plank": {
    "src": "rp",
    "frames": [
      "https://cdn.jsdelivr.net/gh/RepDB/exercise-dataset@main/images/flat/copenhagen-plank-main.webp"
    ]
  },
  "bw_dragon_flag": {
    "src": "rp",
    "frames": [
      "https://cdn.jsdelivr.net/gh/RepDB/exercise-dataset@main/images/flat/dragon-flag-start.webp",
      "https://cdn.jsdelivr.net/gh/RepDB/exercise-dataset@main/images/flat/dragon-flag-peak.webp"
    ]
  },
  "bw_l_sit": {
    "src": "rp",
    "frames": [
      "https://cdn.jsdelivr.net/gh/RepDB/exercise-dataset@main/images/flat/hanging-l-sit-main.webp"
    ]
  },
  "bb_jefferson_curl": {
    "src": "rp",
    "frames": [
      "https://cdn.jsdelivr.net/gh/RepDB/exercise-dataset@main/images/flat/jefferson-curl-start.webp",
      "https://cdn.jsdelivr.net/gh/RepDB/exercise-dataset@main/images/flat/jefferson-curl-peak.webp"
    ]
  },
  "kb_turkish_getup": {
    "src": "fe",
    "frames": [
      "https://cdn.jsdelivr.net/gh/yuhonas/free-exercise-db@main/exercises/Kettlebell_Turkish_Get-Up_Lunge_style/0.jpg",
      "https://cdn.jsdelivr.net/gh/yuhonas/free-exercise-db@main/exercises/Kettlebell_Turkish_Get-Up_Lunge_style/1.jpg"
    ]
  },
  "bw_handstand_pushup": {
    "src": "fe",
    "frames": [
      "https://cdn.jsdelivr.net/gh/yuhonas/free-exercise-db@main/exercises/Handstand_Push-Ups/0.jpg",
      "https://cdn.jsdelivr.net/gh/yuhonas/free-exercise-db@main/exercises/Handstand_Push-Ups/1.jpg"
    ]
  },
  "bw_muscle_up": {
    "src": "fe",
    "frames": [
      "https://cdn.jsdelivr.net/gh/yuhonas/free-exercise-db@main/exercises/Muscle_Up/0.jpg",
      "https://cdn.jsdelivr.net/gh/yuhonas/free-exercise-db@main/exercises/Muscle_Up/1.jpg"
    ]
  },
  "bb_clean_and_jerk": {
    "src": "fe",
    "frames": [
      "https://cdn.jsdelivr.net/gh/yuhonas/free-exercise-db@main/exercises/Clean_and_Jerk/0.jpg",
      "https://cdn.jsdelivr.net/gh/yuhonas/free-exercise-db@main/exercises/Clean_and_Jerk/1.jpg"
    ]
  },
  "st_neck_side": {
    "src": "fe",
    "frames": [
      "https://cdn.jsdelivr.net/gh/yuhonas/free-exercise-db@main/exercises/Side_Neck_Stretch/0.jpg",
      "https://cdn.jsdelivr.net/gh/yuhonas/free-exercise-db@main/exercises/Side_Neck_Stretch/1.jpg"
    ]
  },
  "st_chin_tuck": {
    "src": "rp",
    "frames": [
      "https://cdn.jsdelivr.net/gh/RepDB/exercise-dataset@main/images/flat/chin-tuck-hold-main.webp"
    ]
  },
  "st_door_chest": {
    "src": "custom",
    "frames": [
      "./assets/custom/door_chest.webp"
    ]
  },
  "st_cross_shoulder": {
    "src": "rp",
    "frames": [
      "https://cdn.jsdelivr.net/gh/RepDB/exercise-dataset@main/images/flat/cross-body-shoulder-stretch-main.webp"
    ]
  },
  "st_child_pose": {
    "src": "fe",
    "frames": [
      "https://cdn.jsdelivr.net/gh/yuhonas/free-exercise-db@main/exercises/Childs_Pose/0.jpg",
      "https://cdn.jsdelivr.net/gh/yuhonas/free-exercise-db@main/exercises/Childs_Pose/1.jpg"
    ]
  },
  "st_cat_cow": {
    "src": "rp",
    "frames": [
      "https://cdn.jsdelivr.net/gh/RepDB/exercise-dataset@main/images/flat/cat-cow-main.webp"
    ]
  },
  "st_thread_needle": {
    "src": "rp",
    "frames": [
      "https://cdn.jsdelivr.net/gh/RepDB/exercise-dataset@main/images/flat/thread-the-needle-main.webp"
    ]
  },
  "st_knee_to_chest": {
    "src": "fe",
    "frames": [
      "https://cdn.jsdelivr.net/gh/yuhonas/free-exercise-db@main/exercises/One_Knee_To_Chest/0.jpg",
      "https://cdn.jsdelivr.net/gh/yuhonas/free-exercise-db@main/exercises/One_Knee_To_Chest/1.jpg"
    ]
  },
  "st_supine_twist": {
    "src": "rp",
    "frames": [
      "https://cdn.jsdelivr.net/gh/RepDB/exercise-dataset@main/images/flat/supine-spinal-twist-main.webp"
    ]
  },
  "st_overhead_tricep": {
    "src": "custom",
    "frames": [
      "./assets/custom/overhead_tricep.webp"
    ]
  },
  "st_wall_bicep": {
    "src": "custom",
    "frames": [
      "./assets/custom/wall_bicep.webp"
    ]
  },
  "st_wrist_flexor": {
    "src": "custom",
    "frames": [
      "./assets/custom/wrist_flexor.webp"
    ]
  },
  "st_pigeon": {
    "src": "rp",
    "frames": [
      "https://cdn.jsdelivr.net/gh/RepDB/exercise-dataset@main/images/flat/pigeon-stretch-main.webp"
    ]
  },
  "st_figure4": {
    "src": "rp",
    "frames": [
      "https://cdn.jsdelivr.net/gh/RepDB/exercise-dataset@main/images/flat/bench-figure-4-glute-stretch-main.webp"
    ]
  },
  "st_hip_flexor_lunge": {
    "src": "fe",
    "frames": [
      "https://cdn.jsdelivr.net/gh/yuhonas/free-exercise-db@main/exercises/Kneeling_Hip_Flexor/0.jpg",
      "https://cdn.jsdelivr.net/gh/yuhonas/free-exercise-db@main/exercises/Kneeling_Hip_Flexor/1.jpg"
    ]
  },
  "st_butterfly": {
    "src": "rp",
    "frames": [
      "https://cdn.jsdelivr.net/gh/RepDB/exercise-dataset@main/images/flat/butterfly-stretch-main.webp"
    ]
  },
  "st_90_90_hip": {
    "src": "rp",
    "frames": [
      "https://cdn.jsdelivr.net/gh/RepDB/exercise-dataset@main/images/flat/90-90-hold-main.webp"
    ]
  },
  "st_standing_quad": {
    "src": "custom",
    "frames": [
      "./assets/custom/standing_quad.webp"
    ]
  },
  "st_seated_hamstring": {
    "src": "custom",
    "frames": [
      "./assets/custom/seated_hamstring.webp"
    ]
  },
  "st_supine_hamstring": {
    "src": "gl",
    "frames": [
      "assets/anim/st_supine_hamstring_0.webp",
      "assets/anim/st_supine_hamstring_1.webp"
    ],
    "fallbackFrames": [
      "https://cdn.jsdelivr.net/gh/yuhonas/free-exercise-db@main/exercises/Lying_Hamstring/0.jpg",
      "https://cdn.jsdelivr.net/gh/yuhonas/free-exercise-db@main/exercises/Lying_Hamstring/1.jpg"
    ]
  },
  "st_world_greatest": {
    "src": "custom",
    "frames": [
      "./assets/custom/world_greatest_0.webp",
      "./assets/custom/world_greatest_1.webp"
    ]
  },
  "st_wall_calf_gastroc": {
    "src": "fe",
    "frames": [
      "https://cdn.jsdelivr.net/gh/yuhonas/free-exercise-db@main/exercises/Calf_Stretch_Hands_Against_Wall/0.jpg",
      "https://cdn.jsdelivr.net/gh/yuhonas/free-exercise-db@main/exercises/Calf_Stretch_Hands_Against_Wall/1.jpg"
    ]
  },
  "st_soleus_bent_calf": {
    "src": "custom",
    "frames": [
      "./assets/custom/soleus_calf.webp"
    ]
  },
  "st_cobra": {
    "src": "rp",
    "frames": [
      "https://cdn.jsdelivr.net/gh/RepDB/exercise-dataset@main/images/flat/cobra-stretch-main.webp"
    ]
  },
  "st_side_bend": {
    "src": "rp",
    "frames": [
      "https://cdn.jsdelivr.net/gh/RepDB/exercise-dataset@main/images/flat/pilates-side-bend-start.webp",
      "https://cdn.jsdelivr.net/gh/RepDB/exercise-dataset@main/images/flat/pilates-side-bend-peak.webp"
    ]
  },
  "st_happy_baby": {
    "src": "rp",
    "frames": [
      "https://cdn.jsdelivr.net/gh/RepDB/exercise-dataset@main/images/flat/happy-baby-main.webp"
    ]
  },
  "st_smr_quad": {
    "src": "fe",
    "frames": [
      "https://cdn.jsdelivr.net/gh/yuhonas/free-exercise-db@main/exercises/Quadriceps-SMR/0.jpg",
      "https://cdn.jsdelivr.net/gh/yuhonas/free-exercise-db@main/exercises/Quadriceps-SMR/1.jpg"
    ]
  },
  "st_smr_itband": {
    "src": "fe",
    "frames": [
      "https://cdn.jsdelivr.net/gh/yuhonas/free-exercise-db@main/exercises/Iliotibial_Tract-SMR/0.jpg",
      "https://cdn.jsdelivr.net/gh/yuhonas/free-exercise-db@main/exercises/Iliotibial_Tract-SMR/1.jpg"
    ]
  },
  "st_smr_hamstring": {
    "src": "fe",
    "frames": [
      "https://cdn.jsdelivr.net/gh/yuhonas/free-exercise-db@main/exercises/Hamstring-SMR/0.jpg",
      "https://cdn.jsdelivr.net/gh/yuhonas/free-exercise-db@main/exercises/Hamstring-SMR/1.jpg"
    ]
  },
  "st_smr_piriformis": {
    "src": "fe",
    "frames": [
      "https://cdn.jsdelivr.net/gh/yuhonas/free-exercise-db@main/exercises/Piriformis-SMR/0.jpg",
      "https://cdn.jsdelivr.net/gh/yuhonas/free-exercise-db@main/exercises/Piriformis-SMR/1.jpg"
    ]
  },
  "st_smr_adductor": {
    "src": "fe",
    "frames": [
      "https://cdn.jsdelivr.net/gh/yuhonas/free-exercise-db@main/exercises/Adductor/0.jpg",
      "https://cdn.jsdelivr.net/gh/yuhonas/free-exercise-db@main/exercises/Adductor/1.jpg"
    ]
  },
  "st_smr_calves": {
    "src": "fe",
    "frames": [
      "https://cdn.jsdelivr.net/gh/yuhonas/free-exercise-db@main/exercises/Calves-SMR/0.jpg",
      "https://cdn.jsdelivr.net/gh/yuhonas/free-exercise-db@main/exercises/Calves-SMR/1.jpg"
    ]
  },
  "st_smr_tibialis": {
    "src": "fe",
    "frames": [
      "https://cdn.jsdelivr.net/gh/yuhonas/free-exercise-db@main/exercises/Anterior_Tibialis-SMR/0.jpg",
      "https://cdn.jsdelivr.net/gh/yuhonas/free-exercise-db@main/exercises/Anterior_Tibialis-SMR/1.jpg"
    ]
  },
  "st_smr_peroneals": {
    "src": "fe",
    "frames": [
      "https://cdn.jsdelivr.net/gh/yuhonas/free-exercise-db@main/exercises/Peroneals-SMR/0.jpg",
      "https://cdn.jsdelivr.net/gh/yuhonas/free-exercise-db@main/exercises/Peroneals-SMR/1.jpg"
    ]
  },
  "st_smr_lats": {
    "src": "fe",
    "frames": [
      "https://cdn.jsdelivr.net/gh/yuhonas/free-exercise-db@main/exercises/Latissimus_Dorsi-SMR/0.jpg",
      "https://cdn.jsdelivr.net/gh/yuhonas/free-exercise-db@main/exercises/Latissimus_Dorsi-SMR/1.jpg"
    ]
  },
  "st_smr_rhomboids": {
    "src": "fe",
    "frames": [
      "https://cdn.jsdelivr.net/gh/yuhonas/free-exercise-db@main/exercises/Rhomboids-SMR/0.jpg",
      "https://cdn.jsdelivr.net/gh/yuhonas/free-exercise-db@main/exercises/Rhomboids-SMR/1.jpg"
    ]
  },
  "st_smr_lower_back": {
    "src": "fe",
    "frames": [
      "https://cdn.jsdelivr.net/gh/yuhonas/free-exercise-db@main/exercises/Lower_Back-SMR/0.jpg",
      "https://cdn.jsdelivr.net/gh/yuhonas/free-exercise-db@main/exercises/Lower_Back-SMR/1.jpg"
    ]
  },
  "st_smr_foot": {
    "src": "fe",
    "frames": [
      "https://cdn.jsdelivr.net/gh/yuhonas/free-exercise-db@main/exercises/Foot-SMR/0.jpg",
      "https://cdn.jsdelivr.net/gh/yuhonas/free-exercise-db@main/exercises/Foot-SMR/1.jpg"
    ]
  },
  "db_floor_press": {
    "src": "fe",
    "frames": [
      "https://cdn.jsdelivr.net/gh/yuhonas/free-exercise-db@main/exercises/Dumbbell_Floor_Press/0.jpg",
      "https://cdn.jsdelivr.net/gh/yuhonas/free-exercise-db@main/exercises/Dumbbell_Floor_Press/1.jpg"
    ]
  },
  "band_bicep_curl": {
    "src": "custom",
    "frames": [
      "assets/custom/band_bicep_0.webp",
      "assets/custom/band_bicep_1.webp"
    ]
  },
  "band_tricep_pushdown": {
    "src": "fe",
    "frames": [
      "https://cdn.jsdelivr.net/gh/yuhonas/free-exercise-db@main/exercises/Speed_Band_Overhead_Triceps/0.jpg",
      "https://cdn.jsdelivr.net/gh/yuhonas/free-exercise-db@main/exercises/Speed_Band_Overhead_Triceps/1.jpg"
    ]
  },
  "band_chest_press": {
    "src": "fe",
    "frames": [
      "https://cdn.jsdelivr.net/gh/yuhonas/free-exercise-db@main/exercises/Cross_Over_-_With_Bands/0.jpg",
      "https://cdn.jsdelivr.net/gh/yuhonas/free-exercise-db@main/exercises/Cross_Over_-_With_Bands/1.jpg"
    ]
  },
  "cardio_shuttle_run": {
    "src": "fe",
    "frames": [
      "https://cdn.jsdelivr.net/gh/yuhonas/free-exercise-db@main/exercises/Single-Cone_Sprint_Drill/0.jpg",
      "https://cdn.jsdelivr.net/gh/yuhonas/free-exercise-db@main/exercises/Single-Cone_Sprint_Drill/1.jpg"
    ]
  },
  "st_neck_chest_open": {
    "src": "custom",
    "frames": [
      "./assets/custom/neck_chest_open.webp"
    ]
  },
  "st_wrist_extensor": {
    "src": "custom",
    "frames": [
      "./assets/custom/wrist_extensor.webp"
    ]
  },
  "st_wall_angel": {
    "src": "custom",
    "frames": [
      "assets/custom/wall_angel_0.webp",
      "assets/custom/wall_angel_1.webp"
    ]
  },
  "st_open_book": {
    "src": "custom",
    "frames": [
      "assets/custom/open_book_0.webp",
      "assets/custom/open_book_1.webp"
    ]
  },
  "st_sleeper_stretch": {
    "src": "custom",
    "frames": [
      "assets/custom/sleeper_stretch.webp"
    ]
  },
  "machine_v_squat": {
    "src": "custom",
    "frames": [
      "assets/custom/v_squat_0.webp",
      "assets/custom/v_squat_1.webp"
    ]
  },
  "machine_belt_squat": {
    "src": "custom",
    "frames": [
      "assets/custom/belt_squat_1.webp",
      "assets/custom/belt_squat_0.webp"
    ]
  },
  "cardio_shadow_box": {
    "src": "custom",
    "frames": [
      "assets/custom/shadow_boxing_0.webp",
      "assets/custom/shadow_boxing_1.webp"
    ]
  },
  "cardio_swimming_free": {
    "src": "custom",
    "frames": [
      "assets/custom/freestyle.webp"
    ]
  },
  "cardio_swimming_breast": {
    "src": "custom",
    "frames": [
      "assets/custom/breaststroke.webp"
    ]
  },
  "st_levator_scap": {
    "src": "fe",
    "frames": [
      "https://cdn.jsdelivr.net/gh/yuhonas/free-exercise-db@main/exercises/Chin_To_Chest_Stretch/0.jpg",
      "https://cdn.jsdelivr.net/gh/yuhonas/free-exercise-db@main/exercises/Chin_To_Chest_Stretch/1.jpg"
    ]
  },
  "db_reverse_lunge": {
    "src": "rp",
    "frames": [
      "https://cdn.jsdelivr.net/gh/RepDB/exercise-dataset@main/images/flat/reverse-lunge-start.webp",
      "https://cdn.jsdelivr.net/gh/RepDB/exercise-dataset@main/images/flat/reverse-lunge-peak.webp"
    ]
  },
  "bw_cossack_squat": {
    "src": "rp",
    "frames": [
      "https://cdn.jsdelivr.net/gh/RepDB/exercise-dataset@main/images/flat/cossack-squat-start.webp",
      "https://cdn.jsdelivr.net/gh/RepDB/exercise-dataset@main/images/flat/cossack-squat-peak.webp"
    ]
  },
  "db_heel_elevated_goblet": {
    "src": "custom",
    "frames": [
      "assets/custom/heel_goblet_squat_0.webp",
      "assets/custom/heel_goblet_squat_1.webp"
    ]
  },
  "band_monster_walk": {
    "src": "fe",
    "frames": [
      "https://cdn.jsdelivr.net/gh/yuhonas/free-exercise-db@main/exercises/Monster_Walk/0.jpg",
      "https://cdn.jsdelivr.net/gh/yuhonas/free-exercise-db@main/exercises/Monster_Walk/1.jpg"
    ]
  },
  "band_clamshell": {
    "src": "rp",
    "frames": [
      "https://cdn.jsdelivr.net/gh/RepDB/exercise-dataset@main/images/flat/banded-clamshell-start.webp",
      "https://cdn.jsdelivr.net/gh/RepDB/exercise-dataset@main/images/flat/banded-clamshell-peak.webp"
    ]
  },
  "cable_external_rotation": {
    "src": "fe",
    "frames": [
      "https://cdn.jsdelivr.net/gh/yuhonas/free-exercise-db@main/exercises/External_Rotation_with_Cable/0.jpg",
      "https://cdn.jsdelivr.net/gh/yuhonas/free-exercise-db@main/exercises/External_Rotation_with_Cable/1.jpg"
    ]
  },
  "bw_scapular_pullup": {
    "src": "fe",
    "frames": [
      "https://cdn.jsdelivr.net/gh/yuhonas/free-exercise-db@main/exercises/Scapular_Pull-Up/0.jpg",
      "https://cdn.jsdelivr.net/gh/yuhonas/free-exercise-db@main/exercises/Scapular_Pull-Up/1.jpg"
    ]
  },
  "db_spider_curl": {
    "src": "fe",
    "frames": [
      "https://cdn.jsdelivr.net/gh/yuhonas/free-exercise-db@main/exercises/Spider_Curl/0.jpg",
      "https://cdn.jsdelivr.net/gh/yuhonas/free-exercise-db@main/exercises/Spider_Curl/1.jpg"
    ]
  },
  "db_zottman_curl": {
    "src": "rp",
    "frames": [
      "https://cdn.jsdelivr.net/gh/RepDB/exercise-dataset@main/images/flat/zottman-curl-start.webp",
      "https://cdn.jsdelivr.net/gh/RepDB/exercise-dataset@main/images/flat/zottman-curl-peak.webp"
    ]
  },
  "bb_reverse_curl": {
    "src": "fe",
    "frames": [
      "https://cdn.jsdelivr.net/gh/yuhonas/free-exercise-db@main/exercises/Reverse_Barbell_Curl/0.jpg",
      "https://cdn.jsdelivr.net/gh/yuhonas/free-exercise-db@main/exercises/Reverse_Barbell_Curl/1.jpg"
    ]
  },
  "bw_plank_shoulder_tap": {
    "src": "custom",
    "frames": [
      "assets/custom/plank_shoulder_tap_0.webp",
      "assets/custom/plank_shoulder_tap_1.webp"
    ]
  },
  "bw_bear_crawl": {
    "src": "rp",
    "frames": [
      "https://cdn.jsdelivr.net/gh/RepDB/exercise-dataset@main/images/flat/bear-crawl-start.webp",
      "https://cdn.jsdelivr.net/gh/RepDB/exercise-dataset@main/images/flat/bear-crawl-peak.webp"
    ]
  },
  "st_block_thoracic_fish": {
    "src": "custom",
    "frames": [
      "./assets/custom/block_fish.webp"
    ]
  },
  "st_block_supported_bridge": {
    "src": "custom",
    "frames": [
      "./assets/custom/block_bridge.webp"
    ]
  },
  "st_block_pigeon": {
    "src": "custom",
    "frames": [
      "./assets/custom/block_pigeon.webp"
    ]
  },
  "st_block_seated_hamstring": {
    "src": "custom",
    "frames": [
      "./assets/custom/block_hamstring.webp"
    ]
  },
  "st_block_squeeze_bridge": {
    "src": "custom",
    "frames": [
      "./assets/custom/block_squeeze_bridge.webp"
    ]
  },
  "st_band_dislocates": {
    "src": "custom",
    "frames": [
      "./assets/custom/band_dislocates.webp"
    ]
  },
  "st_band_supine_hamstring": {
    "src": "custom",
    "frames": [
      "./assets/custom/band_hamstring.webp"
    ]
  },
  "st_band_hip_distraction": {
    "src": "fe",
    "frames": [
      "https://cdn.jsdelivr.net/gh/yuhonas/free-exercise-db@main/exercises/Hip_Flexion_with_Band/0.jpg",
      "https://cdn.jsdelivr.net/gh/yuhonas/free-exercise-db@main/exercises/Hip_Flexion_with_Band/1.jpg"
    ]
  },
  "st_band_lat_stretch": {
    "src": "custom",
    "frames": [
      "./assets/custom/band_lat_stretch.webp"
    ]
  },
  "st_band_ankle_dorsi": {
    "src": "custom",
    "frames": [
      "./assets/custom/band_ankle_dorsi.webp"
    ]
  },
  "st_ball_pec_minor": {
    "src": "custom",
    "frames": [
      "./assets/custom/ball_pec_minor.webp"
    ]
  },
  "st_ball_piriformis": {
    "src": "custom",
    "frames": [
      "./assets/custom/ball_piriformis.webp"
    ]
  },
  "st_ball_rhomboid": {
    "src": "custom",
    "frames": [
      "./assets/custom/ball_rhomboid.webp"
    ]
  },
  "st_ball_plantar": {
    "src": "custom",
    "frames": [
      "./assets/custom/ball_plantar.webp"
    ]
  },
  "st_ball_forearm": {
    "src": "custom",
    "frames": [
      "./assets/custom/ball_forearm.webp"
    ]
  },
  "st_behind_back_bicep": {
    "src": "fe",
    "frames": [
      "https://cdn.jsdelivr.net/gh/yuhonas/free-exercise-db@main/exercises/Standing_Biceps_Stretch/0.jpg",
      "https://cdn.jsdelivr.net/gh/yuhonas/free-exercise-db@main/exercises/Standing_Biceps_Stretch/1.jpg"
    ]
  },
  "st_iastm_forearm": {
    "src": "custom",
    "frames": [
      "./assets/custom/iastm_forearm.webp"
    ]
  },
  "st_iastm_calf": {
    "src": "custom",
    "frames": [
      "./assets/custom/iastm_calf.webp"
    ]
  },
  "st_iastm_quad": {
    "src": "custom",
    "frames": [
      "./assets/custom/iastm_quad.webp"
    ]
  },
  "band_leg_curl": {
    "src": "rp",
    "frames": [
      "https://cdn.jsdelivr.net/gh/RepDB/exercise-dataset@main/images/flat/banded-standing-curl-start.webp",
      "https://cdn.jsdelivr.net/gh/RepDB/exercise-dataset@main/images/flat/banded-standing-curl-peak.webp"
    ]
  },
  "iso_dead_hang": {
    "src": "rp",
    "frames": [
      "https://cdn.jsdelivr.net/gh/RepDB/exercise-dataset@main/images/flat/dead-hang-main.webp"
    ]
  },
  "iso_flexed_arm_hang": {
    "src": "rp",
    "frames": [
      "https://cdn.jsdelivr.net/gh/RepDB/exercise-dataset@main/images/flat/flexed-arm-hang-main.webp"
    ]
  },
  "iso_glute_bridge_hold": {
    "src": "rp",
    "frames": [
      "https://cdn.jsdelivr.net/gh/RepDB/exercise-dataset@main/images/flat/glute-bridge-peak.webp"
    ]
  },
  "st_gun_quad": {
    "src": "custom",
    "frames": [
      "./assets/custom/gun_quad.webp"
    ]
  },
  "st_gun_glute": {
    "src": "custom",
    "frames": [
      "./assets/custom/gun_glute.webp"
    ]
  },
  "st_gun_calf": {
    "src": "custom",
    "frames": [
      "./assets/custom/gun_calf.webp"
    ]
  },
  "st_gun_chest": {
    "src": "custom",
    "frames": [
      "./assets/custom/gun_chest.webp"
    ]
  },
  "st_gun_trap": {
    "src": "custom",
    "frames": [
      "./assets/custom/gun_trap.webp"
    ]
  },
  "st_gun_forearm": {
    "src": "custom",
    "frames": [
      "./assets/custom/gun_forearm.webp"
    ]
  },
  "bw_tibialis_raise": {
    "src": "custom",
    "frames": [
      "./assets/custom/tibialis_raise_0.webp",
      "./assets/custom/tibialis_raise_1.webp"
    ]
  },
  "db_reverse_wrist_curl": {
    "src": "fe",
    "frames": [
      "https://cdn.jsdelivr.net/gh/yuhonas/free-exercise-db@main/exercises/Palms-Down_Dumbbell_Wrist_Curl_Over_A_Bench/0.jpg",
      "https://cdn.jsdelivr.net/gh/yuhonas/free-exercise-db@main/exercises/Palms-Down_Dumbbell_Wrist_Curl_Over_A_Bench/1.jpg"
    ]
  },
  "bw_scapular_pushup": {
    "src": "custom",
    "frames": [
      "./assets/custom/scap_pushup_0.webp",
      "./assets/custom/scap_pushup_1.webp"
    ]
  },
  "bw_prone_ytw": {
    "src": "fe",
    "frames": [
      "https://cdn.jsdelivr.net/gh/yuhonas/free-exercise-db@main/exercises/Lying_Rear_Delt_Raise/0.jpg"
    ]
  },
  "plyo_pogo_jump": {
    "src": "fe",
    "frames": [
      "https://cdn.jsdelivr.net/gh/yuhonas/free-exercise-db@main/exercises/Single-Leg_Hop_Progression/0.jpg",
      "https://cdn.jsdelivr.net/gh/yuhonas/free-exercise-db@main/exercises/Single-Leg_Hop_Progression/1.jpg"
    ]
  },
  "kb_windmill": {
    "src": "rp",
    "frames": [
      "https://cdn.jsdelivr.net/gh/RepDB/exercise-dataset@main/images/flat/kettlebell-windmills-start.webp",
      "https://cdn.jsdelivr.net/gh/RepDB/exercise-dataset@main/images/flat/kettlebell-windmills-peak.webp"
    ]
  },
  "db_lateral_lunge": {
    "src": "rp",
    "frames": [
      "https://cdn.jsdelivr.net/gh/RepDB/exercise-dataset@main/images/flat/side-lunge-start.webp",
      "https://cdn.jsdelivr.net/gh/RepDB/exercise-dataset@main/images/flat/side-lunge-peak.webp"
    ]
  },
  "smith_bench_press": {
    "src": "rp",
    "frames": [
      "https://cdn.jsdelivr.net/gh/RepDB/exercise-dataset@main/images/flat/smith-machine-bench-press-start.webp",
      "https://cdn.jsdelivr.net/gh/RepDB/exercise-dataset@main/images/flat/smith-machine-bench-press-peak.webp"
    ]
  },
  "db_single_leg_calf_raise": {
    "src": "rp",
    "frames": [
      "https://cdn.jsdelivr.net/gh/RepDB/exercise-dataset@main/images/flat/single-leg-calf-raise-start.webp",
      "https://cdn.jsdelivr.net/gh/RepDB/exercise-dataset@main/images/flat/single-leg-calf-raise-peak.webp"
    ]
  },
  "mach_a_skip": {
    "src": "fe",
    "frames": [
      "https://cdn.jsdelivr.net/gh/yuhonas/free-exercise-db@main/exercises/Fast_Skipping/0.jpg",
      "https://cdn.jsdelivr.net/gh/yuhonas/free-exercise-db@main/exercises/Fast_Skipping/1.jpg"
    ]
  },
  "mach_b_skip": {
    "src": "custom",
    "frames": [
      "./assets/custom/mach_b_skip_0.webp",
      "./assets/custom/mach_b_skip_1.webp"
    ]
  },
  "mach_straight_leg_bound": {
    "src": "custom",
    "frames": [
      "./assets/custom/mach_straight_bound_0.webp",
      "./assets/custom/mach_straight_bound_1.webp"
    ]
  },
  "mach_carioca": {
    "src": "fe",
    "frames": [
      "https://cdn.jsdelivr.net/gh/yuhonas/free-exercise-db@main/exercises/Carioca_Quick_Step/0.jpg",
      "https://cdn.jsdelivr.net/gh/yuhonas/free-exercise-db@main/exercises/Carioca_Quick_Step/1.jpg"
    ]
  }
};
