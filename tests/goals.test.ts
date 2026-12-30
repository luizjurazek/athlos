import assert from "node:assert/strict";
import { test } from "node:test";
import { getGoalStatus, getPace, getStageStatuses, type StageProgress } from "../app/utils/goals";

const stage = (values: Partial<StageProgress>): StageProgress => ({
  windowStart: "2026-12-01",
  dueOn: "2026-12-31",
  targetCount: 31,
  checksCount: 0,
  baseCount: 0,
  ...values,
});

test("pace compares the count with the plan line", () => {
  // 15 of 31 days elapsed on the 16th: 15 checks expected.
  assert.equal(getPace(stage({ checksCount: 18 }), "2026-12-16"), "ahead");
  assert.equal(getPace(stage({ checksCount: 15 }), "2026-12-16"), "on-track");
  assert.equal(getPace(stage({ checksCount: 12 }), "2026-12-16"), "slightly-behind");
  assert.equal(getPace(stage({ checksCount: 5 }), "2026-12-16"), "behind");
});

test("the current stage is the first neither completed nor expired", () => {
  const stages = [
    stage({ targetCount: 5, checksCount: 5 }),
    stage({ dueOn: "2026-12-10" }),
    stage({}),
    stage({ dueOn: "2027-01-31" }),
  ];
  assert.deepEqual(getStageStatuses(stages, "2026-12-16"), ["completed", "expired", "current", "upcoming"]);
});

test("an abandoned goal is never reopened by progress", () => {
  const done = [stage({ targetCount: 1, checksCount: 1 })];
  assert.equal(getGoalStatus(done, "2026-12-16", "abandoned"), "abandoned");
  assert.equal(getGoalStatus(done, "2026-12-16", "active"), "completed");
});
