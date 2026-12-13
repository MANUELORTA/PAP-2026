import { useState } from 'react';
import Sidebar, { type Vista } from './components/Sidebar';
import Header from './components/Header';
import KpiCard from './components/KpiCard';
import RevenueChart from './components/RevenueChart';
import TrafficChart from './components/TrafficChart';
import ChannelChart from './components/ChannelChart';
import PerformanceChart from './components/PerformanceChart';
import ActivityFeed from './components/ActivityFeed';
import BalanceView from './components/BalanceView';
import { kpiData } from './data/mockData';
import { formatDate } from './utils/format';

const titulos: Record<Vista, string> = {
  resumen: 'Cuadro de mando PAP-2026',
  balance: 'Balance de situación',
};

function Resumen() {
  return (
    <>
      <div className="grid-4">
        {kpiData.map((kpi) => (
          <KpiCard key={kpi.label} label={kpi.label} value={kpi.value} kind={kpi.kind} change={kpi.change} highlight={kpi.key} />
        ))}
      </div>
      <RevenueChart />
      <div className="grid-5">
        <div className="span-3"><TrafficChart /></div>
        <div className="span-2"><ChannelChart /></div>
      </div>
      <div className="grid-5">
        <div className="span-2"><PerformanceChart /></div>
        <div className="span-3"><ActivityFeed /></div>
      </div>
    </>
  );
}

export default function App() {
  const [vista, setVista] = useState<Vista>('resumen');
  return (
    <div className="layout">
      <Sidebar vista={vista} onNavigate={setVista} />
      <main className="main">
        <Header title={titulos[vista]} />
        <div className="content">{vista === 'resumen' ? <Resumen /> : <BalanceView />}</div>
        <footer className="footer">Manuel Orta Pérez · Universidad de Sevilla · {formatDate(new Date())}</footer>
      </main>
    </div>
  );
}
