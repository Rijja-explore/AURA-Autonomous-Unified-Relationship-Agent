import { useState } from 'react';
import { OPPORTUNITIES } from '../data';

function OpportunityCard({ opp }) {
  const [showExplain, setShowExplain] = useState(false);

  return (
    <div className="opp-card" style={{ '--opp-color': opp.color }}>
      <div className="opp-accent" style={{ background: opp.color }} />
      <div className="opp-hdr">
        <div className="opp-icon-box">{opp.icon}</div>
        <div style={{ flex: 1 }}>
          <div className="opp-title">{opp.title}</div>
          <div className="opp-desc">{opp.desc}</div>
        </div>
        <div className="opp-amount">
          <div className="opp-amount-val" style={{ color: opp.color }}>{opp.amount}</div>
          <div className="opp-amount-lbl">{opp.period}</div>
        </div>
      </div>

      <div className="opp-foot">
        <div style={{ fontSize: 11, color: 'var(--text-400)' }}>Confidence</div>
        <div className="conf-bar">
          <div className="conf-fill" style={{ width: `${opp.confidence}%`, background: opp.color }} />
        </div>
        <span style={{ fontSize: 11, fontWeight: 700, color: opp.color }}>{opp.confidence}%</span>
        
        <div className="opp-actions">
          <button className="opp-btn opp-btn-accept">✓ Accept</button>
          <button className="opp-btn opp-btn-explore">Explore</button>
          <button className="opp-btn opp-btn-dismiss">✕</button>
        </div>
      </div>

      <div className="explain-toggle" onClick={() => setShowExplain(!showExplain)}>
        <span>{showExplain ? '▾' : '▸'}</span> {showExplain ? 'Hide explanation' : 'Why did AURA find this? (Explainability Agent)'}
      </div>

      {showExplain && (
        <div className="explain-panel">
          <div className="explain-row">
            <div style={{ flex: 1 }}>
              <div className="explain-lbl">Why this opportunity?</div>
              <div className="explain-val">{opp.why}</div>
            </div>
            <div style={{ flex: 1 }}>
              <div className="explain-lbl">How to action it?</div>
              <div className="explain-val">{opp.how}</div>
            </div>
          </div>
          <div>
            <div className="explain-lbl">Alternatives considered</div>
            <div className="explain-val">{opp.alternatives}</div>
          </div>
        </div>
      )}
    </div>
  );
}

export default function Opportunities() {
  return (
    <div className="page">
      <div className="opp-summary">
        <div className="opp-sum-icon">💡</div>
        <div style={{ flex: 1 }}>
          <div className="opp-sum-value">₹1,04,820</div>
          <div className="opp-sum-label">Total annual savings identified by your Opportunity Discovery Agent</div>
        </div>
        <div className="opp-stats">
          <div className="opp-stat">
            <div className="opp-stat-v">5</div>
            <div className="opp-stat-l">Opportunities</div>
          </div>
          <div className="opp-stat">
            <div className="opp-stat-v">94%</div>
            <div className="opp-stat-l">Avg Confidence</div>
          </div>
          <div className="opp-stat">
            <div className="opp-stat-v">2</div>
            <div className="opp-stat-l">Accepted</div>
          </div>
        </div>
      </div>

      <div className="opportunities-list">
        {OPPORTUNITIES.map(opp => (
          <OpportunityCard key={opp.id} opp={opp} />
        ))}
      </div>
    </div>
  );
}
