import { SKIPPED_COURSES } from "../data/leftOff";
import type { Stage, Step } from "../types";

export type DoneMap = Record<string, boolean>;

export type PlannedStep = {
  step: Step;
  stage: Stage;
  /** Minutes of study before this step starts, counted from the beginning of the route. */
  start: number;
};

export type WeekItem = { step: Step; minutes: number; isPartial: boolean };

/** Puts added-back courses at the start of their stage. */
export function withRestored(stages: Stage[], restoredIds: string[]): Stage[] {
  return stages.map((stage) => {
    const restored = SKIPPED_COURSES.filter(
      (course) => course.stageId === stage.id && restoredIds.includes(course.step.id),
    ).map((course) => course.step);
    return restored.length === 0 ? stage : { ...stage, steps: [...restored, ...stage.steps] };
  });
}

export function planSteps(stages: Stage[]): PlannedStep[] {
  let start = 0;
  return stages.flatMap((stage) =>
    stage.steps.map((step) => {
      const planned = { step, stage, start };
      start += step.minutes;
      return planned;
    }),
  );
}

export function sumMinutes(steps: Step[]): number {
  return steps.reduce((sum, step) => sum + step.minutes, 0);
}

/** What fits in one week at the given pace. The last item may be only partly covered. */
export function weekPlan(remaining: Step[], weeklyMinutes: number): WeekItem[] {
  const items: WeekItem[] = [];
  let left = weeklyMinutes;
  for (const step of remaining) {
    if (left <= 0) break;
    const minutes = Math.min(step.minutes, left);
    items.push({ step, minutes, isPartial: minutes < step.minutes });
    left -= minutes;
  }
  return items;
}

export function arrivalDate(remainingMinutes: number, hoursPerWeek: number, from: Date): Date {
  const days = Math.ceil((remainingMinutes / (hoursPerWeek * 60)) * 7);
  const date = new Date(from);
  date.setDate(date.getDate() + days);
  return date;
}

export function isStageDone(stage: Stage, done: DoneMap): boolean {
  return stage.steps.every((step) => done[step.id]);
}

/** Lowercases and strips Arabic diacritics and hamza forms, so search is forgiving in both languages. */
export function normalizeForSearch(text: string): string {
  return text
    .toLowerCase()
    .replace(/[\u064B-\u0652\u0640]/g, "")
    .replace(/[أإآ]/g, "ا")
    .replace(/ى/g, "ي")
    .replace(/ة/g, "ه")
    .trim();
}

export function matchesSearch(step: Step, query: string): boolean {
  const needle = normalizeForSearch(query);
  if (!needle) return true;
  const parts = [step.title.en, step.title.ar, step.why.en, step.why.ar];
  if (step.kind === "course") parts.push(...step.take, ...step.skip);
  if (step.kind === "build") parts.push(...step.doneWhen.flatMap((item) => [item.en, item.ar]));
  return parts.some((part) => normalizeForSearch(part).includes(needle));
}
