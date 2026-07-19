import React, { useState, useEffect } from 'react';
import { Sparkles, Plus, Trash2, Quote, Clock } from 'lucide-react';

const Affirmations = ({ affirmations, addAffirmation, removeAffirmation }) => {
  const [newText, setNewText] = useState('');
  const [currentHour, setCurrentHour] = useState(new Date().getHours());

  // Keep hour updated
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentHour(new Date().getHours());
    }, 60000); // Check every minute
    return () => clearInterval(interval);
  }, []);

  // Algorithm to pick affirmation based on current hour
  const hourlyIndex = affirmations.length > 0 ? currentHour % affirmations.length : 0;
  const currentAffirmation = affirmations[hourlyIndex] || 'Discipline creates freedom.';

  const handleAdd = (e) => {
    e.preventDefault();
    if (!newText.trim()) return;
    addAffirmation(newText.trim());
    setNewText('');
  };

  return (
    <div className="animate-slide-up" style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
      
      {/* Title */}
      <div className="glass-panel">
        <h1 style={{ fontSize: '1.8rem', margin: 0, fontWeight: 800 }}>Hourly Focus & Affirmations</h1>
        <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginTop: '4px' }}>
          Reprogram your mindset. Review the hourly active affirmation to align your subconscious focus.
        </p>
      </div>

      {/* Hourly Affirmation Display Card */}
      <div 
        className="glass-panel"
        style={{
          background: 'var(--bg-secondary)',
          minHeight: '260px',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          alignItems: 'center',
          textAlign: 'center',
          padding: '40px',
          border: '1px solid var(--border-light)',
          boxShadow: 'var(--shadow-soft)'
        }}
      >
        <Quote size={48} style={{ color: 'var(--accent)', opacity: 0.2, marginBottom: '16px' }} />
        
        <h2 
          style={{ 
            fontFamily: 'var(--font-primary)',
            fontSize: '2rem', 
            fontWeight: 700, 
            lineHeight: '1.4',
            color: 'var(--text-primary)',
            maxWidth: '700px',
            fontStyle: 'italic',
            letterSpacing: '-0.5px'
          }}
        >
          "{currentAffirmation}"
        </h2>
        
        <div 
          style={{ 
            marginTop: '24px', 
            display: 'flex', 
            alignItems: 'center', 
            gap: '6px', 
            fontSize: '0.8rem', 
            color: 'var(--accent)',
            fontWeight: 700,
            textTransform: 'uppercase',
            letterSpacing: '1px',
            background: 'var(--bg-card)',
            border: '1px solid var(--border-light)',
            padding: '6px 14px',
            borderRadius: '20px'
          }}
        >
          <Clock size={14} /> Active Affirmation for Hour {currentHour}:00
        </div>
      </div>

      {/* Affirmations Manager */}
      <div className="glass-panel">
        <h2 style={{ fontSize: '1.2rem', marginBottom: '20px', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '8px' }}>
          <Sparkles size={18} style={{ color: 'var(--accent-yellow)' }} /> Mindset Vault ({affirmations.length})
        </h2>

        {/* Form to Add */}
        <form onSubmit={handleAdd} style={{ display: 'flex', gap: '12px', marginBottom: '24px' }}>
          <input 
            type="text"
            value={newText}
            onChange={(e) => setNewText(e.target.value)}
            placeholder="Add a new custom affirmation to your mental loop..."
            className="glass-input"
            required
          />
          <button type="submit" className="glass-button">
            <Plus size={16} /> Add
          </button>
        </form>

        {/* List of Affirmations */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', maxHeight: '350px', overflowY: 'auto' }}>
          {affirmations.map((aff, index) => {
            const isActive = index === hourlyIndex;
            return (
              <div 
                key={index}
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  background: isActive ? 'var(--bg-secondary)' : 'var(--bg-card)',
                  border: isActive ? '1px solid var(--accent)' : '1px solid var(--border-light)',
                  padding: '14px 20px',
                  borderRadius: '12px',
                  transition: 'var(--transition-smooth)'
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <span style={{ fontSize: '0.8rem', color: isActive ? 'var(--accent)' : 'var(--text-secondary)', fontWeight: 700 }}>
                    #{index + 1}
                  </span>
                  <span style={{ fontSize: '0.95rem', fontWeight: isActive ? 600 : 500, color: isActive ? 'var(--text-primary)' : 'var(--text-secondary)' }}>
                    {aff}
                  </span>
                </div>
                
                {/* Prevent deleting last one */}
                {affirmations.length > 1 && (
                  <button
                    onClick={() => removeAffirmation(index)}
                    style={{
                      background: 'transparent',
                      border: 'none',
                      color: 'rgba(255,59,48,0.4)',
                      cursor: 'pointer',
                      padding: '4px',
                      transition: 'color 0.2s'
                    }}
                    onMouseEnter={(e) => e.currentTarget.style.color = 'var(--accent-red)'}
                    onMouseLeave={(e) => e.currentTarget.style.color = 'rgba(255,59,48,0.4)'}
                  >
                    <Trash2 size={16} />
                  </button>
                )}
              </div>
            );
          })}
        </div>
      </div>

    </div>
  );
};

export default Affirmations;
