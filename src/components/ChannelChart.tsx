import { channelData } from '../data/mockData';
import { formatPercent } from '../utils/format';

export default function ChannelChart() {
  const max = Math.max(...channelData.map((d) => d.value));
  return (
    <section className="panel">
      <div className="panel-head">
        <div>
          <h2 className="panel-title"><span className="num">3.</span>Canales de adquisición</h2>
          <p className="panel-sub">Porcentaje del tráfico total</p>
        </div>
      </div>
      <div className="bars">
        {channelData.map((d) => (
          <div key={d.name} className="bar-row">
            <span>{d.name}</span>
            <div className="bar-track">
              <div className={`bar-fill${d.value === max ? ' key' : ''}`} style={{ width: `${(d.value / max) * 100}%` }} />
            </div>
            <span className="bar-value">{formatPercent(d.value, 0)}</span>
          </div>
        ))}
      </div>
      <p className="panel-source">Fuente: datos de ejemplo (src/data/mockData.ts)</p>
    </section>
  );
}
