// ==========================================
// GYM TRACKER V2.1
// EXERCISE CATALOGUE
// ==========================================

const CATALOG = Object.fromEntries(
  [
    ["barbell-chest-press", "Barbell Chest Press", "4×5–6"],
    ["db-flat-chest-press", "DB Flat Chest Press", "3×8–10"],
    ["chest-press-machine", "Chest Press Machine", "3×8–10"],
    ["smith-machine-bench-press", "Smith Machine Bench Press", "3×8–10"],
    ["incline-chest-press", "Incline Chest Press", "3×8–10"],
    ["incline-barbell-bench", "Incline Barbell Bench Press", "4×5–6"],
    ["incline-db-chest-press", "Incline DB Chest Press", "3×8–10"],
    ["low-to-high-cable-fly", "Low-to-High Cable Fly", "3×12–15"],

    // SHOULDERS

    ["dumbbell-shoulder-press", "Dumbbell Shoulder Press", "4×6–8"],
    ["barbell-shoulder-press", "Barbell Shoulder Press", "4×6"],
    ["arnold-press", "Arnold Press", "3×8–10"],
    ["front-raise", "Front Raise", "3×12"],
    ["lateral-raise", "Lateral Raise", "3×12–15"],
    ["cable-lateral-raise", "Cable Lateral Raise", "3×12–15"],
    ["machine-lateral-raise", "Machine Lateral Raise", "3×12–15"],
    ["rear-delt-fly", "Dumbbell Rear Delt Fly", "3×12–15"],
    ["face-pull", "Face Pull", "3×12–15"],
    ["reverse-pec-deck", "Rear Delt Machine", "3×12–15"],
    ["bentover-reverse-fly", "Bent-Over Reverse Fly", "3×12–15"],

    // TRICEPS

    ["cable-tricep-pushdown", "Cable Tricep Pushdowns", "3×10–12"],
    ["cable-triceps", "Cable Triceps", "3×12"],
    ["overhead-tricep-extension", "Overhead Tricep Extension", "3×10"],
    ["overhead-triceps-extension", "Overhead Triceps Extension", "3×10–12"],
    ["single-arm-overhead-triceps", "Single-Arm Overhead Extension", "3×10–12"],
    ["rope-pushdown", "Rope Pushdown", "3×12–15"],
    ["straight-bar-pushdown", "Straight-Bar Pushdown", "3×10–12"],
    ["dips", "Dips", "3×8–10"],

    // BACK

    ["lat-pulldown", "Lat Pulldown", "3×10"],
    ["single-arm-lat-pulldown", "Single-Arm Lat Pulldown", "3×10–12"],
    ["assisted-pullup", "Assisted Pull-Up", "3×6–8"],
    ["pullup", "Pull-Up (Bodyweight/Assisted)", "3×AMRAP"],
    ["seated-cable-row", "Seated Cable Row", "3×10–12"],
    ["chest-supported-db-row", "Chest-Supported DB Row", "3×10"],
    ["machine-row", "Machine Row", "3×8–10"],
    ["bent-over-barbell-row", "Bent Over Barbell Row", "3×8–10"],
    ["cable-pullover", "Cable Pullover", "3×12–15"],
    ["straight-arm-pulldown", "Straight-Arm Pulldown", "3×12–15"],

    // BICEPS

    ["preacher-curl", "Preacher Curl", "3×10–12"],
    ["cable-ezbar-curl", "Cable EZ-Bar Curl", "3×10–12"],
    ["machine-preacher-curl", "Machine Preacher Curl", "3×10–12"],
    ["incline-dumbbell-curl", "Seated Incline DB Curl", "3×10–12"],
    ["waiter-curl", "Waiter Curl", "3×10–12"],
    ["alternating-dumbbell-curl", "Alt DB Curl", "3×10–12"],
    ["hammer-curl", "Hammer Curl", "3×10–12"],
    ["reverse-grip-cable-curl", "Reverse-Grip Cable Curl", "3×10–12"],
    ["cross-body-hammer-curl", "Cross-Body Hammer Curl", "3×10–12"],

    // GLUTES

    ["barbell-hip-thrust", "Barbell Hip Thrust", "4×8–10"],
    ["hip-thrust-machine", "Hip Thrust Machine", "3×10–12"],
    ["banded-hip-thrust-machine", "Banded Hip Thrust Machine", "3×10–12"],
    ["glute-bridge", "Glute Bridge", "3×10–12"],
    ["bulgarian-split-squat", "Bulgarian Split Squat", "3×8–10/leg"],
    ["walking-lunge", "Walking Lunge", "3×10–12 steps/leg"],
    ["step-up", "DB Step-Up", "3×10/leg"],
    ["hip-abductor", "Hip Abductor Machine", "3×12–15"],
    ["hip-abductor-b", "Hip Abductor Machine", "3×12–15"],
    ["banded-side-steps", "Banded Side Steps", "3×15–20/side"],
    ["cable-kickback", "Cable Kickback", "3×12–15/leg"],
    ["smith-reverse-lunge", "Smith Machine Reverse Lunge", "3×8–10/leg"],

    // DEADLIFTS AND HAMSTRINGS

    ["deadlift", "Conventional Deadlift", "3×5–6"],
    ["sumo-deadlift", "Sumo Deadlift", "3×5–6"],
    ["romanian-deadlift", "Romanian Deadlift", "3×8–10"],
    ["db-romanian-deadlift", "DB Romanian Deadlift", "3×10–12"],
    ["seated-leg-curl", "Seated Leg Curl", "3×10–12"],
    ["lying-leg-curl", "Lying Leg Curl", "3×10–12"],

    // QUADS

    ["barbell-back-squat", "Barbell Back Squat", "4×6–8"],
    ["smith-machine-squat", "Smith Machine Squat", "4×6–8"],
    ["pendulum-squat", "Pendulum Squat", "3×8–10"],
    ["front-squat", "Front Squat", "4×5–6"],
    ["goblet-squat", "Dumbbell / Goblet Squat", "3×10–12"],
    ["leg-press", "Leg Press", "3×10–12"],
    ["single-leg-press", "Single-Leg Press", "3×10–12/leg"],
    ["leg-extension", "Leg Extension", "3×12–15"],
    ["single-leg-extension", "Single-Leg Extension", "3×12–15/leg"],

    // ADDUCTORS

    ["hip-adductor", "Hip Adductor Machine", "3×12–15"],
    ["copenhagen-plank", "Copenhagen Plank", "2–3×20–30s/side"],

    // CALVES

    ["seated-calf-raise", "Seated Calf Raise", "3×10–15"],
    ["standing-calf-raise", "Standing Calf Raise", "3×10–15"],
    ["leg-press-calf-raise", "Leg Press Calf Raise", "3×12–15"],
    ["single-leg-calf-raise", "Single-Leg Calf Raise", "3×12–15/leg"],

    // CORE

    ["ab-crunch-machine", "Ab Crunch Machine", "3×12–15"],
    ["hanging-leg-raise", "Hanging Leg Raise", "3×10–12"],
    ["cable-crunch", "Cable Crunch", "3×12–15"],
    ["pallof-press", "Pallof Press", "3×12/side"],
    ["ab-wheel", "Ab Wheel Rollout", "3×8–12"],
    ["plank", "Plank", "3×30–45s"],
  ].map(([id, name, target]) => [id, { id, name, target }]),
);

