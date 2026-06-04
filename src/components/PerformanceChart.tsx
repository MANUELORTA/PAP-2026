import { RadarChart, Radar, PolarGrid, PolarAngleAxis, ResponsiveContainer, Tooltip } from 'recharts';
import { performanceData } from '../data/mockData';

export default function PerformanceChart() {
  return (
    <div className="rounded-2xl p-6 border border-white/5" style={{ background: 'linear-gradient(135deg, rgba(255,255,255,0.04) 0%, rgba(255,255,255,0.01) 100%)' }}>
      <div className="mb-4">
        <h3 className="text-white font-semibold text-lg">Performance Score</h3>
        <p className="text-gray-500 text-sm mt-0.5">Métricas de calidad del producto</p>
      </div>
      <ResponsiveContainer width="100%" height={220}>
        <RadarChart data={performanceData} margin={{ top: 10, right: 20, bottom: 10, left: 20 }}>
          <PolarGrid stroke="rgba(255,255,255,0.08)" />
          <PolarAngleAxis dataKey="metric" tick={{ fill: '#9ca3af', fontSize: 11 }} />
          <Radar dataKey="value" stroke="#6366f1" fill="#6366f1" fillOpacity={0.25} strokeWidth={2} dot={{ r: 4, fill: '#6366f1' }} />
          <Tooltip
            contentStyle={{ background: '#1a1f35', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 12, color: '#fff', fontSize: 13 }}
            formatter={(v: any) => [`${v}/100`, 'Score']}
          />
        </RadarChart>
      </ResponsiveContainer>
      <div className="grid grid-cols-5 gap-2 mt-2">
        {performanceData.map((d) => (
          <div key={d.metric} className="text-center">
            <div className="text-lg font-bold text-white">{d.value}</div>
            <div className="text-xs text-gray-500">{d.metric}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
