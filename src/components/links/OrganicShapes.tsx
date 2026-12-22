// Fundo da página de links: branco com formas orgânicas tracejadas nas cores da Grow Up
// (azul #0063BE, verde #01A630, vermelho #FE3B34, amarelo #FEBF01).

const shapes = [
  {
    // amarelo, canto superior esquerdo
    className: "-left-16 -top-14 w-56 sm:w-72",
    color: "#FEBF01",
    path: "M48 12C86 -6 152 8 170 48C188 88 160 128 118 146C76 164 22 150 8 108C-6 66 10 30 48 12Z",
  },
  {
    // azul, lado direito no alto
    className: "-right-20 top-[18%] w-52 sm:w-64",
    color: "#0063BE",
    path: "M60 10C104 0 158 26 168 72C178 118 140 160 94 166C48 172 6 140 4 94C2 48 20 18 60 10Z",
  },
  {
    // verde, lado esquerdo embaixo
    className: "-left-20 bottom-[14%] w-56 sm:w-72",
    color: "#01A630",
    path: "M30 40C52 4 120 -6 156 26C192 58 180 120 140 148C100 176 36 168 12 128C-12 88 8 76 30 40Z",
  },
  {
    // vermelho, canto inferior direito
    className: "-bottom-16 -right-12 w-48 sm:w-60",
    color: "#FE3B34",
    path: "M70 8C116 4 164 40 166 86C168 132 128 168 82 166C36 164 2 128 6 82C10 36 24 12 70 8Z",
  },
];

export function OrganicShapes() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      {shapes.map((shape) => (
        <svg
          key={shape.color}
          viewBox="-10 -10 200 200"
          className={`absolute ${shape.className}`}
        >
          <path d={shape.path} fill={shape.color} fillOpacity={0.1} />
          <path
            d={shape.path}
            fill="none"
            stroke={shape.color}
            strokeOpacity={0.55}
            strokeWidth={2.5}
            strokeDasharray="7 7"
            strokeLinecap="round"
            transform="translate(10 8) scale(0.9)"
          />
        </svg>
      ))}
    </div>
  );
}
