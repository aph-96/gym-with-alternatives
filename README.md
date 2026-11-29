# Gym Tracker V2.0

A purple, mobile-first training dashboard with Home, Train, Calendar, Progress and Settings tabs. The new index uses a shared exercise catalogue and a single-page interface; existing HTML pages and scripts are left in place for rollback and at-home workouts.

## Install safely
1. On your existing published tracker, export all workouts. Keep that JSON separately. Commit your existing repository before updating.
2. Extract this ZIP. Copy its contents into the existing repository root, merging folders (do not replace entire folders). Replace only `index.html`. Add `css/gym-v2.css`, `js/gym-data.js`, `js/gym-v2.js`. README is documentation; merge with your existing README if desired.
3. Keep all other files, especially `manifest.json`, `icons/`, old workout pages and scripts. At-home workouts still link to your existing `select-workout-home.html`, which was not supplied.
4. Test with Live Server, then commit and push to the same GitHub Pages URL. Local testing has separate browser storage. Do not clear site data. If a service worker exists, review its cache version separately (none was supplied).
5. On the published app, verify old histories before logging new records. Export again. If needed, revert index.html via Git to return to the old interface.

## Features
- Home: weekly workout-day count (target 4), plan shortcuts, recent activity and quick logging.
- Train: four gym plans, personal training and ten muscle groups; warm-ups, remembered main exercises and variations, alternatives, temporary extra exercises and completion checkboxes.
- Squat, hip thrust and rear delt variations have independent records. Existing IDs retained: `goblet-squat` for dumbbell/goblet squat, `rear-delt-fly` for dumbbell fly, `reverse-pec-deck` for rear delt machine. Front squat, glute bridge and face pull remain alternatives. Existing bent-over reverse fly history remains separate; no automatic reassignment.
- New IDs: `bent-over-barbell-row`, `smith-machine-squat`, `pendulum-squat`, `banded-hip-thrust-machine`.
- Custom exercises can be added, renamed or removed from training without deleting their history. Existing custom exercises are read from legacy containers where recognized.
- Exercise logging supports dates, weight/band, sets, reps and notes. Previous notes appear in full history rather than being copied into new entries.
- Calendar: colored dots, month navigation and editable records. Mobility includes stretching and walking; walking has optional duration, distance and notes. Walking does not count toward gym days.
- Progress: searchable catalogue and full history; edit, delete or move individual records between exercise IDs. Calendar records are updated when a matching record can be identified by ID or legacy timestamp and values. Unmatched calendar records remain independently editable.
- Settings: JSON export, last export date, weekly backup-due indicator, merge import. No push notifications or cloud sync. Import merges arrays by record ID or exact serialized value; conflicting same-ID records retain local versions. Existing preferences are retained.

## Storage
The existing `workout-<id>`, `workout-<id>-history`, `workoutCalendarLog` and `*-custom-exercises` keys are retained. New preferences/custom records use `workout-v2-*`. Export retains the original JSON mapping of storage keys to serialized values. No automatic migration of old exercise histories or deletion on startup. Actual backups should be tested on a separate browser profile before merging into live data.

## Testing status
Both JavaScript files pass Node syntax checks. Browser execution was blocked by the testing environment, so interactive behavior and PWA installation still require verification. No actual workout backup was supplied for migration testing. Existing at-home pages are unchanged. The original icon and purple loading identity are retained with a simplified fade-in/out animation.
