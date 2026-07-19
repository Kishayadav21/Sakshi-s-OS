import React, { useState, useEffect } from 'react';
import { BookOpen, Calendar, Save, CheckCircle } from 'lucide-react';

const Journal = ({ journals, saveJournal, getLocalDateString }) => {
  const [selectedDate, setSelectedDate] = useState(getLocalDateString());
  const [well, setWell] = useState('');
  const [wasted, setWasted] = useState('');
  const [improve, setImprove] = useState('');
  const [grateful, setGrateful] = useState('');
  const [isSaved, setIsSaved] = useState(false);

  // Load journal for selected date
  useEffect(() => {
    const entry = journals[selectedDate] || { well: '', wasted: '', improve: '', grateful: '' };
    setWell(entry.well || '');
    setWasted(entry.wasted || '');
    setImprove(entry.improve || '');
    setGrateful(entry.grateful || '');
    setIsSaved(false);
  }, [selectedDate, journals]);

  const handleSave = (e) => {
    e.preventDefault();
    saveJournal(selectedDate, {
      well,
      wasted,
      improve,
      grateful
    });
    setIsSaved(true);
    setTimeout(() => setIsSaved(false), 3000);
  };

  return (
    <div className="animate-slide-up" style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
      
      {/* Header Banner */}
      <div className="glass-panel" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '20px' }}>
        <div>
          <h1 style={{ fontSize: '1.8rem', margin: 0, fontWeight: 800 }}>Night Reflection</h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginTop: '4px' }}>
            Reflect honestly. Track wins, optimize time, plan corrections, and practice gratitude.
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

      {/* Main Journal Form */}
      <form onSubmit={handleSave} className="glass-panel" style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px' }}>
          
          {/* Win Prompt */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <label style={{ fontSize: '1rem', fontWeight: 600, color: 'var(--accent-green)', display: 'flex', alignItems: 'center', gap: '6px' }}>
              🟢 What did I do well today?
            </label>
            <textarea
              value={well}
              onChange={(e) => setWell(e.target.value)}
              placeholder="Highlight task completions, acts of self-discipline, or positive client breakthroughs..."
              className="glass-input"
              style={{ height: '140px', resize: 'none', lineHeight: '1.5' }}
            />
          </div>

          {/* Time Waste Prompt */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <label style={{ fontSize: '1rem', fontWeight: 600, color: 'var(--accent-red)', display: 'flex', alignItems: 'center', gap: '6px' }}>
              🔴 What wasted my time today?
            </label>
            <textarea
              value={wasted}
              onChange={(e) => setWasted(e.target.value)}
              placeholder="Audit distractions, unnecessary scrolling, procrastination, or lack of focus..."
              className="glass-input"
              style={{ height: '140px', resize: 'none', lineHeight: '1.5' }}
            />
          </div>

          {/* Improvement Prompt */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <label style={{ fontSize: '1rem', fontWeight: 600, color: 'var(--accent-purple)', display: 'flex', alignItems: 'center', gap: '6px' }}>
              🟣 What can I improve tomorrow?
            </label>
            <textarea
              value={improve}
              onChange={(e) => setImprove(e.target.value)}
              placeholder="Write a clear strategy to avoid today's pitfalls. Set immediate actionable adjustments..."
              className="glass-input"
              style={{ height: '140px', resize: 'none', lineHeight: '1.5' }}
            />
          </div>

          {/* Gratitude Prompt */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <label style={{ fontSize: '1rem', fontWeight: 600, color: 'var(--accent-yellow)', display: 'flex', alignItems: 'center', gap: '6px' }}>
              🟡 What am I grateful for today?
            </label>
            <textarea
              value={grateful}
              onChange={(e) => setGrateful(e.target.value)}
              placeholder="Identify 3 small or large things that brought value, learning, or joy today..."
              className="glass-input"
              style={{ height: '140px', resize: 'none', lineHeight: '1.5' }}
            />
          </div>

        </div>

        {/* Action Panel */}
        <div style={{ display: 'flex', justifyContent: 'flex-end', alignItems: 'center', gap: '15px', marginTop: '10px', paddingTop: '20px', borderTop: '1px solid var(--border-light)' }}>
          {isSaved && (
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: 'var(--accent-green)', fontSize: '0.9rem', fontWeight: 600 }}>
              <CheckCircle size={16} /> Reflections Locked & Saved
            </div>
          )}
          <button type="submit" className="glass-button">
            <Save size={18} /> Save Reflections
          </button>
        </div>
      </form>
    </div>
  );
};

export default Journal;
