import { useEffect, useRef } from 'react';
import { Chart, registerables } from 'chart.js';
import { useLiveActivity } from '../hooks/useLiveActivity';

Chart.register(...registerables);

function TwinHero() {
  return (
    <div className="twin-hero mb-20">
      <div className="twin-rings">
        <div className="twin-ring" />
        <div className="twin-ring" />
        <div className="twin-ring" />
        <div className="twin-core">🧠</div>
      </div>
      <div className="twin-info">
        <div className="twin-greeting">Good evening, Rajesh</div>
        <div className="twin-name">Your Financial Twin</div>
        <div className="twin-tagline">Continuously learning · 247 data points updated today</div>
        <div className="twin-tags">
          <span className="tag tag-cyan">● Twin Active</span>
          <span className="tag tag-blue">10 Agents Running</span>
          <span className="tag tag-gold">5 Opportunities Found</span>
          <span className="tag tag-purple">Home Journey Active</span>
        </div>
      </div>
      <div className="twin-stats">
        <div className="twin-stat">
          <div className="twin-stat-value" style={{ color: 'var(--cyan)' }}>₹18.6L</div>
          <div className="twin-stat-label">Net Worth</div>
        </div>
        <div className="twin-stat">
          <div className="twin-stat-value" style={{ color: 'var(--gold)' }}>₹42.8K</div>
          <div className="twin-stat-label">Monthly Surplus</div>
        </div>
        <div className="twin-stat">
          <div className="twin-stat-value" style={{ color: 'var(--purple)' }}>763</div>
          <div className="twin-stat-label">Credit Score</div>
        </div>
      </div>
    </div>
  );
}

function StatCard({ icon, title, value, delta, deltaType }) {
  return (
    <div className="card">
      <div className="stat-icon">{icon}</div>
      <div className="stat-glow" />
      <div className="card-title">{title}</div>
      <div className="card-value">{value}</div>
      <div className={`card-delta delta-${deltaType}`}>{delta}</div>
    </div>
  );
}

