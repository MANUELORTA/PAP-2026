const navItems = [
  { label: 'Resumen', active: true },
  { label: 'Analíticas', active: false },
  { label: 'Usuarios', active: false },
  { label: 'Ventas', active: false },
  { label: 'Ajustes', active: false },
];

export default function Sidebar() {
  return (
    <aside className="sidebar">
      <div className="sidebar-brand">
        <div className="name">PAP-2026</div>
        <div className="sub">Cuadro de mando</div>
      </div>
      <nav>
        <p className="sidebar-label">Menú</p>
        {navItems.map(({ label, active }) => (
          <button key={label} type="button" className={`nav-item${active ? ' active' : ''}`}>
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
