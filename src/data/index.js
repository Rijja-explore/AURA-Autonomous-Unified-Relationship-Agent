export const AGENTS = [
  { id:'twin', name:'Financial Twin Agent', role:'Core Intelligence Engine', icon:'🧠', color:'#4F8EF7', status:'active', lastAction:'Updated spending model with 47 new data points', decisions:['Increased home purchase confidence to 87% after salary increment detected','Adjusted risk profile from "Moderate" to "Moderate-High" based on portfolio stability','Predicted ₹12,000 surplus for this month — flagged for SIP increase'] },
  { id:'life', name:'Life Event Predictor', role:'Behavioral Pattern Recognition', icon:'🔮', color:'#A78BFA', status:'active', lastAction:'Home purchase predicted in 18 months', decisions:['Detected school fee cycle suggesting presence of child (age 6–8)','Marriage event predicted: 0% confidence (no signals)','New job signals detected: multiple job portal visits in last 14 days — monitoring'] },
  { id:'opportunity', name:'Opportunity Discovery', role:'Value Creation Engine', icon:'💡', color:'#F0B429', status:'active', lastAction:'Found ₹18,000 annual savings opportunity', decisions:['Found: Switching to SBI SimplyCLICK saves ₹6,200/yr vs current card','Found: Prepaying ₹2L of personal loan saves ₹18,000 in interest','Found: SBI Premium account upgrade — zero NEFT fees, saving ₹4,800/yr'] },
  { id:'guardian', name:'Financial Guardian', role:'Protection & Risk Shield', icon:'🛡️', color:'#F43F5E', status:'active', lastAction:'Blocked 1 suspicious UPI request', decisions:['Blocked UPI request from unverified merchant at 2:14 AM','Flagged ₹8,000 duplicate subscription — Netflix charged twice this month','Sent alert: loan offer via SMS is a phishing attempt — not from SBI'] },
  { id:'engagement', name:'Digital Engagement Agent', role:'Communication Orchestrator', icon:'📡', color:'#06D6A0', status:'learning', lastAction:'Chose evening push notification channel', decisions:['Determined: Rajesh responds 3.2x better to notifications between 8–9 PM','Avoided WhatsApp notification today — high message fatigue detected','Personalized message tone: professional with brief financial jargon'] },
  { id:'wellness', name:'Financial Wellness Coach', role:'Behaviour & Goal Tracker', icon:'🌱', color:'#4ADE80', status:'active', lastAction:'Adjusted emergency fund plan', decisions:['Emergency fund: ₹3,500 from target — suggested auto-debit to complete it','Spending discipline score improved from 71 to 78 this month','Identified 3 impulse purchases totalling ₹4,200 — sent gentle nudge'] },
  { id:'product', name:'Product Recommendation Agent', role:'Intelligent Cross-Sell Engine', icon:'🎁', color:'#FB923C', status:'idle', lastAction:'Paused — waiting for salary credit', decisions:['SBI Home Loan Rate Lock recommended for Q4 2026 — rates expected to rise','Credit card upgrade to SBI Prime justified post home purchase','Mutual fund SIP at ₹8,000/mo aligns with 18-month home goal'] },
  { id:'journey', name:'Journey Orchestrator', role:'Multi-Agent Mission Control', icon:'🗺️', color:'#8B5CF6', status:'active', lastAction:'Updating Week 3 of Home Purchase Journey', decisions:['Coordinated 5 agents for home purchase journey Week 3','Adjusted credit score improvement timeline by 2 weeks due to early repayment','Triggered document checklist — Form 16, bank statements, ITR for 3 years'] },
  { id:'family', name:'Family Intelligence Agent', role:'Household Financial Planner', icon:'👨‍👩‍👧', color:'#EC4899', status:'idle', lastAction:'Education plan updated for child age 7', decisions:['Projected school fees increasing 8%/yr — SIP of ₹4,000 recommended','Spouse account linked — household net worth view enabled','Term insurance coverage gap of ₹25L detected for joint planning'] },
  { id:'explain', name:'Explainability Agent', role:'Trust & Transparency Layer', icon:'🔍', color:'#67E8F9', status:'active', lastAction:'Generated reasoning for Time Machine output', decisions:['Every recommendation includes: Why, How, Confidence score, Alternatives','Translated loan EMI calculation into plain Hindi for low-literacy segment','Generated audit trail for all agent decisions in the past 24 hours'] },
];

