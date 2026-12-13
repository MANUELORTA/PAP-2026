import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { trafficData } from '../data/mockData';
import { colors, axisTick, tooltipStyle } from '../theme';
import { formatNumber } from '../utils/format';

export default function TrafficChart() {
  return (
    <section className="panel">
      <div className="panel-head">
        <div>
          <h2 className="panel-title"><span className="num">2.</span>Tráfico semanal</h2>
          <p className="panel-sub">Visitas y conversiones por día</p>
        </div>
        <div className="legend">
          <span><span className="legend-swatch" style={{ background: colors.greyMid }} />Visitas</span>
          <span><span className="legend-swatch" style={{ background: colors.accent }} />Conversiones</span>
        </div>
      </div>
      <ResponsiveContainer width="100%" height={240}>
        <BarChart data={trafficData} margin={{ top: 5, right: 10, left: 10, bottom: 0 }} barGap={2}>
          <CartesianGrid stroke={colors.greyLight} vertical={false} />
          <XAxis dataKey="day" tick={axisTick} axisLine={{ stroke: colors.border }} tickLine={false} />
          <YAxis tick={axisTick} axisLine={false} tickLine={false} tickFormatter={(v: number) => formatNumber(v)} width={56} />
          <Tooltip contentStyle={tooltipStyle} cursor={{ fill: colors.background }} formatter={(v) => formatNumber(Number(v))} />
          <Bar dataKey="visitas" name="Visitas" fill={colors.greyMid} maxBarSize={32} isAnimationActive={false} />
          <Bar dataKey="conversiones" name="Conversiones" fill={colors.accent} maxBarSize={32} isAnimationActive={false} />
        </BarChart>
      </ResponsiveContainer>
      <p className="panel-source">Fuente: datos de ejemplo (src/data/mockData.ts)</p>
    </section>
  );
}
