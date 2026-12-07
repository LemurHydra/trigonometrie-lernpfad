import { useState } from 'react';
import { fmt, RAD } from '../../lib/math';
import { Lab, Slider, Stat } from '../ui';

type Pt = [number, number];

const W = 340;
const H = 300;

export function Parallelogram() {
  const [b, setB] = useState(8);
  const [c, setC] = useState(5);
  const [alpha, setAlpha] = useState(50);

  const rad = alpha * RAD;
  const h = c * Math.sin(rad);
  const diagonalE = Math.sqrt(b * b + c * c + 2 * b * c * Math.cos(rad));
  const diagonalF = Math.sqrt(b * b + c * c - 2 * b * c * Math.cos(rad));
  const area = b * c * Math.sin(rad);
  const circ = 2 * (b + c);

  const A: Pt = [0, 0];
  const B: Pt = [b, 0];
  const D: Pt = [c * Math.cos(rad), c * Math.sin(rad)];
  const C: Pt = [b + c * Math.cos(rad), c * Math.sin(rad)];

  const xs = [A[0], B[0], C[0], D[0]];
  const ys = [A[1], B[1], C[1], D[1]];
  const minX = Math.min(...xs);
  const maxX = Math.max(...xs);
  const maxY = Math.max(...ys);
  const spanX = Math.max(maxX - minX, 0.001);
  const spanY = Math.max(maxY, 0.001);
  const pad = 46;
  const scale = Math.min((W - 2 * pad) / spanX, (H - 2 * pad) / spanY);
  const offsetX = (W - spanX * scale) / 2 - minX * scale;
  const offsetY = (H - spanY * scale) / 2 + maxY * scale;
  const project = ([x, y]: Pt): Pt => [offsetX + x * scale, offsetY - y * scale];

  const pA = project(A);
  const pB = project(B);
  const pC = project(C);
  const pD = project(D);
  const pFoot = project([D[0], 0]);

  const arcRadius = 34;
  const arcStart: Pt = [pA[0] + arcRadius, pA[1]];
  const arcEnd: Pt = [
    pA[0] + arcRadius * Math.cos(rad),
    pA[1] - arcRadius * Math.sin(rad),
  ];
  const angleLabel: Pt = [
    pA[0] + 52 * Math.cos(rad / 2),
    pA[1] - 52 * Math.sin(rad / 2),
  ];

  return (
    <Lab
      title="Parallelogramm & Kosinussatz"
      footer={
        <>
          <Stat label="Fläche" value={fmt(area, 2)} unit="cm²" accent />
          <Stat label="Höhe h" value={fmt(h, 2)} unit="cm" />
          <Stat label="Diagonale e" value={fmt(diagonalE, 2)} unit="cm" />
          <Stat label="Diagonale f" value={fmt(diagonalF, 2)} unit="cm" />
          <Stat label="Umfang" value={fmt(circ, 2)} unit="cm" />
        </>
      }
    >
      <div className="fig">
        <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label="Parallelogramm mit Höhe und Diagonalen">
          <polygon
            points={[pA, pB, pC, pD].map((point) => point.join(',')).join(' ')}
            fill="rgba(15, 118, 110, 0.10)"
            stroke="var(--accent)"
            strokeWidth={2}
            strokeLinejoin="round"
          />

          <line x1={pA[0]} y1={pA[1]} x2={pC[0]} y2={pC[1]} stroke="var(--line-strong)" strokeWidth={1.2} strokeDasharray="5 4" />
          <line x1={pB[0]} y1={pB[1]} x2={pD[0]} y2={pD[1]} stroke="var(--line-strong)" strokeWidth={1.2} strokeDasharray="2 4" />

          <line x1={pD[0]} y1={pD[1]} x2={pFoot[0]} y2={pFoot[1]} stroke="var(--gold)" strokeWidth={1.8} strokeDasharray="5 4" />

          <path
            d={`M ${arcStart[0]} ${arcStart[1]} A ${arcRadius} ${arcRadius} 0 0 0 ${arcEnd[0]} ${arcEnd[1]}`}
            fill="none"
            stroke="var(--accent-dark)"
            strokeWidth={1.2}
          />

          <circle cx={pA[0]} cy={pA[1]} r={3} fill="var(--accent)" />
          <circle cx={pB[0]} cy={pB[1]} r={3} fill="var(--accent)" />
          <circle cx={pC[0]} cy={pC[1]} r={3} fill="var(--accent)" />
          <circle cx={pD[0]} cy={pD[1]} r={3} fill="var(--accent)" />

          <text x={(pA[0] + pB[0]) / 2} y={pA[1] + 20} textAnchor="middle" className="svg-label svg-label--accent">
            b = {fmt(b, 1)}
          </text>
          <text x={(pA[0] + pD[0]) / 2 - 12} y={(pA[1] + pD[1]) / 2 + 4} textAnchor="end" className="svg-label svg-label--accent">
            c
          </text>
          <text x={(pD[0] + pFoot[0]) / 2 + 7} y={(pD[1] + pFoot[1]) / 2 + 4} className="svg-label svg-label--gold">
            h
          </text>
          <text x={angleLabel[0]} y={angleLabel[1] + 3} textAnchor="middle" className="svg-label svg-label--accent">
            α
          </text>
          <text x={((pA[0] + pC[0]) / 2) + 4} y={((pA[1] + pC[1]) / 2) - 6} className="svg-label">
            e
          </text>
          <text x={((pB[0] + pD[0]) / 2) - 12} y={((pB[1] + pD[1]) / 2) + 12} className="svg-label">
            f
          </text>
        </svg>
      </div>

      <div className="controls">
        <Slider label="Grundseite b" value={b} min={2} max={9} step={0.5} unit="cm" digits={1} onChange={setB} />
        <Slider label="Seite c" value={c} min={2} max={9} step={0.5} unit="cm" digits={1} onChange={setC} />
        <Slider label="Innenwinkel α" value={alpha} min={20} max={160} step={1} unit="°" onChange={setAlpha} />

        <p className="hint">
          Die Fläche kommt vom Sinus: A = b · c · sin α. Die Diagonalen folgen aus dem
          Kosinussatz – einmal mit α, einmal mit 180° − α.
        </p>
      </div>
    </Lab>
  );
}
