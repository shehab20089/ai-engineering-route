import { useState } from "react";

import { CheckIcon } from "@/components/icons";
import { useLanguage } from "@/hooks/useLanguage";

import { useProgressStore } from "../stores/useProgressStore";
import type { BuildStep, CourseStep, Step } from "../types";
import { StepNotes } from "./StepNotes";

type StepRowProps = {
  step: Step;
  isLastOnRoute: boolean;
  isRestored: boolean;
};

export function StepRow({ step, isLastOnRoute, isRestored }: StepRowProps) {
  const { t, pick, formatMinutes } = useLanguage();
  const isDone = useProgressStore((state) => Boolean(state.done[step.id]));
  const hasNotes = useProgressStore((state) => Boolean(state.notes[step.id] || state.links[step.id]));
  const toggleDone = useProgressStore((state) => state.toggleDone);
  const leaveOff = useProgressStore((state) => state.leaveOff);
  const [isNoteOpen, setIsNoteOpen] = useState(hasNotes);
  const [isReopened, setIsReopened] = useState(false);
  // Finished steps shrink to one line, so what's left stays easy to find.
  const isFolded = isDone && !isReopened;

  const title = pick(step.title);
  const isBuild = step.kind === "build";
  const kindLabel = {
    course: t("step.kindCourse"),
    reading: t("step.kindReading"),
    build: t("step.kindBuild"),
  }[step.kind];

  return (
    <li id={`step-${step.id}`} className="grid scroll-mt-6 grid-cols-[2.75rem_1fr] gap-x-3 sm:gap-x-5">
      <div className="road" data-done={isDone} data-edge={isLastOnRoute ? "end" : undefined}>
        <button
          type="button"
          aria-pressed={isDone}
          aria-label={t(isDone ? "step.untick" : "step.tick", { title })}
          onClick={() => {
            setIsReopened(false);
            toggleDone(step.id);
          }}
          className={`group relative grid size-11 place-items-center self-start rounded-full ${isBuild ? "mt-5" : "mt-1.5"}`}
        >
          <span
            className={`grid place-items-center rounded-full border-4 ${isBuild ? "size-10" : "size-7"} ${
              isDone
                ? "border-copper bg-copper text-on-copper"
                : "border-cobalt bg-glaze text-cobalt group-hover:bg-tint"
            }`}
          >
            {isDone ? <CheckIcon size={isBuild ? 20 : 14} /> : null}
          </span>
        </button>
      </div>

      <div className={isBuild ? "py-4" : "border-b border-rule py-4"}>
        <div className={isBuild ? "flex flex-col gap-3 bg-tint p-5" : "flex flex-col gap-1.5"}>
          <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
            <h4
              className={`${isBuild ? "text-2xl" : "font-body text-lg font-medium"} ${isDone ? "text-ink-soft" : ""}`}
            >
              {title}
            </h4>
            <p className="shrink-0 text-sm text-ink-soft">
              {kindLabel}
              <span className="ms-3">{formatMinutes(step.minutes)}</span>
            </p>
          </div>
          {isFolded ? (
            <button
              type="button"
              aria-label={`${t("step.details")}: ${title}`}
              onClick={() => setIsReopened(true)}
              className="min-h-11 w-fit text-ink-soft underline-offset-4 hover:text-ink hover:underline"
            >
              {t("step.details")}
            </button>
          ) : (
            <>
              <p className="max-w-prose">{pick(step.why)}</p>

              {step.kind === "build" ? <DoneWhen step={step} /> : null}
              {step.kind === "course" ? <Lessons step={step} /> : null}

              <div className="flex flex-wrap items-center gap-x-6">
                {step.kind === "build" ? null : (
                  <a
                    href={step.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${t(step.kind === "course" ? "step.openCourse" : "step.openReading")}: ${title}`}
                    className="inline-flex min-h-11 items-center font-semibold text-cobalt underline decoration-2 underline-offset-4 hover:decoration-4"
                  >
                    {t(step.kind === "course" ? "step.openCourse" : "step.openReading")}
                  </a>
                )}
                {isNoteOpen ? null : (
                  <button
                    type="button"
                    onClick={() => setIsNoteOpen(true)}
                    className="min-h-11 text-ink-soft underline-offset-4 hover:text-ink hover:underline"
                  >
                    {t("step.addNote")}
                  </button>
                )}
                {isRestored ? (
                  <button
                    type="button"
                    onClick={() => leaveOff(step.id)}
                    className="min-h-11 text-ink-soft underline-offset-4 hover:text-ink hover:underline"
                  >
                    {t("step.leaveOff")}
                  </button>
                ) : null}
              </div>

              {isNoteOpen ? <StepNotes stepId={step.id} hasLink={isBuild} /> : null}
            </>
          )}
        </div>
      </div>
    </li>
  );
}

function Lessons({ step }: { step: CourseStep }) {
  const { t } = useLanguage();
  if (step.take.length === 0) {
    return <p className="text-sm text-ink-soft">{t("step.allLessons", { total: step.totalLessons })}</p>;
  }
  const summary =
    step.take.length === step.totalLessons
      ? t("step.allLessons", { total: step.totalLessons })
      : t("step.someLessons", { taken: step.take.length, total: step.totalLessons });

  return (
    <details className="group">
      <summary className="w-fit py-2 text-sm font-medium underline-offset-4 marker:text-cobalt hover:underline">
        {summary}
      </summary>
      <div className="grid gap-x-10 gap-y-4 pt-1 pb-3 text-sm sm:grid-cols-2">
        <LessonList heading={t("step.take")} lessons={step.take} />
        {step.skip.length > 0 ? <LessonList heading={t("step.skip")} lessons={step.skip} isMuted /> : null}
      </div>
    </details>
  );
}

function LessonList({
  heading,
  lessons,
  isMuted,
}: {
  heading: string;
  lessons: string[];
  isMuted?: boolean;
}) {
  return (
    <div className={isMuted ? "text-ink-soft" : undefined}>
      <p className="mb-1.5 font-semibold">{heading}</p>
      <ul className="flex flex-col gap-1.5">
        {lessons.map((lesson) => (
          <li key={lesson} dir="ltr" className="rtl:text-right">
            {lesson}
          </li>
        ))}
      </ul>
    </div>
  );
}

function DoneWhen({ step }: { step: BuildStep }) {
  const { t, pick } = useLanguage();
  const criteria = useProgressStore((state) => state.criteria);
  const toggleCriterion = useProgressStore((state) => state.toggleCriterion);

  return (
    <fieldset>
      <legend className="mb-1 font-semibold">{t("step.doneWhen")}</legend>
      {step.doneWhen.map((criterion, index) => {
        const key = `${step.id}:${index}`;
        return (
          <label key={key} className="flex min-h-11 items-center gap-3 py-1">
            <input
              type="checkbox"
              checked={Boolean(criteria[key])}
              onChange={() => toggleCriterion(key)}
              className="size-5 shrink-0 accent-copper"
            />
            <span>{pick(criterion)}</span>
          </label>
        );
      })}
    </fieldset>
  );
}