// ==========================================
// EXERCISE GROUP HELPERS
// ==========================================

function makeGroup(title, description, ids, variants) {
  const group = {
    title,
    description,
    ids: ids.split(" ").filter(Boolean),
  };

  if (variants) {
    group.variants = variants.split(" ").filter(Boolean);
  }

  return group;
}

function makePlan(groups, warmup = "") {
  return { groups, warmup };
}

// ==========================================
// SHARED EXERCISE GROUPS
// ==========================================

const GROUPS = {
  flatChest: makeGroup(
    "Flat Press – Mid Chest",
    "Main chest press for strength and size.",
    "barbell-chest-press db-flat-chest-press chest-press-machine smith-machine-bench-press",
  ),

  inclineChest: makeGroup(
    "Incline Press – Upper Chest",
    "Upper-chest focused pressing movement.",
    "incline-chest-press incline-barbell-bench incline-db-chest-press low-to-high-cable-fly",
  ),

  frontDelts: makeGroup(
    "Front Delts – Overhead Press",
    "Shoulder pressing and front delt work.",
    "dumbbell-shoulder-press barbell-shoulder-press arnold-press front-raise",
  ),

  sideDelts: makeGroup(
    "Side Delts – Shoulder Width",
    "Lateral raise work for shoulder width.",
    "lateral-raise cable-lateral-raise machine-lateral-raise",
  ),

  rearDelts: makeGroup(
    "Rear Delts",
    "Rear delt work for shoulder balance.",
    "face-pull",
    "rear-delt-fly reverse-pec-deck",
  ),

  tricepPushdown: makeGroup(
    "Cable Pressdowns",
    "Tricep isolation and pressing strength.",
    "cable-tricep-pushdown cable-triceps",
  ),

  tricepOverhead: makeGroup(
    "Overhead / Long Head + Compound",
    "Overhead tricep work and dips.",
    "overhead-tricep-extension dips",
  ),

  verticalPull: makeGroup(
    "Vertical Pull – Lats",
    "Overhead pulling for lats and upper back.",
    "lat-pulldown single-arm-lat-pulldown assisted-pullup pullup",
  ),

  horizontalPull: makeGroup(
    "Horizontal Pull – Mid Back",
    "Rows for the mid-back and rhomboids.",
    "seated-cable-row chest-supported-db-row machine-row",
  ),

  barbellRow: makeGroup(
    "Bent Over Barbell Row",
    "Free-weight horizontal pulling.",
    "bent-over-barbell-row",
  ),

  latIsolation: makeGroup(
    "Lat Isolation – Pullover",
    "Lat isolation and straight-arm pulling.",
    "cable-pullover straight-arm-pulldown",
  ),

  bicepShort: makeGroup(
    "Short Head – Inner Biceps",
    "Short-head focused bicep curls.",
    "preacher-curl cable-ezbar-curl machine-preacher-curl",
  ),

  bicepLong: makeGroup(
    "Long Head – Outer Peak",
    "Long-head focused bicep curls.",
    "incline-dumbbell-curl waiter-curl alternating-dumbbell-curl",
  ),

  bicepHammer: makeGroup(
    "Brachialis & Brachioradialis",
    "Hammer and reverse-grip curls.",
    "hammer-curl reverse-grip-cable-curl",
  ),

  hipThrust: makeGroup(
    "Hip Thrust",
    "Choose your preferred hip thrust variation.",
    "glute-bridge",
    "barbell-hip-thrust banded-hip-thrust-machine hip-thrust-machine",
  ),

  romanianDeadlift: makeGroup(
    "Romanian Deadlift",
    "Hip hinge focused on hamstrings and glutes.",
    "",
    "romanian-deadlift db-romanian-deadlift",
  ),

  deadlift: makeGroup(
    "Conventional Deadlift",
    "Posterior chain and overall pulling strength.",
    "deadlift",
  ),

  sumoDeadlift: makeGroup(
    "Sumo Deadlift",
    "Wide-stance deadlift.",
    "sumo-deadlift",
  ),

  hamstringCurl: makeGroup(
    "Hamstring Curl",
    "Knee flexion and hamstring isolation.",
    "seated-leg-curl lying-leg-curl",
  ),

  singleLegGlutes: makeGroup(
    "Single-Leg Glute Work",
    "Unilateral glute and leg training.",
    "bulgarian-split-squat walking-lunge step-up",
  ),

  gluteAbduction: makeGroup(
    "Glute Med / Abduction",
    "Glute medius and hip stability.",
    "hip-abductor banded-side-steps",
  ),

  squat: makeGroup(
    "Squat",
    "Choose your preferred squat variation.",
    "front-squat",
    "barbell-back-squat smith-machine-squat pendulum-squat goblet-squat",
  ),

  legPress: makeGroup(
    "Leg Press",
    "Supported leg pressing.",
    "leg-press single-leg-press",
  ),

  quadIsolation: makeGroup(
    "Quad Isolation",
    "Quadriceps isolation.",
    "leg-extension single-leg-extension",
  ),

  gluteAccessory: makeGroup(
    "Glute Accessory",
    "Additional glute training.",
    "cable-kickback hip-abductor-b smith-reverse-lunge",
  ),

  adductors: makeGroup(
    "Hip Adductors",
    "Inner thigh and hip stability.",
    "hip-adductor copenhagen-plank",
  ),

  calves: makeGroup(
    "Calf Raise",
    "Calf strength and development.",
    "seated-calf-raise standing-calf-raise",
  ),

  weightedCore: makeGroup(
    "Core – Weighted Flexion",
    "Direct core training.",
    "ab-crunch-machine hanging-leg-raise cable-crunch pallof-press",
  ),

  lowerCore: makeGroup(
    "Core – Lower Abs",
    "Lower abdominal and core work.",
    "hanging-leg-raise cable-crunch ab-crunch-machine ab-wheel",
  ),

  coreStability: makeGroup(
    "Lower Abs",
    "Abdominal strength and stability.",
    "hanging-leg-raise ab-wheel plank",
  ),
};

// ==========================================
// COMBINED WORKOUT PLANS
//
// Keep original group indexes for compatibility
// with saved workout preferences.
//
// Visual ordering is handled in gym-v2.js.
// ==========================================
