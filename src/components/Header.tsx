import { formatDate } from '../utils/format';

export default function Header() {
  return (
    <header className="header">
      <div>
        <h1>Cuadro de mando PAP-2026</h1>
        <div className="rule" />
        <p className="date">Fecha de consulta: {formatDate(new Date())}</p>
      </div>
      <div className="header-actions">
        <button className="btn" type="button">Ejercicio 2026</button>
        <button className="btn" type="button">Actualizar</button>
        <button className="btn btn-primary" type="button">Exportar</button>
      </div>
    </header>
  );
}
