import { describe, expect, it } from "vitest";

import { COMPACT_ROAD, labelPlace, pointOnRoad, roadLength, WIDE_ROAD } from "./roadGeometry";

describe.each([
  ["wide", WIDE_ROAD],
  ["compact", COMPACT_ROAD],
])("%s road", (_name, layout) => {
  it("starts at the first lane and ends on the last", () => {
    const start = pointOnRoad(layout, 0, false);
    expect(start).toMatchObject({ x: layout.startX, y: layout.startY });
    const end = pointOnRoad(layout, 1, false);
    expect(end.y).toBeCloseTo(layout.startY + (layout.lanes - 1) * 2 * layout.turnRadius);
  });

  it("never jumps between neighbouring points", () => {
    const count = 400;
    const step = roadLength(layout) / count;
    for (let i = 1; i <= count; i += 1) {
      const a = pointOnRoad(layout, (i - 1) / count, false);
      const b = pointOnRoad(layout, i / count, false);
      expect(Math.hypot(b.x - a.x, b.y - a.y)).toBeLessThanOrEqual(step + 0.01);
    }
  });

  it("stays inside the drawing, city included", () => {
    for (let i = 0; i <= 100; i += 1) {
      const { x, y } = pointOnRoad(layout, i / 100, false);
      expect(x).toBeGreaterThan(10);
      expect(x).toBeLessThan(layout.width - 10);
      expect(y).toBeLessThan(layout.height);
    }
    expect(pointOnRoad(layout, 1, false).x + 2 * layout.cityRadius).toBeLessThanOrEqual(layout.width);
  });

  it("mirrors for right-to-left reading", () => {
    const ltr = pointOnRoad(layout, 0.37, false);
    const rtl = pointOnRoad(layout, 0.37, true);
    expect(rtl.x).toBeCloseTo(layout.width - ltr.x);
    expect(rtl.y).toBeCloseTo(ltr.y);
  });

  it("never puts a town's name on a lane", () => {
    const reach = layout === WIDE_ROAD ? 17 : 14;
    for (let i = 0; i <= 200; i += 1) {
      const { y } = labelPlace(pointOnRoad(layout, i / 200, false), reach, layout);
      for (let lane = 0; lane < layout.lanes; lane += 1) {
        const laneY = layout.startY + lane * 2 * layout.turnRadius;
        // Letters reach about 13 above the baseline and 5 below; the road is 6.5 either side of its middle.
        const isClear = y - 13 > laneY + 6.5 || y + 5 < laneY - 6.5;
        expect(isClear, `point ${i}, lane ${lane}`).toBe(true);
      }
    }
  });
});
