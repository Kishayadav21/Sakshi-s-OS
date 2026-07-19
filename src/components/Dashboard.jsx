import React, { useState, useEffect } from 'react';
import { Flame, Star, Compass, ShieldAlert, Award, Smile } from 'lucide-react';

const Dashboard = ({ 
  profile, 
  goals, 
  streaks, 
  affirmations, 
  dailyScores, 
  tasks, 
  toggleTaskCompleted,
  updateDayMetadata,
  getLocalDateString 
}) => {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const todayStr = getLocalDateString();
  const todayTasks = tasks[todayStr] || { morning: [], afternoon: [], evening: [], night: [] };
  const allTodayTasks = [
    ...(todayTasks.morning || []),
    ...(todayTasks.afternoon || []),
    ...(todayTasks.evening || []),
    ...(todayTasks.night || [])
  ];

  // Computations
  const totalTasksCount = allTodayTasks.length;
  const completedTasksCount = allTodayTasks.filter(t => t.completed).length;

  const todayScoreData = dailyScores[todayStr] || { score: 0, productivity: 0, energy: 7, mood: '🚀' };
  const consistencyScore = todayScoreData.score || 0;
  const productivityScore = todayScoreData.productivity || 0;
  const energyScore = todayScoreData.energy !== undefined ? todayScoreData.energy : 7;
  const currentMood = todayScoreData.mood || '🚀';

  // Yesterday's consistency
  const yesterday = new Date();
  yesterday.setDate(yesterday.getDate() - 1);
  const yesterdayStr = getLocalDateString(yesterday);
  const yesterdayScore = dailyScores[yesterdayStr]?.score || 0;

  // Weekly Average
  const getAverageScore = (daysCount) => {
    let sum = 0;
    let counted = 0;
    for (let i = 0; i < daysCount; i++) {
      const d = new Date();
      d.setDate(d.getDate() - i);
      const dStr = getLocalDateString(d);
      if (dailyScores[dStr]) {
        sum += dailyScores[dStr].score || 0;
        counted++;
      }
    }
    return counted > 0 ? Math.round(sum / counted) : 0;
  };

  const weeklyAvg = getAverageScore(7) || consistencyScore;
  const monthlyAvg = getAverageScore(30) || consistencyScore;

  // Maximum Streak
  const maxStreak = streaks?.reduce((max, s) => s.currentStreak > max ? s.currentStreak : max, 0) || 0;

  // Top 3 Priorities: High priority tasks for today (fall back to first 3 if none labeled high)
  const highPriorityTasks = allTodayTasks.filter(t => t.priority === 'High');
  const topPriorities = highPriorityTasks.length > 0 
    ? highPriorityTasks.slice(0, 3) 
    : allTodayTasks.slice(0, 3);

  // Upcoming Tasks: Filter out completed
  const upcomingTasks = allTodayTasks.filter(t => !t.completed);

  // Time-based greeting
  const getGreeting = () => {
    const hrs = time.getHours();
    if (hrs < 12) return 'Good Morning';
    if (hrs < 17) return 'Good Afternoon';
    return 'Good Evening';
  };

  const formatTime = (t) => {
    return t.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: true });
  };

  const formatDate = (t) => {
    return t.toLocaleDateString([], { weekday: 'long', month: 'short', day: 'numeric', year: 'numeric' });
  };

  // Emojis for mood
  const moods = ['😢', '😐', '🙂', '😁', '🚀'];

  // SVG Circular progress renderer
  const CircularProgress = ({ value, color, label, subtitle }) => {
    const radius = 50;
    const circumference = 2 * Math.PI * radius;
    const strokeDashoffset = circumference - (value / 100) * circumference;

    return (
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px' }}>
        <div style={{ position: 'relative', width: '120px', height: '120px' }}>
          <svg style={{ transform: 'rotate(-90deg)', width: '120px', height: '120px' }}>
            {/* Background Ring */}
            <circle
              cx="60"
              cy="60"
              r={radius}
              fill="transparent"
              stroke="var(--bg-secondary)"
              strokeWidth="8"
            />
            {/* Glowing path */}
            <circle
              cx="60"
              cy="60"
              r={radius}
              fill="transparent"
              stroke={color}
              strokeWidth="8"
              strokeDasharray={circumference}
              strokeDashoffset={strokeDashoffset}
              strokeLinecap="round"
              style={{
                transition: 'stroke-dashoffset 0.8s cubic-bezier(0.16, 1, 0.3, 1)',
                filter: `drop-shadow(0 0 4px ${color})`
              }}
            />
          </svg>
          <div style={{
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            alignItems: 'center'
          }}>
            <span style={{ fontSize: '1.5rem', fontWeight: 700, color: 'var(--text-primary)' }}>{value}%</span>
            {subtitle && <span style={{ fontSize: '0.65rem', color: 'var(--text-secondary)', textTransform: 'uppercase' }}>{subtitle}</span>}
          </div>
        </div>
        <span style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--text-secondary)' }}>{label}</span>
      </div>
    );
  };

  return (
    <div className="animate-slide-up" style={{ display: 'flex', flexDirection: 'column', gap: '30px' }}>
      
      {/* Top Welcome Panel */}
      <div className="glass-panel" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '20px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
          <img 
            src={profile.avatar} 
            alt="Profile Avatar" 
            style={{ width: '70px', height: '70px', borderRadius: '50%', objectFit: 'cover', border: '3px solid var(--accent)', boxShadow: '0 0 10px rgba(124, 106, 250, 0.2)' }}
          />
          <div>
            <h1 style={{ fontSize: '2rem', margin: 0, fontWeight: 800, letterSpacing: '-0.5px' }}>
              {getGreeting()}, <span style={{ color: 'var(--accent)' }}>{profile.name}</span>
            </h1>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', marginTop: '4px' }}>
              {formatDate(time)}
            </p>
          </div>
        </div>

        {/* Live Clock Card */}
        <div style={{ textAlign: 'right' }}>
          <div style={{ fontSize: '2.2rem', fontWeight: 800, fontFamily: 'monospace', letterSpacing: '1px' }}>
            {formatTime(time)}
          </div>
          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '15px', marginTop: '6px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '4px', background: 'rgba(253, 126, 20, 0.12)', border: '1px solid rgba(253, 126, 20, 0.2)', padding: '4px 10px', borderRadius: '12px', fontSize: '0.8rem', color: 'var(--accent-orange)', fontWeight: 600 }}>
              <Flame size={14} fill="var(--accent-orange)" />
              Streak: {maxStreak} Days
            </div>
          </div>
        </div>
      </div>

      {/* Quote Banner */}
      <div 
        className="glass-panel" 
        style={{ 
          background: 'var(--bg-secondary)',
          borderLeft: '4px solid var(--accent)',
          borderTop: 'none',
          borderRight: 'none',
          borderBottom: 'none',
          borderRadius: '12px',
          padding: '20px 24px'
        }}
      >
        <div style={{ fontSize: '0.8rem', color: 'var(--accent)', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '6px' }}>
          Today's Core Philosophy
        </div>
        <p style={{ fontStyle: 'italic', fontSize: '1.1rem', fontWeight: 500, color: 'var(--text-primary)' }}>
          "{profile.favoriteQuote || 'Decide what you want, decide what you are willing to exchange for it. Establish your priorities and go to work.'}"
        </p>
      </div>

      {/* Score and Metric Circular Progress Panel */}
      <div className="glass-panel">
        <h2 style={{ fontSize: '1.2rem', marginBottom: '24px', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '8px' }}>
          <Award size={20} style={{ color: 'var(--accent-cyan)' }} /> Today's Performance Metrics
        </h2>
        
        <div style={{ display: 'flex', justifyContent: 'space-around', flexWrap: 'wrap', gap: '30px', alignItems: 'center' }}>
          {/* Consistency score */}
          <CircularProgress 
            value={consistencyScore} 
            color="var(--accent-cyan)" 
            label="Consistency Score"
            subtitle="completed"
          />

          {/* Productivity score */}
          <CircularProgress 
            value={productivityScore} 
            color="var(--accent)" 
            label="Productivity Score"
            subtitle="intensity"
          />

          {/* Energy Score Widget */}
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '12px', minWidth: '150px' }}>
            <div style={{ fontSize: '2.5rem', fontWeight: 800, color: 'var(--accent-yellow)' }}>
              {energyScore}/10
            </div>
            <span style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--text-secondary)' }}>Energy Level</span>
            <input 
              type="range" 
              min="1" 
              max="10" 
              value={energyScore} 
              onChange={(e) => updateDayMetadata(todayStr, { energy: Number(e.target.value) })}
              style={{
                width: '120px',
                accentColor: 'var(--accent-yellow)',
                cursor: 'pointer'
              }}
            />
          </div>

          {/* Mood Selector Widget */}
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '12px' }}>
            <div style={{ fontSize: '2.5rem', transform: 'scale(1.2)' }}>
              {currentMood}
            </div>
            <span style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--text-secondary)' }}>Current Mood</span>
            <div style={{ display: 'flex', gap: '6px' }}>
              {moods.map((m) => (
                <button
                  key={m}
                  onClick={() => updateDayMetadata(todayStr, { mood: m })}
                  style={{
                    background: currentMood === m ? 'var(--bg-secondary)' : 'transparent',
                    border: currentMood === m ? '1px solid var(--border-light)' : '1px solid transparent',
                    color: 'var(--text-primary)',
                    borderRadius: '8px',
                    fontSize: '1.1rem',
                    padding: '4px 6px',
                    cursor: 'pointer',
                    transition: 'var(--transition-smooth)'
                  }}
                  onMouseEnter={(e) => e.currentTarget.style.transform = 'scale(1.2)'}
                  onMouseLeave={(e) => e.currentTarget.style.transform = 'scale(1)'}
                >
                  {m}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Historical Score Summary Row */}
        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))', 
          gap: '15px', 
          marginTop: '30px', 
          paddingTop: '24px', 
          borderTop: '1px solid var(--border-light)',
          textAlign: 'center' 
        }}>
          <div>
            <div style={{ fontSize: '1.25rem', fontWeight: 700, color: 'var(--text-primary)' }}>{yesterdayScore}%</div>
            <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', textTransform: 'uppercase', marginTop: '2px' }}>Yesterday</div>
          </div>
          <div>
            <div style={{ fontSize: '1.25rem', fontWeight: 700, color: 'var(--accent)' }}>{weeklyAvg}%</div>
            <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', textTransform: 'uppercase', marginTop: '2px' }}>Weekly Avg</div>
          </div>
          <div>
            <div style={{ fontSize: '1.25rem', fontWeight: 700, color: 'var(--accent-cyan)' }}>{monthlyAvg}%</div>
            <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', textTransform: 'uppercase', marginTop: '2px' }}>Monthly Avg</div>
          </div>
        </div>
      </div>

      {/* Main Grid Content */}
      <div className="card-grid">
        
        {/* Top 3 Priorities */}
        <div className="glass-panel" style={{ display: 'flex', flexDirection: 'column' }}>
          <h2 style={{ fontSize: '1.1rem', marginBottom: '16px', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Star size={18} style={{ color: 'var(--accent-yellow)' }} fill="var(--accent-yellow)" /> Top Priorities Today
          </h2>
          
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', flex: 1 }}>
            {topPriorities.length === 0 ? (
              <div style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', fontStyle: 'italic', margin: 'auto' }}>
                No priorities logged for today. Go to the Daily Planner to add tasks!
              </div>
            ) : (
              topPriorities.map((task) => {
                const getPeriod = () => {
                  if (todayTasks.morning.includes(task)) return 'morning';
                  if (todayTasks.afternoon.includes(task)) return 'afternoon';
                  if (todayTasks.evening.includes(task)) return 'evening';
                  return 'night';
                };
                return (
                  <div 
                    key={task.id}
                    style={{ 
                      display: 'flex', 
                      alignItems: 'flex-start', 
                      gap: '12px', 
                      background: task.completed ? 'var(--bg-main)' : 'var(--bg-secondary)',
                      padding: '12px 14px',
                      borderRadius: '12px',
                      borderLeft: '3px solid var(--accent-yellow)',
                      opacity: task.completed ? 0.6 : 1,
                      transition: 'var(--transition-smooth)'
                    }}
                  >
                    <input 
                      type="checkbox"
                      checked={task.completed}
                      onChange={() => toggleTaskCompleted(todayStr, getPeriod(), task.id)}
                      style={{ 
                        width: '18px', 
                        height: '18px', 
                        cursor: 'pointer', 
                        accentColor: 'var(--accent-yellow)',
                        marginTop: '2px' 
                      }}
                    />
                    <div style={{ flex: 1 }}>
                      <div style={{ fontSize: '0.9rem', fontWeight: 600, textDecoration: task.completed ? 'line-through' : 'none', color: 'var(--text-primary)' }}>
                        {task.title}
                      </div>
                      <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', marginTop: '2px', display: 'flex', gap: '10px' }}>
                        <span>⏱️ {task.estimatedTime}m</span>
                        {task.goalId && <span style={{ color: 'var(--accent)' }}>🎯 {task.goalId}</span>}
                      </div>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </div>

        {/* Goals Progress */}
        <div className="glass-panel">
          <h2 style={{ fontSize: '1.1rem', marginBottom: '16px', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Compass size={18} style={{ color: 'var(--accent-purple)' }} /> Focus Goals
          </h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            {goals.slice(0, 4).map((goal) => (
              <div key={goal.id} style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem' }}>
                  <span style={{ fontWeight: 600, color: 'var(--text-primary)' }}>{goal.title}</span>
                  <span style={{ color: 'var(--accent)', fontWeight: 700 }}>{goal.progress}%</span>
                </div>
                {/* Custom Matte progress bar */}
                <div style={{ width: '100%', height: '6px', background: 'var(--bg-secondary)', borderRadius: '3px', overflow: 'hidden' }}>
                  <div 
                    style={{ 
                      width: `${goal.progress}%`, 
                      height: '100%', 
                      background: 'var(--accent)',
                      borderRadius: '3px',
                      transition: 'width 0.8s ease-in-out' 
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Upcoming Tasks */}
        <div className="glass-panel" style={{ display: 'flex', flexDirection: 'column' }}>
          <h2 style={{ fontSize: '1.1rem', marginBottom: '16px', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '8px' }}>
            <ShieldAlert size={18} style={{ color: 'var(--accent-cyan)' }} /> Remaining Action Items
          </h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', flex: 1, maxHeight: '230px', overflowY: 'auto' }}>
            {upcomingTasks.length === 0 ? (
              <div style={{ color: 'var(--accent-green)', fontSize: '0.9rem', fontStyle: 'italic', margin: 'auto', textAlign: 'center' }}>
                🎉 Absolute clean slate! All today's tasks completed.
              </div>
            ) : (
              upcomingTasks.map((task) => {
                const getPeriod = () => {
                  if (todayTasks.morning.includes(task)) return 'morning';
                  if (todayTasks.afternoon.includes(task)) return 'afternoon';
                  if (todayTasks.evening.includes(task)) return 'evening';
                  return 'night';
                };
                return (
                  <div 
                    key={task.id}
                    style={{ 
                      display: 'flex', 
                      alignItems: 'center', 
                      gap: '10px', 
                      background: 'var(--bg-secondary)',
                      padding: '8px 12px',
                      borderRadius: '10px',
                      border: '1px solid var(--border-light)'
                    }}
                  >
                    <input 
                      type="checkbox"
                      checked={task.completed}
                      onChange={() => toggleTaskCompleted(todayStr, getPeriod(), task.id)}
                      style={{ width: '16px', height: '16px', cursor: 'pointer', accentColor: 'var(--accent)' }}
                    />
                    <span style={{ fontSize: '0.85rem', fontWeight: 500, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', flex: 1, color: 'var(--text-primary)' }}>
                      {task.title}
                    </span>
                    <span style={{ fontSize: '0.75rem', background: 'var(--bg-main)', padding: '2px 6px', borderRadius: '4px', textTransform: 'capitalize', color: 'var(--text-secondary)' }}>
                      {getPeriod()}
                    </span>
                  </div>
                );
              })
            )}
          </div>
        </div>

      </div>
    </div>
  );
};

export default Dashboard;
