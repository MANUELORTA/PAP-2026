import { recentActivity } from '../data/mockData';

const statusStyles: Record<string, { dot: string; bg: string }> = {
  success: { dot: 'bg-emerald-400', bg: 'bg-emerald-400/10' },
  info:    { dot: 'bg-blue-400',    bg: 'bg-blue-400/10'    },
  warning: { dot: 'bg-amber-400',   bg: 'bg-amber-400/10'   },
  error:   { dot: 'bg-rose-400',    bg: 'bg-rose-400/10'    },
};

export default function ActivityFeed() {
  return (
    <div className="rounded-2xl p-6 border border-white/5" style={{ background: 'linear-gradient(135deg, rgba(255,255,255,0.04) 0%, rgba(255,255,255,0.01) 100%)' }}>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-white font-semibold text-lg">Actividad Reciente</h3>
          <p className="text-gray-500 text-sm mt-0.5">Últimas acciones de usuarios</p>
        </div>
        <button className="text-xs text-indigo-400 hover:text-indigo-300 transition-colors font-medium">Ver todo →</button>
      </div>
      <div className="space-y-3">
        {recentActivity.map((item) => {
          const s = statusStyles[item.status];
          return (
            <div
              key={item.id}
              className="flex items-center gap-3 p-3 rounded-xl group hover:bg-white/3 transition-all duration-200 cursor-default"
            >
              <div className={`w-9 h-9 rounded-xl flex items-center justify-center text-xs font-bold shrink-0 ${s.bg}`}>
                <span className="text-white/80">{item.avatar}</span>
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-white truncate">{item.user}</p>
                <p className="text-xs text-gray-500 truncate">{item.action}</p>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <span className="text-xs text-gray-600">{item.time}</span>
                <div className={`w-1.5 h-1.5 rounded-full ${s.dot}`} />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
