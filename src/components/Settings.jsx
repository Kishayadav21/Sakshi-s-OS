import React, { useState } from 'react';
import { Settings as SettingsIcon, User, Shield, DollarSign, Quote, Milestone, Save, CheckCircle, Palette } from 'lucide-react';
import { useAppState } from '../store/localStore';
import { supabase } from '../supabaseClient';

const Settings = ({ profile, updateProfile }) => {
  const { theme, toggleTheme } = useAppState();
  const [name, setName] = useState(profile.name || '');
  const [avatar, setAvatar] = useState(profile.avatar || '');
  const [birthday, setBirthday] = useState(profile.birthday || '');
  const [vision, setVision] = useState(profile.vision || '');
  const [mission, setMission] = useState(profile.mission || '');
  const [lifeGoal, setLifeGoal] = useState(profile.lifeGoal || '');
  const [favoriteQuote, setFavoriteQuote] = useState(profile.favoriteQuote || '');
  const [currentIncome, setCurrentIncome] = useState(profile.currentIncome || 0);
  const [targetIncome, setTargetIncome] = useState(profile.targetIncome || 0);

  const [isSaved, setIsSaved] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    updateProfile({
      name,
      avatar,
      birthday,
      vision,
      mission,
      lifeGoal,
      favoriteQuote,
      currentIncome: Number(currentIncome),
      targetIncome: Number(targetIncome)
    });
    setIsSaved(true);
    setTimeout(() => setIsSaved(false), 3000);
  };

  const handleResetData = async () => {
    if (window.confirm("Are you sure you want to reset all system data? This will permanently delete your goals, streaks, journals, reminders, and tasks from the cloud database.")) {
      try {
        const { data: { user } } = await supabase.auth.getUser();
        if (user) {
          await supabase.from('goals').delete().eq('user_id', user.id);
          await supabase.from('tasks').delete().eq('user_id', user.id);
          await supabase.from('streaks').delete().eq('user_id', user.id);
          await supabase.from('journals').delete().eq('user_id', user.id);
          await supabase.from('affirmations').delete().eq('user_id', user.id);
          await supabase.from('reminders').delete().eq('user_id', user.id);
          await supabase.from('daily_scores').delete().eq('user_id', user.id);
          await supabase.from('sudoku_stats').update({ streak: 0, score: 0, daily_completed_date: '', last_played_date: '' }).eq('user_id', user.id);
          
          window.location.reload();
        }
      } catch (e) {
        console.error("Failed to reset database:", e);
      }
    }
  };

  // Calculate financial freedom progress %
  const incomeProgress = targetIncome > 0 ? Math.min(100, Math.round((currentIncome / targetIncome) * 100)) : 0;

  const avatarPresets = [
    'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=256&h=256&fit=crop', // Cosmic Purple Abstract
    'https://images.unsplash.com/photo-1614741118887-7a4ee193a5fa?q=80&w=256&h=256&fit=crop', // Matrix Cyber Coding
    'https://images.unsplash.com/photo-1579546929518-9e396f3cc809?q=80&w=256&h=256&fit=crop', // Sunset Neon Gradient
    'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=256&h=256&fit=crop'  // Deep Blue Horizon
  ];

  return (
    <div className="animate-slide-up" style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
      
      {/* Title */}
      <div className="glass-panel">
        <h1 style={{ fontSize: '1.8rem', margin: 0, fontWeight: 800 }}>System Configuration</h1>
        <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginTop: '4px' }}>
          Customize your Profile parameters, Core Philosophy, and Financial Targets.
        </p>
      </div>

      {/* Main Settings Form */}
      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
        
        {/* Financial Freedom Widget Card */}
        <div 
          className="glass-panel" 
          style={{ 
            background: 'var(--bg-secondary)',
            border: '1px solid var(--border-light)' 
          }}
        >
          <h2 style={{ fontSize: '1.15rem', marginBottom: '16px', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '8px' }}>
            <DollarSign size={20} style={{ color: 'var(--accent-green)' }} /> Financial Sovereignty Tracker
          </h2>

          <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '20px', alignItems: 'center' }}>
            <div style={{ display: 'flex', gap: '30px' }}>
              <div>
                <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', textTransform: 'uppercase' }}>Current Monthly Income</div>
                <div style={{ fontSize: '1.6rem', fontWeight: 800, color: 'var(--text-primary)', marginTop: '4px' }}>₹{Number(currentIncome).toLocaleString('en-IN')}</div>
              </div>
              <div style={{ borderLeft: '1px solid var(--border-light)', paddingLeft: '30px' }}>
                <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', textTransform: 'uppercase' }}>Target Monthly Income</div>
                <div style={{ fontSize: '1.6rem', fontWeight: 800, color: 'var(--accent)', marginTop: '4px' }}>₹{Number(targetIncome).toLocaleString('en-IN')}</div>
              </div>
            </div>

            <div style={{ flex: 1, maxWidth: '350px', width: '100%' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', marginBottom: '6px' }}>
                <span style={{ color: 'var(--text-secondary)', fontWeight: 600 }}>Income Target Achieved</span>
                <span style={{ fontWeight: 700, color: 'var(--accent-green)' }}>{incomeProgress}%</span>
              </div>

              {/* Progress Track */}
              <div style={{ width: '100%', height: '8px', background: 'var(--bg-main)', borderRadius: '4px', overflow: 'hidden', border: '1px solid var(--border-light)' }}>
                <div 
                  style={{ 
                    width: `${incomeProgress}%`, 
                    height: '100%', 
                    background: 'linear-gradient(90deg, var(--accent), var(--accent-green))',
                    borderRadius: '4px',
                    transition: 'width 0.8s ease-in-out' 
                  }}
                />
              </div>
            </div>
          </div>
        </div>

        {/* Identity & Personal Info */}
        <div className="glass-panel" style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          <h2 style={{ fontSize: '1.15rem', margin: 0, fontWeight: 700, display: 'flex', alignItems: 'center', gap: '8px' }}>
            <User size={18} style={{ color: 'var(--accent-blue)' }} /> Identity Parameters
          </h2>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
            <div>
              <label style={{ display: 'block', fontSize: '0.8rem', color: 'var(--text-secondary)', marginBottom: '6px', fontWeight: 600 }}>Operator Name</label>
              <input 
                type="text" 
                value={name} 
                onChange={(e) => setName(e.target.value)} 
                className="glass-input" 
                required
              />
            </div>

            <div>
              <label style={{ display: 'block', fontSize: '0.8rem', color: 'var(--text-secondary)', marginBottom: '6px', fontWeight: 600 }}>Birthday</label>
              <input 
                type="date" 
                value={birthday} 
                onChange={(e) => setBirthday(e.target.value)} 
                className="glass-input" 
              />
            </div>

            <div style={{ gridColumn: 'span 2' }}>
              <label style={{ display: 'block', fontSize: '0.8rem', color: 'var(--text-secondary)', marginBottom: '6px', fontWeight: 600 }}>Avatar Image URL</label>
              <input 
                type="text" 
                value={avatar} 
                onChange={(e) => setAvatar(e.target.value)} 
                className="glass-input" 
              />

              {/* Avatar Presets Selection */}
              <div style={{ display: 'flex', gap: '10px', marginTop: '12px', alignItems: 'center' }}>
                <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>Presets:</span>
                {avatarPresets.map((preset, index) => (
                  <img
                    key={index}
                    src={preset}
                    alt="Preset Avatar"
                    onClick={() => setAvatar(preset)}
                    style={{
                      width: '32px',
                      height: '32px',
                      borderRadius: '50%',
                      objectFit: 'cover',
                      cursor: 'pointer',
                      border: avatar === preset ? '2px solid var(--accent)' : '2px solid transparent',
                      opacity: avatar === preset ? 1 : 0.6,
                      transition: 'all 0.2s'
                    }}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Philosophy & Vision Statement */}
        <div className="glass-panel" style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          <h2 style={{ fontSize: '1.15rem', margin: 0, fontWeight: 700, display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Milestone size={18} style={{ color: 'var(--accent-purple)' }} /> Philosophy & Core Vision
          </h2>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <div>
              <label style={{ display: 'block', fontSize: '0.8rem', color: 'var(--text-secondary)', marginBottom: '6px', fontWeight: 600 }}>Vision Statement</label>
              <textarea 
                value={vision} 
                onChange={(e) => setVision(e.target.value)} 
                className="glass-input" 
                style={{ height: '70px', resize: 'none', lineHeight: '1.4' }}
              />
            </div>

            <div>
              <label style={{ display: 'block', fontSize: '0.8rem', color: 'var(--text-secondary)', marginBottom: '6px', fontWeight: 600 }}>Mission Statement</label>
              <textarea 
                value={mission} 
                onChange={(e) => setMission(e.target.value)} 
                className="glass-input" 
                style={{ height: '70px', resize: 'none', lineHeight: '1.4' }}
              />
            </div>

            <div>
              <label style={{ display: 'block', fontSize: '0.8rem', color: 'var(--text-secondary)', marginBottom: '6px', fontWeight: 600 }}>Ultimate Life Goal</label>
              <textarea 
                value={lifeGoal} 
                onChange={(e) => setLifeGoal(e.target.value)} 
                className="glass-input" 
                style={{ height: '70px', resize: 'none', lineHeight: '1.4' }}
              />
            </div>

            <div>
              <label style={{ display: 'block', fontSize: '0.8rem', color: 'var(--text-secondary)', marginBottom: '6px', fontWeight: 600 }}>Favorite Quote (Dashboard Display)</label>
              <input 
                type="text" 
                value={favoriteQuote} 
                onChange={(e) => setFavoriteQuote(e.target.value)} 
                className="glass-input" 
              />
            </div>
          </div>
        </div>

        {/* Financial configuration inputs */}
        <div className="glass-panel" style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          <h2 style={{ fontSize: '1.15rem', margin: 0, fontWeight: 700, display: 'flex', alignItems: 'center', gap: '8px' }}>
            <DollarSign size={18} style={{ color: 'var(--accent-green)' }} /> Financial Parameters
          </h2>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
            <div>
              <label style={{ display: 'block', fontSize: '0.8rem', color: 'var(--text-secondary)', marginBottom: '6px', fontWeight: 600 }}>Current Income (₹/month)</label>
              <input 
                type="number" 
                value={currentIncome} 
                onChange={(e) => setCurrentIncome(e.target.value)} 
                className="glass-input" 
              />
            </div>
            <div>
              <label style={{ display: 'block', fontSize: '0.8rem', color: 'var(--text-secondary)', marginBottom: '6px', fontWeight: 600 }}>Target Income (₹/month)</label>
              <input 
                type="number" 
                value={targetIncome} 
                onChange={(e) => setTargetIncome(e.target.value)} 
                className="glass-input" 
              />
            </div>
          </div>
        </div>

        {/* System Theme Configuration */}
        <div className="glass-panel" style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          <h2 style={{ fontSize: '1.15rem', margin: 0, fontWeight: 700, display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Palette size={18} style={{ color: 'var(--accent)' }} /> System Aesthetics
          </h2>

          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '12px' }}>
            <div>
              <div style={{ fontWeight: 600, fontSize: '0.9rem', color: 'var(--text-primary)' }}>Interface Theme</div>
              <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginTop: '2px' }}>
                Toggle between Light Mode (Warm Grey) and Dark Mode.
              </div>
            </div>

            <button
              type="button"
              onClick={toggleTheme}
              className="glass-button glass-button-secondary"
              style={{ minWidth: '140px', justifyContent: 'center' }}
            >
              {theme === 'light' ? 'Light Mode' : 'Dark Mode'}
            </button>
          </div>
        </div>

        {/* System Reset Configuration */}
        <div className="glass-panel" style={{ display: 'flex', flexDirection: 'column', gap: '20px', borderColor: 'rgba(231, 111, 111, 0.3)' }}>
          <h2 style={{ fontSize: '1.15rem', margin: 0, fontWeight: 700, display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--accent-red)' }}>
            <Shield size={18} style={{ color: 'var(--accent-red)' }} /> Dangerous Zone
          </h2>

          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '12px' }}>
            <div>
              <div style={{ fontWeight: 600, fontSize: '0.9rem', color: 'var(--text-primary)' }}>Reset System Data</div>
              <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginTop: '2px' }}>
                Clear all custom entries, habits, journals, and reset all streaks to zero.
              </div>
            </div>

            <button
              type="button"
              onClick={handleResetData}
              className="glass-button glass-button-secondary"
              style={{ minWidth: '140px', justifyContent: 'center', color: 'var(--accent-red)', borderColor: 'rgba(231, 111, 111, 0.4)' }}
              onMouseEnter={(e) => e.currentTarget.style.background = 'rgba(231, 111, 111, 0.1)'}
              onMouseLeave={(e) => e.currentTarget.style.background = 'var(--bg-secondary)'}
            >
              Reset to 0
            </button>
          </div>
        </div>

        {/* Save button panel */}
        <div style={{ display: 'flex', justifyContent: 'flex-end', alignItems: 'center', gap: '15px' }}>
          {isSaved && (
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: 'var(--accent-green)', fontSize: '0.9rem', fontWeight: 600 }}>
              <CheckCircle size={16} /> Configuration Saved & Persisted
            </div>
          )}
          <button type="submit" className="glass-button">
            <Save size={18} /> Commit Configuration
          </button>
        </div>

      </form>
    </div>
  );
};

export default Settings;
