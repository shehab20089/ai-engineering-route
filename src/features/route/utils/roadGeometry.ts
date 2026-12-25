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
  /** Which side of the map a turn is on, or null on a straight lane. */
  turn: "left" | "right" | null;
  /** How far down a turn the point is, from the lane above (0) to the lane below (1). */
  turnDepth: number;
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
      return { x: mirror(x), y, turn: null, turnDepth: 0 };
    }
    distance -= length;
    if (distance <= turnLength(layout)) {
      const angle = distance / r;
      const centerX = goesForward ? startX + laneLength : startX;
      const x = goesForward ? centerX + r * Math.sin(angle) : centerX - r * Math.sin(angle);
      const isOnRight = goesForward !== isRtl;
      const turnDepth = (1 - Math.cos(angle)) / 2;
      return { x: mirror(x), y: y + 2 * r * turnDepth, turn: isOnRight ? "right" : "left", turnDepth };
    }
    distance -= turnLength(layout);
  }
  return { x: mirror(startX), y: startY, turn: null, turnDepth: 0 };
}

export type LabelPlace = { x: number; y: number; anchor: "start" | "middle" | "end" };

/** Where a town's name goes so that it never sits on the road. */
export function labelPlace(point: RoadPoint, reach: number, layout: RoadLayout): LabelPlace {
  const below = point.y + reach + (layout.lanes === WIDE_ROAD.lanes ? 22 : 18);
  const turnHeight = 2 * layout.turnRadius;
  // Beside the town only fits in the middle of a turn, clear of the lanes above and below.
  const clearOfLanes = 24 / turnHeight;
  if (point.turn === null) return { x: point.x, y: below, anchor: "middle" };
  if (point.turnDepth > 1 - clearOfLanes) {
    const laneBelow = point.y + (1 - point.turnDepth) * turnHeight;
    return { x: point.x, y: Math.max(below, laneBelow + 22), anchor: "middle" };
  }
  const inward = point.turn === "right" ? "end" : "start";
  if (point.turnDepth < clearOfLanes) return { x: point.x, y: below, anchor: inward };
  const gap = reach + 9;
  return { x: point.x + (point.turn === "right" ? -gap : gap), y: point.y + 6, anchor: inward };
}
