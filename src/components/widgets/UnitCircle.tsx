import { useState, type PointerEvent as ReactPointerEvent } from 'react';
import { fmt, piFraction, polar, RAD } from '../../lib/math';
import { Lab, Slider, Stat } from '../ui';

const W = 340;
const H = 340;
const CX = 170;
const CY = 170;
const R = 118;

const QUADRANTS = ['I', 'II', 'III', 'IV'];

function quadrantText(angle: number): string {
  const normalized = ((angle % 360) + 360) % 360;
  if (normalized === 0) return 'auf der positiven x-Achse';
  if (normalized === 90) return 'auf der positiven y-Achse';
  if (normalized === 180) return 'auf der negativen x-Achse';
  if (normalized === 270) return 'auf der negativen y-Achse';
  return `im ${QUADRANTS[Math.floor(normalized / 90)]}. Quadranten`;
}

export function UnitCircle() {
  const [angle, setAngle] = useState(40);
  const rad = angle * RAD;
  const cosV = Math.cos(rad);
  const sinV = Math.sin(rad);
  const point = polar(CX, CY, R, angle);

  const updateFromPointer = (event: ReactPointerEvent<SVGSVGElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const x = ((event.clientX - rect.left) / rect.width) * W;
    const y = ((event.clientY - rect.top) / rect.height) * H;
    let degrees = Math.atan2(-(y - CY), x - CX) * (180 / Math.PI);
    if (degrees < 0) degrees += 360;
    setAngle(Math.round(degrees) % 360);
  };

  return (
    <Lab
      title="Der Einheitskreis"
      tag="ziehen oder schieben"
      footer={
        <>
          <Stat label="Winkel φ" value={fmt(angle, 0)} unit="°" accent />
          <Stat label="Bogenmaß" value={piFraction(angle)} unit="rad" />
          <Stat label="cos φ" value={fmt(cosV, 3)} />
          <Stat label="sin φ" value={fmt(sinV, 3)} />
          <Stat label="Punkt P" value={`(${fmt(cosV, 2)} | ${fmt(sinV, 2)})`} />
        </>
      }
    >
      <div className="fig">
        <svg
          viewBox={`0 0 ${W} ${H}`}
          role="img"
          aria-label="Einheitskreis mit Winkel, Sinus und Kosinus"
          style={{ cursor: 'grab' }}
          onPointerDown={(event) => {
            event.currentTarget.setPointerCapture(event.pointerId);
            updateFromPointer(event);
          }}
          onPointerMove={(event) => {
            if (event.buttons === 1) updateFromPointer(event);
          }}
        >
          {/* Achsen */}
          <line x1={24} y1={CY} x2={W - 20} y2={CY} className="axis-strong" />
          <line x1={CX} y1={H - 24} x2={CX} y2={22} className="axis-strong" />
          <text x={W - 20} y={CY - 7} className="svg-label" textAnchor="end">
            x
          </text>
          <text x={CX + 8} y={26} className="svg-label">
            y
          </text>

          <circle
            cx={CX}
            cy={CY}
            r={R}
            fill="rgba(255, 253, 248, 0.9)"
            stroke="var(--ink-soft)"
            strokeWidth={1.5}
          />

          {/* Viertelmarken */}
          {[0, 90, 180, 270].map((mark) => {
            const [mx, my] = polar(CX, CY, R, mark);
            return <circle key={mark} cx={mx} cy={my} r={2.4} fill="var(--line-strong)" />;
          })}

          {/* Winkelbogen */}
          {angle > 0 && (
            <path
              d={arcPathLocal(0, angle)}
              fill="none"
              stroke="var(--gold)"
              strokeWidth={3}
              strokeLinecap="round"
            />
          )}

          {/* Radius */}
          <line
            x1={CX}
            y1={CY}
            x2={point[0]}
            y2={point[1]}
            stroke="var(--ink)"
            strokeWidth={2}
          />

          {/* Projektionen */}
          <line
            x1={point[0]}
            y1={point[1]}
            x2={point[0]}
            y2={CY}
            stroke="var(--ink-soft)"
            strokeWidth={1.1}
            strokeDasharray="4 4"
          />
          <line
            x1={point[0]}
            y1={point[1]}
            x2={CX}
            y2={point[1]}
            stroke="var(--ink-soft)"
            strokeWidth={1.1}
            strokeDasharray="4 4"
          />

          {/* cos auf der x-Achse, sin auf der y-Achse */}
          <line
            x1={CX}
            y1={CY}
            x2={point[0]}
            y2={CY}
            stroke="var(--gold)"
            strokeWidth={5}
            strokeLinecap="round"
          />
          <line
            x1={CX}
            y1={CY}
            x2={CX}
            y2={point[1]}
            stroke="var(--violet)"
            strokeWidth={5}
            strokeLinecap="round"
          />

          <circle cx={point[0]} cy={point[1]} r={5} fill="var(--accent)" />
          <circle cx={point[0]} cy={point[1]} r={2} fill="#fff" />

          <text x={point[0] + 10} y={point[1] - 10} className="svg-label svg-label--strong">
            P
          </text>
          <text
            x={(CX + point[0]) / 2}
            y={CY + (sinV >= 0 ? 18 : -12)}
            textAnchor="middle"
            className="svg-label svg-label--gold"
          >
            cos φ = {fmt(cosV, 2)}
          </text>
          <text
            x={CX - 10}
            y={(CY + point[1]) / 2}
            textAnchor="end"
            className="svg-label"
            style={{ fill: 'var(--violet)' }}
          >
            sin φ = {fmt(sinV, 2)}
          </text>

          <text x={CX + R + 6} y={CY + 16} className="svg-label" textAnchor="middle">
            1
          </text>
          <text x={CX - R - 4} y={CY + 16} className="svg-label" textAnchor="middle">
            −1
          </text>
          <text x={CX + 8} y={CY - R - 6} className="svg-label">
            1
          </text>
          <text x={CX + 8} y={CY + R + 16} className="svg-label">
            −1
          </text>
        </svg>
      </div>

      <div className="controls">
        <Slider
          label="Winkel φ (Gegenuhrzeigersinn)"
          value={angle}
          min={0}
          max={360}
          step={1}
          unit="°"
          onChange={setAngle}
        />

        <p className="hint">
          Der Punkt liegt {quadrantText(angle)}. cos φ ist der x-Wert, sin φ der y-Wert –
          mit Vorzeichen.
        </p>

        <div className="chips">
          {[30, 45, 60, 90, 120, 180, 270].map((value) => (
            <button
              type="button"
              key={value}
              className="chip"
              aria-pressed={angle === value}
              onClick={() => setAngle(value)}
            >
              {value}°
            </button>
          ))}
        </div>
      </div>
    </Lab>
  );
}

