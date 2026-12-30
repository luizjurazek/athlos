import assert from "node:assert/strict";
import { test } from "node:test";
import { getOccurrence, getRoutineChanges, NO_CHANGES, type DayChanges } from "../app/utils/occurrences";

// 2026-12-27 is a Sunday, so 28 = Monday (1), 29 = Tuesday (2), 30 = Wednesday (3).
const gym = { id: "gym", weekdays: [1, 3] };

const moved: DayChanges = {
  reschedules: [{ id: "r", objectiveId: "gym", fromDay: "2026-12-28", toDay: "2026-12-29" }],
  additions: [],
};

test("is due only on its weekdays and from its creation day", () => {
  assert.equal(getOccurrence(gym, "2026-12-28", NO_CHANGES).due, true);
  assert.equal(getOccurrence(gym, "2026-12-29", NO_CHANGES).due, false);
  assert.equal(getOccurrence({ ...gym, createdDay: "2026-12-30" }, "2026-12-28", NO_CHANGES).due, false);
});

test("a reschedule empties the origin and fills the destination", () => {
  assert.equal(getOccurrence(gym, "2026-12-28", moved).due, false);
  assert.equal(getOccurrence(gym, "2026-12-29", moved).reschedule?.fromDay, "2026-12-28");
  assert.deepEqual(getRoutineChanges("gym", moved), { removedDays: ["2026-12-28"], addedDays: ["2026-12-29"] });
});

test("a swap removes the replaced objective and adds the other one", () => {
  const swapped: DayChanges = {
    reschedules: [],
    additions: [{ id: "a", objectiveId: "run", day: "2026-12-28", replacedObjectiveId: "gym" }],
  };
  assert.equal(getOccurrence(gym, "2026-12-28", swapped).due, false);
  assert.equal(getOccurrence({ id: "run", weekdays: [] }, "2026-12-28", swapped).due, true);
});
