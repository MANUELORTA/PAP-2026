import { performanceData } from '../data/mockData';
import { formatNumber } from '../utils/format';

export default function PerformanceChart() {
  const min = Math.min(...performanceData.map((d) => d.value));
  return (
    <section className="panel">
      <div className="panel-head">
        <div>
          <h2 className="panel-title"><span className="num">4.</span>Indicadores de calidad</h2>
          <p className="panel-sub">Puntuación sobre 100. En rojo, el indicador más bajo</p>
        </div>
      </div>
      <div className="bars">
        {performanceData.map((d) => (
          <div key={d.metric} className="bar-row">
            <span>{d.metric}</span>
            <div className="bar-track">
              <div className={`bar-fill${d.value === min ? ' key' : ''}`} style={{ width: `${d.value}%` }} />
            </div>
            <span className="bar-value">{formatNumber(d.value)}</span>
          </div>
        ))}
      </div>
      <p className="panel-source">Fuente: datos de ejemplo (src/data/mockData.ts)</p>
    </section>
  );
}
