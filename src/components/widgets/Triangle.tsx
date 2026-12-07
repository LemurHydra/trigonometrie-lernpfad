import { useState } from 'react';
import {
  fmt,
  perimeter,
  RAD,
  solveSAS,
  solveSSA,
  solveSSS,
  solveWSW,
  type Triangle,
} from '../../lib/math';
import { EmptyFigure, Lab, Slider, Stat } from '../ui';

type Pt = [number, number];

const COLORS = ['var(--accent)', 'var(--gold)'];

function corners(t: Triangle): [Pt, Pt, Pt] {
  return [
    [0, 0],
    [t.c, 0],
    [t.b * Math.cos(t.A * RAD), t.b * Math.sin(t.A * RAD)],
  ];
}

/** Beschriftung in der Reihenfolge der Kanten A–B, B–C, C–A. */
function edgeLabels(t: Triangle): string[] {
  return [`c = ${fmt(t.c, 2)}`, `a = ${fmt(t.a, 2)}`, `b = ${fmt(t.b, 2)}`];
}

/** Zeichnet ein oder zwei Dreiecke maßstabsgetreu in dieselbe Figur. */
export function TriangleSvg({
  triangles,
  width = 340,
  height = 300,
  labels = true,
}: {
  triangles: Triangle[];
  width?: number;
  height?: number;
  labels?: boolean;
}) {
  if (triangles.length === 0) return null;

  const shapes = triangles.map((triangle) => ({
    triangle,
    points: corners(triangle),
  }));

  const xs = shapes.flatMap((shape) => shape.points.map((point) => point[0]));
  const ys = shapes.flatMap((shape) => shape.points.map((point) => point[1]));
  const minX = Math.min(...xs);
  const maxX = Math.max(...xs);
  const minY = Math.min(...ys);
  const maxY = Math.max(...ys);
  const spanX = Math.max(maxX - minX, 0.001);
  const spanY = Math.max(maxY - minY, 0.001);
  const pad = 44;
  const scale = Math.min((width - 2 * pad) / spanX, (height - 2 * pad) / spanY);
  const offsetX = (width - spanX * scale) / 2 - minX * scale;
  const offsetY = (height - spanY * scale) / 2 + maxY * scale;

  const project = ([x, y]: Pt): Pt => [offsetX + x * scale, offsetY - y * scale];

  return (
    <svg viewBox={`0 0 ${width} ${height}`} role="img" aria-label="Dreieck mit Beschriftung">
      {shapes.map((shape, index) => {
        const projected = shape.points.map(project);
        const centroid: Pt = [
          (projected[0][0] + projected[1][0] + projected[2][0]) / 3,
          (projected[0][1] + projected[1][1] + projected[2][1]) / 3,
        ];
        const sides = edgeLabels(shape.triangle);
        const letters = ['A', 'B', 'C'];
        const angles = [shape.triangle.A, shape.triangle.B, shape.triangle.C];

        return (
          <g key={index}>
            <polygon
              points={projected.map((point) => point.join(',')).join(' ')}
              fill={index === 0 ? 'rgba(15, 118, 110, 0.10)' : 'none'}
              stroke={COLORS[index % COLORS.length]}
              strokeWidth={2}
              strokeDasharray={index > 0 ? '6 5' : undefined}
              strokeLinejoin="round"
            />

            {projected.map((point, vertex) => {
              const outward: Pt = [point[0] - centroid[0], point[1] - centroid[1]];
              const norm = Math.hypot(outward[0], outward[1]) || 1;
              const vertexPos: Pt = [
                point[0] + (outward[0] / norm) * 17,
                point[1] + (outward[1] / norm) * 17,
              ];
              const anglePos: Pt = [
                point[0] - (outward[0] / norm) * 24,
                point[1] - (outward[1] / norm) * 24,
              ];

              return (
                <g key={vertex}>
                  <circle cx={point[0]} cy={point[1]} r={2.8} fill={COLORS[index % COLORS.length]} />
                  {labels && index === 0 && (
                    <>
                      <text
                        x={vertexPos[0]}
                        y={vertexPos[1] + 4}
                        textAnchor="middle"
                        className="svg-label svg-label--strong"
                      >
                        {letters[vertex]}
                      </text>
                      <text
                        x={anglePos[0]}
                        y={anglePos[1] + 3}
                        textAnchor="middle"
                        className="svg-label"
                      >
                        {fmt(angles[vertex], 1)}°
                      </text>
                    </>
                  )}
                </g>
              );
            })}

            {labels &&
              index === 0 &&
              ([0, 1, 2] as const).map((edge) => {
                const start = projected[edge];
                const end = projected[(edge + 1) % 3];
                const mid: Pt = [(start[0] + end[0]) / 2, (start[1] + end[1]) / 2];
                const outward: Pt = [mid[0] - centroid[0], mid[1] - centroid[1]];
                const norm = Math.hypot(outward[0], outward[1]) || 1;
                const pos: Pt = [
                  mid[0] + (outward[0] / norm) * 14,
                  mid[1] + (outward[1] / norm) * 14,
                ];

                return (
                  <text
                    key={edge}
                    x={pos[0]}
                    y={pos[1] + 4}
                    textAnchor="middle"
                    className="svg-label svg-label--accent"
                  >
                    {sides[edge]}
                  </text>
                );
              })}
          </g>
        );
      })}
    </svg>
  );
}

