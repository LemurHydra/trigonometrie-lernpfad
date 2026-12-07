import { useState } from 'react';
import { fmt, RAD } from '../../lib/math';
import { Lab, Slider, Stat } from '../ui';
import { Tex } from '../Prose';

export type Curve = {
  a: number;
  b: number;
  d: number;
  e: number;
  color: string;
  label: string;
  dashed?: boolean;
  width?: number;
};

const PLOT_W = 680;

export function WavePlot({
  curves,
  xMax = 720,
  height = 300,
  showLegend = true,
}: {
  curves: Curve[];
  xMax?: number;
  height?: number;
  showLegend?: boolean;
}) {
  const padL = 34;
  const padR = 16;
  const padT = 16;
  const padB = 28;
  const plotW = PLOT_W - padL - padR;
  const plotH = height - padT - padB;

  const rawMax = Math.max(
    1.15,
    ...curves.map((curve) => Math.abs(curve.a) + Math.abs(curve.e)),
  );
  const yMax = Math.ceil(rawMax * 2) / 2;

  const xOf = (x: number) => padL + (x / xMax) * plotW;
  const yOf = (y: number) => padT + ((yMax - y) / (2 * yMax)) * plotH;

  const xTicks: number[] = [];
  for (let x = 0; x <= xMax + 0.001; x += 90) xTicks.push(x);

  const yTicks: number[] = [];
  for (let y = Math.ceil(-yMax); y <= Math.floor(yMax); y += 1) yTicks.push(y);

  return (
    <div className="fig" style={{ flexDirection: 'column', padding: '10px 8px 8px' }}>
      <svg viewBox={`0 0 ${PLOT_W} ${height}`} role="img" aria-label="Graph einer Sinusfunktion">
        {/* Raster */}
        {xTicks.map((x) => (
          <line
            key={`x-${x}`}
            x1={xOf(x)}
            y1={padT}
            x2={xOf(x)}
            y2={padT + plotH}
            className="grid-line"
          />
        ))}
        {yTicks.map((y) => (
          <line
            key={`y-${y}`}
            x1={padL}
            y1={yOf(y)}
            x2={padL + plotW}
            y2={yOf(y)}
            className="grid-line"
          />
        ))}

        {/* Achsen */}
        <line x1={padL} y1={yOf(0)} x2={padL + plotW} y2={yOf(0)} className="axis-strong" />
        <line x1={padL} y1={padT} x2={padL} y2={padT + plotH} className="axis-strong" />

        {/* Beschriftung */}
        {xTicks.map((x) => (
          <text
            key={`xl-${x}`}
            x={xOf(x)}
            y={height - 8}
            textAnchor={x === 0 ? 'start' : x === xMax ? 'end' : 'middle'}
            className="svg-label"
            style={{ fontSize: 9.5 }}
          >
            {x}°
          </text>
        ))}
        {yTicks.filter((y) => y !== 0).map((y) => (
          <text
            key={`yl-${y}`}
            x={padL - 6}
            y={yOf(y) + 3}
            textAnchor="end"
            className="svg-label"
            style={{ fontSize: 9.5 }}
          >
            {fmt(y, 0)}
          </text>
        ))}
        <text x={padL + plotW + 2} y={yOf(0) + 12} className="svg-label" style={{ fontSize: 9.5 }}>
          x
        </text>
        <text x={padL - 2} y={padT - 4} textAnchor="end" className="svg-label" style={{ fontSize: 9.5 }}>
          y
        </text>

        {/* Kurven */}
        {curves.map((curve) => {
          let path = '';
          for (let x = 0; x <= xMax; x += 2) {
            const y = curve.a * Math.sin((curve.b * x - curve.d) * RAD) + curve.e;
            path += `${x === 0 ? 'M' : 'L'}${xOf(x).toFixed(2)} ${yOf(y).toFixed(2)} `;
          }
          return (
            <path
              key={curve.label + curve.color}
              d={path.trim()}
              fill="none"
              stroke={curve.color}
              strokeWidth={curve.width ?? 2.2}
              strokeDasharray={curve.dashed ? '5 5' : undefined}
              strokeLinejoin="round"
              strokeLinecap="round"
            />
          );
        })}
      </svg>

      {showLegend && (
        <div className="legend">
          {curves.map((curve) => (
            <span key={curve.label}>
              <i
                style={{
                  background: curve.color,
                  opacity: curve.dashed ? 0.6 : 1,
                }}
              />
              {curve.label}
            </span>
          ))}
        </div>
      )}
    </div>
  );
}

