import { LayoutDashboard, BarChart3, Users, ShoppingCart, Settings, Bell, Search, LogOut, Zap } from 'lucide-react';

const navItems = [
  { icon: LayoutDashboard, label: 'Dashboard', active: true },
  { icon: BarChart3, label: 'Analíticas', active: false },
  { icon: Users, label: 'Usuarios', active: false },
  { icon: ShoppingCart, label: 'Ventas', active: false },
];

const bottomItems = [
  { icon: Settings, label: 'Ajustes' },
  { icon: LogOut, label: 'Salir' },
];

export default function Sidebar() {
  return (
    <aside className="w-64 shrink-0 flex flex-col h-screen border-r border-white/5 sticky top-0" style={{ background: 'rgba(10,14,26,0.95)', backdropFilter: 'blur(20px)' }}>
      {/* Logo */}
      <div className="flex items-center gap-3 p-6 border-b border-white/5">
        <div className="w-9 h-9 rounded-xl flex items-center justify-center" style={{ background: 'linear-gradient(135deg, #6366f1, #8b5cf6)' }}>
          <Zap size={18} className="text-white" />
        </div>
        <div>
          <span className="text-white font-bold text-lg tracking-tight">Nexus</span>
          <span className="block text-xs text-gray-500">Analytics Pro</span>
        </div>
      </div>

      {/* Search */}
      <div className="px-4 py-4">
        <div className="flex items-center gap-2 rounded-xl px-3 py-2 border border-white/5" style={{ background: 'rgba(255,255,255,0.03)' }}>
          <Search size={14} className="text-gray-500 shrink-0" />
          <input
            className="bg-transparent text-sm text-gray-400 placeholder-gray-600 outline-none w-full"
            placeholder="Buscar..."
          />
          <kbd className="text-xs text-gray-600 bg-white/5 px-1.5 py-0.5 rounded font-mono shrink-0">⌘K</kbd>
        </div>
      </div>

      {/* Nav */}
      <nav className="flex-1 px-3 space-y-1">
        <p className="text-xs text-gray-600 font-medium px-3 py-2 uppercase tracking-widest">Menú</p>
        {navItems.map(({ icon: Icon, label, active }) => (
          <button
            key={label}
            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 group ${
              active
                ? 'text-white'
                : 'text-gray-500 hover:text-gray-300 hover:bg-white/3'
            }`}
            style={active ? { background: 'linear-gradient(135deg, rgba(99,102,241,0.2), rgba(139,92,246,0.1))', border: '1px solid rgba(99,102,241,0.2)' } : {}}
          >
            <Icon size={17} className={active ? 'text-indigo-400' : 'text-gray-600 group-hover:text-gray-400'} />
            {label}
            {active && <div className="ml-auto w-1.5 h-1.5 rounded-full bg-indigo-400" />}
          </button>
        ))}
      </nav>

      {/* Notification badge */}
      <div className="px-4 py-3">
        <div className="flex items-center gap-3 p-3 rounded-xl" style={{ background: 'rgba(99,102,241,0.08)', border: '1px solid rgba(99,102,241,0.15)' }}>
          <div className="relative">
            <Bell size={17} className="text-indigo-400" />
            <span className="absolute -top-1 -right-1 w-3.5 h-3.5 bg-rose-500 rounded-full text-white flex items-center justify-center" style={{ fontSize: 8 }}>3</span>
          </div>
          <div>
            <p className="text-xs text-white font-medium">3 alertas nuevas</p>
            <p className="text-xs text-gray-500">Ver notificaciones</p>
          </div>
        </div>
      </div>

      {/* Bottom */}
      <div className="px-3 pb-4 border-t border-white/5 pt-3 space-y-1">
        {bottomItems.map(({ icon: Icon, label }) => (
          <button key={label} className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm text-gray-500 hover:text-gray-300 hover:bg-white/3 transition-all">
            <Icon size={17} />
            {label}
          </button>
        ))}
      </div>

      {/* User */}
      <div className="p-4 border-t border-white/5">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-500 flex items-center justify-center text-white text-xs font-bold shrink-0">MO</div>
          <div className="flex-1 min-w-0">
            <p className="text-xs font-medium text-white truncate">Manuel Orta</p>
            <p className="text-xs text-gray-500 truncate">morta@us.es</p>
          </div>
        </div>
      </div>
    </aside>
  );
}
