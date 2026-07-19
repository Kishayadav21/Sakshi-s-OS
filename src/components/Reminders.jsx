import React, { useState } from 'react';
import { Bell, Plus, Trash2, Clock, Goal, MessageSquare, ToggleLeft, ToggleRight } from 'lucide-react';

const Reminders = ({ reminders, goals, addReminder, toggleReminderActive, deleteReminder }) => {
  const [showAddForm, setShowAddForm] = useState(false);
  const [task, setTask] = useState('');
  const [message, setMessage] = useState('');
  const [time, setTime] = useState('09:00');
  const [goalId, setGoalId] = useState('');

  const handleAdd = (e) => {
    e.preventDefault();
    if (!task.trim()) return;

    addReminder({
      task,
      message,
      goalId: goalId || 'General Discipline',
      time
    });

    setTask('');
    setMessage('');
    setTime('09:00');
    setGoalId('');
    setShowAddForm(false);
  };

  return (
    <div className="animate-slide-up" style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
      
      {/* Header Banner */}
      <div className="glass-panel" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '20px' }}>
        <div>
          <h1 style={{ fontSize: '1.8rem', margin: 0, fontWeight: 800 }}>Reminders & Alerts</h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginTop: '4px' }}>
            Never miss a critical execution slot. Set reminders linked directly to goals.
          </p>
        </div>
        <button 
          className="glass-button glass-button-accent"
          onClick={() => setShowAddForm(!showAddForm)}
        >
          <Plus size={18} /> Add Reminder
        </button>
      </div>

      {/* Add Form Drawer */}
      {showAddForm && (
        <form onSubmit={handleAdd} className="glass-panel" style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <h2 style={{ fontSize: '1.2rem', margin: 0 }}>Schedule Motivation Alert</h2>
          
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px' }}>
            <div>
              <label style={{ display: 'block', fontSize: '0.8rem', color: 'var(--text-secondary)', marginBottom: '6px', fontWeight: 600 }}>Task / Reminder Name</label>
              <input 
                type="text" 
                value={task} 
                onChange={(e) => setTask(e.target.value)} 
                placeholder="e.g. Drink Water, Cold Calling, Sleep" 
                className="glass-input" 
                required
              />
            </div>

            <div>
              <label style={{ display: 'block', fontSize: '0.8rem', color: 'var(--text-secondary)', marginBottom: '6px', fontWeight: 600 }}>Alert Time</label>
              <input 
                type="time" 
                value={time} 
                onChange={(e) => setTime(e.target.value)} 
                className="glass-input" 
                required
              />
            </div>

            <div style={{ gridColumn: 'span 2' }}>
              <label style={{ display: 'block', fontSize: '0.8rem', color: 'var(--text-secondary)', marginBottom: '6px', fontWeight: 600 }}>Motivational Message</label>
              <input 
                type="text" 
                value={message} 
                onChange={(e) => setMessage(e.target.value)} 
                placeholder="e.g. The next client is behind this next dial. Do not delay." 
                className="glass-input" 
                required
              />
            </div>

            <div style={{ gridColumn: 'span 2' }}>
              <label style={{ display: 'block', fontSize: '0.8rem', color: 'var(--text-secondary)', marginBottom: '6px', fontWeight: 600 }}>Connect with Goal</label>
              <select 
                value={goalId} 
                onChange={(e) => setGoalId(e.target.value)} 
                className="glass-input glass-select"
              >
                <option value="">General Discipline</option>
                {goals.map((g) => (
                  <option key={g.id} value={g.title}>{g.title}</option>
                ))}
              </select>
            </div>
          </div>

          <div style={{ display: 'flex', gap: '10px', justifyContent: 'flex-end' }}>
            <button 
              type="button" 
              className="glass-button glass-button-secondary"
              onClick={() => setShowAddForm(false)}
            >
              Cancel
            </button>
            <button type="submit" className="glass-button">
              Schedule Alert
            </button>
          </div>
        </form>
      )}

      {/* Reminders List */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
        {reminders.length === 0 ? (
          <div className="glass-panel" style={{ textAlign: 'center', padding: '40px', color: 'var(--text-secondary)' }}>
            <Bell size={48} style={{ opacity: 0.3, marginBottom: '12px' }} />
            <p style={{ fontStyle: 'italic' }}>No alerts scheduled yet. Add one above.</p>
          </div>
        ) : (
          reminders.map((rem) => (
            <div 
              key={rem.id}
              className="glass-panel"
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                padding: '20px 24px',
                borderColor: rem.active ? 'var(--accent)' : 'var(--border-light)',
                opacity: rem.active ? 1 : 0.6,
                transition: 'var(--transition-smooth)'
              }}
            >
              {/* Left Column: Time & Title details */}
              <div style={{ display: 'flex', alignItems: 'center', gap: '20px', flex: 1 }}>
                {/* Time Indicator */}
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px', background: 'var(--bg-secondary)', padding: '8px 12px', borderRadius: '10px', minWidth: '85px', justifyContent: 'center' }}>
                  <Clock size={14} style={{ color: 'var(--accent)' }} />
                  <span style={{ fontFamily: 'monospace', fontSize: '0.95rem', fontWeight: 700, color: 'var(--text-primary)' }}>{rem.time}</span>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <h3 style={{ fontSize: '1.05rem', fontWeight: 700, color: 'var(--text-primary)' }}>{rem.task}</h3>
                    <span 
                      style={{ 
                        fontSize: '0.7rem', 
                        background: 'var(--bg-secondary)', 
                        color: 'var(--accent)', 
                        padding: '2px 8px', 
                        borderRadius: '20px',
                        fontWeight: 600,
                        display: 'flex',
                        alignItems: 'center',
                        gap: '4px',
                        border: '1px solid var(--border-light)'
                      }}
                    >
                      <Goal size={10} /> {rem.goalId}
                    </span>
                  </div>
                  
                  {/* Message */}
                  <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', display: 'flex', alignItems: 'center', gap: '4px' }}>
                    <MessageSquare size={12} /> "{rem.message}"
                  </p>
                </div>
              </div>

              {/* Right Column: Actions */}
              <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                {/* Active switch */}
                <button
                  onClick={() => toggleReminderActive(rem.id)}
                  style={{
                    background: 'transparent',
                    border: 'none',
                    cursor: 'pointer',
                    color: rem.active ? 'var(--accent)' : 'var(--text-secondary)',
                    display: 'flex',
                    alignItems: 'center',
                    padding: 0
                  }}
                >
                  {rem.active ? <ToggleRight size={36} /> : <ToggleLeft size={36} />}
                </button>

                {/* Delete button */}
                <button
                  onClick={() => deleteReminder(rem.id)}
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
                >
                  <Trash2 size={18} />
                </button>
              </div>

            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default Reminders;