function HealthRing() {
  return (
    <div className="health-ring-card col-1">
      <div className="card-title" style={{ marginBottom: 16 }}>⬡ Financial Health Score</div>
      <div className="ring-wrap">
        <svg width="160" height="160" viewBox="0 0 160 160">
          <circle cx="80" cy="80" r="65" fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="10" />
          <circle cx="80" cy="80" r="65" fill="none" stroke="#F0B429" strokeWidth="10" strokeLinecap="round"
            strokeDasharray="408.4" strokeDashoffset="102" />
          <circle cx="80" cy="80" r="50" fill="none" stroke="rgba(255,255,255,0.04)" strokeWidth="8" />
          <circle cx="80" cy="80" r="50" fill="none" stroke="#4F8EF7" strokeWidth="8" strokeLinecap="round"
            strokeDasharray="314.2" strokeDashoffset="72" />
          <circle cx="80" cy="80" r="36" fill="none" stroke="rgba(255,255,255,0.03)" strokeWidth="6" />
          <circle cx="80" cy="80" r="36" fill="none" stroke="#06D6A0" strokeWidth="6" strokeLinecap="round"
            strokeDasharray="226.2" strokeDashoffset="36" />
        </svg>
        <div className="ring-center">
          <div className="ring-score">78</div>
          <div className="ring-label">Health</div>
        </div>
      </div>
      <div className="ring-legend">
        {[
          { color: 'var(--gold)', label: 'Savings Rate', val: '75%', vc: 'var(--gold)' },
          { color: 'var(--blue)', label: 'Debt Health', val: '77%', vc: 'var(--blue-light)' },
          { color: 'var(--cyan)', label: 'Investment Discipline', val: '84%', vc: 'var(--cyan)' },
        ].map(r => (
          <div className="ring-legend-row" key={r.label}>
            <div className="ring-dot" style={{ background: r.color }} />
            <span style={{ flex: 1 }}>{r.label}</span>
            <span style={{ color: r.vc, fontWeight: 700 }}>{r.val}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function NetWorthChart() {
  const ref = useRef(null);
  const chartRef = useRef(null);
  useEffect(() => {
    const ctx = ref.current.getContext('2d');
    if (chartRef.current) chartRef.current.destroy();
    const labels = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
    const actual = [14.2,14.8,15.3,15.9,16.6,17.1,17.8,18.2,18.6,null,null,null];
    const projected = [null,null,null,null,null,null,null,null,18.6,19.4,20.2,21.1];
    chartRef.current = new Chart(ctx, {
      type: 'line',
      data: {
        labels,
        datasets: [
          { label:'Net Worth', data:actual, borderColor:'#06D6A0', backgroundColor:'rgba(6,214,160,0.08)', fill:true, tension:0.4, borderWidth:2.5, pointRadius:4, pointBackgroundColor:'#06D6A0' },
          { label:'AURA Projection', data:projected, borderColor:'#4F8EF7', backgroundColor:'rgba(79,142,247,0.06)', fill:true, tension:0.4, borderWidth:2, borderDash:[6,3], pointRadius:4, pointBackgroundColor:'#4F8EF7' },
        ]
      },
      options: {
        responsive:true,
        plugins:{ legend:{ display:true, labels:{ color:'#8CA5C8', font:{size:11}, usePointStyle:true } },
          tooltip:{ backgroundColor:'rgba(6,15,30,0.95)', borderColor:'rgba(255,255,255,0.1)', borderWidth:1, callbacks:{ label: c => ` ₹${c.parsed.y}L` } } },
        scales:{
          x:{ grid:{ color:'rgba(255,255,255,0.04)' }, ticks:{ color:'#4E6A90', font:{size:11} } },
          y:{ grid:{ color:'rgba(255,255,255,0.04)' }, ticks:{ color:'#4E6A90', font:{size:11}, callback: v=>`₹${v}L` } }
        },
        animation:{ duration:1000 }
      }
    });
    return () => chartRef.current?.destroy();
  }, []);
  return (
    <div className="card col-2" style={{ display:'flex', flexDirection:'column' }}>
      <div className="card-title">📈 Net Worth Trajectory</div>
      <canvas ref={ref} height="160" />
    </div>
  );
}

function LiveFeed() {
  const items = useLiveActivity();
  return (
    <div className="card col-2">
      <div className="card-title">⚡ Live Agent Activity</div>
      <div className="activity-feed">
        {items.slice(0, 6).map((item, i) => (
          <div className="activity-item" key={item.id || i} style={{ animationDelay: `${i * 0.06}s` }}>
            <div className="activity-dot" style={{ background: item.color, color: item.color }} />
            <div style={{ flex: 1 }}>
              <div className="activity-text" dangerouslySetInnerHTML={{ __html: item.text }} />
              <div className="activity-agent">{item.agent}</div>
            </div>
            <div className="activity-time">{item.time}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

function Predictions() {
  const preds = [
    { bg:'rgba(139,92,246,0.08)', border:'rgba(139,92,246,0.2)', lc:'#A78BFA', label:'LIFE EVENT', text:'🏠 Home purchase predicted within <b>18 months</b>', conf:'Confidence: 87%' },
    { bg:'rgba(240,180,41,0.08)', border:'rgba(240,180,41,0.2)', lc:'var(--gold)', label:'SALARY PATTERN', text:'📈 Increment cycle detected. Expected: <b>April 2026</b>', conf:'Confidence: 92%' },
    { bg:'rgba(6,214,160,0.08)', border:'rgba(6,214,160,0.2)', lc:'var(--cyan)', label:'OPPORTUNITY', text:'💡 You can save <b>₹28,400/year</b> with 3 optimizations', conf:'5 opportunities identified' },
  ];
  return (
    <div className="card col-1" style={{ display:'flex', flexDirection:'column', gap:10 }}>
      <div className="card-title">🔮 AI Predictions</div>
      {preds.map(p => (
        <div key={p.label} className="pred-chip" style={{ background:p.bg, border:`1px solid ${p.border}`, borderRadius:'var(--radius-sm)' }}>
          <div className="pred-label" style={{ color:p.lc }}>{p.label}</div>
          <div className="pred-text" dangerouslySetInnerHTML={{ __html: p.text }} />
          <div className="pred-conf">{p.conf}</div>
        </div>
      ))}
    </div>
  );
}

export default function Dashboard() {
  return (
    <div className="page">
      <TwinHero />
      <div className="grid-4 mb-20">
        <StatCard icon="💰" title="💳 Savings This Month" value="₹62,400" delta="▲ 14.2% from last month" deltaType="up" />
        <StatCard icon="📈" title="📊 Portfolio Returns" value="+18.4%" delta="▲ Outperforming benchmark" deltaType="up" />
        <StatCard icon="🛡️" title="🔒 Threats Blocked" value="3" delta="Guardian Agent active" deltaType="neutral" />
        <StatCard icon="🎯" title="🎯 Goals On Track" value="4/5" delta="▲ Home goal ahead of plan" deltaType="up" />
      </div>
      <div className="row">
        <HealthRing />
        <NetWorthChart />
      </div>
      <div className="row mb-0">
        <LiveFeed />
        <Predictions />
      </div>
    </div>
  );
}
