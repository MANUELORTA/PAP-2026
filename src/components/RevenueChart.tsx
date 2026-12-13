import { useState } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { revenueData } from '../data/mockData';
import { colors, axisTick, tooltipStyle } from '../theme';
import { formatEuro, formatThousands } from '../utils/format';

const ranges = [
  { key: '3M', months: 3 },
  { key: '6M', months: 6 },
  { key: '1A', months: 12 },
];

const series = [
  { key: 'revenue', name: 'Ingresos', color: colors.accent, dash: undefined, width: 2.5 },
  { key: 'target', name: 'Objetivo', color: colors.secondary, dash: '5 4', width: 2 },
  { key: 'expenses', name: 'Gastos', color: colors.greyMid, dash: undefined, width: 2 },
];

export default function RevenueChart() {
  const [range, setRange] = useState('1A');
  const months = ranges.find((r) => r.key === range)?.months ?? 12;
  const data = revenueData.slice(-months);

  return (
    <section className="panel">
      <div className="panel-head">
        <div>
          <h2 className="panel-title"><span className="num">1.</span>Ingresos frente a objetivo</h2>
          <p className="panel-sub">Evolución mensual del ejercicio 2026, en euros</p>
        </div>
        <div className="header-actions">
          {ranges.map((r) => (
            <button key={r.key} type="button" className={`btn${r.key === range ? ' selected' : ''}`} onClick={() => setRange(r.key)}>
              {r.key}
            </button>
          ))}
        </div>
      </div>
      <div className="legend" style={{ marginBottom: 8 }}>
        {series.map((s) => (
          <span key={s.key}><span className="legend-swatch" style={{ background: s.color }} />{s.name}</span>
        ))}
      </div>
      <ResponsiveContainer width="100%" height={280}>
        <LineChart data={data} margin={{ top: 5, right: 10, left: 10, bottom: 0 }}>
          <CartesianGrid stroke={colors.greyLight} vertical={false} />
          <XAxis dataKey="month" tick={axisTick} axisLine={{ stroke: colors.border }} tickLine={false} />
          <YAxis tick={axisTick} axisLine={false} tickLine={false} tickFormatter={(v: number) => formatThousands(v)} width={60} />
          <Tooltip contentStyle={tooltipStyle} formatter={(v) => formatEuro(Number(v), 2)} />
          {series.map((s) => (
            <Line key={s.key} type="linear" dataKey={s.key} name={s.name} stroke={s.color} strokeWidth={s.width} strokeDasharray={s.dash} dot={false} isAnimationActive={false} />
          ))}
        </LineChart>
      </ResponsiveContainer>
      <p className="panel-source">Fuente: datos de ejemplo (src/data/mockData.ts)</p>
    </section>
  );
}