export const OPPORTUNITIES = [
  { id:'opp1', icon:'💳', title:'Switch to SBI SimplyCLICK Credit Card', desc:'Your current credit card charges ₹500/yr annual fee with 1% cashback. SBI SimplyCLICK offers 2.5% cashback on online transactions (which are 80% of your spend) with no annual fee. Based on your ₹18,000 average monthly online spend, this saves you ₹6,200 per year.', amount:'₹6,200', period:'per year', confidence:96, color:'#F0B429', why:'Your monthly online transactions average ₹18,400. Current card gives 1% return. SimplyCLICK gives 2.5% with no annual fee.', how:'One-click card upgrade with auto-transfer of cashback to your savings account.', alternatives:'SBI Prime Card: higher benefits but ₹2,999 annual fee — breakeven at ₹1.2L/mo spend.' },
  { id:'opp2', icon:'🏦', title:'Prepay ₹2L of Your Personal Loan', desc:'You have ₹2.1L in FD maturing in 10 days at 6.8% and a personal loan at 13.2% interest. Prepaying ₹2L saves you ₹18,000 in interest over the remaining 14-month tenure — a guaranteed 6.4% higher return than the FD.', amount:'₹18,000', period:'total savings', confidence:98, color:'#06D6A0', why:'Loan interest (13.2%) > FD return (6.8%). Difference = 6.4% guaranteed gain.', how:'Auto-transfer from FD post-maturity to loan repayment on Day 11.', alternatives:'Keep FD liquid for emergency fund (but emergency fund is already ₹3.5L — adequate).' },
  { id:'opp3', icon:'⬆️', title:'Upgrade to SBI Premium Savings Account', desc:'You qualify for SBI Platinum Savings with your balance history. Benefits include: zero NEFT/RTGS fees (saving ₹480/yr), higher FD rates (6.85% vs 6.8%), locker priority access, and dedicated relationship manager.', amount:'₹4,800', period:'per year', confidence:91, color:'#4F8EF7', why:'Average monthly balance of ₹1.8L over 6 months qualifies you for Platinum tier.', how:'Zero-click upgrade — your account manager has already processed the eligibility.', alternatives:'Current account tier is sufficient if you prefer simplicity. No downside to upgrading.' },
  { id:'opp4', icon:'📈', title:'Increase SIP by ₹1,000 to Hit Home Goal Earlier', desc:"Your current SIP of ₹5,000/month in SBI Flexicap will accumulate ₹8.4L by June 2027. Increasing to ₹6,000/month — only ₹1,000 more — accelerates goal completion by 11 months, saving ₹2.8L in rental expenses.", amount:'₹2.8L', period:'rental savings', confidence:89, color:'#A78BFA', why:'11 months earlier home purchase = 11 months of ₹25,000 rent avoided = ₹2.75L saved.', how:'One-tap SIP mandate update. NACH revision takes 2 business days.', alternatives:'Keep SIP same and extend goal timeline. No financial penalty, only opportunity cost.' },
  { id:'opp5', icon:'🔁', title:'Cancel Duplicate OTT Subscriptions', desc:'Guardian Agent found: you are paying for Netflix on both personal card (₹649/mo) and a family shared plan card (₹649/mo). This duplicate subscription has been running for 4 months — ₹2,596 already lost.', amount:'₹7,788', period:'per year', confidence:99, color:'#F43F5E', why:'Duplicate charge detected from same merchant across two linked payment methods.', how:'Automatic cancellation request sent to payment gateway. Refund for 4 months in 7 days.', alternatives:'None — this is a clear duplicate. No value in maintaining both.' },
];

export const JOURNEY_PHASE1 = [
  { week:1, icon:'📊', label:'Credit Score Analysis', agent:'Twin Agent', status:'done', action:'CIBIL report pulled. Score: 763. Target: 780+ for best rates.', agentTag:'Twin' },
  { week:2, icon:'🎯', label:'Score Boost Actions', agent:'Guardian Agent', status:'done', action:'Paid off ₹8,200 outstanding. Score improved by 12 points in 3 weeks.', agentTag:'Guardian' },
  { week:3, icon:'💰', label:'Savings Acceleration', agent:'Wellness Coach', status:'active', action:'Auto-saving ₹8,000 extra this month. ₹3,500 left to emergency fund.', agentTag:'Wellness' },
  { week:4, icon:'📄', label:'Document Preparation', agent:'Orchestrator', status:'locked', action:'Checklist: Form 16, 3yr ITR, 6mo bank statements, ID proof.', agentTag:'Orchestrator' },
  { week:5, icon:'✅', label:'Pre-Approval Check', agent:'Product Agent', status:'locked', action:'SBI Home Loan pre-approval in 24hrs. Target: ₹60L eligibility.', agentTag:'Product' },
  { week:6, icon:'📋', label:'Loan Comparison', agent:'Opportunity Agent', status:'locked', action:'Comparing SBI, HDFC, ICICI home loan rates and processing fees.', agentTag:'Opportunity' },
];

