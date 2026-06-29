import { useState, useEffect } from 'react';
import { JOURNEY_PHASE1, JOURNEY_PHASE2 } from '../data';

export default function Journey() {
  const [progress, setProgress] = useState(0);
  
  useEffect(() => {
    // Animate progress bar on mount
    const timer = setTimeout(() => setProgress(25), 300);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="page">
      <div className="journey-hero">
        <div className="journey-hdr">
          <div className="journey-icon">🗺️</div>
          <div style={{ flex: 1 }}>
            <div className="journey-headline">Home Purchase — 12-Week Journey</div>
            <div className="journey-sub">Orchestrated by your Journey Orchestrator Agent • Started: June 2026</div>
          </div>
          <div style={{ textAlign: 'right' }}>
            <span className="tag tag-purple">● Active Journey</span>
            <div style={{ fontSize: 12, color: 'var(--text-400)', marginTop: 6 }}>Week 3 of 12</div>
          </div>
        </div>
        
        <div className="journey-prog-bar">
          <div className="journey-prog-fill" style={{ width: `${progress}%` }} />
        </div>
        
        <div className="journey-meta">
          <span>Progress: <strong>Week 3/12</strong></span>
          <span>Completion: <strong>September 2026</strong></span>
          <span>Savings target: <strong>₹4.2L</strong></span>
          <span>Loan readiness: <strong>72%</strong></span>
        </div>
      </div>

      {/* Phase 1 */}
      <div className="section-header mb-12">
        <div>
          <div className="section-title">Phase 1 — Foundation (Weeks 1–6)</div>
          <div className="section-subtitle">Building your financial profile for loan eligibility</div>
        </div>
      </div>
      
      <div className="timeline-wrap">
        <div className="timeline-connector" />
        <div className="timeline-steps">
          {JOURNEY_PHASE1.map(s => (
            <div key={s.week} className="t-step">
              <div className={`step-circle ${s.status}`}>{s.icon}</div>
              <div className="step-wk">Week {s.week}</div>
              <div className="step-lbl">{s.label}</div>
            </div>
          ))}
        </div>
      </div>
      <div className="journey-detail-grid">
        {JOURNEY_PHASE1.map(s => (
          <div key={s.week} className={`j-detail ${s.status === 'done' ? 'done' : s.status === 'active' ? 'active' : ''}`}>
            <div className="j-detail-text">{s.action}</div>
            <div className="j-detail-badge">🤖 {s.agentTag}</div>
          </div>
        ))}
      </div>

      {/* Phase 2 */}
      <div className="section-header mb-12">
        <div>
          <div className="section-title">Phase 2 — Execution (Weeks 7–12)</div>
          <div className="section-subtitle">Applying and securing your loan with the best terms</div>
        </div>
      </div>
      
      <div className="timeline-wrap">
        <div className="timeline-connector" />
        <div className="timeline-steps">
          {JOURNEY_PHASE2.map(s => (
            <div key={s.week} className="t-step">
              <div className={`step-circle ${s.status}`}>{s.icon}</div>
              <div className="step-wk">Week {s.week}</div>
              <div className="step-lbl">{s.label}</div>
            </div>
          ))}
        </div>
      </div>
      <div className="journey-detail-grid">
        {JOURNEY_PHASE2.map(s => (
          <div key={s.week} className={`j-detail ${s.status === 'done' ? 'done' : s.status === 'active' ? 'active' : ''}`}>
            <div className="j-detail-text">{s.action}</div>
            <div className="j-detail-badge">🤖 {s.agentTag}</div>
          </div>
        ))}
      </div>

    </div>
  );
}
