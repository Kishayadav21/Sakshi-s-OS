import React, { useState } from 'react';
import { Plus, Target, Trash2, Calendar, Award, Flame, AlertCircle, Edit, Save, X } from 'lucide-react';

const Goals = ({ goals, addGoal, updateGoal, deleteGoal }) => {
  const [showAddForm, setShowAddForm] = useState(false);
  const [editingId, setEditingId] = useState(null);

  // New goal form state
  const [title, setTitle] = useState('');
  const [target, setTarget] = useState('');
  const [deadline, setDeadline] = useState('');
  const [reason, setReason] = useState('');
  const [priority, setPriority] = useState('High');

  // Editing state
  const [editTitle, setEditTitle] = useState('');
  const [editTarget, setEditTarget] = useState('');
  const [editDeadline, setEditDeadline] = useState('');
  const [editReason, setEditReason] = useState('');
  const [editPriority, setEditPriority] = useState('High');
  const [editProgress, setEditProgress] = useState(0);
  const [editStatus, setEditStatus] = useState('In Progress');

  const handleAddGoal = (e) => {
    e.preventDefault();
    if (!title.trim()) return;

    addGoal({
      title,
      target,
      deadline,
      reason,
      priority,
      progress: 0,
      status: 'In Progress'
    });

    // Reset fields
    setTitle('');
    setTarget('');
    setDeadline('');
    setReason('');
    setPriority('High');
    setShowAddForm(false);
  };

  const startEditing = (g) => {
    setEditingId(g.id);
    setEditTitle(g.title);
    setEditTarget(g.target);
    setEditDeadline(g.deadline);
    setEditReason(g.reason);
    setEditPriority(g.priority);
    setEditProgress(g.progress);
    setEditStatus(g.status);
  };

  const cancelEditing = () => {
    setEditingId(null);
  };

  const handleSaveEdit = (id) => {
    updateGoal(id, {
      title: editTitle,
      target: editTarget,
      deadline: editDeadline,
      reason: editReason,
      priority: editPriority,
      progress: Number(editProgress),
      status: Number(editProgress) === 100 ? 'Achieved' : editStatus
    });
    setEditingId(null);
  };

  const getDaysRemaining = (deadlineDate) => {
    if (!deadlineDate) return 'N/A';
    const today = new Date();
    const target = new Date(deadlineDate);
    const diffTime = target - today;
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays > 0 ? `${diffDays} days left` : diffDays === 0 ? 'Deadline today' : `${Math.abs(diffDays)} days overdue`;
  };

  return (
    <div className="animate-slide-up" style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
      
      {/* Title & Header */}
      <div className="glass-panel" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '20px' }}>
        <div>
          <h1 style={{ fontSize: '1.8rem', margin: 0, fontWeight: 800 }}>Core Goal Focus</h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginTop: '4px' }}>
            Define targets, set deadlines, and remember the "Why" behind your execution.
          </p>
        </div>
        <button 
          className="glass-button glass-button-accent"
          onClick={() => {
            setShowAddForm(!showAddForm);
            setEditingId(null);
          }}
        >
          <Plus size={18} /> New Goal
        </button>
      </div>

      {/* Goal Add Form */}
      {showAddForm && (
        <form onSubmit={handleAddGoal} className="glass-panel" style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <h2 style={{ fontSize: '1.2rem', margin: 0 }}>Create Strategic Goal</h2>
          
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px' }}>
            <div style={{ gridColumn: 'span 2' }}>
              <label style={{ display: 'block', fontSize: '0.8rem', color: 'var(--text-secondary)', marginBottom: '6px', fontWeight: 600 }}>Goal Name</label>
              <input 
                type="text" 
                value={title} 
                onChange={(e) => setTitle(e.target.value)} 
                placeholder="e.g. Earn ₹50,000/month, Complete AI Course" 
                className="glass-input" 
                required
              />
            </div>

            <div>
              <label style={{ display: 'block', fontSize: '0.8rem', color: 'var(--text-secondary)', marginBottom: '6px', fontWeight: 600 }}>Target Metric</label>
              <input 
                type="text" 
                value={target} 
                onChange={(e) => setTarget(e.target.value)} 
                placeholder="e.g. 50,000 INR MRR, 10 active clients" 
                className="glass-input" 
                required
              />
            </div>

            <div>
              <label style={{ display: 'block', fontSize: '0.8rem', color: 'var(--text-secondary)', marginBottom: '6px', fontWeight: 600 }}>Deadline</label>
              <input 
                type="date" 
                value={deadline} 
                onChange={(e) => setDeadline(e.target.value)} 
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

            <div style={{ gridColumn: 'span 2' }}>
              <label style={{ display: 'block', fontSize: '0.8rem', color: 'var(--text-secondary)', marginBottom: '6px', fontWeight: 600 }}>Reason / Purpose (The "Why")</label>
              <textarea 
                value={reason} 
                onChange={(e) => setReason(e.target.value)} 
                placeholder="Why is achieving this target critical? What freedom or stability does it unlock?" 
                className="glass-input" 
                style={{ height: '70px', resize: 'none' }}
                required
              />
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
              Launch Goal
            </button>
          </div>
        </form>
      )}

      {/* Goals Grid */}
      <div className="card-grid">
        {goals.map((goal) => {
          const isEditing = editingId === goal.id;
          return (
            <div 
              key={goal.id} 
              className="glass-panel"
              style={{
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                minHeight: '260px',
                borderColor: goal.progress === 100 ? 'var(--accent-green)' : 'var(--border-light)'
              }}
            >
              {isEditing ? (
                /* Editing Mode UI */
                <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', flex: 1 }}>
                  <div>
                    <label style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>Goal Title</label>
                    <input 
                      type="text" 
                      value={editTitle} 
                      onChange={(e) => setEditTitle(e.target.value)} 
                      className="glass-input" 
                      style={{ padding: '8px 12px' }}
                    />
                  </div>

                  <div>
                    <label style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>Target</label>
                    <input 
                      type="text" 
                      value={editTarget} 
                      onChange={(e) => setEditTarget(e.target.value)} 
                      className="glass-input"
                      style={{ padding: '8px 12px' }}
                    />
                  </div>

                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
                    <div>
                      <label style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>Deadline</label>
                      <input 
                        type="date" 
                        value={editDeadline} 
                        onChange={(e) => setEditDeadline(e.target.value)} 
                        className="glass-input"
                        style={{ padding: '8px 12px' }}
                      />
                    </div>
                    <div>
                      <label style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>Priority</label>
                      <select 
                        value={editPriority} 
                        onChange={(e) => setEditPriority(e.target.value)} 
                        className="glass-input glass-select"
                        style={{ padding: '8px 12px' }}
                      >
                        <option value="High">High</option>
                        <option value="Medium">Medium</option>
                        <option value="Low">Low</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>Reason</label>
                    <textarea 
                      value={editReason} 
                      onChange={(e) => setEditReason(e.target.value)} 
                      className="glass-input" 
                      style={{ height: '50px', resize: 'none', padding: '8px 12px' }}
                    />
                  </div>

                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
                    <div>
                      <label style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>Progress ({editProgress}%)</label>
                      <input 
                        type="range" 
                        min="0" 
                        max="100" 
                        value={editProgress} 
                        onChange={(e) => setEditProgress(Number(e.target.value))} 
                        style={{ width: '100%', accentColor: 'var(--accent)' }}
                      />
                    </div>
                    <div>
                      <label style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>Status</label>
                      <select 
                        value={editStatus} 
                        onChange={(e) => setEditStatus(e.target.value)} 
                        className="glass-input glass-select"
                        style={{ padding: '8px 12px' }}
                      >
                        <option value="In Progress">In Progress</option>
                        <option value="Achieved">Achieved</option>
                        <option value="Deferred">Deferred</option>
                      </select>
                    </div>
                  </div>

                  <div style={{ display: 'flex', gap: '8px', justifyContent: 'flex-end', marginTop: '12px' }}>
                    <button onClick={cancelEditing} className="glass-button glass-button-secondary" style={{ padding: '6px 12px', fontSize: '0.8rem', borderRadius: '8px' }}>
                      <X size={14} /> Cancel
                    </button>
                    <button onClick={() => handleSaveEdit(goal.id)} className="glass-button" style={{ padding: '6px 12px', fontSize: '0.8rem', borderRadius: '8px' }}>
                      <Save size={14} /> Save
                    </button>
                  </div>
                </div>
              ) : (
                /* Standard Card UI */
                <>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
                    {/* Header: Title and Actions */}
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                        <Target size={20} style={{ color: goal.progress === 100 ? 'var(--accent-green)' : 'var(--accent)' }} />
                        <span style={{ fontSize: '1.1rem', fontWeight: 700, color: 'var(--text-primary)' }}>{goal.title}</span>
                      </div>
                      <div style={{ display: 'flex', gap: '6px' }}>
                        <button 
                          onClick={() => startEditing(goal)}
                          style={{ background: 'transparent', border: 'none', color: 'var(--text-secondary)', cursor: 'pointer', padding: '4px' }}
                        >
                          <Edit size={16} />
                        </button>
                        <button 
                          onClick={() => deleteGoal(goal.id)}
                          style={{ background: 'transparent', border: 'none', color: 'var(--accent-red)', cursor: 'pointer', padding: '4px' }}
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </div>

                    {/* Metadata Badges */}
                    <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                      <span className={`badge badge-${goal.priority.toLowerCase()}`} style={{ fontSize: '0.65rem' }}>
                        {goal.priority}
                      </span>
                      <span 
                        style={{ 
                          fontSize: '0.7rem', 
                          background: goal.status === 'Achieved' ? 'rgba(125, 190, 122, 0.12)' : 'var(--bg-secondary)', 
                          color: goal.status === 'Achieved' ? 'var(--accent-green)' : 'var(--text-secondary)',
                          padding: '3px 8px', 
                          borderRadius: '20px', 
                          fontWeight: 600,
                          border: '1px solid var(--border-light)'
                        }}
                      >
                        {goal.status}
                      </span>
                    </div>

                    {/* Target and Reason details */}
                    <div>
                      <div style={{ fontSize: '0.85rem', color: 'var(--text-primary)', fontWeight: 600 }}>
                        Target: <span style={{ fontWeight: 400, color: 'var(--text-secondary)' }}>{goal.target}</span>
                      </div>
                      <div 
                        style={{ 
                          marginTop: '8px', 
                          fontSize: '0.8rem', 
                          color: 'var(--text-secondary)', 
                          fontStyle: 'italic', 
                          background: 'var(--bg-secondary)',
                          padding: '8px 10px',
                          borderRadius: '8px',
                          borderLeft: '2px solid var(--border-light)'
                        }}
                      >
                        "{goal.reason}"
                      </div>
                    </div>
                  </div>

                  {/* Progress bar footer */}
                  <div style={{ marginTop: '20px' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', marginBottom: '6px' }}>
                      <span style={{ display: 'flex', alignItems: 'center', gap: '4px', color: 'var(--text-secondary)' }}>
                        <Calendar size={12} /> {getDaysRemaining(goal.deadline)}
                      </span>
                      <span style={{ fontWeight: 700, color: goal.progress === 100 ? 'var(--accent-green)' : 'var(--accent)' }}>{goal.progress}%</span>
                    </div>

                    {/* Progress Track */}
                    <div style={{ width: '100%', height: '8px', background: 'var(--bg-secondary)', borderRadius: '4px', overflow: 'hidden', border: '1px solid var(--border-light)' }}>
                      <div 
                        style={{ 
                          width: `${goal.progress}%`, 
                          height: '100%', 
                          background: goal.progress === 100 ? 'var(--accent-green)' : 'var(--accent)',
                          borderRadius: '4px',
                          transition: 'width 0.6s ease-in-out' 
                        }}
                      />
                    </div>
                  </div>
                </>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Goals;
