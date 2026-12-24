type RoundCityProps = { x: number; y: number; radius: number; isDone: boolean };

/** Baghdad as it was founded: two round walls, a ring of housing, four gates and the palace in the middle. */
export function RoundCity({ x, y, radius, isDone }: RoundCityProps) {
  const line = isDone ? "stroke-copper" : "stroke-cobalt";
  const fill = isDone ? "fill-copper" : "fill-cobalt";
  const gate = radius * 0.2;
  return (
    <g transform={`translate(${x} ${y})`} aria-hidden="true">
      <circle r={radius - 3} className={`fill-glaze ${line}`} strokeWidth="6" />
      <circle r={radius * 0.8} fill="none" className={line} strokeWidth="2.5" />
      <circle
        r={radius * 0.64}
        fill="none"
        className={line}
        strokeWidth={radius * 0.17}
        pathLength={48}
        strokeDasharray="0.62 0.38"
      />
      <circle r={radius * 0.5} fill="none" className={line} strokeWidth="2.5" />
      {[0, 90, 180, 270].map((angle) => (
        <g key={angle} transform={`rotate(${angle})`}>
          <rect
            x={radius * 0.46}
            y={-gate / 2 - 3}
            width={radius * 0.54 + 2}
            height={gate + 6}
            className="fill-glaze"
          />
          <path
            d={`M${radius * 0.47} ${-gate / 2 - 1.5} H${radius} M${radius * 0.47} ${gate / 2 + 1.5} H${radius}`}
            className={line}
            strokeWidth="3"
          />
        </g>
      ))}
      <rect
        x={-radius * 0.17}
        y={-radius * 0.17}
        width={radius * 0.34}
        height={radius * 0.34}
        className={fill}
      />
      <circle r={radius * 0.1} className="fill-glaze" />
    </g>
  );
}
