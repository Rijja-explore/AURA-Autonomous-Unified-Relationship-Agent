import { useEffect, useRef } from 'react';
import { Chart } from 'chart.js';
import { GOALS, SPEND_DATA, BADGES } from '../data';

export default function Wellness() {
  const doughnutRef = useRef(null);
  const trendRef = useRef(null);

  useEffect(() => {
    let spendChart, trendChart;

    if (doughnutRef.current) {
      const ctx = doughnutRef.current.getContext('2d');
      spendChart = new Chart(ctx, {
        type: 'doughnut',
        data: {
          labels: SPEND_DATA.map(s => s.label),
          datasets: [{
            data: SPEND_DATA.map(s => s.pct),
            backgroundColor: SPEND_DATA.map(s => s.color + 'CC'),
            borderColor: SPEND_DATA.map(s => s.color),
            borderWidth: 1.5,
            hoverOffset: 8,
          }]
        },
        options: {
          responsive: true,
          cutout: '68%',
          plugins: {
            legend: { display: false },
            tooltip: {
              backgroundColor: 'rgba(6,15,30,0.95)',
              borderColor: 'rgba(255,255,255,0.1)',
              borderWidth: 1,
              titleColor: '#F8FAFF',
              bodyColor: '#C8D6EF',
            }
          },
          animation: { animateRotate: true, duration: 1000 }
        }
      });
    }

    if (trendRef.current) {
      const ctx = trendRef.current.getContext('2d');
      const trendLabels = Array.from({length: 30}, (_, i) => `Jun ${i+1}`);
      const trendData = Array.from({length: 30}, () => Math.floor(2000 + Math.random() * 8000));
      
      trendChart = new Chart(ctx, {
        type: 'bar',
        data: {
          labels: trendLabels,
          datasets: [{
            data: trendData,
            backgroundColor: trendData.map(v => v > 7000 ? 'rgba(244,63,94,0.5)' : 'rgba(79,142,247,0.4)'),
            borderColor: trendData.map(v => v > 7000 ? '#F43F5E' : '#4F8EF7'),
            borderWidth: 1,
            borderRadius: 3,
          }]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: { 
            legend: { display: false }, 
            tooltip: { backgroundColor:'rgba(6,15,30,0.95)', borderColor:'rgba(255,255,255,0.1)', borderWidth:1 } 
          },
          scales: {
            x: { display: false },
            y: { grid: { color:'rgba(255,255,255,0.04)' }, ticks: { color:'#4E6A90', font:{size:10}, callback: v=>'₹'+v } }
          }
        }
      });
    }

    return () => {
      if (spendChart) spendChart.destroy();
      if (trendChart) trendChart.destroy();
    };
  }, []);

  return (
    <div className="page">
      <div className="row">
        <div className="col-2">
          <div className="section-header mb-12">
            <div className="section-title">Financial Goals</div>
          </div>
          <div className="grid-2">
            {GOALS.map((g, i) => (
              <div key={i} className="goal-card">
                <div className="goal-hdr">
                  <div className="goal-icon-box" style={{ background: `${g.color}20` }}>{g.icon}</div>
                  <div>
                    <div className="goal-name">{g.name}</div>
                    <div className="goal-target">Target: {g.target}</div>
                  </div>
                </div>
                <div>
                  <div className="goal-prog-hdr">
                    <span>Progress</span>
                    <div className="goal-amount" style={{ color: g.color }}>{g.pct}%</div>
                  </div>
                  <div className="goal-bar">
                    <div className="goal-bar-fill" style={{ width: `${g.pct}%`, background: g.color, boxShadow: `0 0 8px ${g.color}` }} />
                  </div>
                  <div style={{ fontSize: 11, color: 'var(--text-400)', marginTop: 4 }}>
                    ₹{(g.current/100000).toFixed(1)}L saved of ₹{(g.total/100000).toFixed(0)}L
                  </div>
                </div>
                <div className="goal-tip">🤖 {g.tip}</div>
                <div className="goal-eta">
                  🗓️ Projected completion: <strong style={{ color: 'var(--text-200)' }}>{g.eta}</strong>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="col-1">
          <div className="spend-card">
            <div className="card-title">🍩 Monthly Spending</div>
            <div style={{ position: 'relative', height: 180 }}>
              <canvas ref={doughnutRef} />
            </div>
            <div className="spend-legend">
              {SPEND_DATA.map((s, i) => (
                <div key={i} className="spend-row">
                  <div className="spend-color" style={{ background: s.color }} />
                  <div className="spend-label">{s.label}</div>
                  <div className="spend-amount">{s.amount}</div>
                  <div className="spend-pct" style={{ color: s.color }}>{s.pct}%</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="divider" />

      <div className="section-header mb-12">
        <div>
          <div className="section-title">🏆 Financial Achievements</div>
          <div className="section-subtitle">Your AI-powered financial discipline rewards</div>
        </div>
      </div>
      <div className="badge-grid">
        {BADGES.map((b, i) => (
          <div key={i} className={`badge-card ${b.earned ? 'earned' : 'locked'}`}>
            <div className="badge-emoji">{b.icon}</div>
            <div className="badge-name">{b.name}</div>
            <div className="badge-desc">{b.desc}</div>
            {b.earned && <div style={{ marginTop: 6 }}><span className="tag tag-gold">Earned</span></div>}
          </div>
        ))}
      </div>

      <div className="divider" />

      <div className="section-header mb-12">
        <div className="section-title">📊 30-Day Spending Trend</div>
      </div>
      <div className="card" style={{ height: 160 }}>
        <canvas ref={trendRef} />
      </div>
    </div>
  );
}
