import { useState } from 'react';
import { arcPath, fmt, polar, RAD } from '../../lib/math';
import { Lab, Slider, Stat } from '../ui';

/* ------------------------- Geraden am Kreis ------------------------- */

type Kind = 'passante' | 'tangente' | 'sekante' | 'zentrale';

const KIND_LABEL: Record<Kind, string> = {
  passante: 'Passante',
  tangente: 'Tangente',
  sekante: 'Sekante',
  zentrale: 'Zentrale',
};

const KIND_DESC: Record<Kind, string> = {
  passante: 'd > r – die Gerade hat keinen gemeinsamen Punkt mit dem Kreis.',
  tangente: 'd = r – genau ein Berührpunkt. Die Tangente steht senkrecht auf dem Radius.',
  sekante: 'd < r – zwei Schnittpunkte. Die Strecke zwischen ihnen heißt Sehne.',
  zentrale: 'd = 0 – ein Sonderfall der Sekante: Die Gerade geht durch den Mittelpunkt.',
};

const W = 340;
const H = 330;
const CX = 170;
const CY = 162;
const R_UNITS = 5;
const R_PX = 116;
const SCALE = R_PX / R_UNITS;
const LINE_ANGLE = 34;

export function CircleLine() {
  const [distance, setDistance] = useState(3);

  const dPx = distance * SCALE;
  const tangent = Math.abs(distance - R_UNITS) <= 0.08;
  const kind: Kind =
    distance < 0.08
      ? 'zentrale'
      : tangent
        ? 'tangente'
        : distance < R_UNITS
          ? 'sekante'
          : 'passante';

  const [fx, fy] = polar(CX, CY, dPx, LINE_ANGLE);
  const [ux, uy] = polar(0, 0, 1, LINE_ANGLE + 90);
  const halfChord = distance < R_UNITS ? Math.sqrt(R_PX * R_PX - dPx * dPx) : 0;
  const chordA: [number, number] = [fx - ux * halfChord, fy - uy * halfChord];
  const chordB: [number, number] = [fx + ux * halfChord, fy + uy * halfChord];
  const [nx, ny] = polar(0, 0, 1, LINE_ANGLE);

  return (
    <Lab
      title="Lage einer Geraden am Kreis"
      footer={
        <>
          <Stat label="Abstand d" value={fmt(distance, 1)} unit="cm" />
          <Stat label="Radius r" value={fmt(R_UNITS, 0)} unit="cm" />
          <Stat
            label="Schnittpunkte"
            value={kind === 'sekante' || kind === 'zentrale' ? 2 : kind === 'tangente' ? 1 : 0}
          />
          <Stat
            label="Sehnenlänge"
            value={halfChord > 0 ? fmt(halfChord * 2 / SCALE, 2) : '–'}
            unit={halfChord > 0 ? 'cm' : undefined}
            accent
          />
        </>
      }
    >
      <div className="fig">
        <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`Gerade als ${KIND_LABEL[kind]}`}>
          <circle
            cx={CX}
            cy={CY}
            r={R_PX}
            fill="#fffdf8"
            stroke="var(--ink-soft)"
            strokeWidth={1.6}
          />

          {/* Gerade */}
          <line
            x1={fx - ux * 400}
            y1={fy - uy * 400}
            x2={fx + ux * 400}
            y2={fy + uy * 400}
            stroke="var(--violet)"
            strokeWidth={2}
            strokeLinecap="round"
          />

          {/* Radius */}
          <line
            x1={CX}
            y1={CY}
            x2={polar(CX, CY, R_PX, LINE_ANGLE)[0]}
            y2={polar(CX, CY, R_PX, LINE_ANGLE)[1]}
            stroke="var(--accent)"
            strokeWidth={1.4}
            strokeDasharray="2 4"
          />

          {/* Abstand d */}
          {dPx > 1 && (
            <line
              x1={CX}
              y1={CY}
              x2={fx}
              y2={fy}
              stroke="var(--gold)"
              strokeWidth={1.6}
              strokeDasharray="5 4"
            />
          )}

          {/* Sehne */}
          {halfChord > 0 && (
            <line
              x1={chordA[0]}
              y1={chordA[1]}
              x2={chordB[0]}
              y2={chordB[1]}
              stroke="var(--gold)"
              strokeWidth={3}
              strokeLinecap="round"
            />
          )}

          {/* rechter Winkel am Fußpunkt */}
          {tangent && (
            <path
              d={`M ${fx - nx * 10} ${fy - ny * 10} l ${-ux * 10} ${-uy * 10} l ${nx * 10} ${ny * 10}`}
              fill="none"
              stroke="var(--ink-soft)"
              strokeWidth={1.2}
            />
          )}

          {/* Punkte */}
          <circle cx={CX} cy={CY} r={3.4} fill="var(--ink)" />
          {(kind === 'sekante' || kind === 'zentrale') && (
            <>
              <circle cx={chordA[0]} cy={chordA[1]} r={3.6} fill="var(--gold)" />
              <circle cx={chordB[0]} cy={chordB[1]} r={3.6} fill="var(--gold)" />
            </>
          )}
          {(kind === 'tangente' || kind === 'passante') && (
            <circle cx={fx} cy={fy} r={3.6} fill={kind === 'tangente' ? 'var(--gold)' : 'var(--violet)'} />
          )}

          {/* Beschriftung */}
          <text x={CX - 12} y={CY + 18} className="svg-label svg-label--strong" textAnchor="end">
            M
          </text>
          <text
            x={polar(CX, CY, R_PX * 0.52, LINE_ANGLE + 12)[0]}
            y={polar(CX, CY, R_PX * 0.52, LINE_ANGLE + 12)[1]}
            className="svg-label svg-label--accent"
          >
            r
          </text>
          {dPx > 1 && (
            <text
              x={(CX + fx) / 2 - ny * 10}
              y={(CY + fy) / 2 + nx * 10}
              className="svg-label svg-label--gold"
              textAnchor="middle"
            >
              d
            </text>
          )}
          {halfChord > 0 && (
            <text
              x={(chordA[0] + chordB[0]) / 2 + nx * 14}
              y={(chordA[1] + chordB[1]) / 2 + ny * 14}
              className="svg-label svg-label--gold"
              textAnchor="middle"
            >
              Sehne
            </text>
          )}
        </svg>
      </div>

      <div className="controls">
        <div className="stat stat--accent" style={{ padding: '10px 12px' }}>
          <span className="stat__k">Ergebnis</span>
          <span className="stat__v">{KIND_LABEL[kind]}</span>
        </div>
        <p className="hint">{KIND_DESC[kind]}</p>

        <Slider
          label="Abstand d vom Mittelpunkt"
          value={distance}
          min={0}
          max={8}
          step={0.1}
          unit="cm"
          digits={1}
          onChange={setDistance}
        />

        <div className="chips">
          <button type="button" className="chip" onClick={() => setDistance(3)}>
            d = 3
          </button>
          <button type="button" className="chip" onClick={() => setDistance(5)}>
            d = r
          </button>
          <button type="button" className="chip" onClick={() => setDistance(7)}>
            d = 7
          </button>
          <button type="button" className="chip" onClick={() => setDistance(0)}>
            d = 0
          </button>
        </div>
      </div>
    </Lab>
  );
}

