export type RoadLayout = {
  width: number;
  height: number;
  lanes: number;
  laneLength: number;
  lastLaneLength: number;
  turnRadius: number;
  startX: number;
  startY: number;
  cityRadius: number;
};

export type RoadPoint = {
  x: number;
  y: number;
  /** Which side of the map a turn is on, or null on a straight lane. */ turn: "left" | "right" | null;
};

export const WIDE_ROAD: RoadLayout = {
  width: 760,
  height: 440,
  lanes: 3,
  laneLength: 560,
  lastLaneLength: 500,
  turnRadius: 68,
  startX: 96,
  startY: 56,
  cityRadius: 68,
};

export const COMPACT_ROAD: RoadLayout = {
  width: 340,
  height: 430,
  lanes: 5,
  laneLength: 228,
  lastLaneLength: 182,
  turnRadius: 40,
  startX: 56,
  startY: 34,
  cityRadius: 46,
};

const turnLength = (layout: RoadLayout) => Math.PI * layout.turnRadius;

const laneLengthAt = (layout: RoadLayout, lane: number) =>
  lane === layout.lanes - 1 ? layout.lastLaneLength : layout.laneLength;

export function roadLength(layout: RoadLayout): number {
  return (layout.lanes - 1) * (layout.laneLength + turnLength(layout)) + layout.lastLaneLength;
}

/** The road as one SVG path: straight lanes joined by half circles. Mirrored for right-to-left reading. */
export function roadPath(layout: RoadLayout, isRtl: boolean): string {
  const { startX, startY, laneLength, turnRadius: r } = layout;
  const mirror = (x: number) => (isRtl ? layout.width - x : x);
  let d = `M ${mirror(startX)} ${startY}`;
  for (let lane = 0; lane < layout.lanes; lane += 1) {
    const goesForward = lane % 2 === 0;
    const y = startY + lane * 2 * r;
    const length = laneLengthAt(layout, lane);
    const endX = goesForward ? startX + length : startX + laneLength - length;
    d += ` H ${mirror(endX)}`;
    if (lane < layout.lanes - 1) {
      const sweep = goesForward !== isRtl ? 1 : 0;
      d += ` A ${r} ${r} 0 0 ${sweep} ${mirror(endX)} ${y + 2 * r}`;
    }
  }
  return d;
}

/** The point a given fraction (0 to 1) along the road. */
export function pointOnRoad(layout: RoadLayout, fraction: number, isRtl: boolean): RoadPoint {
  const { startX, startY, laneLength, turnRadius: r } = layout;
  const mirror = (x: number) => (isRtl ? layout.width - x : x);
  let distance = Math.min(Math.max(fraction, 0), 1) * roadLength(layout);

  for (let lane = 0; lane < layout.lanes; lane += 1) {
    const goesForward = lane % 2 === 0;
    const y = startY + lane * 2 * r;
    const length = laneLengthAt(layout, lane);
    const isLast = lane === layout.lanes - 1;
    if (distance <= length || isLast) {
      const x = goesForward ? startX + distance : startX + laneLength - distance;
      return { x: mirror(x), y, turn: null };
    }
    distance -= length;
    if (distance <= turnLength(layout)) {
      const angle = distance / r;
      const centerX = goesForward ? startX + laneLength : startX;
      const x = goesForward ? centerX + r * Math.sin(angle) : centerX - r * Math.sin(angle);
      const isOnRight = goesForward !== isRtl;
      return { x: mirror(x), y: y + r - r * Math.cos(angle), turn: isOnRight ? "right" : "left" };
    }
    distance -= turnLength(layout);
  }
  return { x: mirror(startX), y: startY, turn: null };
}
