export type Lang = "en" | "ar";
export type LocalizedText = Record<Lang, string>;

export type StepKind = "course" | "reading" | "build";

type StepBase = {
  id: string;
  title: LocalizedText;
  /** Study time in minutes. Part-courses are pro-rated by lesson count; readings and builds are time boxes. */
  minutes: number;
  why: LocalizedText;
};

export type CourseStep = StepBase & {
  kind: "course";
  url: string;
  /** Lesson titles stay in English in both languages: that's how the course shows them. */
  take: string[];
  skip: string[];
  totalLessons: number;
};

export type ReadingStep = StepBase & {
  kind: "reading";
  url: string;
};

export type BuildStep = StepBase & {
  kind: "build";
  doneWhen: LocalizedText[];
};

export type Step = CourseStep | ReadingStep | BuildStep;

export type Stage = {
  id: string;
  /** Short name used on the map. */
  label: LocalizedText;
  title: LocalizedText;
  goal: LocalizedText;
  steps: Step[];
};

/** A course left off the route, which can be put back into its stage. */
export type SkippedCourse = {
  step: CourseStep;
  stageId: string;
  reason: LocalizedText;
};

export type LaterItem = {
  title: LocalizedText;
  note: LocalizedText;
  url: string;
};

export type KindFilter = "all" | StepKind;
