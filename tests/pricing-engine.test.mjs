import test from "node:test";
import assert from "node:assert/strict";
import { calculateBallpark, formatCurrency } from "../pricing-engine.mjs";

test("calculates the supplied 20 by 22 dimension example", () => {
  const result = calculateBallpark({ width: 20, length: 22, lowRate: 300, highRate: 315 });
  assert.equal(result.areaSource, "dimensions");
  assert.equal(result.area, 440);
  assert.equal(result.lowTotal, 132000);
  assert.equal(result.highTotal, 138600);
});

test("calculates the current 600 square-foot area override", () => {
  const result = calculateBallpark({ areaOverride: 600, lowRate: 300, highRate: 315 });
  assert.equal(result.areaSource, "override");
  assert.equal(result.width, null);
  assert.equal(result.length, null);
  assert.equal(result.area, 600);
  assert.equal(result.lowTotal, 180000);
  assert.equal(result.highTotal, 189000);
});

test("uses default rates", () => {
  const result = calculateBallpark({ width: 10, length: 10 });
  assert.equal(result.lowTotal, 30000);
  assert.equal(result.highTotal, 31500);
});

test("requires total area or both dimensions", () => {
  assert.throws(
    () => calculateBallpark({ width: 20, length: "" }),
    /total area or both positive width and length/i,
  );
});

test("rejects a low rate above the high rate", () => {
  assert.throws(
    () => calculateBallpark({ areaOverride: 600, lowRate: 320, highRate: 300 }),
    /low rate cannot exceed/i,
  );
});

test("formats whole-dollar customer values", () => {
  assert.equal(formatCurrency(180000), "$180,000");
});
