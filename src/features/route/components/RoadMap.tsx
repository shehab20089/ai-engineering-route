import { useLanguage } from "@/hooks/useLanguage";
import { useMediaQuery } from "@/hooks/useMediaQuery";

import { sumMinutes, type PlannedStep } from "../utils/plan";
import { COMPACT_ROAD, pointOnRoad, roadLength, roadPath, WIDE_ROAD } from "../utils/roadGeometry";
import { RoundCity } from "./RoundCity";

type RoadMapProps = {
  planned: PlannedStep[];
  done: Record<string, boolean>;
  next: PlannedStep | null;
  totalMinutes: number;
  doneCount: number;
};

/**
 * The route drawn the way tenth-century geographers drew theirs: circles for towns, plain lines for roads.
 * Distance along the road is study time.
 */
export function RoadMap({ planned, done, next, totalMinutes, doneCount }: RoadMapProps) {
  const { t, isRtl, pick } = useLanguage();
  const isWide = useMediaQuery("(min-width: 640px)");
  const layout = isWide ? WIDE_ROAD : COMPACT_ROAD;
  const path = roadPath(layout, isRtl);
  const at = (minutes: number) => pointOnRoad(layout, minutes / totalMinutes, isRtl);

  const townRadius = isWide ? 17 : 14;
  const stageIds = [...new Set(planned.map(({ stage }) => stage.id))];
  const lastId = planned.at(-1)?.step.id;
  const end = at(totalMinutes);
  const city = { x: end.x + (isRtl ? -1 : 1) * layout.cityRadius, y: end.y };

  // A short first step would sit under the town before it, so dots keep a little clear road.
  const clearance = ((townRadius + 9) / roadLength(layout)) * totalMinutes;
  const dotAt = ({ step, stage, start }: PlannedStep) => {
    const stageStart = start - sumMinutes(stage.steps.slice(0, stage.steps.indexOf(step)));
    const end = start + step.minutes;
    return at(stageStart > 0 ? Math.max(end, stageStart + clearance) : end);
  };

  const pin = next ? at(next.start) : null;
  const pinIsOnTown = next ? next.start > 0 && next.stage.steps[0]?.id === next.step.id : false;
  const pinLift = pinIsOnTown ? townRadius + 2 : 7;

  return (
    <figure className="flex flex-col gap-3">
      <svg
        viewBox={`0 0 ${layout.width} ${layout.height}`}
        role="group"
        aria-label={t("map.label", { done: doneCount, total: planned.length })}
        className="h-auto w-full overflow-visible"
      >
        <path d={path} fill="none" className="stroke-cobalt" strokeWidth="13" />
        <path d={path} fill="none" className="stroke-glaze" strokeWidth="7" />
        {planned.map(({ step, start }) =>
          done[step.id] ? (
            <path
              key={step.id}
              d={path}
              pathLength={totalMinutes}
              strokeDasharray={`0 ${start} ${step.minutes} ${totalMinutes}`}
              fill="none"
              className="stroke-copper"
              strokeWidth="7"
            />
          ) : null,
        )}

        {planned.map((plannedStep) => {
          const { step } = plannedStep;
          if (step.kind === "build") return null;
          const point = dotAt(plannedStep);
          return (
            <circle
              key={step.id}
              cx={point.x}
              cy={point.y}
              r={isWide ? 5.5 : 4.5}
              strokeWidth="3"
              className={done[step.id] ? "fill-copper stroke-copper" : "fill-glaze stroke-cobalt"}
            />
          );
        })}

        <RoundCity {...city} radius={layout.cityRadius} isDone={Boolean(lastId && done[lastId])} />

        {planned.map(({ step, stage, start }) => {
          if (step.kind !== "build") return null;
          const number = stageIds.indexOf(stage.id) + 1;
          const isCity = step.id === lastId;
          const point = isCity ? { ...city, turn: null } : at(start + step.minutes);
          const reach = isCity ? layout.cityRadius : townRadius;
          const label =
            point.turn === "right"
              ? { x: point.x - reach - 9, y: point.y + 6, anchor: "end" as const }
              : point.turn === "left"
                ? { x: point.x + reach + 9, y: point.y + 6, anchor: "start" as const }
                : { x: point.x, y: point.y + reach + (isWide ? 22 : 18), anchor: "middle" as const };
          return (
            <a
              key={step.id}
              href={`#stage-${stage.id}`}
              aria-label={t("map.goToStage", { number, title: pick(stage.title) })}
              className="group"
            >
              <circle cx={point.x} cy={point.y} r={Math.max(reach, 24)} fill="transparent" />
              {isCity ? null : (
                <>
                  <circle
                    cx={point.x}
                    cy={point.y}
                    r={townRadius}
                    strokeWidth="4"
                    className={
                      done[step.id]
                        ? "fill-copper stroke-copper"
                        : "fill-glaze stroke-cobalt group-hover:fill-tint"
                    }
                  />
                  <text
                    x={point.x}
                    y={point.y + 6}
                    textAnchor="middle"
                    className={`font-display text-[17px] font-bold ${done[step.id] ? "fill-on-copper" : "fill-cobalt"}`}
                  >
                    {number}
                  </text>
                </>
              )}
              <text
                x={label.x}
                y={label.y}
                textAnchor={label.anchor}
                direction="ltr"
                className="fill-ink font-label text-[18px] font-semibold group-hover:underline max-sm:text-[16px]"
              >
                {pick(stage.label)}
              </text>
            </a>
          );
        })}

        {pin ? (
          <g transform={`translate(${pin.x} ${pin.y - pinLift})`}>
            <title>{t("map.you")}</title>
            <path
              d="M0 0 C-3 -9 -11 -13 -11 -21 A11 11 0 1 1 11 -21 C11 -13 3 -9 0 0 Z"
              className="fill-pin stroke-glaze"
              strokeWidth="2"
            />
            <circle cy="-21" r="4" className="fill-glaze" />
          </g>
        ) : null}
      </svg>
      <figcaption className="text-sm text-ink-soft">{t("map.caption")}</figcaption>
    </figure>
  );
}