/* --------------------------- Bogen & Sehne --------------------------- */

const ARC_CX = 170;
const ARC_CY = 166;
const ARC_SCALE = 112 / 6;
const ARC_MAX_R = 6;

export function ArcChord() {
  const [radius, setRadius] = useState(5);
  const [phi, setPhi] = useState(60);

  const rPx = radius * ARC_SCALE;
  const phiRad = phi * RAD;
  const half = phi / 2;
  const a0 = 90 - half;
  const a1 = 90 + half;

  const p1 = polar(ARC_CX, ARC_CY, rPx, a0);
  const p2 = polar(ARC_CX, ARC_CY, rPx, a1);
  const mid: [number, number] = [(p1[0] + p2[0]) / 2, (p1[1] + p2[1]) / 2];

  const arcLength = radius * phiRad;
  const chord = 2 * radius * Math.sin(phiRad / 2);
  const apothem = radius * Math.cos(phiRad / 2);
  const height = radius - apothem;
  const sector = 0.5 * radius * radius * phiRad;
  const segment = sector - 0.5 * radius * radius * Math.sin(phiRad);

  const steps = Math.max(2, Math.ceil(phi / 2));
  let wedge = `M ${ARC_CX} ${ARC_CY} L ${p1[0].toFixed(2)} ${p1[1].toFixed(2)} `;
  for (let i = 1; i <= steps; i += 1) {
    const t = a0 + ((a1 - a0) * i) / steps;
    const [wx, wy] = polar(ARC_CX, ARC_CY, rPx, t);
    wedge += `L ${wx.toFixed(2)} ${wy.toFixed(2)} `;
  }
  wedge += 'Z';

  return (
    <Lab
      title="Bogen, Sehne und Fläche"
      footer={
        <>
          <Stat label="Mittelpunktswinkel" value={fmt(phi, 0)} unit="°" />
          <Stat label="Bogenlänge" value={fmt(arcLength, 2)} unit="m" accent />
          <Stat label="Sehne" value={fmt(chord, 2)} unit="m" />
          <Stat label="Höhe h" value={fmt(height, 2)} unit="m" />
          <Stat label="Sektorfläche" value={fmt(sector, 2)} unit="m²" />
          <Stat label="Segmentfläche" value={fmt(segment, 2)} unit="m²" />
        </>
      }
    >
      <div className="fig">
        <svg
          viewBox={`0 0 ${340} ${330}`}
          role="img"
          aria-label="Kreissektor mit Bogen, Sehne und Höhe"
        >
          <circle
            cx={ARC_CX}
            cy={ARC_CY}
            r={rPx}
            fill="#fffdf8"
            stroke="var(--line-strong)"
            strokeWidth={1.4}
          />

          <path d={wedge} fill="rgba(15, 118, 110, 0.10)" />

          <path
            d={arcPath(ARC_CX, ARC_CY, rPx, a0, a1)}
            fill="none"
            stroke="var(--accent)"
            strokeWidth={4}
            strokeLinecap="round"
          />

          <line
            x1={p1[0]}
            y1={p1[1]}
            x2={p2[0]}
            y2={p2[1]}
            stroke="var(--gold)"
            strokeWidth={2.6}
            strokeLinecap="round"
          />

          <line
            x1={ARC_CX}
            y1={ARC_CY}
            x2={mid[0]}
            y2={mid[1]}
            stroke="var(--ink-soft)"
            strokeWidth={1.4}
            strokeDasharray="4 4"
          />

          <line
            x1={ARC_CX}
            y1={ARC_CY}
            x2={p2[0]}
            y2={p2[1]}
            stroke="var(--accent-dark)"
            strokeWidth={1.2}
          />

          <path
            d={arcPath(ARC_CX, ARC_CY, 30, 90 - half, 90 + half)}
            fill="none"
            stroke="var(--accent-dark)"
            strokeWidth={1.2}
          />

          <circle cx={ARC_CX} cy={ARC_CY} r={3.2} fill="var(--ink)" />
          <circle cx={p1[0]} cy={p1[1]} r={3.2} fill="var(--gold)" />
          <circle cx={p2[0]} cy={p2[1]} r={3.2} fill="var(--gold)" />

          <text
            x={polar(ARC_CX, ARC_CY, rPx * 0.55, 90 + half * 0.45)[0]}
            y={polar(ARC_CX, ARC_CY, rPx * 0.55, 90 + half * 0.45)[1]}
            className="svg-label svg-label--accent"
          >
            r
          </text>
          <text
            x={polar(ARC_CX, ARC_CY, rPx + 14, 90)[0]}
            y={polar(ARC_CX, ARC_CY, rPx + 14, 90)[1]}
            className="svg-label svg-label--accent"
            textAnchor="middle"
          >
            b
          </text>
          <text
            x={mid[0]}
            y={mid[1] - 8}
            className="svg-label svg-label--gold"
            textAnchor="middle"
          >
            s
          </text>
          <text
            x={(ARC_CX + mid[0]) / 2 + 10}
            y={(ARC_CY + mid[1]) / 2}
            className="svg-label"
            textAnchor="start"
          >
            h
          </text>
          <text
            x={ARC_CX + 14}
            y={ARC_CY + 42}
            className="svg-label svg-label--accent"
          >
            φ
          </text>
        </svg>
      </div>

      <div className="controls">
        <p className="hint">
          Der Bogen ist der Anteil des Umfangs: b = 2πr · φ/360°. Die Sehne folgt aus dem
          halben gleichschenkligen Dreieck: s = 2r · sin(φ/2).
        </p>

        <Slider
          label="Radius r"
          value={radius}
          min={2}
          max={ARC_MAX_R}
          step={0.5}
          unit="m"
          digits={1}
          onChange={setRadius}
        />
        <Slider
          label="Mittelpunktswinkel φ"
          value={phi}
          min={15}
          max={180}
          step={1}
          unit="°"
          onChange={setPhi}
        />

        <div className="stats stats--tight">
          <Stat label="Bogen in rad" value={fmt(phiRad, 3)} accent />
          <Stat label="Abstand Sehne" value={fmt(apothem, 2)} unit="m" />
        </div>
      </div>
    </Lab>
  );
}
