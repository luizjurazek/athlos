import assert from "node:assert/strict";
import { test } from "node:test";
import { getCurrentStreak, getLongestStreak } from "../app/utils/streak";

const base = { weekdays: [0, 1, 2, 3, 4, 5, 6], firstDay: "2026-12-24", today: "2026-12-30" };
const checked = (...days: number[]) => new Set(days.map((day) => `2026-12-${day}`));

test("an unchecked today does not break the streak", () => {
  assert.equal(getCurrentStreak({ ...base, checkedDays: checked(28, 29) }), 2);
});

test("a missed past day breaks it, and the longest run is kept", () => {
  const input = { ...base, checkedDays: checked(24, 25, 26, 28, 30) };
  assert.equal(getCurrentStreak(input), 1);
  assert.equal(getLongestStreak(input), 3);
});

test("a day moved away is not a miss", () => {
  assert.equal(getCurrentStreak({ ...base, checkedDays: checked(27, 29), removedDays: ["2026-12-28"] }), 2);
});
