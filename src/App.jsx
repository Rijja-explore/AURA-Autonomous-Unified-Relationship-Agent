import { useState } from 'react';
import Sidebar from './components/Sidebar';
import Topbar from './components/Topbar';
import Dashboard from './pages/Dashboard';
import Agents from './pages/Agents';
import Opportunities from './pages/Opportunities';
import Journey from './pages/Journey';
import TimeMachine from './pages/TimeMachine';
import Wellness from './pages/Wellness';

export default function App() {
  const [currentPage, setCurrentPage] = useState('dashboard');

  return (
    <>
      <div className="bg-mesh">
        <div className="bg-orb bg-orb-1" />
        <div className="bg-orb bg-orb-2" />
        <div className="bg-orb bg-orb-3" />
      </div>
      
      <div className="app-layout">
        <Sidebar current={currentPage} onChange={setCurrentPage} />
        
        <main className="main-area">
          <Topbar page={currentPage} onNavigate={setCurrentPage} />
          
          <div className="page-content">
            {currentPage === 'dashboard' && <Dashboard />}
            {currentPage === 'agents' && <Agents />}
            {currentPage === 'opportunities' && <Opportunities />}
            {currentPage === 'journey' && <Journey />}
            {currentPage === 'timemachine' && <TimeMachine />}
            {currentPage === 'wellness' && <Wellness />}
          </div>
        </main>
      </div>

      <div className="sbi-watermark">
        🏦 State Bank of India &nbsp;·&nbsp; SBI AURA v1.0 &nbsp;·&nbsp; Hackathon Demo 2026
      </div>
    </>
  );
}
