export type Vista = 'resumen' | 'balance';

const navItems: { label: string; vista: Vista | null }[] = [
  { label: 'Resumen', vista: 'resumen' },
  { label: 'Balance de situación', vista: 'balance' },
  { label: 'Analíticas', vista: null },
  { label: 'Usuarios', vista: null },
  { label: 'Ajustes', vista: null },
];

interface SidebarProps {
  vista: Vista;
  onNavigate: (vista: Vista) => void;
}

export default function Sidebar({ vista, onNavigate }: SidebarProps) {
  return (
    <aside className="sidebar">
      <div className="sidebar-brand">
        <div className="name">PAP-2026</div>
        <div className="sub">Cuadro de mando</div>
      </div>
      <nav>
        <p className="sidebar-label">Menú</p>
        {navItems.map(({ label, vista: destino }) => (
          <button
            key={label}
            type="button"
            className={`nav-item${destino === vista ? ' active' : ''}`}
            disabled={destino === null}
            onClick={destino ? () => onNavigate(destino) : undefined}
          >
            {label}
          </button>
        ))}
      </nav>
      <div className="sidebar-alert">
        <strong>3</strong> alertas pendientes de revisar
      </div>
      <div className="sidebar-user">
        <div className="who">Manuel Orta Pérez</div>
        <div>Universidad de Sevilla</div>
      </div>
    </aside>
  );
}
