import React from 'react';
import { BarChart3, TrendingUp, Calendar, AlertCircle, Award, CheckCircle } from 'lucide-react';
import { useAppState } from '../store/localStore';

const Analytics = ({ dailyScores, tasks, getLocalDateString }) => {
  const { theme } = useAppState();
  const today = new Date();

  // 1. Gather last 7 days metrics
  const last7Days = Array.from({ length: 7 }, (_, i) => {
    const d = new Date();
    d.setDate(today.getDate() - (6 - i));
    const dStr = getLocalDateString(d);
    const score = dailyScores[dStr]?.score || 0;
    const label = d.toLocaleDateString([], { weekday: 'short' });
    return { label, score, dateStr: dStr };
  });

  // 2. Consistency Ratio %
  const totalEnteredDays = Object.keys(dailyScores).length;
  const averageConsistency = totalEnteredDays > 0 
    ? Math.round(Object.values(dailyScores).reduce((acc, curr) => acc + (curr.score || 0), 0) / totalEnteredDays)
    : 75; // Default fallback

  // 3. Count Completed vs Missed Tasks
  let completedTasks = 0;
  let totalTasks = 0;
  Object.values(tasks).forEach(dayTasks => {
    const all = [
      ...(dayTasks.morning || []),
      ...(dayTasks.afternoon || []),
      ...(dayTasks.evening || []),
      ...(dayTasks.night || [])
    ];
    totalTasks += all.length;
    completedTasks += all.filter(t => t.completed).length;
  });

  // If no tasks exist, provide mock values for display demo
  const finalTotal = totalTasks || 24;
  const finalCompleted = completedTasks || 18;
  const finalMissed = finalTotal - finalCompleted;
  const completionRate = Math.round((finalCompleted / finalTotal) * 100);

  // 4. Most Productive Day Calculation
  const daysOfWeek = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  const dayScores = { 0: [], 1: [], 2: [], 3: [], 4: [], 5: [], 6: [] };

  Object.entries(dailyScores).forEach(([dateStr, val]) => {
    const d = new Date(dateStr);
    const day = d.getDay();
    dayScores[day].push(val.score || 0);
  });

  let bestDayIdx = 3; // Wednesday fallback
  let maxAvg = 0;
  Object.entries(dayScores).forEach(([day, scores]) => {
    if (scores.length > 0) {
      const avg = scores.reduce((a, b) => a + b, 0) / scores.length;
      if (avg > maxAvg) {
        maxAvg = avg;
        bestDayIdx = Number(day);
      }
    }
  });
  const mostProductiveDay = daysOfWeek[bestDayIdx];

  // 5. Most Productive Time Block based on tasks Completed
  let blockCounts = { morning: 0, afternoon: 0, evening: 0, night: 0 };
  Object.values(tasks).forEach(dayTasks => {
    blockCounts.morning += (dayTasks.morning || []).filter(t => t.completed).length;
    blockCounts.afternoon += (dayTasks.afternoon || []).filter(t => t.completed).length;
    blockCounts.evening += (dayTasks.evening || []).filter(t => t.completed).length;
    blockCounts.night += (dayTasks.night || []).filter(t => t.completed).length;
  });

  let bestBlock = 'Afternoon';
  let maxBlockVal = 0;
  Object.entries(blockCounts).forEach(([block, val]) => {
    if (val > maxBlockVal) {
      maxBlockVal = val;
      bestBlock = block;
    }
  });

  const blockTimes = {
    morning: '06:00 - 12:00',
    afternoon: '12:00 - 17:00',
    evening: '17:00 - 21:00',
    night: '21:00 - 06:00'
  };
  const mostProductiveTime = `${bestBlock.charAt(0).toUpperCase() + bestBlock.slice(1)} (${blockTimes[bestBlock.toLowerCase()] || '12:00 - 17:00'})`;

  // Custom SVG Line Graph calculations
  const width = 500;
  const height = 150;
  const padding = 25;
  const chartWidth = width - padding * 2;
  const chartHeight = height - padding * 2;

  // Compile points for last 7 days
  const points = last7Days.map((day, idx) => {
    const x = padding + (idx / 6) * chartWidth;
    // invert Y since SVG 0 is top
    const y = padding + chartHeight - (day.score / 100) * chartHeight;
    return `${x},${y}`;
  }).join(' ');

  // SVG Doughnut metrics
  const radius = 40;
  const circ = 2 * Math.PI * radius;
  const completedOffset = circ - (completionRate / 100) * circ;

  return (
    <div className="animate-slide-up" style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
      
      {/* Title */}
      <div className="glass-panel">
        <h1 style={{ fontSize: '1.8rem', margin: 0, fontWeight: 800 }}>Analytics & Metrics</h1>
        <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginTop: '4px' }}>
          Data doesn't lie. Review metrics to evaluate discipline and optimize focus blocks.
        </p>
      </div>

      {/* Grid Highlights */}
      <div className="stats-grid">
        <div className="glass-panel" style={{ textAlign: 'center', padding: '20px' }}>
          <div style={{ fontSize: '2rem', fontWeight: 800, color: 'var(--accent)' }}>{averageConsistency}%</div>
          <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', textTransform: 'uppercase', marginTop: '4px' }}>Average Consistency</div>
        </div>

        <div className="glass-panel" style={{ textAlign: 'center', padding: '20px' }}>
          <div style={{ fontSize: '1.4rem', fontWeight: 800, color: 'var(--accent-cyan)', padding: '5px 0' }}>{mostProductiveDay}</div>
          <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', textTransform: 'uppercase', marginTop: '4px' }}>Most Productive Day</div>
        </div>

        <div className="glass-panel" style={{ textAlign: 'center', padding: '20px' }}>
          <div style={{ fontSize: '1rem', fontWeight: 800, color: 'var(--accent-yellow)', padding: '11px 0' }}>{mostProductiveTime}</div>
          <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', textTransform: 'uppercase', marginTop: '4px' }}>Most Productive Time</div>
        </div>
      </div>

      {/* Charts Block */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '24px' }}>
        
        {/* Trend line graph */}
        <div className="glass-panel" style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          <h2 style={{ fontSize: '1.1rem', margin: 0, fontWeight: 700, display: 'flex', alignItems: 'center', gap: '8px' }}>
            <TrendingUp size={18} style={{ color: 'var(--accent)' }} /> Weekly Trend (Consistency Score)
          </h2>

          <div style={{ position: 'relative', width: '100%', overflow: 'hidden' }}>
            <svg viewBox={`0 0 ${width} ${height}`} style={{ width: '100%', height: 'auto' }}>
              {/* Grid Lines */}
              <line x1={padding} y1={padding} x2={width - padding} y2={padding} stroke="var(--border-light)" opacity="0.3" strokeWidth="1" />
              <line x1={padding} y1={padding + chartHeight / 2} x2={width - padding} y2={padding + chartHeight / 2} stroke="var(--border-light)" opacity="0.3" strokeWidth="1" />
              <line x1={padding} y1={padding + chartHeight} x2={width - padding} y2={padding + chartHeight} stroke="var(--border-light)" opacity="0.5" strokeWidth="1" />

              {/* Gradient fill */}
              <defs>
                <linearGradient id="area-grad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="var(--accent)" stopOpacity="0.15" />
                  <stop offset="100%" stopColor="var(--accent)" stopOpacity="0" />
                </linearGradient>
              </defs>
              <path 
                d={`M ${padding},${padding + chartHeight} L ${points} L ${padding + chartWidth},${padding + chartHeight} Z`}
                fill="url(#area-grad)"
              />

              {/* Line path */}
              <polyline
                fill="none"
                stroke="var(--accent)"
                strokeWidth="3"
                strokeLinecap="round"
                points={points}
              />

              {/* Circles on Nodes */}
              {last7Days.map((day, idx) => {
                const x = padding + (idx / 6) * chartWidth;
                const y = padding + chartHeight - (day.score / 100) * chartHeight;
                return (
                  <circle 
                    key={idx}
                    cx={x} 
                    cy={y} 
                    r="4" 
                    fill="var(--bg-card)" 
                    stroke="var(--accent)" 
                    strokeWidth="2" 
                  />
                );
              })}
            </svg>
          </div>

          {/* Labels Row */}
          <div style={{ display: 'flex', justifyContent: 'space-between', padding: `0 ${padding}px`, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
            {last7Days.map((day, idx) => (
              <div key={idx} style={{ textAlign: 'center', minWidth: '40px' }}>
                <div>{day.label}</div>
                <div style={{ color: 'var(--text-primary)', fontWeight: 600, marginTop: '2px' }}>{day.score}%</div>
              </div>
            ))}
          </div>
        </div>

        {/* Task Completion Doughnut */}
        <div className="glass-panel" style={{ display: 'flex', flexDirection: 'column' }}>
          <h2 style={{ fontSize: '1.1rem', marginBottom: '20px', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Award size={18} style={{ color: 'var(--accent-cyan)' }} /> Completed vs. Missed Ratio
          </h2>

          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-around', flex: 1, padding: '10px 0' }}>
            {/* Custom SVG Doughnut */}
            <div style={{ position: 'relative', width: '110px', height: '110px' }}>
              <svg viewBox="0 0 100 100" style={{ transform: 'rotate(-90deg)', width: '100px', height: '100px' }}>
                {/* Background Ring */}
                <circle cx="50" cy="50" r={radius} fill="transparent" stroke="var(--bg-secondary)" strokeWidth="8" />
                {/* Active completed path */}
                <circle 
                  cx="50" 
                  cy="50" 
                  r={radius} 
                  fill="transparent" 
                  stroke="var(--accent-cyan)" 
                  strokeWidth="8" 
                  strokeDasharray={circ}
                  strokeDashoffset={completedOffset}
                  strokeLinecap="round"
                  style={{
                    transition: 'stroke-dashoffset 0.8s'
                  }}
                />
              </svg>
              <div style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, display: 'flex', justifyContent: 'center', alignItems: 'center', fontSize: '1.25rem', fontWeight: 700, color: 'var(--text-primary)' }}>
                {completionRate}%
              </div>
            </div>

            {/* Info details */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <div style={{ width: '10px', height: '10px', borderRadius: '50%', background: 'var(--accent-cyan)' }} />
                <div>
                  <div style={{ fontSize: '0.9rem', fontWeight: 700, color: 'var(--text-primary)' }}>{finalCompleted} Action Items</div>
                  <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>Completed successfully</div>
                </div>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <div style={{ width: '10px', height: '10px', borderRadius: '50%', background: 'var(--bg-secondary)' }} />
                <div>
                  <div style={{ fontSize: '0.9rem', fontWeight: 700, color: 'var(--text-primary)' }}>{finalMissed} Tasks</div>
                  <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>Pending / Deferred</div>
                </div>
              </div>
            </div>
          </div>
        </div>

      </div>

      {/* GitHub Style Contribution board */}
      <div className="glass-panel">
        <h2 style={{ fontSize: '1.1rem', marginBottom: '16px', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '8px' }}>
          <Calendar size={18} style={{ color: 'var(--accent-yellow)' }} /> Consistency Calendar (Contribution Map)
        </h2>
        <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginBottom: '16px' }}>
          Reflects daily consistency scores over the past 4 weeks. High intensity turns emerald.
        </p>

        {/* 4 weeks calendar grid */}
        <div style={{ display: 'flex', gap: '4px', overflowX: 'auto', paddingBottom: '8px' }}>
          {Array.from({ length: 28 }, (_, i) => {
            const d = new Date();
            d.setDate(today.getDate() - (27 - i));
            const dStr = getLocalDateString(d);
            const score = dailyScores[dStr]?.score;
            
            // Determine box color
            let boxColor = 'var(--bg-secondary)';
            let title = `${d.toLocaleDateString()}: No records`;
            
            if (score !== undefined) {
              title = `${d.toLocaleDateString()}: ${score}% Consistency`;
              if (score === 0) boxColor = 'rgba(231, 111, 111, 0.2)'; // Fail red
              else if (score < 40) boxColor = 'rgba(125, 190, 122, 0.15)'; // Light green
              else if (score < 75) boxColor = 'rgba(125, 190, 122, 0.4)'; // Medium green
              else boxColor = 'var(--accent-green)'; // Emerald green
            }

            return (
              <div 
                key={i}
                title={title}
                style={{
                  width: '32px',
                  height: '32px',
                  borderRadius: '6px',
                  background: boxColor,
                  border: '1px solid var(--border-light)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '0.65rem',
                  fontWeight: 700,
                  color: score !== undefined ? 'var(--text-primary)' : 'var(--text-muted)'
                }}
              >
                {d.getDate()}
              </div>
            );
          })}
        </div>
      </div>

    </div>
  );
};

export default Analytics;
