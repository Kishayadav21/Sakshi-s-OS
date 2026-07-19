import React from 'react';
import { 
  LayoutDashboard, 
  CalendarDays, 
  Target, 
  Flame, 
  BookOpen, 
  Sparkles, 
  Bell, 
  BrainCircuit, 
  UserSquare2, 
  BarChart3, 
  Settings as SettingsIcon,
  Crown,
  Sun,
  Moon,
  LogOut
} from 'lucide-react';
import { useAppState } from '../store/localStore';

const Sidebar = ({ activeTab, setActiveTab, profile, streaks, isOpen, setIsOpen }) => {
  const { theme, toggleTheme, logout } = useAppState();

  const codingStreak = streaks?.find(s => s.name === 'Coding')?.currentStreak || 0;
  const maxStreak = streaks?.reduce((max, s) => s.currentStreak > max ? s.currentStreak : max, 0) || 0;

  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'planner', label: 'Daily Planner', icon: CalendarDays },
    { id: 'goals', label: 'Goal Progress', icon: Target },
    { id: 'streaks', label: 'Streaks', icon: Flame },
    { id: 'journal', label: 'Reflections', icon: BookOpen },
    { id: 'affirmations', label: 'Affirmations', icon: Sparkles },
    { id: 'reminders', label: 'Reminders', icon: Bell },
    { id: 'sudoku', label: 'Brain Gym', icon: BrainCircuit },
    { id: 'futureme', label: 'Future Me', icon: UserSquare2 },
    { id: 'analytics', label: 'Analytics', icon: BarChart3 },
    { id: 'settings', label: 'Settings', icon: SettingsIcon },
  ];

  return (
    <>
      {/* Backdrop overlay for mobile drawer */}
      {isOpen && (
        <div 
          onClick={() => setIsOpen(false)}
          style={{
            position: 'fixed',
            top: 0,
            left: 0,
            width: '100vw',
            height: '100vh',
            background: 'rgba(0, 0, 0, 0.4)',
            backdropFilter: 'blur(3px)',
            zIndex: 190,
          }}
        />
      )}

      <div 
        className={`glass-panel sidebar-drawer ${isOpen ? 'open' : ''}`}
        style={{
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between'
        }}
      >
        <div>
          {/* Brand Header */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '30px', paddingLeft: '10px' }}>
            <Crown size={24} style={{ color: 'var(--accent)' }} />
            <span style={{ fontSize: '1.2rem', fontWeight: 800, letterSpacing: '1px', color: 'var(--text-primary)' }}>
              SAKSHI OS
            </span>
          </div>

          {/* Menu Navigation */}
          <nav style={{ display: 'flex', flexDirection: 'column', gap: '6px', maxHeight: 'calc(100vh - 240px)', overflowY: 'auto', paddingRight: '4px' }}>
            {menuItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => {
                    setActiveTab(item.id);
                    if (setIsOpen) setIsOpen(false);
                  }}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '12px',
                    width: '100%',
                    padding: '10px 14px',
                    borderRadius: '12px',
                    border: 'none',
                    background: isActive ? 'var(--bg-secondary)' : 'transparent',
                    color: isActive ? 'var(--accent)' : 'var(--text-secondary)',
                    cursor: 'pointer',
                    fontFamily: 'var(--font-primary)',
                    fontWeight: isActive ? 600 : 500,
                    fontSize: '0.9rem',
                    textAlign: 'left',
                    transition: 'var(--transition-smooth)'
                  }}
                  onMouseEnter={(e) => {
                    if (!isActive) {
                      e.currentTarget.style.background = 'var(--bg-secondary)';
                      e.currentTarget.style.color = 'var(--text-primary)';
                    }
                  }}
                  onMouseLeave={(e) => {
                    if (!isActive) {
                      e.currentTarget.style.background = 'transparent';
                      e.currentTarget.style.color = 'var(--text-secondary)';
                    }
                  }}
                >
                  <Icon 
                    size={18} 
                    style={{ 
                      color: isActive ? 'var(--accent)' : 'inherit',
                      transition: 'var(--transition-smooth)'
                    }} 
                  />
                  {item.label}
                </button>
              );
            })}
          </nav>
        </div>

        {/* Footer & Toggle Theme */}
        <div 
          style={{ 
            display: 'flex', 
            flexDirection: 'column',
            gap: '14px',
            paddingTop: '15px',
            borderTop: '1px solid var(--border-light)'
          }}
        >
          {/* Sleek Theme Toggle Button */}
          <button
            onClick={toggleTheme}
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              width: '100%',
              padding: '10px 14px',
              borderRadius: '9999px',
              border: '1px solid var(--border-light)',
              background: 'var(--bg-secondary)',
              color: 'var(--text-primary)',
              cursor: 'pointer',
              fontFamily: 'var(--font-primary)',
              fontSize: '0.85rem',
              fontWeight: 600,
              transition: 'var(--transition-spring)'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = 'scale(1.02)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'none';
            }}
          >
            <span style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              {theme === 'light' ? (
                <Sun size={16} style={{ color: 'var(--accent-yellow)' }} />
              ) : (
                <Moon size={16} style={{ color: 'var(--accent)' }} />
              )}
              <span>{theme === 'light' ? 'Light Mode' : 'Dark Mode'}</span>
            </span>
            <span style={{ fontSize: '0.72rem', opacity: 0.6 }}>Switch</span>
          </button>

          {/* User Info & Streak Badge & Logout */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', justifyContent: 'space-between', width: '100%' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', flex: 1 }}>
              <img 
                src={profile.avatar || 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=256&h=256&fit=crop'} 
                alt="Profile" 
                style={{
                  width: '40px',
                  height: '40px',
                  borderRadius: '50%',
                  objectFit: 'cover',
                  border: '2px solid var(--accent)'
                }}
              />
              <div style={{ display: 'flex', flexDirection: 'column' }}>
                <span style={{ fontSize: '0.88rem', fontWeight: 600, color: 'var(--text-primary)' }}>{profile.name}</span>
                <div style={{ display: 'flex', alignItems: 'center', gap: '4px', fontSize: '0.75rem', color: 'var(--accent-orange)' }}>
                  <Flame size={12} fill="var(--accent-orange)" />
                  <span>Streak: {maxStreak}d</span>
                </div>
              </div>
            </div>

            {/* Logout Trigger Button */}
            <button
              onClick={logout}
              title="Sign Out System"
              style={{
                background: 'transparent',
                border: 'none',
                color: 'var(--text-secondary)',
                cursor: 'pointer',
                padding: '6px',
                borderRadius: '8px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                transition: 'var(--transition-smooth)'
              }}
              onMouseEnter={(e) => e.currentTarget.style.color = 'var(--accent-red)'}
              onMouseLeave={(e) => e.currentTarget.style.color = 'var(--text-secondary)'}
            >
              <LogOut size={16} />
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

export default Sidebar;
