export default function Sidebar({ current, onChange }) {
  const navItems = [
    { id: 'dashboard', icon: '⬡', label: 'Financial Twin', section: 'Core' },
    { id: 'agents', icon: '◎', label: 'AI Agents Hub', badge: '10', badgeClass: 'cyan', section: null },
    { id: 'opportunities', icon: '◈', label: 'Opportunities', badge: '5', section: null },
    { id: 'journey', icon: '⟳', label: 'Journey Orchestrator', section: 'Intelligence' },
    { id: 'timemachine', icon: '◷', label: 'Time Machine', badge: '✦', badgeClass: 'blue', section: null },
    { id: 'wellness', icon: '◉', label: 'Wellness & Goals', section: null },
  ];

  let lastSection = null;
  return (
    <aside className="sidebar">
      {/* Logo */}
      <div className="sidebar-logo">
        <div className="logo-badge">
          <div className="logo-icon">A</div>
          <div>
            <div className="logo-name">SBI AURA</div>
            <div className="logo-sub">Autonomous Unified Relationship Agent</div>
          </div>
        </div>
      </div>

      {/* User */}
      <div className="sidebar-user">
        <div className="user-avatar">RK</div>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div className="user-name">Rajesh Kumar</div>
          <div className="user-acno">•••• 4821</div>
        </div>
        <div className="twin-pulse" title="Financial Twin Active" />
      </div>

      {/* Nav */}
      <nav className="sidebar-nav">
        {navItems.map(item => {
          const showSection = item.section && item.section !== lastSection;
          if (item.section) lastSection = item.section;
          return (
            <div key={item.id}>
              {showSection && <div className="nav-section-label">{item.section}</div>}
              <div
                className={`nav-item ${current === item.id ? 'active' : ''}`}
                onClick={() => onChange(item.id)}
              >
                <span className="nav-icon">{item.icon}</span>
                {item.label}
                {item.badge && (
                  <span className={`nav-badge ${item.badgeClass || ''}`}>{item.badge}</span>
                )}
              </div>
            </div>
          );
        })}
      </nav>

      {/* Footer */}
      <div className="sidebar-footer">
        <div className="health-bar-row">
          <span>Financial Health</span>
          <div className="health-bar-track">
            <div className="health-bar-fill" />
          </div>
          <span style={{ color: 'var(--cyan)', fontWeight: 700 }}>78</span>
        </div>
        <div className="health-meta">
          <span>Good Standing</span>
          <span>↑ 4 pts this month</span>
        </div>
      </div>
    </aside>
  );
}
