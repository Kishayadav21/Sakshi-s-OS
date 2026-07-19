import React, { createContext, useContext, useState, useEffect } from 'react';

const AppStateContext = createContext();

const PRESETS = {
  profile: {
    name: 'Sakshi',
    vision: 'Build world-class AI solutions that empower millions and achieve absolute personal and financial freedom.',
    mission: 'Deliver exceptional value daily through code, maintain peak physical fitness, and master agentic AI.',
    lifeGoal: 'Become a self-actualized tech builder with multiple active SaaS products and absolute sovereignty.',
    birthday: '2000-01-01',
    currentIncome: 15000,
    targetIncome: 100000,
    favoriteQuote: 'Discipline equals freedom. Focus is your superpower.',
    avatar: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=256&h=256&fit=crop' // Modern abstract premium avatar
  },
  goals: [
    {
      id: 'g-1',
      title: 'Earn ₹50,000/month',
      target: 'Generate 50k monthly recurring revenue',
      deadline: '2026-12-31',
      reason: 'Achieve financial runway to support bootstrap development.',
      priority: 'High',
      progress: 35,
      status: 'In Progress'
    },
    {
      id: 'g-2',
      title: 'Get 10 Clients',
      target: 'Acquire 10 active business retainers',
      deadline: '2026-09-30',
      reason: 'Validate core service offerings and build SaaS pipeline.',
      priority: 'High',
      progress: 20,
      status: 'In Progress'
    },
    {
      id: 'g-3',
      title: 'Complete AI Course',
      target: 'Master deep learning & agent frameworks',
      deadline: '2026-08-31',
      reason: 'Implement cutting-edge cognitive features into projects.',
      priority: 'Medium',
      progress: 60,
      status: 'In Progress'
    },
    {
      id: 'g-4',
      title: 'Complete Lead Finder AI',
      target: 'Build and launch Lead Finder SaaS',
      deadline: '2026-10-15',
      reason: 'Create the first proprietary automation product.',
      priority: 'High',
      progress: 10,
      status: 'In Progress'
    },
    {
      id: 'g-5',
      title: 'Become Consistent',
      target: 'Maintain 90%+ daily completion score for 30 consecutive days',
      deadline: '2026-08-15',
      reason: 'Forge unbreakable execution habits and self-mastery.',
      priority: 'High',
      progress: 45,
      status: 'In Progress'
    }
  ],
  streaks: [
    { name: 'Cold Calling', currentStreak: 5, longestStreak: 12, lastCompletedDate: '' },
    { name: 'Exercise', currentStreak: 3, longestStreak: 15, lastCompletedDate: '' },
    { name: 'Reading', currentStreak: 4, longestStreak: 8, lastCompletedDate: '' },
    { name: 'Learning', currentStreak: 7, longestStreak: 21, lastCompletedDate: '' },
    { name: 'Meditation', currentStreak: 2, longestStreak: 10, lastCompletedDate: '' },
    { name: 'Sleep', currentStreak: 6, longestStreak: 14, lastCompletedDate: '' },
    { name: 'Coding', currentStreak: 9, longestStreak: 30, lastCompletedDate: '' }
  ],
  affirmations: [
    'I finish what I start.',
    'Discipline creates freedom.',
    'Every call brings me closer to a client.',
    'I am becoming stronger every day.',
    'I never quit.',
    'Focus on execution, not the noise.',
    'I construct my future through today\'s efforts.',
    'Energy flows where attention goes.'
  ],
  reminders: [
    { id: 'rem-1', task: 'Drink Water', message: 'Hydration keeps the cognitive performance peak.', goalId: 'Become Consistent', active: true, time: '10:00' },
    { id: 'rem-2', task: 'Cold Calling', message: 'The next client is behind this next dial. Do not delay.', goalId: 'Get 10 Clients', active: true, time: '11:00' },
    { id: 'rem-3', task: 'Study AI', message: 'Technological edge compounds. Read one paper.', goalId: 'Complete AI Course', active: true, time: '14:00' },
    { id: 'rem-4', task: 'Workout', message: 'Physical stamina fuels intellectual endurance.', goalId: 'Become Consistent', active: true, time: '18:00' },
    { id: 'rem-5', task: 'Read', message: 'Expand mental models. Expand life limits.', goalId: 'Become Consistent', active: true, time: '21:30' }
  ],
  dailyScores: {},
  journals: {},
  sudoku: {
    streak: 0,
    score: 0,
    dailyCompletedDate: '',
    lastPlayedDate: ''
  }
};

