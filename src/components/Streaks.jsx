import React from 'react';
import { Flame, Check, RefreshCw } from 'lucide-react';
import { useAppState } from '../store/localStore';

const Streaks = ({ streaks, incrementStreak, resetStreak, getLocalDateString }) => {
  const { theme } = useAppState();
  const todayStr = getLocalDateString();

  const habitIcons = {
    'Cold Calling': '📞',
    'Exercise': '💪',
    'Reading': '📚',
    'Learning': '🧠',
    'Meditation': '🧘',
    'Sleep': '😴',
    'Coding': '💻'
  };

  const getAccentColor = (habitName) => {
    switch (habitName) {
      case 'Cold Calling': return 'var(--accent-blue)';
      case 'Exercise': return 'var(--accent-pink)';
      case 'Reading': return 'var(--accent-orange)';
      case 'Learning': return 'var(--accent-purple)';
      case 'Meditation': return 'var(--accent-green)';
      case 'Coding': return 'var(--accent-cyan)';
      default: return 'var(--accent)';
    }
  };

  const getBorderColor = (habitName, isCompleted) => {
    if (!isCompleted) return 'var(--border-light)';
    return getAccentColor(habitName);
  };

  return (
    <div className="animate-slide-up" style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
      
      {/* Title Panel */}
      <div className="glass-panel">
        <h1 style={{ fontSize: '1.8rem', margin: 0, fontWeight: 800 }}>Streak Trackers</h1>
        <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginTop: '4px' }}>
          Consistency compounds. Mark your core practices completed daily to build unbreakable streaks.
        </p>
      </div>

      {/* Streak Cards Grid */}
      <div className="card-grid">
        {streaks.map((streak) => {
          const isCompletedToday = streak.lastCompletedDate === todayStr;
          const icon = habitIcons[streak.name] || '🔥';
          const accentColor = getAccentColor(streak.name);
          const borderColor = getBorderColor(streak.name, isCompletedToday);

          return (
            <div 
              key={streak.name}
              className="glass-panel"
              style={{
                background: 'var(--bg-card)',
                borderColor: borderColor,
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                padding: '24px',
                minHeight: '200px',
                position: 'relative',
                boxShadow: isCompletedToday ? `0 8px 30px ${accentColor}12` : 'var(--shadow-soft)'
              }}
            >
              {/* Top Row: Habit Icon & Label */}
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
                  <span style={{ fontSize: '2.5rem' }}>{icon}</span>
                  <div>
                    <h3 style={{ fontSize: '1.15rem', fontWeight: 700, color: 'var(--text-primary)' }}>{streak.name}</h3>
                    <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>Daily Practice</span>
                  </div>
                </div>

                {/* Reset button */}
                <button
                  onClick={() => {
                    if (window.confirm(`Are you sure you want to reset the streak for ${streak.name}?`)) {
                      resetStreak(streak.name);
                    }
                  }}
                  style={{
                    background: 'transparent',
                    border: 'none',
                    color: 'var(--text-muted)',
                    cursor: 'pointer',
                    padding: '4px',
                    transition: 'color 0.2s'
                  }}
                  onMouseEnter={(e) => e.currentTarget.style.color = 'var(--accent-red)'}
                  onMouseLeave={(e) => e.currentTarget.style.color = 'var(--text-muted)'}
                  title="Reset Streak"
                >
                  <RefreshCw size={14} />
                </button>
              </div>

              {/* Middle Row: Streak Stats */}
              <div style={{ display: 'flex', alignItems: 'center', gap: '20px', margin: '20px 0' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <Flame 
                    size={36} 
                    fill={streak.currentStreak > 0 ? accentColor : 'transparent'} 
                    stroke={streak.currentStreak > 0 ? accentColor : 'var(--text-muted)'}
                    style={{
                      transition: 'all 0.3s'
                    }}
                  />
                  <div>
                    <div style={{ fontSize: '1.8rem', fontWeight: 800, color: 'var(--text-primary)', lineHeight: 1 }}>
                      {streak.currentStreak}
                    </div>
                    <div style={{ fontSize: '0.7rem', color: 'var(--text-secondary)', textTransform: 'uppercase', marginTop: '2px' }}>
                      Current Streak
                    </div>
                  </div>
                </div>

                <div style={{ borderLeft: '1px solid var(--border-light)', paddingLeft: '20px' }}>
                  <div style={{ fontSize: '1.2rem', fontWeight: 700, color: 'var(--text-secondary)' }}>
                    {streak.longestStreak}d
                  </div>
                  <div style={{ fontSize: '0.7rem', color: 'var(--text-secondary)', textTransform: 'uppercase' }}>
                    Record
                  </div>
                </div>
              </div>

              {/* Bottom Row: Checkin Button */}
              <div>
                {isCompletedToday ? (
                  <div 
                    style={{
                      width: '100%',
                      background: 'rgba(125, 190, 122, 0.12)',
                      border: '1px solid rgba(125, 190, 122, 0.2)',
                      color: 'var(--accent-green)',
                      padding: '10px',
                      borderRadius: '9999px',
                      fontSize: '0.85rem',
                      fontWeight: 600,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      gap: '6px'
                    }}
                  >
                    <Check size={16} /> Completed Today
                  </div>
                ) : (
                  <button
                    onClick={() => incrementStreak(streak.name)}
                    className="glass-button"
                    style={{
                      width: '100%',
                      justifyContent: 'center',
                      padding: '10px',
                      borderRadius: '9999px',
                      fontSize: '0.85rem'
                    }}
                  >
                    Check In Today
                  </button>
                )}
              </div>

            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Streaks;
