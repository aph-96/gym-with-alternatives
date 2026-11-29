const PLANS = {
  Push: {
    groups: [
      {
        title: "Flat Press – Mid Chest",
        description: "Main heavy chest press for strength and size.",
        ids: [
          "barbell-chest-press",
          "db-flat-chest-press",
          "chest-press-machine",
          "smith-machine-bench-press",
        ],
      },
      {
        title: "Incline Press – Upper Chest",
        description: "Upper-chest focused pressing movement.",
        ids: [
          "incline-chest-press",
          "incline-barbell-bench",
          "incline-db-chest-press",
          "low-to-high-cable-fly",
        ],
      },
      {
        title: "Front Delts – Overhead Press",
        description:
          "Main shoulder press for front delts and pressing strength.",
        ids: [
          "dumbbell-shoulder-press",
          "barbell-shoulder-press",
          "arnold-press",
          "front-raise",
        ],
      },
      {
        title: "Side Delts – Shoulder Width",
        description: "Lateral raise work to build wider-looking shoulders.",
        ids: ["lateral-raise", "cable-lateral-raise", "machine-lateral-raise"],
      },
      {
        title: "Rear Delts",
        description: "Rear delt work to balance pressing and support posture.",
        ids: ["face-pull"],
        variants: ["rear-delt-fly", "reverse-pec-deck"],
      },
      {
        title: "Cable Pressdowns",
        description: "Focus on outer head; supports all pressing lockout.",
        ids: ["cable-tricep-pushdown", "cable-triceps"],
      },
      {
        title: "Overhead / Long Head + Compound",
        description: "Stretched long head and dips for extra tricep + chest.",
        ids: ["overhead-tricep-extension", "dips"],
      },
      {
        title: "Core – Weighted Flexion",
        description: "Direct ab work with progressive overload.",
        ids: [
          "ab-crunch-machine",
          "hanging-leg-raise",
          "cable-crunch",
          "pallof-press",
        ],
      },
    ],
    warmup:
      "🔥 Warm-Up: | 5 min on bike or StairMaster | Arm circles (30 sec each direction) | Shoulder band pull-aparts ×15 | Chest openers and light push-ups ×10",
  },
  Pull: {
    groups: [
      {
        title: "Vertical Pull – Lats",
        description: "Pulling from overhead to hit lats and upper back.",
        ids: [
          "lat-pulldown",
          "single-arm-lat-pulldown",
          "assisted-pullup",
          "pullup",
        ],
      },
      {
        title: "Horizontal Pull – Mid Back",
        description: "Rows to hit mid-back, rhomboids, and lower traps.",
        ids: [
          "seated-cable-row",
          "chest-supported-db-row",
          "machine-row",
          "bent-over-barbell-row",
        ],
      },
      {
        title: "Lat Isolation – Pullover",
        description: "Long-arc movements to stretch and shorten the lats.",
        ids: ["cable-pullover", "straight-arm-pulldown"],
      },
      {
        title: "Rear Delts",
        description: "Face pulls and reverse flies to balance shoulder health.",
        ids: ["face-pull", "bentover-reverse-fly"],
        variants: ["rear-delt-fly", "reverse-pec-deck"],
      },
      {
        title: "Short Head – Inner Biceps",
        description:
          "Favours wider/inner bicep with more supination and preacher work.",
        ids: ["preacher-curl", "cable-ezbar-curl", "machine-preacher-curl"],
      },
      {
        title: "Long Head – Outer Peak",
        description: "Stretched positions and narrower grips for the “peak”.",
        ids: [
          "incline-dumbbell-curl",
          "waiter-curl",
          "alternating-dumbbell-curl",
        ],
      },
      {
        title: "Brachialis & Brachioradialis",
        description:
          "Neutral or reverse grips to thicken the arm between biceps and\n              triceps.",
        ids: ["hammer-curl", "reverse-grip-cable-curl"],
      },
      {
        title: "Core – Weighted Flexion",
        description: "Direct ab work with progressive overload.",
        ids: [
          "ab-crunch-machine",
          "hanging-leg-raise",
          "cable-crunch",
          "pallof-press",
        ],
      },
    ],
    warmup:
      "🔥 Warm-Up: | 5 min easy rower or treadmill walk | Arm circles & band pull-aparts ×15 | Scapular pull-ups ×8–10 (just hanging and shrugging) | Light band rows ×15",
  },
  "Legs A": {
    groups: [
      {
        title: "Hip Thrust",
        description: "Main glute builder.",
        ids: ["glute-bridge"],
        variants: [
          "barbell-hip-thrust",
          "banded-hip-thrust-machine",
          "hip-thrust-machine",
        ],
      },
      {
        title: "Hip Hinge – Hamstrings + Glutes",
        description: "Loaded hinge for posterior-chain strength.",
        ids: ["romanian-deadlift", "sumo-deadlift", "db-romanian-deadlift"],
      },
      {
        title: "Single-Leg Glute Work",
        description: "Balance, glutes, and stability.",
        ids: ["bulgarian-split-squat", "walking-lunge", "step-up"],
      },
      {
        title: "Hamstring Curl",
        description: "Direct hamstring work after hinges.",
        ids: ["seated-leg-curl", "lying-leg-curl"],
      },
      {
        title: "Glute Med / Abduction",
        description: "Side glute shape and hip stability.",
        ids: ["hip-abductor", "banded-side-steps"],
      },
      {
        title: "Core – Lower Abs",
        description: "Leg raise work for lower abs and trunk control.",
        ids: [
          "hanging-leg-raise",
          "cable-crunch",
          "ab-crunch-machine",
          "ab-wheel",
        ],
      },
    ],
    warmup:
      "🔥 Warm-Up: | 5–7 min brisk walk or bike | Leg swings ×10 each direction | Bodyweight squats ×10 | Glute bridges ×10 | Banded side steps ×10 each way",
  },
  "Legs B": {
    groups: [
      {
        title: "Squat",
        description: "Main quad and glute strength movement.",
        ids: ["front-squat"],
        variants: [
          "barbell-back-squat",
          "smith-machine-squat",
          "pendulum-squat",
          "goblet-squat",
        ],
      },
      {
        title: "Leg Press",
        description: "Heavy supported quad and glute press.",
        ids: ["leg-press", "single-leg-press"],
      },
      {
        title: "Quad Isolation",
        description: "Leg extension finisher for front-of-thigh work.",
        ids: ["leg-extension", "single-leg-extension"],
      },
      {
        title: "Glute Accessory",
        description: "Direct glute work without repeating heavy hip thrusts.",
        ids: ["cable-kickback", "hip-abductor-b", "smith-reverse-lunge"],
      },
      {
        title: "Hip Adductors",
        description: "Direct inner-thigh work to support squats and pressing.",
        ids: ["hip-adductor", "copenhagen-plank"],
      },
      {
        title: "Calf Raise",
        description: "Use a controlled stretch and full range.",
        ids: ["seated-calf-raise", "standing-calf-raise"],
      },
      {
        title: "Lower Abs",
        description: "Leg raise work for lower abs and trunk control.",
        ids: ["hanging-leg-raise", "ab-wheel", "plank"],
      },
    ],
    warmup:
      "🔥 Warm-Up: | 5–7 min brisk walk or bike | Leg swings ×10 each direction | Bodyweight squats ×10 | Glute bridges ×10 | Light leg extensions ×15",
  },
  "Personal Training": {
    groups: [
      {
        title: "Single Arm Lat Pulldown",
        description:
          "Don't raise above 90 degrees and sit 45 degrees to it Explosive on the way down and slow on the way up.",
        ids: ["single-arm-lat-pulldown", "seated-cable-row"],
      },
    ],
    warmup: "🔥 Warm-Up: | Shoulder circles",
  },
  Back: {
    groups: [
      {
        title: "Lats – Vertical Pull",
        description: "Vertical pulling for lat width.",
        ids: [
          "lat-pulldown",
          "single-arm-lat-pulldown",
          "assisted-pullup",
          "pullup",
        ],
      },
      {
        title: "Mid Back – Horizontal Pull",
        description: "Rows for rhomboids, traps and mid-back.",
        ids: [
          "seated-cable-row",
          "chest-supported-db-row",
          "machine-row",
          "bent-over-barbell-row",
        ],
      },
      {
        title: "Lat Isolation",
        description: "Straight-arm work for the lats.",
        ids: ["cable-pullover", "straight-arm-pulldown"],
      },
    ],
    warmup: "",
  },
  Biceps: {
    groups: [
      {
        title: "Short Head – Inner Biceps",
        description: "Preacher-style curls emphasise the short head.",
        ids: ["preacher-curl", "cable-ezbar-curl", "machine-preacher-curl"],
      },
      {
        title: "Long Head – Outer Peak",
        description: "Lengthened-position curls emphasise the long head.",
        ids: [
          "incline-dumbbell-curl",
          "waiter-curl",
          "alternating-dumbbell-curl",
        ],
      },
      {
        title: "Brachialis & Brachioradialis",
        description: "Neutral and reverse grips build arm thickness.",
        ids: [
          "hammer-curl",
          "cross-body-hammer-curl",
          "reverse-grip-cable-curl",
        ],
      },
    ],
    warmup: "",
  },
  Calves: {
    groups: [
      {
        title: "Soleus – Bent Knee",
        description: "Seated calf work emphasises the soleus.",
        ids: ["seated-calf-raise", "leg-press-calf-raise"],
      },
      {
        title: "Gastrocnemius – Straight Knee",
        description: "Standing calf work for the gastrocnemius.",
        ids: ["standing-calf-raise", "single-leg-calf-raise"],
      },
    ],
    warmup: "",
  },
  Chest: {
    groups: [
      {
        title: "Mid Chest – Flat Press",
        description: "Heavy horizontal pressing.",
        ids: [
          "barbell-chest-press",
          "db-flat-chest-press",
          "chest-press-machine",
          "smith-machine-bench-press",
        ],
      },
      {
        title: "Upper Chest – Incline Press",
        description: "Incline pressing for upper chest.",
        ids: [
          "incline-chest-press",
          "incline-barbell-bench",
          "incline-db-chest-press",
          "low-to-high-cable-fly",
        ],
      },
    ],
    warmup: "",
  },
  Core: {
    groups: [
      {
        title: "Weighted Flexion",
        description: "Progressively load your abs.",
        ids: ["ab-crunch-machine", "cable-crunch", "pallof-press"],
      },
      {
        title: "Lower Abs / Hip Flexion",
        description: "Leg-raise based trunk control.",
        ids: ["hanging-leg-raise", "ab-wheel", "plank"],
      },
    ],
    warmup: "",
  },
  Glutes: {
    groups: [
      {
        title: "Hip Thrust",
        description: "Primary hip-extension glute work.",
        ids: ["glute-bridge"],
        variants: [
          "barbell-hip-thrust",
          "banded-hip-thrust-machine",
          "hip-thrust-machine",
        ],
      },
      {
        title: "Single-Leg Glute Work",
        description: "Unilateral work for glutes and stability.",
        ids: ["bulgarian-split-squat", "walking-lunge", "smith-reverse-lunge"],
      },
      {
        title: "Glute Medius / Abduction",
        description: "Side-glute work and hip stability.",
        ids: ["hip-abductor", "cable-kickback", "banded-side-steps"],
      },
    ],
    warmup: "",
  },
  Hamstrings: {
    groups: [
      {
        title: "Hip Hinge",
        description: "Lengthened hamstring and glute work.",
        ids: ["romanian-deadlift", "db-romanian-deadlift", "sumo-deadlift"],
      },
      {
        title: "Knee Flexion",
        description: "Direct hamstring curl work.",
        ids: ["seated-leg-curl", "lying-leg-curl"],
      },
    ],
    warmup: "",
  },
  Quads: {
    groups: [
      {
        title: "Squat",
        description: "Compound squat work for quads and glutes.",
        ids: ["front-squat"],
        variants: [
          "barbell-back-squat",
          "smith-machine-squat",
          "pendulum-squat",
          "goblet-squat",
        ],
      },
      {
        title: "Supported Press",
        description: "Heavy supported quad work.",
        ids: ["leg-press", "single-leg-press"],
      },
      {
        title: "Quad Isolation",
        description: "Direct knee-extension work.",
        ids: ["leg-extension", "single-leg-extension"],
      },
    ],
    warmup: "",
  },
  Shoulders: {
    groups: [
      {
        title: "Front Delts",
        description: "Pressing plus direct front-delt work.",
        ids: [
          "dumbbell-shoulder-press",
          "front-raise",
          "barbell-shoulder-press",
          "arnold-press",
        ],
      },
      {
        title: "Side Delts",
        description: "Lateral raises for shoulder width.",
        ids: ["lateral-raise", "cable-lateral-raise", "machine-lateral-raise"],
      },
      {
        title: "Rear Delts",
        description: "Rear-delt work for balanced shoulders.",
        ids: ["face-pull"],
        variants: ["rear-delt-fly", "reverse-pec-deck"],
      },
    ],
    warmup: "",
  },
  Triceps: {
    groups: [
      {
        title: "Long Head",
        description: "Overhead work biases the long head.",
        ids: ["overhead-triceps-extension", "single-arm-overhead-triceps"],
      },
      {
        title: "Lateral + Medial Heads",
        description: "Pushdowns for direct triceps work.",
        ids: ["rope-pushdown", "straight-bar-pushdown", "dips"],
      },
    ],
    warmup: "",
  },
};
const CATALOG = {
  "barbell-chest-press": {
    id: "barbell-chest-press",
    name: "Barbell Chest Press",
    target: "4×5–6",
  },
  "db-flat-chest-press": {
    id: "db-flat-chest-press",
    name: "DB Flat Chest Press",
    target: "3×8–10",
  },
  "chest-press-machine": {
    id: "chest-press-machine",
    name: "Chest Press Machine",
    target: "3×8–10",
  },
  "smith-machine-bench-press": {
    id: "smith-machine-bench-press",
    name: "Smith Machine Bench Press",
    target: "3×8–10",
  },
  "incline-chest-press": {
    id: "incline-chest-press",
    name: "Incline Chest Press",
    target: "3×8–10",
  },
  "incline-barbell-bench": {
    id: "incline-barbell-bench",
    name: "Incline Barbell Bench Press",
    target: "4×5–6",
  },
  "incline-db-chest-press": {
    id: "incline-db-chest-press",
    name: "Incline DB Chest Press",
    target: "3×8–10",
  },
  "low-to-high-cable-fly": {
    id: "low-to-high-cable-fly",
    name: "Low-to-High Cable Fly",
    target: "3×12–15",
  },
  "dumbbell-shoulder-press": {
    id: "dumbbell-shoulder-press",
    name: "Dumbbell Shoulder Press",
    target: "4×6–8",
  },
  "barbell-shoulder-press": {
    id: "barbell-shoulder-press",
    name: "Barbell Shoulder Press",
    target: "4×6",
  },
  "arnold-press": {
    id: "arnold-press",
    name: "Arnold Press",
    target: "3×8–10",
  },
  "front-raise": {
    id: "front-raise",
    name: "Front Raise",
    target: "3×12",
  },
  "lateral-raise": {
    id: "lateral-raise",
    name: "Lateral Raise",
    target: "3×12–15",
  },
  "cable-lateral-raise": {
    id: "cable-lateral-raise",
    name: "Cable Lateral Raise",
    target: "3×12–15",
  },
  "machine-lateral-raise": {
    id: "machine-lateral-raise",
    name: "Machine Lateral Raise",
    target: "3×12–15",
  },
  "rear-delt-fly": {
    id: "rear-delt-fly",
    name: "Dumbbell Rear Delt Fly",
    target: "3×12–15",
  },
  "face-pull": {
    id: "face-pull",
    name: "Face Pull",
    target: "3×12–15",
  },
  "reverse-pec-deck": {
    id: "reverse-pec-deck",
    name: "Rear Delt Machine",
    target: "3×12–15",
  },
  "cable-tricep-pushdown": {
    id: "cable-tricep-pushdown",
    name: "Cable Tricep Pushdowns",
    target: "3×10–12",
  },
  "cable-triceps": {
    id: "cable-triceps",
    name: "Cable Triceps",
    target: "3×12",
  },
  "overhead-tricep-extension": {
    id: "overhead-tricep-extension",
    name: "Overhead Tricep Extension",
    target: "3×10",
  },
  dips: {
    id: "dips",
    name: "Dips",
    target: "3×8–10",
  },
  "ab-crunch-machine": {
    id: "ab-crunch-machine",
    name: "Ab Crunch Machine",
    target: "3×12–15",
  },
  "hanging-leg-raise": {
    id: "hanging-leg-raise",
    name: "Hanging Leg Raise",
    target: "3×10–12",
  },
  "cable-crunch": {
    id: "cable-crunch",
    name: "Cable Crunch",
    target: "3×12–15",
  },
  "pallof-press": {
    id: "pallof-press",
    name: "Pallof Press",
    target: "3×12/side",
  },
  "lat-pulldown": {
    id: "lat-pulldown",
    name: "Lat Pulldown",
    target: "3×10",
  },
  "single-arm-lat-pulldown": {
    id: "single-arm-lat-pulldown",
    name: "Single-Arm Lat Pulldown",
    target: "3×10–12",
  },
  "assisted-pullup": {
    id: "assisted-pullup",
    name: "Assisted Pull-Up",
    target: "3×6–8",
  },
  pullup: {
    id: "pullup",
    name: "Pull-Up (Bodyweight/Assisted)",
    target: "3×AMRAP",
  },
  "seated-cable-row": {
    id: "seated-cable-row",
    name: "Seated Cable Row",
    target: "3×10–12",
  },
  "chest-supported-db-row": {
    id: "chest-supported-db-row",
    name: "Chest-Supported DB Row",
    target: "3×10",
  },
  "machine-row": {
    id: "machine-row",
    name: "Machine Row",
    target: "3×8–10",
  },
  "cable-pullover": {
    id: "cable-pullover",
    name: "Cable Pullover",
    target: "3×12–15",
  },
  "straight-arm-pulldown": {
    id: "straight-arm-pulldown",
    name: "Straight-Arm Pulldown",
    target: "3×12–15",
  },
  "bentover-reverse-fly": {
    id: "bentover-reverse-fly",
    name: "Bent-Over Reverse Fly",
    target: "3×12–15",
  },
  "preacher-curl": {
    id: "preacher-curl",
    name: "Preacher Curl",
    target: "3×10–12",
  },
  "cable-ezbar-curl": {
    id: "cable-ezbar-curl",
    name: "Cable EZ-Bar Curl",
    target: "3×10–12",
  },
  "machine-preacher-curl": {
    id: "machine-preacher-curl",
    name: "Machine Preacher Curl",
    target: "3×10–12",
  },
  "incline-dumbbell-curl": {
    id: "incline-dumbbell-curl",
    name: "Seated Incline DB Curl",
    target: "3×10–12",
  },
  "waiter-curl": {
    id: "waiter-curl",
    name: "Waiter Curl",
    target: "3×10–12",
  },
  "alternating-dumbbell-curl": {
    id: "alternating-dumbbell-curl",
    name: "Alt DB Curl",
    target: "3×10–12",
  },
  "hammer-curl": {
    id: "hammer-curl",
    name: "Hammer Curl",
    target: "3×10–12",
  },
  "reverse-grip-cable-curl": {
    id: "reverse-grip-cable-curl",
    name: "Reverse-Grip Cable Curl",
    target: "3×10–12",
  },
  "barbell-hip-thrust": {
    id: "barbell-hip-thrust",
    name: "Barbell Hip Thrust",
    target: "4×8–10",
  },
  "hip-thrust-machine": {
    id: "hip-thrust-machine",
    name: "Hip Thrust Machine",
    target: "3×10–12",
  },
  "glute-bridge": {
    id: "glute-bridge",
    name: "Glute Bridge",
    target: "3×10–12",
  },
  "romanian-deadlift": {
    id: "romanian-deadlift",
    name: "Romanian Deadlift",
    target: "3×8–10",
  },
  "sumo-deadlift": {
    id: "sumo-deadlift",
    name: "Sumo Deadlift",
    target: "3×5–6",
  },
  "db-romanian-deadlift": {
    id: "db-romanian-deadlift",
    name: "DB Romanian Deadlift",
    target: "3×10–12",
  },
  "bulgarian-split-squat": {
    id: "bulgarian-split-squat",
    name: "Bulgarian Split Squat",
    target: "3×8–10/leg",
  },
  "walking-lunge": {
    id: "walking-lunge",
    name: "Walking Lunge",
    target: "3×10–12 steps/leg",
  },
  "step-up": {
    id: "step-up",
    name: "DB Step-Up",
    target: "3×10/leg",
  },
  "seated-leg-curl": {
    id: "seated-leg-curl",
    name: "Seated Leg Curl",
    target: "3×10–12",
  },
  "lying-leg-curl": {
    id: "lying-leg-curl",
    name: "Lying Leg Curl",
    target: "3×10–12",
  },
  "hip-abductor": {
    id: "hip-abductor",
    name: "Hip Abductor Machine",
    target: "3×12–15",
  },
  "banded-side-steps": {
    id: "banded-side-steps",
    name: "Banded Side Steps",
    target: "3×15–20/side",
  },
  "ab-wheel": {
    id: "ab-wheel",
    name: "Ab Wheel Rollout",
    target: "3×8–12",
  },
  "barbell-back-squat": {
    id: "barbell-back-squat",
    name: "Barbell Back Squat",
    target: "4×6–8",
  },
  "front-squat": {
    id: "front-squat",
    name: "Front Squat",
    target: "4×5–6",
  },
  "goblet-squat": {
    id: "goblet-squat",
    name: "Dumbbell / Goblet Squat",
    target: "3×10–12",
  },
  "leg-press": {
    id: "leg-press",
    name: "Leg Press",
    target: "3×10–12",
  },
  "single-leg-press": {
    id: "single-leg-press",
    name: "Single-Leg Press",
    target: "3×10–12/leg",
  },
  "leg-extension": {
    id: "leg-extension",
    name: "Leg Extension",
    target: "3×12–15",
  },
  "single-leg-extension": {
    id: "single-leg-extension",
    name: "Single-Leg Extension",
    target: "3×12–15/leg",
  },
  "cable-kickback": {
    id: "cable-kickback",
    name: "Cable Kickback",
    target: "3×12–15/leg",
  },
  "hip-abductor-b": {
    id: "hip-abductor-b",
    name: "Hip Abductor Machine",
    target: "3×12–15",
  },
  "smith-reverse-lunge": {
    id: "smith-reverse-lunge",
    name: "Smith Machine Reverse Lunge",
    target: "3×8–10/leg",
  },
  "hip-adductor": {
    id: "hip-adductor",
    name: "Hip Adductor Machine",
    target: "3×12–15",
  },
  "copenhagen-plank": {
    id: "copenhagen-plank",
    name: "Copenhagen Plank",
    target: "2–3×20–30s/side",
  },
  "seated-calf-raise": {
    id: "seated-calf-raise",
    name: "Seated Calf Raise",
    target: "3×10–15",
  },
  "standing-calf-raise": {
    id: "standing-calf-raise",
    name: "Standing Calf Raise",
    target: "3×10–15",
  },
  plank: {
    id: "plank",
    name: "Plank",
    target: "3×30–45s",
  },
  "cross-body-hammer-curl": {
    id: "cross-body-hammer-curl",
    name: "Cross-Body Hammer Curl",
    target: "3×10–12",
  },
  "leg-press-calf-raise": {
    id: "leg-press-calf-raise",
    name: "Leg Press Calf Raise",
    target: "3×12–15",
  },
  "single-leg-calf-raise": {
    id: "single-leg-calf-raise",
    name: "Single-Leg Calf Raise",
    target: "3×12–15/leg",
  },
  "overhead-triceps-extension": {
    id: "overhead-triceps-extension",
    name: "Overhead Triceps Extension",
    target: "3×10–12",
  },
  "single-arm-overhead-triceps": {
    id: "single-arm-overhead-triceps",
    name: "Single-Arm Overhead Extension",
    target: "3×10–12",
  },
  "rope-pushdown": {
    id: "rope-pushdown",
    name: "Rope Pushdown",
    target: "3×12–15",
  },
  "straight-bar-pushdown": {
    id: "straight-bar-pushdown",
    name: "Straight-Bar Pushdown",
    target: "3×10–12",
  },
  "bent-over-barbell-row": {
    id: "bent-over-barbell-row",
    name: "Bent Over Barbell Row",
    target: "3×8–10",
  },
  "smith-machine-squat": {
    id: "smith-machine-squat",
    name: "Smith Machine Squat",
    target: "4×6–8",
  },
  "pendulum-squat": {
    id: "pendulum-squat",
    name: "Pendulum Squat",
    target: "3×8–10",
  },
  "banded-hip-thrust-machine": {
    id: "banded-hip-thrust-machine",
    name: "Banded Hip Thrust Machine",
    target: "3×10–12",
  },
};
