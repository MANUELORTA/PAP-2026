import Sidebar from './components/Sidebar';
import Header from './components/Header';
import KpiCard from './components/KpiCard';
import RevenueChart from './components/RevenueChart';
import TrafficChart from './components/TrafficChart';
import ChannelChart from './components/ChannelChart';
import PerformanceChart from './components/PerformanceChart';
import ActivityFeed from './components/ActivityFeed';
import { kpiData } from './data/mockData';
import { formatDate } from './utils/format';

export default function App() {
  return (
    <div className="layout">
      <Sidebar />
      <main className="main">
        <Header />
        <div className="content">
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
        </div>
        <footer className="footer">Manuel Orta Pérez · Universidad de Sevilla · {formatDate(new Date())}</footer>
      </main>
    </div>
  );
}
