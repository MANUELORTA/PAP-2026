import { TrendingUp, TrendingDown, Euro, Users, Target, ShoppingBag } from 'lucide-react';

const icons: Record<string, React.ComponentType<{ size?: number; className?: string; style?: React.CSSProperties }>> = {
  euro: Euro,
  users: Users,
  target: Target,
  shopping: ShoppingBag,
};

interface KpiCardProps {
  label: string;
  value: string;
  change: number;
  icon: string;
  color: string;
  index: number;
}

export default function KpiCard({ label, value, change, icon, color, index }: KpiCardProps) {
  const Icon = icons[icon];
  const isPositive = change >= 0;

  return (
    <div
      className="relative overflow-hidden rounded-2xl p-6 border border-white/5 group cursor-default"
      style={{
        background: 'linear-gradient(135deg, rgba(255,255,255,0.04) 0%, rgba(255,255,255,0.01) 100%)',
        animationDelay: `${index * 100}ms`,
        backdropFilter: 'blur(10px)',
      }}
    >
      {/* Glow background */}
      <div
        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl"
        style={{ background: `radial-gradient(circle at 50% 0%, ${color}22 0%, transparent 70%)` }}
      />

      {/* Top pulse dot */}
      <div className="absolute top-4 right-4">
        <div className="relative w-2 h-2">
          <div className="absolute inset-0 rounded-full" style={{ background: color, opacity: 0.5, animation: 'pulse-ring 2s ease-out infinite' }} />
          <div className="w-2 h-2 rounded-full" style={{ background: color }} />
        </div>
      </div>

      <div className="flex items-start gap-4">
        <div
          className="flex items-center justify-center w-12 h-12 rounded-xl shrink-0"
          style={{ background: `${color}22`, border: `1px solid ${color}44` }}
        >
          <Icon size={22} style={{ color }} />
        </div>
        <div className="flex-1 min-w-0">
          <p className="text-sm text-gray-400 font-medium truncate">{label}</p>
          <p className="text-2xl font-bold text-white mt-1 count-up tracking-tight">{value}</p>
          <div className={`flex items-center gap-1 mt-2 text-sm font-medium ${isPositive ? 'text-emerald-400' : 'text-rose-400'}`}>
            {isPositive ? <TrendingUp size={14} /> : <TrendingDown size={14} />}
            <span>{isPositive ? '+' : ''}{change}% vs mes anterior</span>
          </div>
        </div>
      </div>

      {/* Bottom shimmer bar */}
      <div className="absolute bottom-0 left-0 right-0 h-0.5 shimmer" style={{ background: `linear-gradient(90deg, transparent, ${color}66, transparent)` }} />
    </div>
  );
}
