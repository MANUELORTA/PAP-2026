import { formatEuro, formatNumber, formatPercent } from '../utils/format';

interface KpiCardProps {
  label: string;
  value: number;
  kind: 'euro' | 'number';
  change: number;
  highlight: boolean;
}

export default function KpiCard({ label, value, kind, change, highlight }: KpiCardProps) {
  const shown = kind === 'euro' ? formatEuro(value, 2) : formatNumber(value);
  return (
    <div className="panel">
      <p className="kpi-label">{label}</p>
      <p className={`kpi-value${highlight ? ' key' : ''}`}>{shown}</p>
      <p className="kpi-change">
        <span className={change < 0 ? 'neg' : undefined}>{formatPercent(change, 1, true)}</span> respecto al mes anterior
      </p>
    </div>
  );
}
