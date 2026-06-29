import { useState, useEffect, useRef } from 'react';
import { Chart } from 'chart.js';
import { SCENARIOS } from '../data';

export default function TimeMachine() {
  const [activeIds, setActiveIds] = useState(new Set(['s0']));
  const canvasRef = useRef(null);
  const chartRef = useRef(null);

  const toggleScenario = (id) => {
    setActiveIds(prev => {
      const next = new Set(prev);
      if (next.has(id)) {
        if (next.size > 1) next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  };

  useEffect(() => {
    if (!canvasRef.current) return;
    const ctx = canvasRef.current.getContext('2d');
    if (chartRef.current) chartRef.current.destroy();

    const labels = ['2026','2027','2028','2029','2030','2031','2032','2033','2034','2035','2036'];
    const datasets = [];

    activeIds.forEach(id => {
      const s = SCENARIOS.find(x => x.id === id);
      if (s) {
        datasets.push({
          label: s.name,
          data: s.data,
          borderColor: s.color,
          backgroundColor: s.color + '15',
          fill: true,
          tension: 0.4,
          borderWidth: 2.5,
          pointBackgroundColor: s.color,
          pointRadius: 4,
          pointHoverRadius: 6,
        });
      }
    });

    chartRef.current = new Chart(ctx, {
      type: 'line',
      data: { labels, datasets },
      options: {
        responsive: true,
        plugins: {
          legend: { display: false },
          tooltip: {
            backgroundColor: 'rgba(6,15,30,0.95)',
            borderColor: 'rgba(255,255,255,0.1)',
            borderWidth: 1,
            titleColor: '#F8FAFF',
            bodyColor: '#C8D6EF',
            callbacks: {
              label: c => ` ${c.dataset.label}: ₹${c.parsed.y.toFixed(1)}L`
            }
          }
        },
        scales: {
          x: { grid: { color: 'rgba(255,255,255,0.04)' }, ticks: { color: '#4E6A90', font: { size: 11 } } },
          y: { grid: { color: 'rgba(255,255,255,0.04)' }, ticks: { color: '#4E6A90', font: { size: 11 }, callback: v => `₹${v}L` } }
        },
        animation: { duration: 800, easing: 'easeInOutQuart' }
      }
    });

    return () => {
      if (chartRef.current) chartRef.current.destroy();
    };
  }, [activeIds]);

  const primaryId = Array.from(activeIds).pop();
  const primaryScenario = SCENARIOS.find(s => s.id === primaryId) || SCENARIOS[0];

  return (
    <div className="page">
      <div className="tm-header">
        <div className="tm-icon">⏳</div>
        <div style={{ flex: 1 }}>
          <div className="tm-headline">Financial Time Machine</div>
          <div className="tm-sub">Simulate your financial future across multiple scenarios. See the long-term impact of every decision before you make it.</div>
        </div>
        <span className="tag tag-gold" style={{ fontSize: 11, padding: '6px 14px' }}>✦ Predictive AI</span>
      </div>

      <div className="section-header mb-12">
        <div>
          <div className="section-title">Choose a Scenario</div>
          <div className="section-subtitle">Select one or more timelines to compare</div>
        </div>
      </div>

      <div className="scenario-grid">
        {SCENARIOS.map(s => {
          const isActive = activeIds.has(s.id);
          return (
            <div key={s.id} className={`scenario-btn ${isActive ? 'active' : ''}`} onClick={() => toggleScenario(s.id)}>
              <div className="sc-name">{s.name}</div>
              <div className="sc-desc">{s.desc}</div>
              <div className="sc-result" style={{ color: s.color }}>{s.result}</div>
            </div>
          );
        })}
      </div>

      <div className="chart-card mb-20">
        <div className="chart-hdr">
          <div>
            <div className="section-title">10-Year Wealth Trajectory</div>
            <div className="section-subtitle">Projected net worth across selected scenarios</div>
          </div>
          <div className="chart-legend">
            {Array.from(activeIds).map(id => {
              const s = SCENARIOS.find(x => x.id === id);
              return s ? (
                <div key={id} className="legend-item">
                  <div className="legend-dot" style={{ background: s.color }} />
                  {s.name}
                </div>
              ) : null;
            })}
          </div>
        </div>
        <canvas ref={canvasRef} height="120" />
      </div>

      <div className="ai-narrative">
        <div className="narrative-hdr">
          <div className="ai-badge">🤖 Explainability Agent</div>
          <div className="narrative-title">Analysis: {primaryScenario.name}</div>
        </div>
        <div className="narrative-text">{primaryScenario.narrative}</div>
        <div className="narrative-chips">
          {primaryScenario.highlights.map((h, i) => (
            <div key={i} className={`chip ${['chip-green', 'chip-gold', 'chip-blue'][i % 3]}`}>
              {h}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
