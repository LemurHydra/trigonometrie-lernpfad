import type { ReactNode } from 'react';
import { fmt } from '../lib/math';

export function Lab({
  title,
  tag = 'interaktiv',
  children,
  footer,
}: {
  title: string;
  tag?: string;
  children: ReactNode;
  footer?: ReactNode;
}) {
  return (
    <div className="lab">
      <div className="lab__head">
        <h3 className="lab__title">{title}</h3>
        <span className="lab__tag">{tag}</span>
      </div>
      <div className="lab__body">{children}</div>
      {footer ? <div className="lab__footer">{footer}</div> : null}
    </div>
  );
}

export function Slider({
  label,
  value,
  min,
  max,
  step = 1,
  unit = '',
  digits = 0,
  onChange,
}: {
  label: string;
  value: number;
  min: number;
  max: number;
  step?: number;
  unit?: string;
  digits?: number;
  onChange: (value: number) => void;
}) {
  return (
    <label className="field">
      <span className="field__head">
        <span className="field__name">{label}</span>
        <span className="field__val">
          {fmt(value, digits)}
          {unit ? ` ${unit}` : ''}
        </span>
      </span>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(event) => onChange(Number(event.target.value))}
      />
    </label>
  );
}

export function Stat({
  label,
  value,
  unit,
  accent = false,
  wide = false,
}: {
  label: string;
  value: ReactNode;
  unit?: string;
  accent?: boolean;
  wide?: boolean;
}) {
  return (
    <div
      className={`stat${accent ? ' stat--accent' : ''}${wide ? ' stat--wide' : ''}`}
    >
      <span className="stat__k">{label}</span>
      <span className="stat__v">
        {value}
        {unit ? <small> {unit}</small> : null}
      </span>
    </div>
  );
}

export function EmptyFigure({ text }: { text: string }) {
  return (
    <div
      style={{
        display: 'grid',
        placeItems: 'center',
        textAlign: 'center',
        padding: '28px 18px',
        color: 'var(--muted)',
        fontSize: '0.84rem',
        lineHeight: 1.6,
        minHeight: 180,
      }}
    >
      {text}
    </div>
  );
}
