import { useState } from "react";

import type { KindFilter, Stage, Step } from "../types";
import { matchesSearch, type DoneMap } from "../utils/plan";

export function useRouteFilters(stages: Stage[], done: DoneMap) {
  const [kind, setKind] = useState<KindFilter>("all");
  const [search, setSearch] = useState("");
  const [hideDone, setHideDone] = useState(false);

  const isVisible = (step: Step) =>
    (kind === "all" || step.kind === kind) && (!hideDone || !done[step.id]) && matchesSearch(step, search);

  const visibleStages = stages
    .map((stage, index) => ({ stage, number: index + 1, steps: stage.steps.filter(isVisible) }))
    .filter(({ steps }) => steps.length > 0);

  const showAll = () => {
    setKind("all");
    setSearch("");
    setHideDone(false);
  };

  return { kind, setKind, search, setSearch, hideDone, setHideDone, visibleStages, showAll };
}
