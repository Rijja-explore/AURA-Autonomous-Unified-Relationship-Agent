import { useState } from 'react';
import { AGENTS } from '../data';

function AgentCard({ agent, isSelected, onClick }) {
  const statusClass = agent.status === 'active' ? 's-active' : agent.status === 'learning' ? 's-learning' : 's-idle';
  const statusLabel = agent.status.charAt(0).toUpperCase() + agent.status.slice(1);
  return (
    <div className={`agent-card ${isSelected ? 'selected' : ''}`} style={{ '--agent-clr': agent.color }} onClick={onClick}>
      <div className="agent-hdr">
        <div className="agent-icon-box">{agent.icon}</div>
        <div>
          <div className="agent-name">{agent.name}</div>
          <div className="agent-role">{agent.role}</div>
        </div>
      </div>
      <div className="agent-foot">
        <div className={`agent-status ${statusClass}`}>{statusLabel}</div>
        <div className="agent-last" title={agent.lastAction}>{agent.lastAction}</div>
      </div>
    </div>
  );
}

export default function Agents() {
  const [selectedId, setSelectedId] = useState(null);
  const left = AGENTS.slice(0, 5);
  const right = AGENTS.slice(5, 10);
  const selectedAgent = AGENTS.find(a => a.id === selectedId);

  return (
    <div className="page">
      <div className="agents-network">
        <div className="agent-cards-col">
          {left.map(a => <AgentCard key={a.id} agent={a} isSelected={selectedId === a.id} onClick={() => setSelectedId(a.id)} />)}
        </div>

        <div className="brain-center" style={{ position: 'sticky', top: 0 }}>
          <div className="brain-visual">
            <div className="brain-outer" />
            <div className="brain-mid" />
            <div className="brain-core">
              <div className="brain-core-icon">🧠</div>
              <div className="brain-core-label">FINANCIAL<br />TWIN</div>
              <div className="brain-core-sub">247 updates today</div>
            </div>
          </div>
          <div className="brain-hint">
            All agents share a unified<br />view of your financial identity
          </div>
        </div>

        <div className="agent-cards-col">
          {right.map(a => <AgentCard key={a.id} agent={a} isSelected={selectedId === a.id} onClick={() => setSelectedId(a.id)} />)}
        </div>
      </div>

      {selectedAgent && (
        <div className="agent-detail-panel animate-fade-in">
          <div className="detail-title">
            {selectedAgent.icon} {selectedAgent.name} — Recent Decisions
          </div>
          <div className="decision-list">
            {selectedAgent.decisions.map((d, i) => (
              <div key={i} className="decision-item" style={{ '--detail-clr': selectedAgent.color }}>
                {d}
                <div className="decision-meta">Reasoning available · Confidence: {Math.floor(88 + Math.random() * 11)}%</div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
