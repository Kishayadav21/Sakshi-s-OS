import React, { useState } from 'react';
import { Menu } from 'lucide-react';
import { AppStateProvider, useAppState } from './store/localStore';
import Sidebar from './components/Sidebar';
import Dashboard from './components/Dashboard';
import Planner from './components/Planner';
import Goals from './components/Goals';
import Streaks from './components/Streaks';
import Journal from './components/Journal';
import Affirmations from './components/Affirmations';
import Reminders from './components/Reminders';
import Sudoku from './components/Sudoku';
import FutureMe from './components/FutureMe';
import Analytics from './components/Analytics';
import Settings from './components/Settings';
import Login from './components/Login';

function MainLayout() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const state = useAppState();
  const { user, loading, logout } = state;

  if (loading) {
    return (
      <div style={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: 'var(--bg-main)',
        color: 'var(--text-primary)',
        fontFamily: 'var(--font-primary)'
      }}>
        <div className="glass-panel" style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <div style={{
            width: '20px',
            height: '20px',
            border: '2.5px solid var(--accent)',
            borderTopColor: 'transparent',
            borderRadius: '50%',
            animation: 'spin 0.8s linear infinite'
          }} />
          <span style={{ fontWeight: 600, fontSize: '0.9rem' }}>Synchronizing System...</span>
        </div>
      </div>
    );
  }

  if (!user) {
    return <Login />;
  }

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return (
          <Dashboard 
            profile={state.profile}
            goals={state.goals}
            streaks={state.streaks}
            affirmations={state.affirmations}
            dailyScores={state.dailyScores}
            tasks={state.tasks}
            toggleTaskCompleted={state.toggleTaskCompleted}
            updateDayMetadata={state.updateDayMetadata}
            getLocalDateString={state.getLocalDateString}
          />
        );
      case 'planner':
        return (
          <Planner 
            tasks={state.tasks}
            goals={state.goals}
            addTask={state.addTask}
            toggleTaskCompleted={state.toggleTaskCompleted}
            deleteTask={state.deleteTask}
            updateTaskNotes={state.updateTaskNotes}
            getLocalDateString={state.getLocalDateString}
          />
        );
      case 'goals':
        return (
          <Goals 
            goals={state.goals}
            addGoal={state.addGoal}
            updateGoal={state.updateGoal}
            deleteGoal={state.deleteGoal}
          />
        );
      case 'streaks':
        return (
          <Streaks 
            streaks={state.streaks}
            incrementStreak={state.incrementStreak}
            resetStreak={state.resetStreak}
            getLocalDateString={state.getLocalDateString}
          />
        );
      case 'journal':
        return (
          <Journal 
            journals={state.journals}
            saveJournal={state.saveJournal}
            getLocalDateString={state.getLocalDateString}
          />
        );
      case 'affirmations':
        return (
          <Affirmations 
            affirmations={state.affirmations}
            addAffirmation={state.addAffirmation}
            removeAffirmation={state.removeAffirmation}
          />
        );
      case 'reminders':
        return (
          <Reminders 
            reminders={state.reminders}
            goals={state.goals}
            addReminder={state.addReminder}
            toggleReminderActive={state.toggleReminderActive}
            deleteReminder={state.deleteReminder}
          />
        );
      case 'sudoku':
        return (
          <Sudoku 
            sudoku={state.sudoku}
            completeSudoku={state.completeSudoku}
          />
        );
      case 'futureme':
        return (
          <FutureMe 
            profile={state.profile}
            updateProfile={state.updateProfile}
          />
        );
      case 'analytics':
        return (
          <Analytics 
            dailyScores={state.dailyScores}
            tasks={state.tasks}
            getLocalDateString={state.getLocalDateString}
          />
        );
      case 'settings':
        return (
          <Settings 
            profile={state.profile}
            updateProfile={state.updateProfile}
          />
        );
      default:
        return <Dashboard {...state} />;
    }
  };

  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="app-container">
      {/* Background ambient glowing spheres */}
      <div className="bg-glow-container">
        <div className="bg-glow-1"></div>
        <div className="bg-glow-2"></div>
        <div className="bg-glow-3"></div>
      </div>

      {/* Mobile Top Header Bar */}
      <header className="mobile-header">
        <button onClick={() => setSidebarOpen(true)} className="mobile-menu-btn" aria-label="Open navigation menu">
          <Menu size={24} />
        </button>
        <span className="mobile-brand">SAKSHI OS</span>
        <img 
          src={state.profile.avatar || 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=256&h=256&fit=crop'} 
          alt="Profile" 
          className="mobile-avatar"
        />
      </header>

      {/* Sidebar drawer navigation */}
      <Sidebar 
        activeTab={activeTab} 
        setActiveTab={setActiveTab} 
        profile={state.profile} 
        streaks={state.streaks} 
        isOpen={sidebarOpen}
        setIsOpen={setSidebarOpen}
      />
      
      {/* Main Panel Viewport */}
      <main className="main-content">
        {renderContent()}
      </main>
    </div>
  );
}

function App() {
  return (
    <AppStateProvider>
      <MainLayout />
    </AppStateProvider>
  );
}

export default App;
