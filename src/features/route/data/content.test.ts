import { describe, expect, it } from "vitest";

import ar from "@/localization/ar.json";
import en from "@/localization/en.json";

import { LATER, SKIPPED_COURSES } from "./leftOff";
import { STAGES } from "./stages";

const steps = STAGES.flatMap((stage) => stage.steps);
const allSteps = [...steps, ...SKIPPED_COURSES.map(({ step }) => step)];

const keysOf = (value: object, prefix = ""): string[] =>
  Object.entries(value).flatMap(([key, child]) =>
    typeof child === "object" ? keysOf(child, `${prefix}${key}.`) : [`${prefix}${key}`],
  );
const placeholders = (text: string) => (text.match(/{{\w+}}/g) ?? []).sort();
const read = (source: object, key: string) =>
  key.split(".").reduce<unknown>((value, part) => (value as Record<string, unknown>)[part], source) as string;

describe("route content", () => {
  it("uses each id once", () => {
    const ids = allSteps.map((step) => step.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it("ends every stage with a build", () => {
    for (const stage of STAGES) {
      expect(stage.steps.at(-1)?.kind).toBe("build");
      expect(stage.steps.filter((step) => step.kind === "build")).toHaveLength(1);
    }
  });

  it("never lists more lessons than a course has, or the same lesson twice", () => {
    for (const step of allSteps) {
      if (step.kind !== "course") continue;
      const lessons = [...step.take, ...step.skip];
      expect(lessons.length, step.id).toBeLessThanOrEqual(step.totalLessons);
      expect(new Set(lessons).size, step.id).toBe(lessons.length);
    }
  });

  it("only links to https pages", () => {
    const urls = [
      ...allSteps.flatMap((step) => (step.kind === "build" ? [] : [step.url])),
      ...LATER.map((item) => item.url),
    ];
    for (const url of urls) expect(url).toMatch(/^https:\/\//);
  });
});

describe("translations", () => {
  it("has the same keys and placeholders in both languages", () => {
    expect(keysOf(ar).sort()).toEqual(keysOf(en).sort());
    for (const key of keysOf(en)) {
      expect(placeholders(read(ar, key)), key).toEqual(placeholders(read(en, key)));
    }
  });
});

describe("left-off courses", () => {
  it("are never on the route by default", () => {
    const onRoute = new Set(steps.map((step) => step.id));
    for (const { step } of SKIPPED_COURSES) expect(onRoute.has(step.id), step.id).toBe(false);
  });
});
