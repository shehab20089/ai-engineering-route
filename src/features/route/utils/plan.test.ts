import { describe, expect, it } from "vitest";

import { STAGES } from "../data/stages";
import { arrivalDate, matchesSearch, planSteps, sumMinutes, weekPlan, withRestored } from "./plan";

const steps = planSteps(STAGES).map(({ step }) => step);
const byId = (id: string) => steps.find((step) => step.id === id)!;

describe("planSteps", () => {
  it("places each step after the time of the ones before it", () => {
    const planned = planSteps(STAGES);
    expect(planned[0]?.start).toBe(0);
    expect(planned[2]?.start).toBe(planned[0]!.step.minutes + planned[1]!.step.minutes);
    expect(planned.at(-1)!.start + planned.at(-1)!.step.minutes).toBe(sumMinutes(steps));
  });
});

describe("withRestored", () => {
  it("adds a skipped course to the start of its own stage only", () => {
    const stages = withRestored(STAGES, ["mcp-intro"]);
    expect(stages.find((stage) => stage.id === "mcp")?.steps[0]?.id).toBe("mcp-intro");
    expect(stages.filter((stage) => stage.id !== "mcp")).toEqual(
      STAGES.filter((stage) => stage.id !== "mcp"),
    );
  });

  it("ignores ids it doesn't know", () => {
    expect(withRestored(STAGES, ["nope"])).toEqual(STAGES);
  });
});

describe("weekPlan", () => {
  it("fills the week and marks the last step as partial", () => {
    const week = weekPlan(steps, 240);
    expect(week.reduce((sum, item) => sum + item.minutes, 0)).toBe(240);
    expect(week.at(-1)?.isPartial).toBe(true);
    expect(week.slice(0, -1).every((item) => !item.isPartial)).toBe(true);
  });

  it("is empty when nothing is left", () => {
    expect(weekPlan([], 360)).toEqual([]);
  });
});

describe("arrivalDate", () => {
  it("counts whole days at the given pace", () => {
    const from = new Date(2026, 11, 24);
    expect(arrivalDate(12 * 60, 6, from)).toEqual(new Date(2027, 0, 7));
    expect(arrivalDate(0, 6, from)).toEqual(from);
  });
});

describe("matchesSearch", () => {
  it("finds lesson titles, not only step titles", () => {
    expect(matchesSearch(byId("cc-in-action"), "headless")).toBe(true);
    expect(matchesSearch(byId("ts-sdk"), "headless")).toBe(false);
  });

  it("forgives Arabic spelling differences", () => {
    expect(matchesSearch(byId("build-library"), "العباسى")).toBe(true);
    expect(matchesSearch(byId("build-library"), "الاسترجاع")).toBe(false);
  });
});