function arcPathLocal(a0: number, a1: number): string {
  const steps = Math.max(2, Math.ceil((a1 - a0) / 2));
  let path = '';
  for (let i = 0; i <= steps; i += 1) {
    const angle = a0 + ((a1 - a0) * i) / steps;
    const [x, y] = polar(CX, CY, 36, angle);
    path += `${i === 0 ? 'M' : 'L'}${x.toFixed(2)} ${y.toFixed(2)} `;
  }
  return path.trim();
}

/* ------------------------------ Bogenmaß ------------------------------ */

const DIAL_CX = 170;
const DIAL_CY = 142;
const DIAL_R = 94;
const BAR_X = 44;
const BAR_W = 252;
const BAR_Y = 276;

export function RadianDial() {
  const [degrees, setDegrees] = useState(120);
  const rad = degrees * RAD;
  const point = polar(DIAL_CX, DIAL_CY, DIAL_R, degrees);
  const barWidth = (BAR_W * degrees) / 360;

  return (
    <Lab
      title="Grad oder Bogen?"
      tag="Umrechner"
      footer={
        <>
          <Stat label="Gradmaß" value={fmt(degrees, 0)} unit="°" />
          <Stat label="Bogenmaß" value={piFraction(degrees)} unit="rad" accent />
          <Stat label="dezimal" value={fmt(rad, 3)} />
          <Stat label="Bogen bei r = 1" value={fmt(rad, 2)} />
          <Stat label="Bogen bei r = 5 cm" value={fmt(rad * 5, 2)} unit="cm" />
        </>
      }
    >
      <div className="fig">
        <svg viewBox="0 0 340 330" role="img" aria-label="Bogenmaß als abgerollter Bogen">
          <circle
            cx={DIAL_CX}
            cy={DIAL_CY}
            r={DIAL_R}
            fill="rgba(255, 253, 248, 0.9)"
            stroke="var(--line-strong)"
            strokeWidth={1.4}
          />
          <path
            d={arcPathLocalDial(0, degrees)}
            fill="none"
            stroke="var(--accent)"
            strokeWidth={5}
            strokeLinecap="round"
          />
          <line
            x1={DIAL_CX}
            y1={DIAL_CY}
            x2={point[0]}
            y2={point[1]}
            stroke="var(--ink)"
            strokeWidth={1.6}
          />
          <circle cx={DIAL_CX} cy={DIAL_CY} r={2.8} fill="var(--ink)" />
          <circle cx={point[0]} cy={point[1]} r={4} fill="var(--accent)" />

          <text x={DIAL_CX} y={DIAL_CY - DIAL_R - 14} className="svg-label" textAnchor="middle">
            Winkel am Kreis
          </text>
          <text
            x={polar(DIAL_CX, DIAL_CY, DIAL_R + 18, degrees / 2)[0]}
            y={polar(DIAL_CX, DIAL_CY, DIAL_R + 18, degrees / 2)[1] + 4}
            className="svg-label svg-label--accent"
            textAnchor="middle"
          >
            {degrees}°
          </text>

          {/* abgerollter Bogen */}
          <text x={BAR_X} y={BAR_Y - 12} className="svg-label">
            abgerollter Bogen (r = 1)
          </text>
          <rect
            x={BAR_X}
            y={BAR_Y}
            width={BAR_W}
            height={10}
            rx={5}
            fill="var(--paper-3)"
            stroke="var(--line)"
          />
          <rect x={BAR_X} y={BAR_Y} width={barWidth} height={10} rx={5} fill="var(--accent)" />

          {[0, 0.25, 0.5, 0.75, 1].map((fraction) => {
            const x = BAR_X + BAR_W * fraction;
            const label =
              fraction === 0 ? '0' : fraction === 0.25 ? 'π/2' : fraction === 0.5 ? 'π' : fraction === 0.75 ? '3π/2' : '2π';
            return (
              <g key={fraction}>
                <line x1={x} y1={BAR_Y - 5} x2={x} y2={BAR_Y + 15} stroke="var(--line-strong)" strokeWidth={1} />
                <text
                  x={x}
                  y={BAR_Y + 28}
                  className="svg-label"
                  textAnchor={fraction === 0 ? 'start' : fraction === 1 ? 'end' : 'middle'}
                >
                  {label}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      <div className="controls">
        <Slider
          label="Winkel in Grad"
          value={degrees}
          min={0}
          max={360}
          step={1}
          unit="°"
          onChange={setDegrees}
        />

        <p className="hint">
          Eine volle Drehung sind 360° und gleichzeitig der Umfang 2π. Also ist
          180° = π. Die Bogenlänge am Einheitskreis ist genau der Winkel im Bogenmaß.
        </p>

        <div className="chips">
          {[30, 45, 60, 90, 180, 270, 360].map((value) => (
            <button
              type="button"
              key={value}
              className="chip"
              aria-pressed={degrees === value}
              onClick={() => setDegrees(value)}
            >
              {value}°
            </button>
          ))}
        </div>
      </div>
    </Lab>
  );
}

function arcPathLocalDial(a0: number, a1: number): string {
  if (a1 <= 0) return '';
  const steps = Math.max(2, Math.ceil((a1 - a0) / 1.5));
  let path = '';
  for (let i = 0; i <= steps; i += 1) {
    const angle = a0 + ((a1 - a0) * i) / steps;
    const [x, y] = polar(DIAL_CX, DIAL_CY, DIAL_R, angle);
    path += `${i === 0 ? 'M' : 'L'}${x.toFixed(2)} ${y.toFixed(2)} `;
  }
  return path.trim();
}
