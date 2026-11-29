"use strict";
const $ = (s) => document.querySelector(s),
  main = $("#main"),
  modal = $("#modal"),
  drawer = $("#drawer");
const LOG = "workoutCalendarLog",
  PREF = "workout-v2-preferences",
  CUSTOM = "workout-v2-custom",
  BACKUP = "workout-v2-last-backup";
const read = (k, d) => {
  try {
    return JSON.parse(localStorage.getItem(k)) ?? d;
  } catch {
    return d;
  }
};
const write = (k, v) => localStorage.setItem(k, JSON.stringify(v));
const esc = (v) =>
  String(v ?? "").replace(
    /[&<>"']/g,
    (c) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[
        c
      ],
  );
const dateKey = (d = new Date()) =>
  `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
const uid = () =>
  globalThis.crypto?.randomUUID?.() || `${Date.now()}-${Math.random()}`;
const log = () => read(LOG, []),
  hist = (id) => read(`workout-${id}-history`, []),
  latest = (id) => read(`workout-${id}`, {});
const plans = ["Push", "Pull", "Legs A", "Legs B", "Personal Training"],
  muscles = Object.keys(PLANS).filter((x) => !plans.includes(x));
const types = {
  workout: ["Gym workout", "#a855f7"],
  climbing: ["Rock Climbing", "#60a5fa"],
  physio: ["Physio / Rehab", "#f472b6"],
  mobility: ["Mobility", "#86efac"],
  stretching: ["Stretching", "#86efac"],
  walking: ["Walking", "#facc15"],
};
let tab = "Home",
  plan = "Push",
  mode = "plans",
  month = new Date(),
  search = "",
  extras = {},
  checked = new Set();
const prefs = () => read(PREF, {});
const custom = () => read(CUSTOM, []);
function catalog() {
  const c = { ...CATALOG };
  for (const x of custom()) c[x.id] = x;
  for (let i = 0; i < localStorage.length; i++) {
    const k = localStorage.key(i);
    if (k.endsWith("-custom-exercises"))
      for (const x of read(k, [])) c[x.id] = { ...x, target: "" };
  }
  for (const x of log())
    if (x.exerciseId && !c[x.exerciseId])
      c[x.exerciseId] = {
        id: x.exerciseId,
        name: x.exerciseName || x.exerciseId,
      };
  for (let i = 0; i < localStorage.length; i++) {
    const k = localStorage.key(i);
    if (k.startsWith("workout-") && k.endsWith("-history")) {
      const id = k.slice(8, -8);
      if (!c[id]) c[id] = { id, name: id.replaceAll("-", " ") };
    }
  }
  return c;
}
const btn = (label, action, cls = "") =>
  `<button class="${cls}" data-action="${esc(action)}">${label}</button>`;
const options = (arr, val) =>
  arr
    .map(
      ([v, n]) =>
        `<option value="${esc(v)}" ${v === val ? "selected" : ""}>${esc(n)}</option>`,
    )
    .join("");
function go(t, p) {
  tab = t;
  if (p) {
    plan = p;
    mode = muscles.includes(p) ? "muscles" : "plans";
  }
  search = "";
  render();
  window.scrollTo(0, 0);
}
function render() {
  const tabs = [
    ["🏠", "Home"],
    ["🏋️", "Train"],
    ["📅", "Calendar"],
    ["📈", "Progress"],
    ["⚙️", "Settings"],
  ];
  $("#tabs").innerHTML = tabs
    .map(([i, t]) =>
      btn(`<span>${i}</span>${t}`, `tab:${t}`, tab === t ? "active" : ""),
    )
    .join("");
  main.innerHTML = {
    Home: home,
    Train: train,
    Calendar: calendar,
    Progress: progress,
    Settings: settings,
  }[tab]();
}
function home() {
  const start = new Date();
  start.setDate(start.getDate() - ((start.getDay() + 6) % 7));
  const week = log().filter(
    (x) => x.date >= dateKey(start) && x.date <= dateKey(),
  );
  const days = new Set(
    week.filter((x) => (x.type || "workout") === "workout").map((x) => x.date),
  ).size;
  const recent = log()
    .slice()
    .sort((a, b) => b.date.localeCompare(a.date))
    .slice(0, 5);
  return `<h1>Your training</h1><div class="card"><small>WEEKLY PROGRESS</small><h1>${days} / 4 workout days</h1><div class="bar"><span style="width:${Math.min(100, (days / 4) * 100)}%"></span></div><p class="muted">${week.filter((x) => x.type && x.type !== "workout").length} other activities this week</p></div><h2>Start training</h2><div class="grid">${plans
    .slice(0, 4)
    .map((p, i) =>
      btn(
        `<h3>${["🧡", "💙", "🍑", "💚"][i]} ${p}</h3><small>${["Chest · Shoulders · Triceps", "Back · Biceps", "Glutes · Hamstrings", "Quads · Glutes"][i]}</small>`,
        `plan:${p}`,
        "card",
      ),
    )
    .join(
      "",
    )}</div>${btn("💪 Train by muscle group →", "muscles", "card wide")}<h2>Quick log</h2><div class="grid quick">${[
    ["🧗", "Climbing", "climbing"],
    ["🩷", "Physio", "physio"],
    ["🧘", "Mobility", "mobility"],
  ]
    .map(([i, n, t]) => btn(`${i}<br>${n}`, `activity:${t}`, "card"))
    .join(
      "",
    )}</div><h2>Recent activity</h2><div class="card">${recent.map((x) => `<div class="history">${esc(x.exerciseName || x.workoutName)} <small>${esc(x.date)}</small></div>`).join("") || '<p class="muted">Nothing logged yet.</p>'}</div><div class="row">${btn("Personal Training", "plan:Personal Training")}<a href="select-workout-home.html">At-home workouts</a></div>`;
}
function exercise(id) {
  const e = catalog()[id];
  if (!e) return "";
  const l = latest(id);
  return `<div class="row exercise">${btn(`${esc(e.name)} <small>${esc(e.target)}</small><span class="stats">${l.weight !== undefined ? esc(`${l.weight} × ${l.sets}×${l.reps}`) : "No records yet"}</span>`, `exercise:${id}`)}<input type="checkbox" aria-label="Completed ${esc(e.name)}" data-check="${esc(id)}" ${checked.has(id) ? "checked" : ""}></div>`;
}

// ==========================================
// WORKOUT MUSCLE GROUP SECTIONS
// ==========================================

function getWorkoutSections(planName) {
  const sections = {
    Push: [
      ["Shoulders", [2, 3, 4]],
      ["Triceps", [5, 6]],
      ["Chest", [0, 1]],
      ["Core", [7]],
    ],

    Pull: [
      ["Back", [0, 1, 8, 2]],
      ["Shoulders — Rear Delts", [3]],
      ["Biceps", [4, 5, 6]],
      ["Core", [7]],
    ],

    "Legs A": [
      ["Glutes", [0, 6, 7, 2, 4]],
      ["Hamstrings", [1, 3]],
      ["Core", [5]],
    ],

    "Legs B": [
      ["Quads", [0, 1, 2]],
      ["Glutes", [3]],
      ["Adductors", [4]],
      ["Calves", [5]],
      ["Core", [6]],
    ],

    Back: [["Back", [0, 1, 3, 2]]],

    Glutes: [["Glutes", [0, 3, 4, 1, 2]]],

    Hamstrings: [
      ["Hamstrings", [0, 1]],
      ["Deadlifts", [2, 3]],
    ],
  };

  const groups = PLANS[planName].groups;

  return (
    sections[planName] || [[planName, groups.map((group, index) => index)]]
  );
}

// ==========================================
// RENDER INDIVIDUAL EXERCISE GROUP
// ==========================================

function renderTrainingGroup(group, index, preferences) {
  if (!group) return "";

  const key = `${plan}:${index}`;

  const ids = group.variants || group.ids;

  const selected = ids.includes(preferences[key]) ? preferences[key] : ids[0];

  const alternatives = group.variants
    ? group.ids
    : group.ids.filter((id) => id !== selected);

  const exercises = catalog();

  const alternativeNames = alternatives
    .map((id) => exercises[id]?.name)
    .filter(Boolean)
    .map(esc)
    .join(" · ");

  const variationDropdown = group.variants
    ? `
      <select data-pref="${esc(key)}">
        ${options(
          ids.map((id) => [id, exercises[id].name]),
          selected,
        )}
      </select>
    `
    : "";

  const personalTrainingExercises =
    plan === "Personal Training"
      ? group.ids
          .filter((id) => id !== selected)
          .map(exercise)
          .join("")
      : "";

  const extraExercises = (extras[key] || [])
    .filter((id) => id !== selected)
    .map(
      (id) => `
      ${exercise(id)}
      ${btn("Remove from today", `removeextra:${index}:${id}`)}
    `,
    )
    .join("");

  const alternativeSection =
    alternatives.length && plan !== "Personal Training"
      ? `
        <details>
          <summary>
            ${alternatives.length}
            alternative${alternatives.length === 1 ? "" : "s"}

            <span class="alternative-preview">
              ${alternativeNames}
            </span>
          </summary>

          ${alternatives
            .map(
              (id) => `
            <div class="history">
              ${exercise(id)}

              <div class="row">
                ${
                  !group.variants ? btn("Make main", `main:${index}:${id}`) : ""
                }

                ${btn("Add to today", `extra:${index}:${id}`)}
              </div>
            </div>
          `,
            )
            .join("")}
        </details>
      `
      : "";

  return `
    <section class="card">
      <h3>${esc(group.title)}</h3>

      <small>${esc(group.description)}</small>

      ${variationDropdown}

      ${exercise(selected)}

      ${personalTrainingExercises}

      ${extraExercises}

      ${alternativeSection}
    </section>
  `;
}

// ==========================================
// RENDER TRAINING PAGE
// ==========================================

function train() {
  const workout = PLANS[plan];
  const preferences = prefs();

  const sections = getWorkoutSections(plan);
  const renderedGroups = new Set();

  const workoutHTML = sections
    .map(([heading, indexes]) => {
      const validIndexes = indexes.filter((index) => workout.groups[index]);

      if (!validIndexes.length) return "";

      const groupHTML = validIndexes
        .map((index) => {
          renderedGroups.add(index);

          return renderTrainingGroup(workout.groups[index], index, preferences);
        })
        .join("");

      return `
        <h2 class="muscle-heading">
          ${esc(heading)}
        </h2>

        ${groupHTML}
      `;
    })
    .join("");

  // Prevent any future exercise groups from
  // accidentally disappearing from the page.

  const remainingGroups = workout.groups
    .map((group, index) => {
      if (renderedGroups.has(index)) return "";

      return renderTrainingGroup(group, index, preferences);
    })
    .join("");

  const customHTML = custom()
    .filter((item) => item.plans.includes(plan))
    .map(
      (item) => `
      ${exercise(item.id)}
      ${btn("Manage", `customedit:${item.id}`)}
    `,
    )
    .join("");

  return `
    <h1>Training</h1>

    <div class="grid">
      ${btn("Workout plans", "plans", mode === "plans" ? "primary" : "")}

      ${btn("By muscle", "muscles", mode === "muscles" ? "primary" : "")}
    </div>

    <select id="planSelect">
      ${options(
        (mode === "plans" ? plans : muscles).map((item) => [item, item]),
        plan,
      )}
    </select>

    <h2>${esc(plan)}</h2>

    ${
      workout.warmup
        ? `
          <details class="card">
            <summary>🔥 Warm-up</summary>
            ${esc(workout.warmup)}
          </details>
        `
        : ""
    }

    ${workoutHTML}

    ${
      remainingGroups
        ? `
          <h2 class="muscle-heading">
            Additional exercises
          </h2>

          ${remainingGroups}
        `
        : ""
    }

    <h2 class="muscle-heading">
      Custom exercises
    </h2>

    <div class="card">
      ${customHTML}

      ${legacyCustom()
        .map((item) => exercise(item.id))
        .join("")}

      ${btn("+ Add custom exercise", "custom", "primary wide")}
    </div>
  `;
}
function legacyCustom() {
  const names = {
    Push: ["push", "gym-push"],
    Pull: ["pull", "gym-pull"],
    "Legs A": ["legs", "gym-legs", "gym-legs-a"],
    "Legs B": ["legs2", "gym-legs2", "gym-legs-b"],
  };
  return [
    ...new Map(
      (names[plan] || [plan.toLowerCase()])
        .flatMap((x) => read(`${x}-custom-exercises`, []))
        .map((x) => [x.id, x]),
    ).values(),
  ];
}
function show(title, html) {
  modal.innerHTML = `<div class="row"><h2>${esc(title)}</h2>${btn("×", "close")}</div>${html}`;
  if (!modal.open) modal.showModal();
}
function fields(r = {}) {
  return `<label>Date<input name="date" type="date" required value="${esc(r.date?.slice(0, 10) || dateKey())}"></label><label>Weight / band<input name="weight" required value="${esc(r.weight)}" placeholder="kg, bodyweight or band"></label><div class="grid"><label>Sets<input name="sets" required value="${esc(r.sets || "3")}"></label><label>Reps<input name="reps" required value="${esc(r.reps || "10")}"></label></div><label>Notes<textarea name="notes" placeholder="Form, attachments, how it felt…">${esc(r.notes)}</textarea></label>`;
}
function historyHTML(id) {
  return (
    hist(id)
      .slice()
      .reverse()
      .map(
        (r, i) =>
          `<div class="history"><small>${esc(r.date?.slice(0, 10))}</small><p>${esc(r.weight)} × ${esc(r.sets)}×${esc(r.reps)}</p><p>${esc(r.notes)}</p>${btn("Edit / move", `history:${id}:${hist(id).length - 1 - i}`)}</div>`,
      )
      .join("") || '<p class="muted">No previous records.</p>'
  );
}
function exerciseModal(id) {
  const e = catalog()[id],
    l = latest(id);
  show(
    e.name,
    `<form id="exerciseForm" data-id="${esc(id)}">${fields({ ...l, date: dateKey(), notes: "" })}<button class="primary wide">Save exercise</button></form><h2>Full history</h2>${historyHTML(id)}`,
  );
}
function activity(t) {
  show(
    t === "mobility" ? "Mobility & Movement" : types[t][0],
    `<form id="activityForm"><label>Activity<select name="type" id="activityType">${options(
      (t === "mobility" ? ["mobility", "stretching", "walking"] : [t]).map(
        (x) => [x, types[x][0]],
      ),
      t,
    )}</select></label><label>Date<input name="date" type="date" required value="${dateKey()}"></label><label>Duration (optional, minutes)<input name="duration" type="number" min="0" step="any"></label><label id="distanceLabel" hidden>Distance (optional, km)<input name="distance" type="number" min="0" step="any"></label><label>Notes<textarea name="notes"></textarea></label><button class="primary wide">Save activity</button></form>`,
  );
}
function calendar() {
  const y = month.getFullYear(),
    m = month.getMonth(),
    offset = (new Date(y, m, 1).getDay() + 6) % 7,
    n = new Date(y, m + 1, 0).getDate();
  return `<h1>Activity calendar</h1><div class="card"><div class="row">${btn("‹", "prev")}<h3>${month.toLocaleDateString("en-IE", { month: "long", year: "numeric" })}</h3>${btn("›", "next")}</div><div class="calendar">${["M", "T", "W", "T", "F", "S", "S"].map((x) => `<small>${x}</small>`).join("")}${"<span></span>".repeat(offset)}${Array.from(
    { length: n },
    (_, i) => {
      const d = dateKey(new Date(y, m, i + 1)),
        ts = [
          ...new Set(
            log()
              .filter((x) => x.date === d)
              .map((x) => x.type || "workout"),
          ),
        ];
      return btn(
        `${i + 1}<span class="dots">${ts.map((t) => `<i class="dot" style="background:${types[t]?.[1] || "#a855f7"}"></i>`).join("")}</span>`,
        `day:${d}`,
        d === dateKey() ? "today" : "",
      );
    },
  ).join("")}</div><p>${Object.entries(types)
    .filter(([k]) => k !== "stretching")
    .map(
      ([k, [n, c]]) =>
        `<small><i class="dot" style="background:${c}"></i> ${n} </small>`,
    )
    .join("")}</p></div>`;
}
function day(d) {
  const entries = log()
    .map((x, i) => ({ ...x, _i: i }))
    .filter((x) => x.date === d);
  show(
    d,
    entries
      .map(
        (x) =>
          `<div class="history"><h3>${esc(x.exerciseName || x.workoutName)}</h3><small>${esc(x.workoutName)}</small><p>${esc([x.weight, x.sets, x.reps].filter((v) => v !== undefined).join(" × "))} ${x.duration ? esc(x.duration) + " min" : ""} ${x.distance ? esc(x.distance) + " km" : ""}</p><p>${esc(x.notes)}</p>${btn("Edit", `record:${x._i}`)}</div>`,
      )
      .join("") || "<p>No activities logged.</p>",
  );
}
function progress() {
  return `<h1>Progress</h1><input id="search" placeholder="Search exercises…" value="${esc(search)}"><div id="results">${results()}</div>`;
}
function results() {
  return Object.values(catalog())
    .filter((x) => x.name.toLowerCase().includes(search.toLowerCase()))
    .sort((a, b) => a.name.localeCompare(b.name))
    .map(
      (x) =>
        `<div class="card">${btn(`${esc(x.name)} →`, `progress:${x.id}`, "wide")}<small>${hist(x.id).length} historical records</small></div>`,
    )
    .join("");
}
function settings() {
  return `<h1>Settings & data</h1><div class="card"><h3>Backups</h3><p>Last export: ${esc(read(BACKUP, "Never"))}</p>${read(BACKUP, "") < dateKey(new Date(Date.now() - 7 * 86400000)) ? '<p class="muted">Weekly backup due.</p>' : ""}${btn("Export all data", "export", "primary wide")}<p>${btn("Import / merge backup", "import", "wide")}</p><small>Export weekly and before importing or updating. Import merges histories and preserves distinct records.</small></div><div class="card"><h3>Exercise management</h3>${btn("Search / edit / move historical records", "tab:Progress", "wide")}</div><div class="card"><h3>Gym Tracker V2.0</h3><p>Data is stored on this browser. Keep independent JSON backups.</p></div>`;
}
function customModal(id) {
  const x = custom().find((x) => x.id === id);
  show(
    x ? "Edit custom exercise" : "Add custom exercise",
    `<form id="customForm" data-id="${esc(id || "")}"><label>Name<input name="name" required value="${esc(x?.name)}"></label><label>Recommended sets / reps<input name="target" value="${esc(x?.target)}" placeholder="3×10"></label><label>Available in workout / muscle group<select name="plan">${options(
      Object.keys(PLANS).map((p) => [p, p]),
      x?.plans[0] || plan,
    )}</select></label><button class="primary wide">Save exercise</button></form>${x ? btn("Remove from training (keep history)", `customremove:${id}`, "danger") : ""}`,
  );
}
function syncLatest(id) {
  const h = hist(id)
    .slice()
    .sort((a, b) => String(a.date).localeCompare(String(b.date)));
  if (h.length) write(`workout-${id}`, h.at(-1));
  else localStorage.removeItem(`workout-${id}`);
}
function match(r, x, id) {
  return (
    x.exerciseId === id &&
    ((r.id && r.id === x.id) ||
      (!r.id &&
        r.date === x.timestamp &&
        ["weight", "sets", "reps", "notes"].every(
          (k) => String(r[k] ?? "") === String(x[k] ?? ""),
        )))
  );
}
function editHistory(id, i) {
  const r = hist(id)[i];
  if (!r) return;
  show(
    "Edit / move record",
    `<form id="historyForm" data-id="${esc(id)}" data-index="${i}">${fields(r)}<label>Exercise<select name="destination">${options(
      Object.values(catalog()).map((x) => [x.id, x.name]),
      id,
    )}</select></label><button class="primary wide">Save changes</button></form>${btn("Delete record", `deletehistory:${id}:${i}`, "danger")}`,
  );
}
function editRecord(i) {
  const r = log()[i];
  if (!r) return;
  if (r.exerciseId) {
    const j = hist(r.exerciseId).findIndex((x) => match(x, r, r.exerciseId));
    if (j >= 0) {
      editHistory(r.exerciseId, j);
      return;
    }
  }
  show(
    "Edit calendar entry",
    `<form id="recordForm" data-index="${i}">${r.exerciseId ? fields(r) : `<label>Date<input name="date" type="date" required value="${esc(r.date)}"></label><label>Duration (min)<input name="duration" type="number" min="0" value="${esc(r.duration)}"></label><label>Distance (km)<input name="distance" type="number" min="0" step="any" value="${esc(r.distance)}"></label><label>Notes<textarea name="notes">${esc(r.notes)}</textarea></label>`}<button class="primary wide">Save changes</button></form>${btn("Delete calendar entry", `deleterecord:${i}`, "danger")}`,
  );
}
function exportData() {
  const data = {};
  write(BACKUP, dateKey());
  for (let i = 0; i < localStorage.length; i++) {
    const k = localStorage.key(i);
    if (
      k === LOG ||
      k.startsWith("workout-") ||
      k.endsWith("-custom-exercises")
    )
      data[k] = localStorage.getItem(k);
  }
  const u = URL.createObjectURL(
    new Blob([JSON.stringify(data, null, 2)], { type: "application/json" }),
  );
  const a = document.createElement("a");
  a.href = u;
  a.download = `workout-data-${dateKey()}.json`;
  a.click();
  setTimeout(() => URL.revokeObjectURL(u), 1000);
  render();
}
function mergeArray(a, b) {
  const seen = new Set(a.map((x) => x.id || JSON.stringify(x)));
  return [
    ...a,
    ...b.filter((x) => {
      const k = x.id || JSON.stringify(x);
      if (seen.has(k)) return false;
      seen.add(k);
      return true;
    }),
  ];
}
$("#importFile").addEventListener("change", async (e) => {
  try {
    const file = e.target.files[0];
    if (!file) return;
    const data = JSON.parse(await file.text());
    if (!data || Array.isArray(data) || typeof data !== "object")
      throw Error("Invalid backup");
    const parsed = Object.entries(data)
      .filter(
        ([k]) =>
          k === LOG ||
          k.startsWith("workout-") ||
          k.endsWith("-custom-exercises"),
      )
      .map(([k, v]) => [k, typeof v === "string" ? JSON.parse(v) : v]);
    if (!parsed.length) throw Error("No workout records");
    if (
      !confirm(
        "Merge this backup with existing data? Export first if you have not already.",
      )
    )
      return;
    for (const [k, v] of parsed) {
      const old = read(k, null);
      if (Array.isArray(v))
        write(k, mergeArray(Array.isArray(old) ? old : [], v));
      else if (
        old === null ||
        (!k.startsWith("workout-v2-") &&
          v?.date &&
          String(v.date) > String(old?.date || ""))
      )
        write(k, v);
    }
    render();
    alert("Backup merged.");
  } catch (err) {
    alert("Import failed: " + err.message);
  } finally {
    e.target.value = "";
  }
});
function finish() {
  modal.close();
  render();
}
function stamp(d) {
  return d === dateKey() ? new Date().toISOString() : `${d}T12:00:00.000Z`;
}
document.addEventListener("submit", (e) => {
  e.preventDefault();
  const f = e.target,
    v = Object.fromEntries(new FormData(f)),
    id = f.dataset.id,
    i = Number(f.dataset.index);
  if (f.id === "exerciseForm") {
    const r = {
      id: uid(),
      date: stamp(v.date),
      weight: v.weight,
      sets: v.sets,
      reps: v.reps,
      notes: v.notes,
    };
    write(`workout-${id}-history`, [...hist(id), r]);
    syncLatest(id);
    write(LOG, [
      ...log(),
      {
        ...r,
        date: v.date,
        timestamp: r.date,
        type: "workout",
        workoutName: plan,
        exerciseId: id,
        exerciseName: catalog()[id].name,
      },
    ]);
    checked.add(id);
  } else if (f.id === "activityForm") {
    if (v.type !== "walking") delete v.distance;
    write(LOG, [
      ...log(),
      {
        ...v,
        id: uid(),
        timestamp: new Date().toISOString(),
        workoutName: types[v.type][0],
      },
    ]);
  } else if (f.id === "customForm") {
    const a = custom(),
      old = a.find((x) => x.id === id),
      x = {
        id: old?.id || `custom-${uid()}`,
        name: v.name.trim(),
        target: v.target,
        plans: [v.plan],
      };
    if (!x.name) return;
    write(CUSTOM, [...a.filter((x) => x.id !== id), x]);
  } else if (f.id === "historyForm") {
    const h = hist(id),
      old = h[i],
      dest = v.destination;
    delete v.destination;
    const r = {
      ...old,
      ...v,
      date: v.date === old.date.slice(0, 10) ? old.date : stamp(v.date),
    };
    const logs = log().map((x) =>
      match(old, x, id)
        ? {
            ...x,
            ...r,
            date: v.date,
            timestamp: r.date,
            exerciseId: dest,
            exerciseName: catalog()[dest].name,
          }
        : x,
    );
    h.splice(i, 1);
    if (dest === id) {
      h.splice(i, 0, r);
      write(`workout-${id}-history`, h);
    } else {
      write(`workout-${id}-history`, h);
      write(`workout-${dest}-history`, [...hist(dest), r]);
      syncLatest(dest);
    }
    syncLatest(id);
    write(LOG, logs);
  } else if (f.id === "recordForm") {
    const a = log();
    a[i] = { ...a[i], ...v };
    write(LOG, a);
  } else return;
  finish();
});
document.addEventListener("change", (e) => {
  const el = e.target;
  if (el.id === "planSelect") {
    plan = el.value;
    render();
  } else if (el.dataset.pref) {
    write(PREF, { ...prefs(), [el.dataset.pref]: el.value });
    render();
  } else if (el.id === "activityType")
    $("#distanceLabel").hidden = el.value !== "walking";
  else if (el.dataset.check) {
    if (el.checked) checked.add(el.dataset.check);
    else checked.delete(el.dataset.check);
  }
});
document.addEventListener("input", (e) => {
  if (e.target.id === "search") {
    search = e.target.value;
    $("#results").innerHTML = results();
  }
});
$("#menu").onclick = () => {
  drawer.innerHTML = `<div class="row"><h2>GYM TRACKER</h2>${btn("×", "closedrawer")}</div><h3>Workout plans</h3>${plans.map((p) => btn(esc(p), `plan:${p}`)).join("")}<details><summary>By muscle group</summary>${muscles.map((p) => btn(esc(p), `plan:${p}`)).join("")}</details><a href="select-workout-home.html">At-home workouts</a>`;
  drawer.showModal();
};
document.addEventListener("click", (e) => {
  const b = e.target.closest("[data-action]");
  if (!b) return;
  const [a, x, y] = b.dataset.action.split(":");
  if (a === "tab") go(x);
  else if (a === "plan") {
    if (drawer.open) drawer.close();
    go("Train", x);
  } else if (a === "plans" || a === "muscles") {
    mode = a;
    go("Train", a === "plans" ? plans[0] : muscles[0]);
  } else if (a === "close") modal.close();
  else if (a === "closedrawer") drawer.close();
  else if (a === "exercise") exerciseModal(x);
  else if (a === "activity") activity(x);
  else if (a === "main") {
    write(PREF, { ...prefs(), [`${plan}:${x}`]: y });
    render();
  } else if (a === "extra") {
    const k = `${plan}:${x}`;
    extras[k] = [...new Set([...(extras[k] || []), y])];
    render();
  } else if (a === "removeextra") {
    const k = `${plan}:${x}`;
    extras[k] = (extras[k] || []).filter((id) => id !== y);
    render();
  } else if (a === "custom") customModal();
  else if (a === "customedit") customModal(x);
  else if (a === "customremove") {
    if (
      confirm("Remove this exercise from training? Its history will remain.")
    ) {
      write(
        CUSTOM,
        custom().filter((c) => c.id !== x),
      );
      finish();
    }
  } else if (a === "prev" || a === "next") {
    month = new Date(
      month.getFullYear(),
      month.getMonth() + (a === "prev" ? -1 : 1),
      1,
    );
    render();
  } else if (a === "day") day(x);
  else if (a === "progress") show(catalog()[x].name, historyHTML(x));
  else if (a === "history") editHistory(x, Number(y));
  else if (a === "record") editRecord(Number(x));
  else if (a === "deletehistory") {
    if (confirm("Permanently delete this record?")) {
      const h = hist(x),
        r = h.splice(Number(y), 1)[0];
      write(`workout-${x}-history`, h);
      syncLatest(x);
      write(
        LOG,
        log().filter((z) => !match(r, z, x)),
      );
      finish();
    }
  } else if (a === "deleterecord") {
    if (confirm("Delete this calendar entry?")) {
      const l = log();
      l.splice(Number(x), 1);
      write(LOG, l);
      finish();
    }
  } else if (a === "export") exportData();
  else if (a === "import") $("#importFile").click();
});
for (const d of [modal, drawer])
  d.addEventListener("click", (e) => {
    if (e.target === d) {
      const r = d.getBoundingClientRect();
      if (
        e.clientX < r.left ||
        e.clientX > r.right ||
        e.clientY < r.top ||
        e.clientY > r.bottom
      )
        d.close();
    }
  });
render();
if (location.hash.startsWith("#activity-")) {
  const t = location.hash.slice(10);
  if (types[t] && t !== "workout") activity(t);
}