const getLocalDateString = (dateObj = new Date()) => {
  // Get date in YYYY-MM-DD locally
  const offset = dateObj.getTimezoneOffset();
  const localDate = new Date(dateObj.getTime() - (offset*60*1000));
  return localDate.toISOString().split('T')[0];
};

export const AppStateProvider = ({ children }) => {
  const [theme, setTheme] = useState(() => {
    const data = localStorage.getItem('sakshi_os_theme');
    return data ? data : 'light';
  });

  useEffect(() => {
    localStorage.setItem('sakshi_os_theme', theme);
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prev => prev === 'light' ? 'dark' : 'light');
  };

  const [profile, setProfile] = useState(() => {
    const data = localStorage.getItem('sakshi_os_profile');
    return data ? JSON.parse(data) : PRESETS.profile;
  });

  const [goals, setGoals] = useState(() => {
    const data = localStorage.getItem('sakshi_os_goals');
    return data ? JSON.parse(data) : PRESETS.goals;
  });

  const [streaks, setStreaks] = useState(() => {
    const data = localStorage.getItem('sakshi_os_streaks');
    return data ? JSON.parse(data) : PRESETS.streaks;
  });

  const [affirmations, setAffirmations] = useState(() => {
    const data = localStorage.getItem('sakshi_os_affirmations');
    return data ? JSON.parse(data) : PRESETS.affirmations;
  });

  const [reminders, setReminders] = useState(() => {
    const data = localStorage.getItem('sakshi_os_reminders');
    return data ? JSON.parse(data) : PRESETS.reminders;
  });

  const [dailyScores, setDailyScores] = useState(() => {
    const data = localStorage.getItem('sakshi_os_daily_scores');
    return data ? JSON.parse(data) : PRESETS.dailyScores;
  });

  const [journals, setJournals] = useState(() => {
    const data = localStorage.getItem('sakshi_os_journals');
    return data ? JSON.parse(data) : PRESETS.journals;
  });

  const [sudoku, setSudoku] = useState(() => {
    const data = localStorage.getItem('sakshi_os_sudoku');
    return data ? JSON.parse(data) : PRESETS.sudoku;
  });

  const [tasks, setTasks] = useState(() => {
    const data = localStorage.getItem('sakshi_os_tasks');
    if (data) {
      return JSON.parse(data);
    }
    // Generate default tasks for today
    const today = getLocalDateString();
    return {
      [today]: {
        morning: [
          { id: 't-1', title: 'Elite physical workout & meditation', priority: 'High', estimatedTime: 60, completed: true, notes: 'Felt great. Push-ups, pull-ups, and 10 min box breathing.', goalId: 'Become Consistent' }
        ],
        afternoon: [
          { id: 't-2', title: 'Cold calling & outreach campaign', priority: 'High', estimatedTime: 120, completed: false, notes: 'Reach out to 20 business owners on LinkedIn.', goalId: 'Get 10 Clients' },
          { id: 't-3', title: 'Study AI Agent architectures', priority: 'Medium', estimatedTime: 90, completed: true, notes: 'Read Agentic Workflow guidelines.', goalId: 'Complete AI Course' }
        ],
        evening: [
          { id: 't-4', title: 'Build lead finder automation script', priority: 'High', estimatedTime: 120, completed: false, notes: 'Connect API to backend scraper.', goalId: 'Complete Lead Finder AI' }
        ],
        night: [
          { id: 't-5', title: 'Read business development book & reflect', priority: 'Low', estimatedTime: 30, completed: false, notes: '15 pages of Atomic Habits.', goalId: 'Become Consistent' }
        ]
      }
    };
  });

  // Sync state to local storage
  useEffect(() => {
    localStorage.setItem('sakshi_os_profile', JSON.stringify(profile));
  }, [profile]);

  useEffect(() => {
    localStorage.setItem('sakshi_os_goals', JSON.stringify(goals));
  }, [goals]);

  useEffect(() => {
    localStorage.setItem('sakshi_os_streaks', JSON.stringify(streaks));
  }, [streaks]);

  useEffect(() => {
    localStorage.setItem('sakshi_os_affirmations', JSON.stringify(affirmations));
  }, [affirmations]);

  useEffect(() => {
    localStorage.setItem('sakshi_os_reminders', JSON.stringify(reminders));
  }, [reminders]);

  useEffect(() => {
    localStorage.setItem('sakshi_os_daily_scores', JSON.stringify(dailyScores));
  }, [dailyScores]);

  useEffect(() => {
    localStorage.setItem('sakshi_os_journals', JSON.stringify(journals));
  }, [journals]);

  useEffect(() => {
    localStorage.setItem('sakshi_os_sudoku', JSON.stringify(sudoku));
  }, [sudoku]);

  useEffect(() => {
    localStorage.setItem('sakshi_os_tasks', JSON.stringify(tasks));
  }, [tasks]);

  // Recalculates metrics for today
  const updateMetricsForDay = (dateStr) => {
    const dayTasks = tasks[dateStr];
    if (!dayTasks) return;

    const allTasks = [
      ...(dayTasks.morning || []),
      ...(dayTasks.afternoon || []),
      ...(dayTasks.evening || []),
      ...(dayTasks.night || [])
    ];

    const total = allTasks.length;
    const completedTasks = allTasks.filter(t => t.completed);
    const completedCount = completedTasks.length;
    
    const consistencyScore = total > 0 ? Math.round((completedCount / total) * 100) : 100;
    
    // Productivity score based on completed task time (cap at 100 representing 6 hours of high-focus work, i.e., 360 mins)
    const totalCompletedMins = completedTasks.reduce((acc, t) => acc + (Number(t.estimatedTime) || 0), 0);
    const productivityScore = Math.min(100, Math.round((totalCompletedMins / 360) * 100));

    // Update daily score
    setDailyScores(prev => {
      const currentDay = prev[dateStr] || { energy: 7, mood: '🚀' };
      return {
        ...prev,
        [dateStr]: {
          ...currentDay,
          score: consistencyScore,
          productivity: productivityScore,
          totalCompletedMins
        }
      };
    });
  };

  // Run initial metrics sync for today if it exists
  useEffect(() => {
    const today = getLocalDateString();
    if (tasks[today]) {
      updateMetricsForDay(today);
    }
  }, [tasks]);

  // Operations
  const updateProfile = (updated) => {
    setProfile(prev => ({ ...prev, ...updated }));
  };

  const addGoal = (goal) => {
    const newGoal = {
      id: `g-${Date.now()}`,
      progress: 0,
      status: 'In Progress',
      ...goal
    };
    setGoals(prev => [...prev, newGoal]);
  };

  const updateGoal = (id, updatedFields) => {
    setGoals(prev => prev.map(g => g.id === id ? { ...g, ...updatedFields } : g));
  };

  const deleteGoal = (id) => {
    setGoals(prev => prev.filter(g => g.id !== id));
  };

  const addTask = (dateStr, period, task) => {
    const newTask = {
      id: `t-${Date.now()}`,
      completed: false,
      notes: '',
      ...task
    };

    setTasks(prev => {
      const dayTasks = prev[dateStr] || { morning: [], afternoon: [], evening: [], night: [] };
      const periodTasks = dayTasks[period] || [];
      return {
        ...prev,
        [dateStr]: {
          ...dayTasks,
          [period]: [...periodTasks, newTask]
        }
      };
    });
  };

  const toggleTaskCompleted = (dateStr, period, taskId) => {
    let taskLinkedGoalId = null;
    let willBeCompleted = false;

    setTasks(prev => {
      const dayTasks = prev[dateStr];
      if (!dayTasks) return prev;
      const periodTasks = dayTasks[period] || [];
      
      const updatedPeriodTasks = periodTasks.map(t => {
        if (t.id === taskId) {
          willBeCompleted = !t.completed;
          taskLinkedGoalId = t.goalId;
          return { ...t, completed: willBeCompleted };
        }
        return t;
      });

      return {
        ...prev,
        [dateStr]: {
          ...dayTasks,
          [period]: updatedPeriodTasks
        }
      };
    });

    // Automatically increase linked goal's progress when a task is completed!
    if (taskLinkedGoalId && willBeCompleted) {
      setGoals(prevGoals => prevGoals.map(g => {
        if (g.id === taskLinkedGoalId || g.title === taskLinkedGoalId) {
          const newProgress = Math.min(100, (g.progress || 0) + 10);
          const newStatus = newProgress === 100 ? 'Achieved' : g.status;
          return {
            ...g,
            progress: newProgress,
            status: newStatus
          };
        }
        return g;
      }));
    } else if (taskLinkedGoalId && !willBeCompleted) {
      // Decrement progress slightly if uncompleted
      setGoals(prevGoals => prevGoals.map(g => {
        if (g.id === taskLinkedGoalId || g.title === taskLinkedGoalId) {
          const newProgress = Math.max(0, (g.progress || 0) - 10);
          return {
            ...g,
            progress: newProgress,
            status: newProgress === 100 ? 'Achieved' : 'In Progress'
          };
        }
        return g;
      }));
    }
  };

  const deleteTask = (dateStr, period, taskId) => {
    setTasks(prev => {
      const dayTasks = prev[dateStr];
      if (!dayTasks) return prev;
      const periodTasks = dayTasks[period] || [];
      return {
        ...prev,
        [dateStr]: {
          ...dayTasks,
          [period]: periodTasks.filter(t => t.id !== taskId)
        }
      };
    });
  };

  const updateTaskNotes = (dateStr, period, taskId, notes) => {
    setTasks(prev => {
      const dayTasks = prev[dateStr];
      if (!dayTasks) return prev;
      const periodTasks = dayTasks[period] || [];
      return {
        ...prev,
        [dateStr]: {
          ...dayTasks,
          [period]: periodTasks.map(t => t.id === taskId ? { ...t, notes } : t)
        }
      };
    });
  };

  const updateDayMetadata = (dateStr, fields) => {
    setDailyScores(prev => {
      const currentDay = prev[dateStr] || { score: 100, productivity: 0, energy: 7, mood: '🚀' };
      return {
        ...prev,
        [dateStr]: {
          ...currentDay,
          ...fields
        }
      };
    });
  };

  // Streaks operations
  const incrementStreak = (streakName) => {
    const today = getLocalDateString();
    setStreaks(prev => prev.map(s => {
      if (s.name === streakName) {
        if (s.lastCompletedDate === today) return s; // already incremented today
        const newStreak = s.currentStreak + 1;
        return {
          ...s,
          currentStreak: newStreak,
          longestStreak: Math.max(s.longestStreak, newStreak),
          lastCompletedDate: today
        };
      }
      return s;
    }));
  };

  const resetStreak = (streakName) => {
    setStreaks(prev => prev.map(s => {
      if (s.name === streakName) {
        return {
          ...s,
          currentStreak: 0
        };
      }
      return s;
    }));
  };

  // Journal operations
  const saveJournal = (dateStr, journalData) => {
    setJournals(prev => ({
      ...prev,
      [dateStr]: {
        ...prev[dateStr],
        ...journalData,
        updatedAt: new Date().toISOString()
      }
    }));
  };

  // Affirmations operations
  const addAffirmation = (text) => {
    if (!text.trim()) return;
    setAffirmations(prev => [...prev, text]);
  };

  const removeAffirmation = (index) => {
    setAffirmations(prev => prev.filter((_, i) => i !== index));
  };

  // Reminders operations
  const addReminder = (rem) => {
    const newRem = {
      id: `rem-${Date.now()}`,
      active: true,
      ...rem
    };
    setReminders(prev => [...prev, newRem]);
  };

  const toggleReminderActive = (id) => {
    setReminders(prev => prev.map(r => r.id === id ? { ...r, active: !r.active } : r));
  };

  const deleteReminder = (id) => {
    setReminders(prev => prev.filter(r => r.id !== id));
  };

  // Sudoku operations
  const completeSudoku = (timeInSecs) => {
    const today = getLocalDateString();
    setSudoku(prev => {
      const isDailyCompleted = prev.dailyCompletedDate === today;
      const newStreak = isDailyCompleted ? prev.streak : prev.streak + 1;
      return {
        score: prev.score + 100,
        streak: newStreak,
        dailyCompletedDate: today,
        lastPlayedDate: today,
        lastTime: timeInSecs
      };
    });
  };

  return (
    <AppStateContext.Provider value={{
      profile,
      goals,
      streaks,
      affirmations,
      reminders,
      dailyScores,
      journals,
      sudoku,
      tasks,
      theme,
      toggleTheme,
      updateProfile,
      addGoal,
      updateGoal,
      deleteGoal,
      addTask,
      toggleTaskCompleted,
      deleteTask,
      updateTaskNotes,
      updateDayMetadata,
      incrementStreak,
      resetStreak,
      saveJournal,
      addAffirmation,
      removeAffirmation,
      addReminder,
      toggleReminderActive,
      deleteReminder,
      completeSudoku,
      getLocalDateString
    }}>
      {children}
    </AppStateContext.Provider>
  );
};

export const useAppState = () => {
  const context = useContext(AppStateContext);
  if (!context) {
    throw new Error('useAppState must be used within an AppStateProvider');
  }
  return context;
};
