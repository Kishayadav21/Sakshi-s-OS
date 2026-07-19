import React, { useState } from 'react';
import { Plus, Trash2, BookOpen, Clock, Tag, Goal, Check, ChevronDown, ChevronUp } from 'lucide-react';

const Planner = ({ 
  tasks, 
  goals, 
  addTask, 
  toggleTaskCompleted, 
  deleteTask, 
  updateTaskNotes, 
  getLocalDateString 
}) => {
  const [selectedDate, setSelectedDate] = useState(getLocalDateString());
  const [activePeriod, setActivePeriod] = useState('morning');
  const [showAddForm, setShowAddForm] = useState(false);
  const [expandedNotes, setExpandedNotes] = useState({});

  // Confetti particles state
  const [confettiParticles, setConfettiParticles] = useState([]);

  // Form State
  const [title, setTitle] = useState('');
  const [priority, setPriority] = useState('High');
  const [estimatedTime, setEstimatedTime] = useState(30);
  const [notes, setNotes] = useState('');
  const [linkedGoal, setLinkedGoal] = useState('');

  const periods = [
    { id: 'morning', label: '🌅 Morning' },
    { id: 'afternoon', label: '☀️ Afternoon' },
    { id: 'evening', label: '🌇 Evening' },
    { id: 'night', label: '🌙 Night' }
  ];

  const currentDayTasks = tasks[selectedDate] || { morning: [], afternoon: [], evening: [], night: [] };
  const activeTasks = currentDayTasks[activePeriod] || [];

  const handleAddTaskSubmit = (e) => {
    e.preventDefault();
    if (!title.trim()) return;

    addTask(selectedDate, activePeriod, {
      title,
      priority,
      estimatedTime: Number(estimatedTime),
      notes,
      goalId: linkedGoal || null
    });

    // Reset Form
    setTitle('');
    setPriority('High');
    setEstimatedTime(30);
    setNotes('');
    setLinkedGoal('');
    setShowAddForm(false);
  };

  const triggerConfetti = () => {
    const particles = [];
    const colors = ['#5C7CFA', '#7C6AFA', '#7DBE7A', '#F4B860', '#E76F6F', '#FD7E14'];
    
    for (let i = 0; i < 40; i++) {
      particles.push({
        id: Math.random(),
        left: `${Math.random() * 100}vw`,
        backgroundColor: colors[Math.floor(Math.random() * colors.length)],
        transform: `rotate(${Math.random() * 360}deg)`,
        animationDelay: `${Math.random() * 0.5}s`,
        animationDuration: `${1.2 + Math.random() * 1.2}s`
      });
    }

    setConfettiParticles(particles);
    // Cleanup after 3 seconds
    setTimeout(() => {
      setConfettiParticles([]);
    }, 3000);
  };

  const handleToggle = (period, id, currentStatus) => {
    toggleTaskCompleted(selectedDate, period, id);
    if (!currentStatus) {
      triggerConfetti();
    }
  };

  const toggleNotes = (id) => {
    setExpandedNotes(prev => ({
      ...prev,
      [id]: !prev[id]
    }));
  };

  return (
    <div className="animate-slide-up" style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
      
      {/* CSS Confetti Overlay */}
      {confettiParticles.map(p => (
        <div 
          key={p.id}
          className="confetti"
          style={{
            left: p.left,
            backgroundColor: p.backgroundColor,
            transform: p.transform,
            animationDelay: p.animationDelay,
            animationDuration: p.animationDuration,
            width: `${6 + Math.random() * 8}px`,
            height: `${10 + Math.random() * 10}px`
          }}
        />
      ))}

      {/* Date & Title Header */}
      <div className="glass-panel" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '20px' }}>
        <div>
          <h1 style={{ fontSize: '1.8rem', margin: 0, fontWeight: 800 }}>Daily Planner</h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginTop: '4px' }}>
            Organize your blocks. Link action items directly to target goals.
          </p>
        </div>
        <div>
          <input 
            type="date" 
            value={selectedDate}
            onChange={(e) => setSelectedDate(e.target.value)}
            className="glass-input"
            style={{ width: 'auto', fontSize: '0.95rem', fontWeight: 600 }}
          />
        </div>
      </div>

      {/* Tabs Navigation */}
      <div style={{ display: 'flex', gap: '10px', overflowX: 'auto', paddingBottom: '4px' }}>
        {periods.map((period) => {
          const isActive = activePeriod === period.id;
          const count = currentDayTasks[period.id]?.length || 0;
          const completedCount = currentDayTasks[period.id]?.filter(t => t.completed).length || 0;
          return (
            <button
              key={period.id}
              onClick={() => {
                setActivePeriod(period.id);
                setShowAddForm(false);
              }}
              style={{
                flex: 1,
                minWidth: '120px',
                padding: '14px 20px',
                borderRadius: '16px',
                background: isActive ? 'var(--bg-secondary)' : 'var(--bg-card)',
                color: isActive ? 'var(--accent)' : 'var(--text-secondary)',
                cursor: 'pointer',
                fontFamily: 'var(--font-primary)',
                fontWeight: 600,
                fontSize: '0.92rem',
                border: isActive ? '1px solid var(--accent)' : '1px solid var(--border-light)',
                transition: 'var(--transition-smooth)'
              }}
            >
              <div style={{ fontSize: '1.05rem', marginBottom: '4px' }}>{period.label}</div>
              <span style={{ fontSize: '0.72rem', opacity: 0.8 }}>
                {completedCount}/{count} Completed
              </span>
            </button>
          );
        })}
      </div>

      {/* Main Task Area */}
      <div className="glass-panel" style={{ minHeight: '350px', display: 'flex', flexDirection: 'column' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
          <h2 style={{ fontSize: '1.2rem', margin: 0, textTransform: 'capitalize' }}>
            {activePeriod} Block
          </h2>
          <button 
            className="glass-button"
            onClick={() => setShowAddForm(!showAddForm)}
            style={{ padding: '8px 16px', borderRadius: '10px', fontSize: '0.82rem' }}
          >
            <Plus size={16} /> Add Task
          </button>
        </div>

        {/* Add Task Form Drawer */}
        {showAddForm && (
          <form 
            onSubmit={handleAddTaskSubmit} 
            className="glass-panel" 
            style={{ 
              background: 'var(--bg-secondary)', 
              borderColor: 'var(--border-light)',
              marginBottom: '24px',
              display: 'flex',
              flexDirection: 'column',
              gap: '16px'
            }}
          >
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px' }}>
              <div style={{ gridColumn: 'span 2' }}>
                <label style={{ display: 'block', fontSize: '0.8rem', color: 'var(--text-secondary)', marginBottom: '6px', fontWeight: 600 }}>Task Title</label>
                <input 
                  type="text" 
                  value={title} 
                  onChange={(e) => setTitle(e.target.value)} 
                  placeholder="e.g. Cold Calling, Deep Learning coding session..." 
                  className="glass-input" 
                  required
                />
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '0.8rem', color: 'var(--text-secondary)', marginBottom: '6px', fontWeight: 600 }}>Priority</label>
                <select 
                  value={priority} 
                  onChange={(e) => setPriority(e.target.value)} 
                  className="glass-input glass-select"
                >
                  <option value="High">High</option>
                  <option value="Medium">Medium</option>
                  <option value="Low">Low</option>
                </select>
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '0.8rem', color: 'var(--text-secondary)', marginBottom: '6px', fontWeight: 600 }}>Est. Duration (minutes)</label>
                <input 
                  type="number" 
                  value={estimatedTime} 
                  onChange={(e) => setEstimatedTime(Number(e.target.value))} 
                  min="5" 
                  max="480" 
                  className="glass-input"
                />
              </div>

              <div style={{ gridColumn: 'span 2' }}>
                <label style={{ display: 'block', fontSize: '0.8rem', color: 'var(--text-secondary)', marginBottom: '6px', fontWeight: 600 }}>Connect with Goal</label>
                <select 
                  value={linkedGoal} 
                  onChange={(e) => setLinkedGoal(e.target.value)} 
                  className="glass-input glass-select"
                >
                  <option value="">No goal connection (Self Growth)</option>
                  {goals.map((g) => (
                    <option key={g.id} value={g.title}>{g.title}</option>
                  ))}
                </select>
              </div>

              <div style={{ gridColumn: 'span 2' }}>
                <label style={{ display: 'block', fontSize: '0.8rem', color: 'var(--text-secondary)', marginBottom: '6px', fontWeight: 600 }}>Notes / Instructions</label>
                <textarea 
                  value={notes} 
                  onChange={(e) => setNotes(e.target.value)} 
                  placeholder="Optional details, links, or criteria for success..." 
                  className="glass-input" 
                  style={{ height: '80px', resize: 'none' }}
                />
              </div>
            </div>

            <div style={{ display: 'flex', gap: '10px', justifyContent: 'flex-end' }}>
              <button 
                type="button" 
                className="glass-button glass-button-secondary"
                onClick={() => setShowAddForm(false)}
                style={{ padding: '8px 16px', borderRadius: '10px', fontSize: '0.82rem' }}
              >
                Cancel
              </button>
              <button 
                type="submit" 
                className="glass-button"
                style={{ padding: '8px 16px', borderRadius: '10px', fontSize: '0.82rem' }}
              >
                Save Action
              </button>
            </div>
          </form>
        )}

        {/* Task Items List */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '14px', flex: 1 }}>
          {activeTasks.length === 0 ? (
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', flex: 1, color: 'var(--text-secondary)', opacity: 0.6 }}>
              <Clock size={48} style={{ marginBottom: '12px' }} />
              <p style={{ fontSize: '0.95rem', fontStyle: 'italic' }}>This block is clear. Add items to commit to.</p>
            </div>
          ) : (
            activeTasks.map((task) => {
              const isNotesExpanded = expandedNotes[task.id];
              return (
                <div 
                  key={task.id}
                  style={{
                    display: 'flex',
                    flexDirection: 'column',
                    background: task.completed ? 'var(--bg-main)' : 'var(--bg-card)',
                    border: '1px solid var(--border-light)',
                    borderRadius: '16px',
                    padding: '16px',
                    opacity: task.completed ? 0.6 : 1,
                    transition: 'var(--transition-smooth)'
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
                    {/* Checkbox */}
                    <div 
                      onClick={() => handleToggle(activePeriod, task.id, task.completed)}
                      style={{
                        width: '24px',
                        height: '24px',
                        borderRadius: '6px',
                        border: '2px solid var(--border-glow)',
                        borderColor: task.completed ? 'var(--accent-green)' : 'var(--border-glow)',
                        background: task.completed ? 'rgba(125, 190, 122, 0.12)' : 'transparent',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        cursor: 'pointer',
                        transition: 'var(--transition-smooth)'
                      }}
                    >
                      {task.completed && <Check size={16} style={{ color: 'var(--accent-green)' }} />}
                    </div>

                    {/* Content info */}
                    <div style={{ flex: 1 }}>
                      <span 
                        style={{ 
                          fontSize: '1rem', 
                          fontWeight: 600, 
                          textDecoration: task.completed ? 'line-through' : 'none',
                          color: task.completed ? 'var(--text-secondary)' : 'var(--text-primary)'
                        }}
                      >
                        {task.title}
                      </span>
                      
                      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px', marginTop: '6px', alignItems: 'center' }}>
                        {/* Priority tag */}
                        <span className={`badge badge-${task.priority.toLowerCase()}`} style={{ fontSize: '0.65rem' }}>
                          {task.priority}
                        </span>
                        
                        {/* Time tag */}
                        <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', display: 'flex', alignItems: 'center', gap: '4px' }}>
                          <Clock size={12} /> {task.estimatedTime}m
                        </span>

                        {/* Connected goal tag */}
                        {task.goalId && (
                          <span style={{ fontSize: '0.75rem', color: 'var(--accent)', display: 'flex', alignItems: 'center', gap: '4px' }}>
                            <Goal size={12} /> {task.goalId}
                          </span>
                        )}
                      </div>
                    </div>

                    {/* Actions panel */}
                    <div style={{ display: 'flex', gap: '8px' }}>
                      <button 
                        onClick={() => toggleNotes(task.id)}
                        style={{
                          background: 'transparent',
                          border: 'none',
                          color: 'var(--text-secondary)',
                          cursor: 'pointer',
                          padding: '4px'
                        }}
                      >
                        {isNotesExpanded ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
                      </button>
                      <button 
                        onClick={() => deleteTask(selectedDate, activePeriod, task.id)}
                        style={{
                          background: 'transparent',
                          border: 'none',
                          color: 'var(--accent-red)',
                          cursor: 'pointer',
                          padding: '4px'
                        }}
                      >
                        <Trash2 size={18} />
                      </button>
                    </div>
                  </div>

                  {/* Notes accordion details */}
                  {isNotesExpanded && (
                    <div style={{ 
                      marginTop: '12px', 
                      paddingTop: '12px', 
                      borderTop: '1px solid var(--border-light)',
                      display: 'flex',
                      flexDirection: 'column',
                      gap: '8px'
                    }}>
                      <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', fontWeight: 600 }}>Notes / Reflections</div>
                      <textarea
                        value={task.notes}
                        onChange={(e) => updateTaskNotes(selectedDate, activePeriod, task.id, e.target.value)}
                        placeholder="Log observations, challenges faced, or outcome reports..."
                        className="glass-input"
                        style={{ height: '70px', fontSize: '0.85rem', resize: 'none' }}
                      />
                    </div>
                  )}

                </div>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
};

export default Planner;