export const JOURNEY_PHASE2 = [
  { week:7, icon:'🤝', label:'Bank Negotiation', agent:'Twin Agent', status:'locked', action:'Negotiating rate: CIBIL 780+ unlocks 8.4% vs standard 8.75%.', agentTag:'Twin' },
  { week:8, icon:'🏠', label:'Property Research', agent:'Life Event Agent', status:'locked', action:'Scanning 240+ properties in ₹65-80L range in target area.', agentTag:'Life Event' },
  { week:9, icon:'🔍', label:'Legal Verification', agent:'Guardian Agent', status:'locked', action:'Legal due-diligence checklist: encumbrance, title deed, RERA.', agentTag:'Guardian' },
  { week:10, icon:'💳', label:'EMI Simulation', agent:'Time Machine', status:'locked', action:'EMI: ₹54,200/mo for ₹55L over 20yr at 8.4% — affordability: ✓', agentTag:'Time Machine' },
  { week:11, icon:'🛡️', label:'Insurance Cover', agent:'Product Agent', status:'locked', action:'Home loan insurance + term top-up recommended. ₹2,800/mo.', agentTag:'Product' },
  { week:12, icon:'🎉', label:'Loan Disbursement', agent:'Orchestrator', status:'locked', action:'Journey complete. Keys to your new home. 🏠', agentTag:'Orchestrator' },
];

export const SCENARIOS = [
  { id:'s0', name:'Continue as You Are', desc:'No changes to current plan', result:'+₹91L net worth', color:'#8CA5C8', data:[18.6,22.1,26.4,31.2,36.8,43.4,51.0,59.8,69.2,79.8,91.0], narrative:"At your current trajectory, your net worth grows steadily driven by salary growth and existing SIP. You'll reach ₹91L by 2036, but leave significant returns on the table by not optimizing your financial mix.", highlights:['₹91L in 10 years','No lifestyle change needed','Misses ₹28K/yr of savings'] },
  { id:'s1', name:'Accept All Opportunities', desc:'Apply all 5 AI recommendations', result:'+₹1.15Cr net worth', color:'#06D6A0', data:[18.6,23.8,29.6,36.2,43.8,52.5,62.4,73.8,86.4,100.2,115.8], narrative:"By accepting all 5 opportunity recommendations, your savings rate increases by ₹28,400/year immediately. Compounded over 10 years with reinvestment, this adds ₹24.8L to your final net worth — a 27% improvement with zero lifestyle sacrifice.", highlights:['₹1,15,800 in 10 years','27% more wealth','₹28.4K/yr immediate savings'] },
  { id:'s2', name:'Take Home Loan Now', desc:'₹55L loan in Jan 2027', result:'Home + ₹73.6L wealth', color:'#8B5CF6', data:[18.6,20.4,22.8,24.1,27.6,32.8,38.4,45.2,52.8,62.1,73.6], narrative:"Taking the home loan in Jan 2027 as planned means ₹54,200/mo EMI for 20 years. Net wealth growth is slower early, but property appreciation (assumed 7%/yr) adds ₹48L to your total asset value by 2036.", highlights:['Home asset: ₹1.28 Cr by 2036','EMI: ₹54,200/month','Slower liquid wealth growth'] },
  { id:'s3', name:'Wait 1 Year for Loan', desc:'Save more, better rate in 2028', result:'+₹11L better outcome', color:'#F0B429', data:[18.6,24.2,30.8,37.4,42.8,49.6,57.8,67.4,78.2,90.4,104.2], narrative:"Waiting one year increases your down payment by ₹4.8L, improves your credit score to 790+, and unlocks a 0.35% lower interest rate. Over 20 years, that 0.35% difference saves ₹7.6L in interest.", highlights:['₹7.6L interest saved','0.35% lower EMI rate','₹4.8L larger down payment'] },
  { id:'s4', name:'Increase SIP to ₹10K', desc:'Double SIP from current level', result:'+₹1.22Cr wealth', color:'#FB923C', data:[18.6,23.4,28.8,35.0,42.4,51.2,61.6,73.8,88.0,104.2,122.4], narrative:"Doubling your SIP from ₹5,000 to ₹10,000/month, while stretching your budget, creates the most dramatic long-term wealth effect. At 14% CAGR (SBI Flexicap historical), the additional ₹5,000/month compounds to ₹31L extra by 2036.", highlights:['₹1,22,400 in 10 years','34% more than baseline','₹5K/mo additional commitment'] },
  { id:'s5', name:'Retire 2 Years Early', desc:'Retire at 58 instead of 60', result:'Need ₹28L more corpus', color:'#F43F5E', data:[18.6,22.4,26.8,31.6,37.2,43.8,49.2,54.8,59.4,63.2,66.8], narrative:"Retiring at 58 requires an additional ₹28L corpus to sustain your current lifestyle for 2 extra years. Your current trajectory reaches this only by age 61. To make early retirement work, you'd need to increase savings by ₹6,000/month starting today.", highlights:['₹28L gap to fill','Need +₹6K/mo savings','Retirement fund: ₹66.8L'] },
];

