// Datos de ejemplo. Sustituir por los datos reales del encargo.

export const revenueData = [
  { month: 'Ene', revenue: 42000, target: 40000, expenses: 28000 },
  { month: 'Feb', revenue: 47500, target: 45000, expenses: 30000 },
  { month: 'Mar', revenue: 51000, target: 48000, expenses: 31500 },
  { month: 'Abr', revenue: 49000, target: 50000, expenses: 33000 },
  { month: 'May', revenue: 58000, target: 53000, expenses: 34500 },
  { month: 'Jun', revenue: 63000, target: 57000, expenses: 36000 },
  { month: 'Jul', revenue: 61000, target: 60000, expenses: 37500 },
  { month: 'Ago', revenue: 71000, target: 64000, expenses: 39000 },
  { month: 'Sep', revenue: 68000, target: 67000, expenses: 40500 },
  { month: 'Oct', revenue: 79000, target: 71000, expenses: 42000 },
  { month: 'Nov', revenue: 83000, target: 76000, expenses: 44000 },
  { month: 'Dic', revenue: 91000, target: 82000, expenses: 46000 },
];

export const trafficData = [
  { day: 'Lun', visitas: 4200, conversiones: 320 },
  { day: 'Mar', visitas: 5800, conversiones: 410 },
  { day: 'Mié', visitas: 5100, conversiones: 390 },
  { day: 'Jue', visitas: 6300, conversiones: 480 },
  { day: 'Vie', visitas: 7200, conversiones: 540 },
  { day: 'Sáb', visitas: 4900, conversiones: 290 },
  { day: 'Dom', visitas: 3800, conversiones: 210 },
];

export const channelData = [
  { name: 'Orgánico', value: 38 },
  { name: 'Directo', value: 24 },
  { name: 'Social', value: 19 },
  { name: 'Email', value: 12 },
  { name: 'Referido', value: 7 },
];

export const performanceData = [
  { metric: 'Velocidad', value: 87 },
  { metric: 'SEO', value: 92 },
  { metric: 'Accesibilidad', value: 78 },
  { metric: 'Experiencia de usuario', value: 94 },
  { metric: 'Seguridad', value: 96 },
];

export type ActivityStatus = 'Completado' | 'Informativo' | 'Pendiente' | 'Incidencia';

export const recentActivity: {
  id: number;
  date: string;
  user: string;
  action: string;
  amount: number | null;
  status: ActivityStatus;
}[] = [
  { id: 1, date: '2026-12-12', user: 'Ana García', action: 'Pedido 4821 completado', amount: 1234.56, status: 'Completado' },
  { id: 2, date: '2026-12-12', user: 'Carlos López', action: 'Alta en plan premium', amount: 299.0, status: 'Informativo' },
  { id: 3, date: '2026-12-11', user: 'María Torres', action: 'Incidencia de soporte abierta', amount: null, status: 'Pendiente' },
  { id: 4, date: '2026-12-11', user: 'Pedro Ruiz', action: 'Baja de suscripción', amount: -89.9, status: 'Incidencia' },
  { id: 5, date: '2026-12-10', user: 'Lucía Martín', action: 'Cambio de plan', amount: 150.0, status: 'Completado' },
  { id: 6, date: '2026-12-10', user: 'Diego Silva', action: 'Nuevo usuario registrado', amount: null, status: 'Informativo' },
];

export const kpiData = [
  { label: 'Ingresos totales', value: revenueData.reduce((s, d) => s + d.revenue, 0), kind: 'euro' as const, change: 18.4, key: true },
  { label: 'Usuarios activos', value: 24891, kind: 'number' as const, change: 12.1, key: false },
  { label: 'Conversiones', value: 3420, kind: 'number' as const, change: 7.3, key: false },
  { label: 'Ticket medio', value: 223.4, kind: 'euro' as const, change: -2.8, key: false },
];
