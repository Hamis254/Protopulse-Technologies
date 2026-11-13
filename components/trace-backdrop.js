// Decorative PCB traces and pads for the hero.
export function TraceBackdrop() {
  const traces = [
    "M0 120 H260 L320 180 H620 L680 120 H980 L1040 180 H1200",
    "M0 300 H180 L240 360 H460 L520 300 H840 L900 360 H1200",
    "M0 480 H340 L400 420 H700 L760 480 H1100 L1160 420 H1200",
    "M620 180 V300",
    "M840 300 V480",
    "M400 420 V360",
  ];
  const pads = [[260,120],[680,120],[980,120],[240,360],[520,300],[900,360],[400,420],[760,480],[1100,480]];
  return (
    <svg className="absolute inset-0 h-full w-full opacity-50 sm:opacity-100" viewBox="0 0 1200 600" preserveAspectRatio="xMaxYMid slice" aria-hidden="true">
      <g fill="none" stroke="hsl(158 40% 30%)" strokeWidth="3" strokeLinejoin="round" strokeLinecap="round" opacity="0.7">
        {traces.map((d) => <path key={d} d={d} />)}
      </g>
      {pads.map(([x, y]) => (
        <g key={`${x}-${y}`}>
          <circle cx={x} cy={y} r="10" fill="hsl(42 63% 48%)" opacity="0.85" />
          <circle cx={x} cy={y} r="3.5" fill="hsl(163 62% 14%)" />
        </g>
      ))}
    </svg>
  );
}