export function SineCosinePlot() {
  return (
    <WavePlot
      curves={[
        { a: 1, b: 1, d: 0, e: 0, color: 'var(--accent)', label: 'f(x) = sin x' },
        { a: 1, b: 1, d: -90, e: 0, color: 'var(--gold)', label: 'g(x) = cos x' },
      ]}
    />
  );
}

/* --------------------------- Parameter-Labor --------------------------- */

function texNumber(value: number): string {
  return value.toFixed(1).replace('.', '{,}');
}

function formulaFor(a: number, b: number, d: number, e: number): string {
  const aPart = Math.abs(a - 1) < 1e-9 ? '' : `${texNumber(a)}\\cdot `;
  const bPart = Math.abs(b - 1) < 1e-9 ? 'x' : `${texNumber(b)}x`;
  const dPart = d === 0 ? '' : d > 0 ? ` - ${texNumber(d)}^\\circ` : ` + ${texNumber(-d)}^\\circ`;
  const ePart =
    Math.abs(e) < 1e-9
      ? ''
      : e > 0
        ? ` + ${texNumber(e)}`
        : ` - ${texNumber(-e)}`;
  return `f(x) = ${aPart}\\sin\\left(${bPart}${dPart}\\right)${ePart}`;
}

export function ParameterLab() {
  const [a, setA] = useState(1);
  const [b, setB] = useState(1);
  const [d, setD] = useState(0);
  const [e, setE] = useState(0);

  const amplitude = Math.abs(a);
  const period = 360 / Math.abs(b);
  const shift = d / b;
  const low = e - amplitude;
  const high = e + amplitude;

  return (
    <Lab
      title="Die Welle formen"
      tag="Parameter a · b · d · e"
      footer={
        <>
          <Stat label="Amplitude |a|" value={fmt(amplitude, 1)} accent />
          <Stat label="Periode" value={fmt(period, 0)} unit="°" />
          <Stat
            label={`Verschiebung ${Math.abs(shift) < 1e-9 ? '' : shift > 0 ? 'rechts' : 'links'}`}
            value={fmt(Math.abs(shift), 0)}
            unit="°"
          />
          <Stat label="Wertebereich" value={`[${fmt(low, 1)}; ${fmt(high, 1)}]`} wide />
          <Stat label="Mittellinie" value={`y = ${fmt(e, 1)}`} />
        </>
      }
    >
      <WavePlot
        curves={[
          { a: 1, b: 1, d: 0, e: 0, color: '#b8b1a0', label: 'sin x', dashed: true, width: 1.6 },
          { a, b, d, e, color: 'var(--accent)', label: 'f(x)', width: 2.6 },
        ]}
      />

      <div className="controls">
        <Tex tex={formulaFor(a, b, d, e)} display />

        <Slider label="a – Amplitude" value={a} min={-2.5} max={2.5} step={0.1} digits={1} onChange={setA} />
        <Slider label="b – staucht / streckt" value={b} min={0.4} max={3} step={0.1} digits={1} onChange={setB} />
        <Slider label="d – Verschiebung im Term" value={d} min={-360} max={360} step={15} unit="°" onChange={setD} />
        <Slider label="e – Mittellinie" value={e} min={-2} max={2} step={0.1} digits={1} onChange={setE} />

        <div className="chips">
          <button type="button" className="chip" onClick={() => setA((value) => -value || -1)}>
            a spiegeln
          </button>
          <button type="button" className="chip" onClick={() => setB(2)}>
            b = 2
          </button>
          <button type="button" className="chip" onClick={() => setD(90)}>
            d = 90°
          </button>
          <button type="button" className="chip" onClick={() => setE(1)}>
            e = 1
          </button>
          <button
            type="button"
            className="chip"
            onClick={() => {
              setA(1);
              setB(1);
              setD(0);
              setE(0);
            }}
          >
            zurücksetzen
          </button>
        </div>

        <p className="hint">
          Die Verschiebung ist d/b, nicht d. Bei d = 90° und b = 1 wandert die Welle um
          90° nach rechts; bei b = 2 nur um 45°.
        </p>
      </div>
    </Lab>
  );
}
