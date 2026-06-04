import './index.css';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import KpiCard from './components/KpiCard';
import RevenueChart from './components/RevenueChart';
import TrafficChart from './components/TrafficChart';
import ChannelChart from './components/ChannelChart';
import PerformanceChart from './components/PerformanceChart';
import ActivityFeed from './components/ActivityFeed';
import { kpiData } from './data/mockData';

export default function App() {
  return (
    <div className="flex h-screen overflow-hidden" style={{ background: '#0a0e1a' }}>
      <Sidebar />

      <main className="flex-1 flex flex-col overflow-hidden">
        <Header />

        <div className="flex-1 overflow-y-auto px-8 py-6 space-y-6">
          {/* KPI Cards */}
          <div className="grid grid-cols-4 gap-4">
            {kpiData.map((kpi, i) => (
              <KpiCard key={kpi.label} {...kpi} index={i} />
            ))}
          </div>

          {/* Revenue chart full width */}
          <RevenueChart />

          {/* Traffic + Channels */}
          <div className="grid grid-cols-5 gap-4">
            <div className="col-span-3">
              <TrafficChart />
            </div>
            <div className="col-span-2">
              <ChannelChart />
            </div>
          </div>

          {/* Radar + Activity */}
          <div className="grid grid-cols-5 gap-4 pb-6">
            <div className="col-span-2">
              <PerformanceChart />
            </div>
            <div className="col-span-3">
              <ActivityFeed />
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
