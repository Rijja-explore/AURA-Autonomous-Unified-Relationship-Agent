const PAGE_META = {
  dashboard:    { title: 'Financial Twin Dashboard',    sub: 'Your AI is continuously working to grow your wealth' },
  agents:       { title: 'AI Agents Hub',               sub: '10 specialized agents collaborating behind the scenes' },
  opportunities:{ title: 'Opportunity Discovery',       sub: '5 opportunities identified · ₹1,04,820 annual savings potential' },
  journey:      { title: 'Journey Orchestrator',        sub: 'Your 12-week Home Purchase roadmap — Week 3 Active' },
  timemachine:  { title: 'Financial Time Machine',      sub: 'Simulate your future across multiple financial scenarios' },
  wellness:     { title: 'Financial Wellness & Goals',  sub: 'Tracking your financial health, goals, and achievements' },
};

export default function Topbar({ page, onNavigate }) {
  const { title, sub } = PAGE_META[page] || {};
  return (
    <header className="topbar">
      <div className="topbar-left">
        <div className="topbar-title">{title}</div>
        <div className="topbar-subtitle">{sub}</div>
      </div>
      <div className="topbar-actions">
        <div className="aura-live">
          <div className="aura-live-dot" />
          AURA Active
        </div>
        <button className="btn-icon" title="Notifications" style={{ position: 'relative' }}>
          🔔
          <span style={{
            position: 'absolute', top: 6, right: 6,
            width: 8, height: 8, background: 'var(--rose)',
            borderRadius: '50%', border: '2px solid var(--bg-800)',
            boxShadow: '0 0 8px var(--rose)'
          }} />
        </button>
        <button className="btn-icon" title="Settings">⚙</button>
        <button className="btn-gold" onClick={() => onNavigate('timemachine')}>
          ⏳ Time Machine
        </button>
      </div>
    </header>
  );
}
