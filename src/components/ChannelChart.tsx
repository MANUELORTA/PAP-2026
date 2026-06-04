import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from 'recharts';
import { channelData } from '../data/mockData';

const CustomTooltip = ({ active, payload }: any) => {
  if (!active || !payload?.length) return null;
  const d = payload[0].payload;
  return (
    <div className="rounded-xl border border-white/10 p-3 text-sm" style={{ background: '#1a1f35' }}>
      <div className="flex items-center gap-2">
        <div className="w-2.5 h-2.5 rounded-full" style={{ background: d.color }} />
        <span className="text-white font-medium">{d.name}</span>
        <span className="text-gray-400">{d.value}%</span>
      </div>
    </div>
  );
};

export default function ChannelChart() {
  const total = channelData.reduce((s, d) => s + d.value, 0);

  return (
    <div className="rounded-2xl p-6 border border-white/5" style={{ background: 'linear-gradient(135deg, rgba(255,255,255,0.04) 0%, rgba(255,255,255,0.01) 100%)' }}>
      <div className="mb-6">
        <h3 className="text-white font-semibold text-lg">Canales de Adquisición</h3>
        <p className="text-gray-500 text-sm mt-0.5">Distribución de tráfico</p>
      </div>
      <div className="flex items-center gap-6">
        <div className="relative flex-shrink-0" style={{ width: 160, height: 160 }}>
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={channelData}
                cx="50%" cy="50%"
                innerRadius={52} outerRadius={72}
                paddingAngle={3}
                dataKey="value"
                strokeWidth={0}
              >
                {channelData.map((d, i) => <Cell key={i} fill={d.color} />)}
              </Pie>
              <Tooltip content={<CustomTooltip />} />
            </PieChart>
          </ResponsiveContainer>
          <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
            <span className="text-2xl font-bold text-white">{total}%</span>
            <span className="text-xs text-gray-500">Total</span>
          </div>
        </div>
        <div className="flex-1 space-y-3">
          {channelData.map((d) => (
            <div key={d.name} className="flex items-center gap-3">
              <div className="w-2.5 h-2.5 rounded-full shrink-0" style={{ background: d.color }} />
              <div className="flex-1 min-w-0">
                <div className="flex justify-between items-center mb-1">
                  <span className="text-sm text-gray-300 truncate">{d.name}</span>
                  <span className="text-sm font-semibold text-white ml-2">{d.value}%</span>
                </div>
                <div className="h-1 rounded-full overflow-hidden" style={{ background: 'rgba(255,255,255,0.06)' }}>
                  <div className="h-full rounded-full transition-all duration-700" style={{ width: `${d.value}%`, background: d.color }} />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
