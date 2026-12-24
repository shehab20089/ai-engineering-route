import { useDocumentLanguage, useLanguage } from "@/hooks/useLanguage";

import { useRoute } from "../hooks/useRoute";
import { NextPanel } from "./NextPanel";
import { PageHeader } from "./PageHeader";
import { RoadMap } from "./RoadMap";
import { RouteList } from "./RouteList";
import { SidePanel } from "./SidePanel";
import { UndoBar } from "./UndoBar";

export function RoutePage() {
  useDocumentLanguage();
  const { t, formatHours } = useLanguage();
  const route = useRoute();
  const stageNumber = route.next
    ? route.stages.findIndex((stage) => stage.id === route.next?.stage.id) + 1
    : 0;

  return (
    <div className="mx-auto flex max-w-7xl flex-col gap-6 px-5 pt-6 pb-20 sm:px-8">
      <PageHeader />
      <main className="flex flex-col gap-16">
        <div className="grid items-stretch gap-x-12 gap-y-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
          <NextPanel
            next={route.next}
            stageNumber={stageNumber}
            week={route.week}
            hoursPerWeek={route.hoursPerWeek}
            arrival={route.arrival}
          />
          <div className="flex flex-col justify-center gap-4">
            <RoadMap
              planned={route.planned}
              done={route.done}
              next={route.next}
              totalMinutes={route.totalMinutes}
              doneCount={route.doneCount}
            />
            <p className="font-label text-xl font-semibold">
              {t("pace.progress", {
                done: route.doneCount,
                total: route.totalCount,
                time: formatHours(route.remainingMinutes),
              })}
            </p>
          </div>
        </div>
        <div className="grid gap-x-16 gap-y-16 lg:grid-cols-[minmax(0,1fr)_20rem]">
          <RouteList stages={route.stages} done={route.done} />
          <SidePanel />
        </div>
      </main>
      <footer className="mt-10 border-t border-rule pt-5 text-sm text-ink-soft">
        <p className="max-w-prose">{t("footer.about")}</p>
      </footer>
      <UndoBar />
    </div>
  );
}