/* ---------------------------- Dreiecksrechner ---------------------------- */

type Mode = 'sss' | 'sws' | 'wsw';

const MODE_LABEL: Record<Mode, string> = { sss: 'SSS', sws: 'SWS', wsw: 'WSW' };
const MODE_HINT: Record<Mode, string> = {
  sss: 'Drei Seiten: Ein Winkel folgt aus dem Kosinussatz, die übrigen aus dem Sinussatz.',
  sws: 'Zwei Seiten und der eingeschlossene Winkel: Die dritte Seite liefert der Kosinussatz.',
  wsw: 'Zwei Winkel und eine Seite: Der dritte Winkel ist 180° − α − β, die Seiten folgen aus dem Sinussatz.',
};

export function TriangleSolver({
  modes = ['sss', 'sws', 'wsw'],
  initial,
}: {
  modes?: Mode[];
  initial?: Partial<{ a: number; b: number; c: number; alpha: number; beta: number }>;
}) {
  const [mode, setMode] = useState<Mode>(modes[0]);
  const [a, setA] = useState(initial?.a ?? 5);
  const [b, setB] = useState(initial?.b ?? 6);
  const [c, setC] = useState(initial?.c ?? 7);
  const [alpha, setAlpha] = useState(initial?.alpha ?? 60);
  const [beta, setBeta] = useState(initial?.beta ?? 50);

  const result: Triangle | null =
    mode === 'sss'
      ? solveSSS(a, b, c)
      : mode === 'sws'
        ? solveSAS(b, c, alpha)
        : solveWSW(alpha, beta, c);

  const invalidHint =
    mode === 'sss'
      ? 'Diese drei Längen bilden kein Dreieck: Die beiden kürzeren Seiten zusammen müssen länger als die längste sein.'
      : 'Diese Winkel ergeben kein Dreieck: Zusammen mit γ bleibt nichts übrig, die Winkelsumme muss unter 180° liegen.';

  return (
    <Lab
      title="Dreiecksrechner"
      tag={MODE_LABEL[mode]}
      footer={
        result ? (
          <>
            <Stat label="Seite a" value={fmt(result.a, 2)} unit="cm" accent />
            <Stat label="Seite b" value={fmt(result.b, 2)} unit="cm" />
            <Stat label="Seite c" value={fmt(result.c, 2)} unit="cm" />
            <Stat label="Winkel α" value={fmt(result.A, 1)} unit="°" />
            <Stat label="Winkel β" value={fmt(result.B, 1)} unit="°" />
            <Stat label="Winkel γ" value={fmt(result.C, 1)} unit="°" />
            <Stat label="Fläche" value={fmt(result.area, 2)} unit="cm²" />
            <Stat label="Umfang" value={fmt(perimeter(result), 2)} unit="cm" />
          </>
        ) : undefined
      }
    >
      <div className="fig">
        {result ? (
          <TriangleSvg triangles={[result]} />
        ) : (
          <EmptyFigure text={invalidHint} />
        )}
      </div>

      <div className="controls">
        {modes.length > 1 && (
          <div className="seg" role="group" aria-label="Rechenfall wählen">
            {modes.map((option) => (
              <button
                type="button"
                key={option}
                aria-pressed={mode === option}
                onClick={() => setMode(option)}
              >
                {MODE_LABEL[option]}
              </button>
            ))}
          </div>
        )}

        <p className="hint">{MODE_HINT[mode]}</p>

        {mode === 'sss' && (
          <>
            <Slider label="Seite a" value={a} min={1} max={12} step={0.1} unit="cm" digits={1} onChange={setA} />
            <Slider label="Seite b" value={b} min={1} max={12} step={0.1} unit="cm" digits={1} onChange={setB} />
            <Slider label="Seite c" value={c} min={1} max={12} step={0.1} unit="cm" digits={1} onChange={setC} />
          </>
        )}

        {mode === 'sws' && (
          <>
            <Slider label="Seite b" value={b} min={1} max={12} step={0.1} unit="cm" digits={1} onChange={setB} />
            <Slider label="Seite c" value={c} min={1} max={12} step={0.1} unit="cm" digits={1} onChange={setC} />
            <Slider label="Winkel α (eingeschlossen)" value={alpha} min={5} max={175} step={1} unit="°" onChange={setAlpha} />
          </>
        )}

        {mode === 'wsw' && (
          <>
            <Slider label="Winkel α" value={alpha} min={5} max={170} step={1} unit="°" onChange={setAlpha} />
            <Slider label="Winkel β" value={beta} min={5} max={170} step={1} unit="°" onChange={setBeta} />
            <Slider label="Seite c (gegenüber γ)" value={c} min={1} max={12} step={0.1} unit="cm" digits={1} onChange={setC} />
          </>
        )}

        {!result && <p className="hint hint--warn">{invalidHint}</p>}
      </div>
    </Lab>
  );
}