export const GOALS = [
  { icon:'🛡️', name:'Emergency Fund', target:'₹5,00,000', current:460000, total:500000, color:'#06D6A0', tip:'Only ₹3,500 away! Auto-debit ₹3,500 this weekend to complete your emergency fund.', eta:'2 weeks', pct:92 },
  { icon:'🏠', name:'Home Down Payment', target:'₹12,00,000', current:420000, total:1200000, color:'#8B5CF6', tip:'On track. SIP + salary savings will hit ₹12L by March 2027 as planned.', eta:'March 2027', pct:35 },
  { icon:'🎓', name:"Child's Education Fund", target:'₹25,00,000', current:680000, total:2500000, color:'#F0B429', tip:"Starting ₹4,000/mo SIP in SBI Magnum Children's Fund locks in returns for 2033.", eta:'June 2033', pct:27 },
  { icon:'🌴', name:'Retirement Corpus', target:'₹2,00,00,000', current:1860000, total:20000000, color:'#4F8EF7', tip:'Doubling NPS contribution by ₹2,000/mo improves projection by ₹18L.', eta:'2047', pct:9 },
];

export const SPEND_DATA = [
  { label:'Housing & Utilities', amount:'₹22,000', pct:38, color:'#4F8EF7' },
  { label:'Food & Dining', amount:'₹8,400', pct:14, color:'#F0B429' },
  { label:'Investments & SIP', amount:'₹12,000', pct:21, color:'#06D6A0' },
  { label:'Transport', amount:'₹4,800', pct:8, color:'#A78BFA' },
  { label:'Entertainment', amount:'₹3,200', pct:5, color:'#FB923C' },
  { label:'Healthcare', amount:'₹2,400', pct:4, color:'#F43F5E' },
  { label:'Savings Buffer', amount:'₹5,600', pct:10, color:'#67E8F9' },
];

export const BADGES = [
  { icon:'🥇', name:'SIP Champion', desc:'12 months uninterrupted SIP', earned:true },
  { icon:'🛡️', name:'Debt Crusher', desc:'Prepaid ₹50,000 ahead of schedule', earned:true },
  { icon:'🚀', name:'Goal Setter Pro', desc:'4 active financial goals', earned:true },
  { icon:'💡', name:'Opportunity Seeker', desc:'Accepted 2 AI opportunities', earned:true },
  { icon:'🔮', name:'Time Traveller', desc:'Used Financial Time Machine 5x', earned:false },
  { icon:'👨‍👩‍👧', name:'Family Planner', desc:'Linked family account and set education goal', earned:false },
  { icon:'⚡', name:'Guardian Level 2', desc:'Zero fraudulent transactions in 12 months', earned:false },
  { icon:'🏆', name:'AURA Master', desc:'Financial Health Score 90+', earned:false },
];

export const ACTIVITY_FEED_ITEMS = [
  { text:'Detected salary credit of ₹1,42,000. Updating Financial Twin...', agent:'Financial Twin Agent', time:'2m ago', color:'#4F8EF7' },
  { text:'Home purchase confidence increased to <b>87%</b> after income update', agent:'Life Event Predictor', time:'3m ago', color:'#A78BFA' },
  { text:'Opportunity found: ₹6,200 annual saving with card upgrade', agent:'Opportunity Discovery', time:'12m ago', color:'#F0B429' },
  { text:'Week 3 journey task updated: Savings acceleration in progress', agent:'Journey Orchestrator', time:'18m ago', color:'#8B5CF6' },
  { text:'Blocked suspicious UPI request from unverified merchant', agent:'Financial Guardian', time:'2h ago', color:'#F43F5E' },
  { text:'Engagement timing optimised: 8:30 PM push notification scheduled', agent:'Digital Engagement', time:'3h ago', color:'#06D6A0' },
];

export const LIVE_ACTIVITY = [
  { text:'Twin confidence score refreshed: 94.2% accuracy', agent:'Financial Twin Agent', color:'#4F8EF7' },
  { text:'Salary pattern confirmed: next salary credit on Jul 1', agent:'Life Event Predictor', color:'#A78BFA' },
  { text:'Auto-save of ₹4,000 completed to Emergency Fund', agent:'Financial Wellness Coach', color:'#4ADE80' },
  { text:'Guardian blocked phishing SMS from fake SBI number', agent:'Financial Guardian', color:'#F43F5E' },
];
