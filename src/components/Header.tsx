import { Calendar, RefreshCw, Download } from 'lucide-react';

export default function Header() {
  const today = new Date().toLocaleDateString('es-ES', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });

  return (
    <header className="flex items-center justify-between py-6 px-8 border-b border-white/5">
      <div>
        <h1 className="text-2xl font-bold text-white tracking-tight">Dashboard</h1>
        <p className="text-sm text-gray-500 mt-0.5 capitalize">{today}</p>
      </div>
      <div className="flex items-center gap-3">
        <button className="flex items-center gap-2 px-4 py-2 rounded-xl text-sm text-gray-400 border border-white/8 hover:border-white/15 hover:text-white transition-all" style={{ background: 'rgba(255,255,255,0.03)' }}>
          <Calendar size={15} />
          <span>Jun 2026</span>
        </button>
        <button className="flex items-center gap-2 px-4 py-2 rounded-xl text-sm text-gray-400 border border-white/8 hover:border-white/15 hover:text-white transition-all" style={{ background: 'rgba(255,255,255,0.03)' }}>
          <RefreshCw size={14} />
          <span>Actualizar</span>
        </button>
        <button className="flex items-center gap-2 px-4 py-2 rounded-xl text-sm text-white font-medium transition-all hover:opacity-90" style={{ background: 'linear-gradient(135deg, #6366f1, #8b5cf6)' }}>
          <Download size={14} />
          <span>Exportar</span>
        </button>
      </div>
    </header>
  );
}
