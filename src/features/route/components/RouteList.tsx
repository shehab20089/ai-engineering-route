import { SearchIcon } from "@/components/icons";
import { useLanguage } from "@/hooks/useLanguage";

import { SKIPPED_COURSES } from "../data/leftOff";
import { useRouteFilters } from "../hooks/useRouteFilters";
import { useProgressStore } from "../stores/useProgressStore";
import type { KindFilter, Stage } from "../types";
import { isStageDone, sumMinutes, type DoneMap } from "../utils/plan";
import { StepRow } from "./StepRow";

const KINDS: KindFilter[] = ["all", "course", "reading", "build"];

export function RouteList({ stages, done }: { stages: Stage[]; done: DoneMap }) {
  const { t, pick, formatMinutes } = useLanguage();
  const restored = useProgressStore((state) => state.restored);
  const { kind, setKind, search, setSearch, hideDone, setHideDone, visibleStages, showAll } = useRouteFilters(
    stages,
    done,
  );
  const lastStepId = visibleStages.at(-1)?.steps.at(-1)?.id;

  return (
    <section aria-labelledby="route-heading" className="flex flex-col gap-6">
      <h2 id="route-heading" className="text-3xl">
        {t("list.heading")}
      </h2>

      <div className="flex flex-col gap-3">
        <label className="flex min-h-12 items-center gap-3 border-2 border-ink px-4 focus-within:outline-3 focus-within:outline-offset-2 focus-within:outline-cobalt">
          <SearchIcon />
          <span className="sr-only">{t("list.search")}</span>
          <input
            type="search"
            value={search}
            placeholder={t("list.search")}
            onChange={(event) => setSearch(event.target.value)}
            className="w-full bg-transparent py-2 placeholder:text-ink-soft focus-visible:outline-none"
          />
        </label>
        <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
          <div className="flex flex-wrap gap-1">
            {KINDS.map((option) => (
              <button
                key={option}
                type="button"
                aria-pressed={kind === option}
                onClick={() => setKind(option)}
                className={`min-h-11 px-4 font-medium ${
                  kind === option ? "bg-ink text-glaze" : "text-ink hover:bg-tint"
                }`}
              >
                {t(`list.${option}`)}
              </button>
            ))}
          </div>
          <label className="flex min-h-11 items-center gap-2.5">
            <input
              type="checkbox"
              checked={hideDone}
              onChange={(event) => setHideDone(event.target.checked)}
              className="size-5 accent-copper"
            />
            {t("list.hideDone")}
          </label>
        </div>
      </div>

      {visibleStages.length === 0 ? (
        <div className="flex flex-wrap items-center gap-x-6 gap-y-2 border-y border-rule py-6">
          <p>{t("list.empty")}</p>
          <button
            type="button"
            onClick={showAll}
            className="min-h-11 font-semibold text-cobalt underline underline-offset-4"
          >
            {t("list.showAll")}
          </button>
        </div>
      ) : (
        <div>
          {visibleStages.map(({ stage, number, steps }, index) => {
            const stageDone = isStageDone(stage, done);
            const doneCount = stage.steps.filter((step) => done[step.id]).length;
            return (
              <section key={stage.id} id={`stage-${stage.id}`} aria-labelledby={`stage-${stage.id}-title`}>
                <div className="grid grid-cols-[2.75rem_1fr] gap-x-3 sm:gap-x-5">
                  <div
                    className="road"
                    data-done={Boolean(stage.steps[0] && done[stage.steps[0].id])}
                    data-edge={index === 0 ? "start" : undefined}
                  >
                    <span
                      aria-hidden="true"
                      className={`relative mt-8 grid size-11 place-items-center self-start font-display text-2xl font-bold ${
                        stageDone ? "bg-copper text-on-copper" : "bg-cobalt text-glaze"
                      }`}
                    >
                      {number}
                    </span>
                  </div>
                  <div className="flex flex-col gap-1.5 pt-8 pb-5">
                    <h3 id={`stage-${stage.id}-title`} className="text-4xl leading-11">
                      {pick(stage.title)}
                    </h3>
                    <p className="max-w-prose text-lg">{pick(stage.goal)}</p>
                    <p className={stageDone ? "text-sm font-semibold text-copper" : "text-sm text-ink-soft"}>
                      {stageDone
                        ? t("list.stageDone")
                        : t("list.stageProgress", {
                            done: doneCount,
                            total: stage.steps.length,
                            time: formatMinutes(sumMinutes(stage.steps)),
                          })}
                    </p>
                  </div>
                </div>
                <ol>
                  {steps.map((step) => (
                    <StepRow
                      key={step.id}
                      step={step}
                      isLastOnRoute={step.id === lastStepId}
                      isRestored={
                        restored.includes(step.id) &&
                        SKIPPED_COURSES.some((course) => course.step.id === step.id)
                      }
                    />
                  ))}
                </ol>
              </section>
            );
          })}
        </div>
      )}
    </section>
  );
}
