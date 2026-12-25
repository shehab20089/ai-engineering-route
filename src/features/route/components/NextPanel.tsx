import { useLanguage } from "@/hooks/useLanguage";

import { useProgressStore } from "../stores/useProgressStore";
import type { PlannedStep, WeekItem } from "../utils/plan";
import { MAX_HOURS, MIN_HOURS } from "../validations/backupSchema";

type NextPanelProps = {
  next: PlannedStep | null;
  stageNumber: number;
  week: WeekItem[];
  hoursPerWeek: number;
  arrival: Date;
};

const stepperButton =
  "grid size-11 place-items-center border-2 border-white text-xl leading-none hover:bg-white hover:text-panel disabled:opacity-40 disabled:hover:bg-transparent disabled:hover:text-white";

export function NextPanel({ next, stageNumber, week, hoursPerWeek, arrival }: NextPanelProps) {
  const { t, pick, formatMinutes, formatDate } = useLanguage();
  const markDone = useProgressStore((state) => state.markDone);
  const setHoursPerWeek = useProgressStore((state) => state.setHoursPerWeek);

  if (!next) {
    return (
      <section className="on-panel flex flex-col justify-center gap-4 bg-panel p-6 text-white sm:p-8">
        <h2 className="text-4xl">{t("next.arrivedTitle")}</h2>
        <p className="max-w-prose text-lg">{t("next.arrivedBody")}</p>
      </section>
    );
  }

  const { step, stage } = next;
  const action = {
    course: t("next.openCourse"),
    reading: t("next.openReading"),
    build: t("next.goToBuild"),
  }[step.kind];

  return (
    <section
      aria-labelledby="next-heading"
      className="on-panel flex flex-col gap-6 bg-panel p-6 text-white sm:p-8"
    >
      <div className="flex flex-col gap-3">
        <h2 id="next-heading" className="font-label text-lg text-panel-soft">
          {t("next.heading")}
        </h2>
        <p className="font-display text-3xl leading-tight font-semibold text-balance">{pick(step.title)}</p>
        <p className="text-sm text-panel-soft">
          {t("next.inStage", { number: stageNumber, title: pick(stage.title) })}
          <span className="ms-4 whitespace-nowrap">{formatMinutes(step.minutes)}</span>
        </p>
        <p>{pick(step.why)}</p>
      </div>

      <div className="flex flex-wrap gap-3">
        <a
          href={step.kind === "build" ? `#step-${step.id}` : step.url}
          {...(step.kind === "build" ? {} : { target: "_blank", rel: "noopener noreferrer" })}
          className="inline-flex min-h-11 items-center bg-white px-5 font-semibold text-panel hover:bg-panel-soft"
        >
          {action}
        </a>
        <button
          type="button"
          onClick={() => markDone(step.id)}
          className="min-h-11 border-2 border-white px-5 font-semibold hover:bg-white hover:text-panel"
        >
          {t("next.markDone")}
        </button>
      </div>

      <div className="mt-auto flex flex-col gap-4 border-t-2 border-white/35 pt-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h3 className="font-label text-xl">{t("next.thisWeek")}</h3>
          <div className="flex items-center gap-3">
            <span id="pace-label" className="text-sm">
              {t("pace.label")}
            </span>
            <button
              type="button"
              aria-label={t("pace.less")}
              disabled={hoursPerWeek <= MIN_HOURS}
              onClick={() => setHoursPerWeek(hoursPerWeek - 1)}
              className={stepperButton}
            >
              −
            </button>
            <output
              aria-labelledby="pace-label"
              className="w-7 text-center font-display text-2xl font-semibold"
            >
              {hoursPerWeek}
            </output>
            <button
              type="button"
              aria-label={t("pace.more")}
              disabled={hoursPerWeek >= MAX_HOURS}
              onClick={() => setHoursPerWeek(hoursPerWeek + 1)}
              className={stepperButton}
            >
              +
            </button>
          </div>
        </div>
        <ol className="flex flex-col gap-2">
          {week.map((item) => (
            <li key={item.step.id} className="flex flex-wrap items-baseline justify-between gap-x-4">
              <a href={`#step-${item.step.id}`} className="hover:underline">
                {pick(item.step.title)}
              </a>
              <span className="text-sm text-panel-soft">
                {item.isPartial
                  ? t("next.partOf", {
                      part: formatMinutes(item.minutes),
                      whole: formatMinutes(item.step.minutes),
                    })
                  : formatMinutes(item.minutes)}
              </span>
            </li>
          ))}
        </ol>
        <p className="text-sm text-panel-soft">{t("pace.arrive", { date: formatDate(arrival) })}</p>
      </div>
    </section>
  );
}
