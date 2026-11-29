// ==========================================
// V2.1 — ADDITIONAL EXERCISES
// ==========================================

// Conventional deadlift has its own history.

CATALOG["deadlift"] = {
  id: "deadlift",
  name: "Conventional Deadlift",
  target: "3×5–6",
};

// Helper to create standalone exercise groups.

function addStandaloneGroup(planName, title, description, id) {
  const groups = PLANS[planName].groups;

  const alreadyExists = groups.some(
    (group) => group.ids.length === 1 && group.ids[0] === id && !group.variants,
  );

  if (!alreadyExists) {
    groups.push({
      title,
      description,
      ids: [id],
    });
  }
}

// ==========================================
// DEADLIFTS
// ==========================================

// Remove sumo deadlift from the RDL alternatives.
// Keep its original exercise ID and history.

["Legs A", "Hamstrings"].forEach((planName) => {
  PLANS[planName].groups.forEach((group) => {
    if (group.ids.includes("romanian-deadlift")) {
      group.title = "Romanian Deadlift";

      group.description = "Hip hinge focused on the hamstrings and glutes.";

      group.ids = group.ids.filter((id) => id !== "sumo-deadlift");
    }
  });
});

// Add conventional and sumo deadlifts as
// independent exercises.

["Legs A", "Glutes", "Hamstrings"].forEach((planName) => {
  addStandaloneGroup(
    planName,
    "Conventional Deadlift",
    "Posterior chain and overall pulling strength.",
    "deadlift",
  );

  addStandaloneGroup(
    planName,
    "Sumo Deadlift",
    "Wide-stance deadlift variation.",
    "sumo-deadlift",
  );
});

// ==========================================
// BENT OVER BARBELL ROW
// ==========================================

// Remove barbell rows from the hidden alternatives
// and give them their own visible exercise card.

["Pull", "Back"].forEach((planName) => {
  PLANS[planName].groups.forEach((group) => {
    if (group.ids.includes("seated-cable-row")) {
      group.ids = group.ids.filter((id) => id !== "bent-over-barbell-row");
    }
  });

  addStandaloneGroup(
    planName,
    "Bent Over Barbell Row",
    "Free-weight horizontal pull for the back.",
    "bent-over-barbell-row",
  );
});
