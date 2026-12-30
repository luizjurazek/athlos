import assert from "node:assert/strict";
import { test } from "node:test";
import { NO_CHANGES } from "../app/utils/occurrences";
import { findSameActivityOnDay, getWorkoutForDay, pickCoveringPlan } from "../app/utils/workouts";

// 2026-12-28 is a Monday (1) and 2026-12-29 a Tuesday (2).
const schedule = [
  { weekday: 1, workoutId: "A" },
  { weekday: 2, workoutId: "B" },
];
const fromMonday = { reschedule: { id: "r", objectiveId: "gym", fromDay: "2026-12-28", toDay: "2026-12-29" } };
const workoutOn = (input: Partial<Parameters<typeof getWorkoutForDay>[1]>) =>
  getWorkoutForDay("2026-12-29", { schedule, sessionWorkoutId: null, occurrence: { reschedule: null }, ...input })
    ?.workoutId;

test("the day's workout follows choice, then origin choice, then origin schedule, then the weekday", () => {
  assert.equal(workoutOn({}), "B");
  assert.equal(workoutOn({ occurrence: fromMonday }), "A");
  assert.equal(workoutOn({ occurrence: fromMonday, originSessionWorkoutId: "C" }), "C");
  assert.equal(workoutOn({ occurrence: fromMonday, originSessionWorkoutId: "C", sessionWorkoutId: "D" }), "D");
});

test("an origin choice is ignored when the occurrence was not rescheduled", () => {
  assert.equal(workoutOn({ originSessionWorkoutId: "C" }), "B");
});

test("a plan replaced on the day it started yields to the new one", () => {
  const replaced = { id: "old", started_on: "2026-12-30", ended_on: "2026-12-30" };
  const active = { id: "new", started_on: "2026-12-30", ended_on: null };
  const earlier = { id: "earlier", started_on: "2026-12-01", ended_on: null };
  assert.equal(pickCoveringPlan([replaced, active])?.id, "new");
  assert.equal(pickCoveringPlan([replaced, earlier])?.id, "earlier");
  assert.equal(pickCoveringPlan([replaced])?.id, "old");
  assert.equal(pickCoveringPlan([]), null);
});

test("finds another gym objective on the day, unless it is the one leaving", () => {
  const objective = (id: string) => ({ id, title: id, weekdays: [1], activity_type: "gym" });
  const objectives = [objective("one"), objective("two")];
  assert.equal(findSameActivityOnDay(objective("one"), "2026-12-28", objectives, NO_CHANGES)?.id, "two");
  assert.equal(findSameActivityOnDay(objective("one"), "2026-12-28", objectives, NO_CHANGES, "two"), null);
});
