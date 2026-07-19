import React, { useState, useEffect } from 'react';
import { User, Eye, Sparkles, Plus, Trash2, Home, Car, Landmark, ArrowRight, Heart } from 'lucide-react';

const FutureMe = ({ profile, updateProfile }) => {
  const [newReason, setNewReason] = useState('');
  
  // Custom lists stored in profile or defaults
  const [currentMeHabits, setCurrentMeHabits] = useState(() => {
    const saved = localStorage.getItem('sakshi_os_current_me');
    return saved ? JSON.parse(saved) : [
      'Struggling to maintain 100% daily consistency.',
      'Earning ₹15,000/month in freelancer revenue.',
      'Occasionally distracted by social media scrolling.',
      'Working out 3 times a week, aiming for elite status.'
    ];
  });

  const [futureMeHabits, setFutureMeHabits] = useState(() => {
    const saved = localStorage.getItem('sakshi_os_future_me');
    return saved ? JSON.parse(saved) : [
      'Maintaining an unbreakable 95%+ daily execution score.',
      'Earning ₹1,00,000+/month with proprietary SaaS products.',
      'Laser focus. Deep work blocks are strictly non-negotiable.',
      'Physically elite, highly energetic, and mentally bulletproof.'
    ];
  });

  const [reasonsWhy, setReasonsWhy] = useState(() => {
    const saved = localStorage.getItem('sakshi_os_reasons_why');
    return saved ? JSON.parse(saved) : [
      'To provide absolute financial runway and security for my loved ones.',
      'To build proprietary software that scales value globally.',
      'To prove to myself that I possess the discipline to control my own destiny.',
      'To break away from corporate constraints and operate with total sovereignty.'
    ];
  });

  useEffect(() => {
    localStorage.setItem('sakshi_os_current_me', JSON.stringify(currentMeHabits));
  }, [currentMeHabits]);

  useEffect(() => {
    localStorage.setItem('sakshi_os_future_me', JSON.stringify(futureMeHabits));
  }, [futureMeHabits]);

  useEffect(() => {
    localStorage.setItem('sakshi_os_reasons_why', JSON.stringify(reasonsWhy));
  }, [reasonsWhy]);

  const handleAddReason = (e) => {
    e.preventDefault();
    if (!newReason.trim()) return;
    setReasonsWhy(prev => [...prev, newReason.trim()]);
    setNewReason('');
  };

  const handleRemoveReason = (idx) => {
    setReasonsWhy(prev => prev.filter((_, i) => i !== idx));
  };

  const handleAddCurrentMe = (text) => {
    if (!text.trim()) return;
    setCurrentMeHabits(prev => [...prev, text]);
  };

  const handleAddFutureMe = (text) => {
    if (!text.trim()) return;
    setFutureMeHabits(prev => [...prev, text]);
  };

  return (
    <div className="animate-slide-up" style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
      
      {/* Title Header */}
      <div className="glass-panel">
        <h1 style={{ fontSize: '1.8rem', margin: 0, fontWeight: 800 }}>Future Me // Vision Board</h1>
        <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginTop: '4px' }}>
          Align daily action with your ultimate self-concept. Remember why you started and where you are going.
        </p>
      </div>

      {/* Split Screen: Current Me vs. Future Me */}
      <div className="responsive-grid-2">
        
        {/* Current Me Card */}
        <div className="glass-panel" style={{ borderLeft: '4px solid var(--text-secondary)' }}>
          <h2 style={{ fontSize: '1.2rem', marginBottom: '16px', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '8px' }}>
            <User size={20} style={{ color: 'var(--text-secondary)' }} /> Current Me (Starting Point)
          </h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {currentMeHabits.map((h, i) => (
              <div 
                key={i} 
                style={{ 
                  display: 'flex', 
                  alignItems: 'center', 
                  gap: '10px', 
                  fontSize: '0.9rem', 
                  background: 'var(--bg-secondary)', 
                  padding: '10px 12px', 
                  borderRadius: '10px',
                  color: 'var(--text-secondary)'
                }}
              >
                <ArrowRight size={14} style={{ flexShrink: 0 }} />
                <span>{h}</span>
              </div>
            ))}
            
            {/* Quick Add */}
            <input 
              type="text"
              placeholder="Log another current bottleneck..."
              className="glass-input"
              style={{ fontSize: '0.85rem', padding: '8px 12px', marginTop: '6px' }}
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  handleAddCurrentMe(e.target.value);
                  e.target.value = '';
                }
              }}
            />
          </div>
        </div>

        {/* Future Me Card */}
        <div className="glass-panel" style={{ borderLeft: '4px solid var(--accent)' }}>
          <h2 style={{ fontSize: '1.2rem', marginBottom: '16px', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Eye size={20} style={{ color: 'var(--accent)' }} /> Future Me (The Target)
          </h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {futureMeHabits.map((h, i) => (
              <div 
                key={i} 
                style={{ 
                  display: 'flex', 
                  alignItems: 'center', 
                  gap: '10px', 
                  fontSize: '0.9rem', 
                  background: 'var(--bg-secondary)', 
                  padding: '10px 12px', 
                  borderRadius: '10px',
                  color: 'var(--text-primary)',
                  border: '1px solid var(--border-light)'
                }}
              >
                <Sparkles size={14} style={{ color: 'var(--accent)', flexShrink: 0 }} />
                <span>{h}</span>
              </div>
            ))}

            {/* Quick Add */}
            <input 
              type="text"
              placeholder="Manifest another future capability..."
              className="glass-input"
              style={{ fontSize: '0.85rem', padding: '8px 12px', marginTop: '6px' }}
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  handleAddFutureMe(e.target.value);
                  e.target.value = '';
                }
              }}
            />
          </div>
        </div>

      </div>

      {/* Vision Board Grid loading generated assets */}
      <div className="glass-panel">
        <h2 style={{ fontSize: '1.2rem', marginBottom: '20px', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '8px' }}>
          <Sparkles size={20} style={{ color: 'var(--accent)' }} /> Visual Vision Board
        </h2>
        
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '24px' }}>
          {/* Dream House Card */}
          <div className="glass-panel" style={{ padding: '12px', background: 'var(--bg-card)' }}>
            <img 
              src="/dream_house.png" 
              alt="Dream House"
              style={{ width: '100%', height: '180px', objectFit: 'cover', borderRadius: '12px', border: '1px solid var(--border-light)' }}
              onError={(e) => { e.target.src = 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?q=80&w=600'; }}
            />
            <div style={{ padding: '12px 6px 6px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '1rem', fontWeight: 700, color: 'var(--text-primary)' }}>
                <Home size={16} style={{ color: 'var(--accent-blue)' }} /> Dream Villa
              </div>
              <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginTop: '4px' }}>
                Coastal cliff minimalist retreat. Designed for focus, deep thinking, and recovery.
              </p>
            </div>
          </div>

          {/* Dream Car Card */}
          <div className="glass-panel" style={{ padding: '12px', background: 'var(--bg-card)' }}>
            <img 
              src="/dream_car.png" 
              alt="Dream Car"
              style={{ width: '100%', height: '180px', objectFit: 'cover', borderRadius: '12px', border: '1px solid var(--border-light)' }}
              onError={(e) => { e.target.src = 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?q=80&w=600'; }}
            />
            <div style={{ padding: '12px 6px 6px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '1rem', fontWeight: 700, color: 'var(--text-primary)' }}>
                <Car size={16} style={{ color: 'var(--accent-pink)' }} /> Hyper Supercar
              </div>
              <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginTop: '4px' }}>
                Engineering masterpiece. A physical manifestation of high precision and electric power.
              </p>
            </div>
          </div>

          {/* Financial Goals Card */}
          <div className="glass-panel" style={{ padding: '12px', background: 'var(--bg-card)' }}>
            <img 
              src="/financial_goals.png" 
              alt="Financial Goals"
              style={{ width: '100%', height: '180px', objectFit: 'cover', borderRadius: '12px', border: '1px solid var(--border-light)' }}
              onError={(e) => { e.target.src = 'https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?q=80&w=600'; }}
            />
            <div style={{ padding: '12px 6px 6px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '1rem', fontWeight: 700, color: 'var(--text-primary)' }}>
                <Landmark size={16} style={{ color: 'var(--accent-yellow)' }} /> Financial Sovereignty
              </div>
              <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginTop: '4px' }}>
                Multiple streams of passive automated revenue. Target: ₹1,00,000+ monthly run rate.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Reasons Why I Started */}
      <div className="glass-panel">
        <h2 style={{ fontSize: '1.2rem', marginBottom: '16px', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '8px' }}>
          <Heart size={20} style={{ color: 'var(--accent-red)' }} fill="var(--accent-red)" /> Reasons Why I Started
        </h2>
        
        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginBottom: '20px' }}>
          {reasonsWhy.map((reason, index) => (
            <div 
              key={index}
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                background: 'var(--bg-secondary)',
                padding: '12px 18px',
                borderRadius: '12px',
                border: '1px solid var(--border-light)'
              }}
            >
              <div style={{ display: 'flex', gap: '10px', fontSize: '0.9rem', color: 'var(--text-primary)' }}>
                <span style={{ fontWeight: 600, color: 'var(--accent-red)' }}>{index + 1}.</span>
                <span>{reason}</span>
              </div>
              <button
                onClick={() => handleRemoveReason(index)}
                style={{ background: 'transparent', border: 'none', color: 'var(--text-muted)', cursor: 'pointer' }}
                onMouseEnter={(e) => e.currentTarget.style.color = 'var(--accent-red)'}
                onMouseLeave={(e) => e.currentTarget.style.color = 'var(--text-muted)'}
              >
                <Trash2 size={16} />
              </button>
            </div>
          ))}
        </div>

        {/* Add Reason Form */}
        <form onSubmit={handleAddReason} style={{ display: 'flex', gap: '12px' }}>
          <input 
            type="text"
            value={newReason}
            onChange={(e) => setNewReason(e.target.value)}
            placeholder="Write down another deep internal motivator..."
            className="glass-input"
            required
          />
          <button type="submit" className="glass-button">
            <Plus size={16} /> Add Motivator
          </button>
        </form>
      </div>

    </div>
  );
};

export default FutureMe;
