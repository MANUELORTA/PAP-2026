import { recentActivity } from '../data/mockData';
import { formatDate, formatEuro } from '../utils/format';

export default function ActivityFeed() {
  return (
    <section className="panel">
      <div className="panel-head">
        <div>
          <h2 className="panel-title"><span className="num">5.</span>Actividad reciente</h2>
          <p className="panel-sub">Últimas operaciones registradas</p>
        </div>
      </div>
      <table className="data">
        <thead>
          <tr>
            <th>Fecha</th>
            <th>Usuario</th>
            <th>Operación</th>
            <th className="num">Importe</th>
            <th>Estado</th>
          </tr>
        </thead>
        <tbody>
          {recentActivity.map((item) => (
            <tr key={item.id}>
              <td>{formatDate(new Date(`${item.date}T00:00:00`))}</td>
              <td>{item.user}</td>
              <td>{item.action}</td>
              <td className={`num${item.amount !== null && item.amount < 0 ? ' neg' : ''}`}>
                {item.amount === null ? '-' : formatEuro(item.amount, 2)}
              </td>
              <td className={item.status === 'Incidencia' ? 'neg' : undefined}>{item.status}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <p className="panel-source">Fuente: datos de ejemplo (src/data/mockData.ts)</p>
    </section>
  );
}
