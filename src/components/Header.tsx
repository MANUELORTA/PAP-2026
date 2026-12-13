import { formatDate } from '../utils/format';

interface HeaderProps {
  title: string;
}

export default function Header({ title }: HeaderProps) {
  return (
    <header className="header">
      <div>
        <h1>{title}</h1>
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
