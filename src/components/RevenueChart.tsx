import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, Legend
} from 'recharts';
import { revenueData } from '../data/mockData';

const CustomTooltip = ({ active, payload, label }: any) => {
  if (!active || !payload?.length) return null;
  return (
    <div className="rounded-xl border border-white/10 p-3 text-sm" style={{ background: '#1a1f35', backdropFilter: 'blur(10px)' }}>
      <p className="text-gray-300 font-semibold mb-2">{label}</p>
      {payload.map((p: any) => (
        <div key={p.dataKey} className="flex items-center gap-2 mb-1">
          <div className="w-2 h-2 rounded-full" style={{ background: p.color }} />
          <span className="text-gray-400 capitalize">{p.name}:</span>
          <span className="text-white font-medium">€{p.value.toLocaleString()}</span>
        </div>
      ))}
    </div>
  );
};

export default function RevenueChart() {
  return (
    <div className="rounded-2xl p-6 border border-white/5" style={{ background: 'linear-gradient(135deg, rgba(255,255,255,0.04) 0%, rgba(255,255,255,0.01) 100%)' }}>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-white font-semibold text-lg">Ingresos vs Objetivo</h3>
          <p className="text-gray-500 text-sm mt-0.5">Evolución anual 2026</p>
        </div>
        <div className="flex gap-2">
          {['1M', '3M', '6M', '1A'].map((t, i) => (
            <button key={t} className={`px-3 py-1 rounded-lg text-xs font-medium transition-all ${i === 3 ? 'bg-indigo-500/20 text-indigo-300 border border-indigo-500/30' : 'text-gray-500 hover:text-gray-300'}`}>{t}</button>
          ))}
        </div>
      </div>
      <ResponsiveContainer width="100%" height={280}>
        <AreaChart data={revenueData} margin={{ top: 5, right: 5, left: -20, bottom: 0 }}>
          <defs>
            <linearGradient id="gRevenue" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#6366f1" stopOpacity={0.3} />
              <stop offset="95%" stopColor="#6366f1" stopOpacity={0} />
            </linearGradient>
            <linearGradient id="gTarget" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#8b5cf6" stopOpacity={0.2} />
              <stop offset="95%" stopColor="#8b5cf6" stopOpacity={0} />
            </linearGradient>
            <linearGradient id="gExpenses" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#ec4899" stopOpacity={0.2} />
              <stop offset="95%" stopColor="#ec4899" stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
          <XAxis dataKey="month" tick={{ fill: '#6b7280', fontSize: 12 }} axisLine={false} tickLine={false} />
          <YAxis tick={{ fill: '#6b7280', fontSize: 12 }} axisLine={false} tickLine={false} tickFormatter={v => `€${v/1000}k`} />
          <Tooltip content={<CustomTooltip />} />
          <Legend wrapperStyle={{ paddingTop: 16, fontSize: 12, color: '#9ca3af' }} />
          <Area type="monotone" dataKey="revenue" name="Ingresos" stroke="#6366f1" strokeWidth={2.5} fill="url(#gRevenue)" dot={false} />
          <Area type="monotone" dataKey="target" name="Objetivo" stroke="#8b5cf6" strokeWidth={2} strokeDasharray="5 5" fill="url(#gTarget)" dot={false} />
          <Area type="monotone" dataKey="expenses" name="Gastos" stroke="#ec4899" strokeWidth={2} fill="url(#gExpenses)" dot={false} />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}
