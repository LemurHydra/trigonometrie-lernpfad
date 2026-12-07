import { useState } from 'react';
import { fmt, polar, polygonPoints } from '../../lib/math';
import { Lab, Slider, Stat } from '../ui';

const CX = 170;
const CY = 164;
const SCALE = 112 / 6;

export function RegularPolygon() {
  const [n, setN] = useState(10);
  const [radius, setRadius] = useState(5);

  const rPx = radius * SCALE;
  const points = polygonPoints(CX, CY, rPx, n);
  const v0 = polar(CX, CY, rPx, -90);
  const v1 = polar(CX, CY, rPx, -90 + 360 / n);
  const edgeMid: [number, number] = [(v0[0] + v1[0]) / 2, (v0[1] + v1[1]) / 2];
  const step = 360 / n;

  const side = 2 * radius * Math.sin(Math.PI / n);
  const apothem = radius * Math.cos(Math.PI / n);
  const area = 0.5 * n * radius * radius * Math.sin((2 * Math.PI) / n);
  const perimeterValue = n * side;

  return (
    <Lab
      title="Regelmäßiges Vieleck"
      tag="Zehneck & Co."
      footer={
        <>
          <Stat label="Mittelpunktswinkel" value={fmt(step, 1)} unit="°" />
          <Stat label="Seite s" value={fmt(side, 2)} unit="cm" accent />
          <Stat label="Höhe h" value={fmt(apothem, 2)} unit="cm" />
          <Stat label="Umfang" value={fmt(perimeterValue, 2)} unit="cm" />
          <Stat label="Fläche" value={fmt(area, 2)} unit="cm²" />
          <Stat label="Ecken" value={n} />
        </>
      }
    >
      <div className="fig">
        <svg viewBox="0 0 340 330" role="img" aria-label={`Regelmäßiges ${n}-Eck`}>
          <circle
            cx={CX}
            cy={CY}
            r={rPx}
            fill="none"
            stroke="var(--line-strong)"
            strokeWidth={1.2}
            strokeDasharray="5 5"
          />
          <polygon
            points={points}
            fill="rgba(15, 118, 110, 0.10)"
            stroke="var(--accent)"
            strokeWidth={2}
            strokeLinejoin="round"
          />

          {/* hervorgehobenes Bestimmungsdreieck */}
          <polygon
            points={`${CX},${CY} ${v0[0]},${v0[1]} ${v1[0]},${v1[1]}`}
            fill="rgba(180, 83, 9, 0.16)"
            stroke="var(--gold)"
            strokeWidth={1.6}
          />

          <line
            x1={CX}
            y1={CY}
            x2={v0[0]}
            y2={v0[1]}
            stroke="var(--accent-dark)"
            strokeWidth={1.2}
          />
          <line
            x1={CX}
            y1={CY}
            x2={edgeMid[0]}
            y2={edgeMid[1]}
            stroke="var(--gold)"
            strokeWidth={1.2}
            strokeDasharray="4 4"
          />

          <path
            d={`M ${polar(CX, CY, 30, -90)[0]} ${polar(CX, CY, 30, -90)[1]} A 30 30 0 0 1 ${
              polar(CX, CY, 30, -90 + step)[0]
            } ${polar(CX, CY, 30, -90 + step)[1]}`}
            fill="none"
            stroke="var(--accent-dark)"
            strokeWidth={1.2}
          />

          <circle cx={CX} cy={CY} r={3.2} fill="var(--ink)" />
          <circle cx={v0[0]} cy={v0[1]} r={3} fill="var(--accent)" />
          <circle cx={v1[0]} cy={v1[1]} r={3} fill="var(--accent)" />

          <text
            x={(CX + v0[0]) / 2 - 10}
            y={(CY + v0[1]) / 2}
            className="svg-label svg-label--accent"
            textAnchor="end"
          >
            r
          </text>
          <text
            x={(v0[0] + v1[0]) / 2 + 8}
            y={(v0[1] + v1[1]) / 2 - 4}
            className="svg-label svg-label--gold"
          >
            s
          </text>
          <text
            x={(CX + edgeMid[0]) / 2 + 7}
            y={(CY + edgeMid[1]) / 2 + 4}
            className="svg-label"
          >
            h
          </text>
          <text
            x={polar(CX, CY, 42, -90 + step / 2)[0]}
            y={polar(CX, CY, 42, -90 + step / 2)[1]}
            className="svg-label svg-label--accent"
            textAnchor="middle"
          >
            {fmt(step, 1)}°
          </text>
        </svg>
      </div>

      <div className="controls">
        <Slider
          label="Ecken n"
          value={n}
          min={3}
          max={24}
          step={1}
          onChange={setN}
        />
        <Slider
          label="Umkreisradius r"
          value={radius}
          min={2}
          max={6}
          step={0.5}
          unit="cm"
          digits={1}
          onChange={setRadius}
        />

        <div className="chips">
          {[3, 4, 6, 10, 12].map((value) => (
            <button
              type="button"
              key={value}
              className="chip"
              aria-pressed={n === value}
              onClick={() => setN(value)}
            >
              {value}-Eck
            </button>
          ))}
        </div>

        <p className="hint">
          Das Vieleck zerfällt in n gleiche Dreiecke. Der Winkel an der Spitze ist
          360°/n, die halbe Seite ist r · sin(180°/n).
          {n === 10 ? ' Beim Zehneck steckt der goldene Schnitt in den Proportionen.' : ''}
        </p>

        <div className="stats stats--tight">
          <Stat label="halber Winkel" value={fmt(180 / n, 2)} unit="°" />
          <Stat label="Inkreisradius" value={fmt(apothem, 2)} unit="cm" />
        </div>
      </div>
    </Lab>
  );
}
