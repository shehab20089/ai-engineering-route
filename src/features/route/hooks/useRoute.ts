import { useMemo, useState } from "react";
import { useShallow } from "zustand/react/shallow";

import { STAGES } from "../data/stages";
import { useProgressStore } from "../stores/useProgressStore";
import { arrivalDate, planSteps, sumMinutes, weekPlan, withRestored } from "../utils/plan";

/** The route as it stands now: what's done, what's next, and when it ends. */
export function useRoute() {
  const { done, restored, hoursPerWeek } = useProgressStore(
    useShallow((state) => ({ done: state.done, restored: state.restored, hoursPerWeek: state.hoursPerWeek })),
  );
  const [today] = useState(() => new Date());

  const stages = useMemo(() => withRestored(STAGES, restored), [restored]);
  const planned = useMemo(() => planSteps(stages), [stages]);

  const remaining = planned.filter(({ step }) => !done[step.id]);
  const remainingSteps = remaining.map(({ step }) => step);
  const remainingMinutes = sumMinutes(remainingSteps);

  return {
    stages,
    planned,
    done,
    hoursPerWeek,
    next: remaining[0] ?? null,
    week: weekPlan(remainingSteps, hoursPerWeek * 60),
    totalMinutes: sumMinutes(planned.map(({ step }) => step)),
    remainingMinutes,
    totalCount: planned.length,
    doneCount: planned.length - remaining.length,
    arrival: arrivalDate(remainingMinutes, hoursPerWeek, today),
  };
}
