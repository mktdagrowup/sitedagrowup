// Fundo da página de links: branco com as formas orgânicas da identidade da Grow Up
// (forma de "lóbulos" com um contorno tracejado por fora), nas cores da escola:
// azul #0063BE, verde #01A630, vermelho #FE3B34, amarelo #FEBF01.

type Point = [number, number];

/** Gera o contorno de uma forma com `lobes` pontas arredondadas, como nas artes da escola. */
function blobPoints(lobes: number, depth: number, phase: number, radius: number, offset = 0): Point[] {
  const steps = 72;
  const points: Point[] = [];
  for (let i = 0; i < steps; i++) {
    const t = (2 * Math.PI * i) / steps;
    const r =
      radius * (1 + depth * Math.cos(lobes * t + phase) + 0.1 * Math.cos((lobes + 1) * t + phase * 2)) +
      offset;
    points.push([100 + r * Math.cos(t), 100 + r * Math.sin(t)]);
  }
  return points;
}

/** Curva suave (Catmull-Rom → Bézier) passando pelos pontos. */
function smoothPath(points: Point[]): string {
  const n = points.length;
  const f = (v: number) => v.toFixed(1);
  let d = `M${f(points[0][0])} ${f(points[0][1])}`;
  for (let i = 0; i < n; i++) {
    const p0 = points[(i - 1 + n) % n];
    const p1 = points[i];
    const p2 = points[(i + 1) % n];
    const p3 = points[(i + 2) % n];
    const c1: Point = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6];
    const c2: Point = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6];
    d += `C${f(c1[0])} ${f(c1[1])} ${f(c2[0])} ${f(c2[1])} ${f(p2[0])} ${f(p2[1])}`;
  }
  return `${d}Z`;
}

const shapes = [
  { color: "#FEBF01", lobes: 3, depth: 0.42, phase: 0.3, className: "-left-24 -top-24 w-72 sm:w-96 -rotate-12" },
  { color: "#0063BE", lobes: 4, depth: 0.36, phase: 0.6, className: "-right-28 top-[20%] w-72 sm:w-96 rotate-6" },
  { color: "#01A630", lobes: 3, depth: 0.42, phase: 1.4, className: "-left-28 bottom-[12%] w-72 sm:w-96 rotate-12" },
  { color: "#FE3B34", lobes: 4, depth: 0.34, phase: 0.2, className: "-bottom-24 -right-24 w-64 sm:w-80 -rotate-6" },
].map((s) => ({
  ...s,
  fill: smoothPath(blobPoints(s.lobes, s.depth, s.phase, 50)),
  outline: smoothPath(blobPoints(s.lobes, s.depth, s.phase, 50, 11)),
}));

export function OrganicShapes() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      {shapes.map((shape) => (
        <svg key={shape.color} viewBox="0 0 200 200" className={`absolute ${shape.className}`}>
          <path d={shape.fill} fill={shape.color} fillOpacity={0.14} />
          <path
            d={shape.outline}
            fill="none"
            stroke={shape.color}
            strokeOpacity={0.6}
            strokeWidth={1.6}
            strokeDasharray="5 4"
            strokeLinecap="round"
          />
        </svg>
      ))}
    </div>
  );
}