/* ------------------------------ SSW-Explorer ----------------------------- */

export function SSAExplorer() {
  const [alpha, setAlpha] = useState(30);
  const [a, setA] = useState(4);
  const [b, setB] = useState(6);

  const height = b * Math.sin(alpha * RAD);
  const solutions = solveSSA(a, b, alpha);
  const count = solutions.length;

  const note =
    count === 0
      ? `a = ${fmt(a, 1)} cm ist kürzer als die Höhe h = ${fmt(height, 1)} cm. Der Kreis um C erreicht die Grundlinie nicht – keine Lösung.`
      : count === 2
        ? `Es gilt h = ${fmt(height, 1)} cm < a = ${fmt(a, 1)} cm < b = ${fmt(b, 1)} cm. Der Kreis um C trifft die Grundlinie zweimal: zwei Dreiecke.`
        : Math.abs(a - height) < 0.08
          ? `a ist genau die Höhe h = ${fmt(height, 1)} cm. Es entsteht ein rechtwinkliges Dreieck (β = 90°).`
          : `a = ${fmt(a, 1)} cm reicht mindestens bis zur Höhe h = ${fmt(height, 1)} cm – aber nur bis zur Grundlinie auf einer Seite. Genau eine Lösung.`;

  return (
    <Lab
      title="Der SSW-Fall zum Ausprobieren"
      tag={`${count} ${count === 1 ? 'Lösung' : 'Lösungen'}`}
      footer={
        <>
          <Stat label="Höhe h = b·sin α" value={fmt(height, 2)} unit="cm" accent />
          {solutions.map((solution, index) => (
            <Stat
              key={index}
              label={`β${index === 0 ? '₁' : '₂'} / γ${index === 0 ? '₁' : '₂'}`}
              value={`${fmt(solution.B, 1)}° / ${fmt(solution.C, 1)}°`}
            />
          ))}
          {solutions.map((solution, index) => (
            <Stat
              key={`c-${index}`}
              label={`c${index === 0 ? '₁' : '₂'}`}
              value={fmt(solution.c, 2)}
              unit="cm"
            />
          ))}
        </>
      }
    >
      <div className="fig">
        {count > 0 ? (
          <TriangleSvg triangles={solutions} />
        ) : (
          <EmptyFigure text="Kein Dreieck mit diesen Angaben – a bleibt unter der Höhe h." />
        )}
      </div>

      <div className="controls">
        <span className="solution-badge" data-kind={count}>
          {count === 0 && 'Keine Lösung'}
          {count === 1 && 'Genau eine Lösung'}
          {count === 2 && 'Zwei Lösungen'}
        </span>

        <Slider label="Winkel α (gegenüber a)" value={alpha} min={10} max={150} step={1} unit="°" onChange={setAlpha} />
        <Slider label="Seite a" value={a} min={1} max={12} step={0.1} unit="cm" digits={1} onChange={setA} />
        <Slider label="Seite b" value={b} min={1} max={12} step={0.1} unit="cm" digits={1} onChange={setB} />

        <p className="hint">{note}</p>

        <div className="chips">
          <button
            type="button"
            className="chip"
            onClick={() => {
              setAlpha(30);
              setA(4);
              setB(6);
            }}
          >
            2 Lösungen
          </button>
          <button
            type="button"
            className="chip"
            onClick={() => {
              setAlpha(30);
              setA(7);
              setB(6);
            }}
          >
            1 Lösung
          </button>
          <button
            type="button"
            className="chip"
            onClick={() => {
              setAlpha(30);
              setA(2);
              setB(6);
            }}
          >
            keine Lösung
          </button>
        </div>
      </div>
    </Lab>
  );
}
