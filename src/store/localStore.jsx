import React, { createContext, useContext, useState, useEffect } from 'react';
import { supabase } from '../supabaseClient';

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
    avatar: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=256&h=256&fit=crop',
    currentMe: [
      'Struggling to maintain 100% daily consistency.',
      'Earning ₹15,000/month in freelancer revenue.',
      'Occasionally distracted by social media scrolling.',
      'Working out 3 times a week, aiming for elite status.'
    ],
    futureMe: [
      'Maintaining an unbreakable 95%+ daily execution score.',
      'Earning ₹1,00,000+/month with proprietary SaaS products.',
      'Laser focus. Deep work blocks are strictly non-negotiable.',
      'Physically elite, highly energetic, and mentally bulletproof.'
    ],
    reasonsWhy: [
      'To provide absolute financial runway and security for my loved ones.',
      'To build proprietary software that scales value globally.',
      'To prove to myself that I possess the discipline to control my own destiny.',
      'To break away from corporate constraints and operate with total sovereignty.'
    ]
  },
  sudoku: {
    streak: 0,
    score: 0,
    dailyCompletedDate: '',
    lastPlayedDate: ''
  }
};

const getLocalDateString = (dateObj = new Date()) => {
  const offset = dateObj.getTimezoneOffset();
  const localDate = new Date(dateObj.getTime() - (offset*60*1000));
  return localDate.toISOString().split('T')[0];
};

export const AppStateProvider = ({ children }) => {
  // Theme State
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

  // Auth States
  const [session, setSession] = useState(null);
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // App States
  const [profile, setProfile] = useState(PRESETS.profile);
  const [goals, setGoals] = useState([]);
  const [streaks, setStreaks] = useState([]);
  const [affirmations, setAffirmations] = useState([]);
  const [reminders, setReminders] = useState([]);
  const [dailyScores, setDailyScores] = useState({});
  const [journals, setJournals] = useState({});
  const [sudoku, setSudoku] = useState(PRESETS.sudoku);
  const [tasks, setTasks] = useState({});

  // 1. Auth Change Listener
  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session);
      setUser(session?.user ?? null);
      setLoading(false);
    });

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setSession(session);
      setUser(session?.user ?? null);
      setLoading(false);
    });

    return () => subscription.unsubscribe();
  }, []);

  // 2. Fetch Data from Supabase when User is Authenticated
  useEffect(() => {
    if (user) {
      fetchAllData();
    } else {
      // Clear data states if unauthenticated
      setProfile(PRESETS.profile);
      setGoals([]);
      setStreaks([]);
      setAffirmations([]);
      setReminders([]);
      setDailyScores({});
      setJournals({});
      setSudoku(PRESETS.sudoku);
      setTasks({});
    }
  }, [user]);

  const fetchAllData = async () => {
    if (!user) return;
    try {
      // Fetch Profile
      const { data: profileData } = await supabase.from('profiles').select('*').eq('id', user.id).maybeSingle();
      if (profileData) {
        setProfile({
          name: profileData.name || PRESETS.profile.name,
          vision: profileData.vision || PRESETS.profile.vision,
          mission: profileData.mission || PRESETS.profile.mission,
          lifeGoal: profileData.life_goal || PRESETS.profile.lifeGoal,
          birthday: profileData.birthday || PRESETS.profile.birthday,
          currentIncome: Number(profileData.current_income || 0),
          targetIncome: Number(profileData.target_income || 0),
          favoriteQuote: profileData.favorite_quote || PRESETS.profile.favoriteQuote,
          avatar: profileData.avatar || PRESETS.profile.avatar,
          currentMe: profileData.current_me || PRESETS.profile.currentMe,
          futureMe: profileData.future_me || PRESETS.profile.futureMe,
          reasonsWhy: profileData.reasons_why || PRESETS.profile.reasonsWhy
        });
      } else {
        // Fallback profile insert
        const { data: newProfile } = await supabase.from('profiles').insert({
          id: user.id,
          name: PRESETS.profile.name,
          vision: PRESETS.profile.vision,
          mission: PRESETS.profile.mission,
          life_goal: PRESETS.profile.lifeGoal,
          birthday: PRESETS.profile.birthday,
          current_income: PRESETS.profile.currentIncome,
          target_income: PRESETS.profile.targetIncome,
          favorite_quote: PRESETS.profile.favoriteQuote,
          avatar: PRESETS.profile.avatar,
          current_me: PRESETS.profile.currentMe,
          future_me: PRESETS.profile.futureMe,
          reasons_why: PRESETS.profile.reasonsWhy
        }).select().single();
        if (newProfile) {
          setProfile({
            name: newProfile.name,
            vision: newProfile.vision,
            mission: newProfile.mission,
            lifeGoal: newProfile.life_goal,
            birthday: newProfile.birthday,
            currentIncome: Number(newProfile.current_income),
            targetIncome: Number(newProfile.target_income),
            favoriteQuote: newProfile.favorite_quote,
            avatar: newProfile.avatar,
            currentMe: newProfile.current_me,
            futureMe: newProfile.future_me,
            reasonsWhy: newProfile.reasons_why
          });
        }
      }

      // Fetch Goals
      const { data: goalsData } = await supabase.from('goals').select('*').eq('user_id', user.id).order('created_at', { ascending: true });
      if (goalsData) {
        setGoals(goalsData.map(g => ({
          id: g.id,
          title: g.title,
          target: g.target,
          deadline: g.deadline,
          reason: g.reason,
          priority: g.priority,
          progress: Number(g.progress || 0),
          status: g.status
        })));
      }

      // Fetch Streaks
      const { data: streaksData } = await supabase.from('streaks').select('*').eq('user_id', user.id).order('name', { ascending: true });
      if (streaksData && streaksData.length > 0) {
        setStreaks(streaksData.map(s => ({
          id: s.id,
          name: s.name,
          currentStreak: s.current_streak,
          longestStreak: s.longest_streak,
          lastCompletedDate: s.last_completed_date || ''
        })));
      }

      // Fetch Affirmations
      const { data: affirmationsData } = await supabase.from('affirmations').select('*').eq('user_id', user.id).order('created_at', { ascending: true });
      if (affirmationsData) {
        setAffirmations(affirmationsData.map(a => a.text));
      }

      // Fetch Reminders
      const { data: remindersData } = await supabase.from('reminders').select('*').eq('user_id', user.id).order('time', { ascending: true });
      if (remindersData) {
        setReminders(remindersData.map(r => ({
          id: r.id,
          task: r.task,
          message: r.message,
          goalId: r.goal_id,
          active: r.active,
          time: r.time
        })));
      }

      // Fetch Daily Scores
      const { data: dailyScoresData } = await supabase.from('daily_scores').select('*').eq('user_id', user.id);
      if (dailyScoresData) {
        const scoresObj = {};
        dailyScoresData.forEach(s => {
          scoresObj[s.date_str] = { score: s.score };
        });
        setDailyScores(scoresObj);
      }

      // Fetch Journals
      const { data: journalsData } = await supabase.from('journals').select('*').eq('user_id', user.id);
      if (journalsData) {
        const journalsObj = {};
        journalsData.forEach(j => {
          journalsObj[j.date_str] = { content: j.content };
        });
        setJournals(journalsObj);
      }

      // Fetch Sudoku Stats
      const { data: sudokuData } = await supabase.from('sudoku_stats').select('*').eq('user_id', user.id).maybeSingle();
      if (sudokuData) {
        setSudoku({
          streak: sudokuData.streak,
          score: sudokuData.score,
          dailyCompletedDate: sudokuData.daily_completed_date || '',
          lastPlayedDate: sudokuData.last_played_date || ''
        });
      }

      // Fetch Tasks
      const { data: tasksData } = await supabase.from('tasks').select('*').eq('user_id', user.id);
      if (tasksData) {
        const tasksObj = {};
        tasksData.forEach(t => {
          if (!tasksObj[t.date_str]) {
            tasksObj[t.date_str] = { morning: [], afternoon: [], evening: [], night: [] };
          }
          if (tasksObj[t.date_str][t.time_block]) {
            tasksObj[t.date_str][t.time_block].push({
              id: t.id,
              title: t.title,
              priority: t.priority,
              estimatedTime: Number(t.estimated_time),
              completed: t.completed,
              notes: t.notes || '',
              goalId: t.goal_id
            });
          }
        });

        // Insert default generated tasks for today if completely empty
        const today = getLocalDateString();
        if (!tasksObj[today] || (tasksObj[today].morning.length === 0 && tasksObj[today].afternoon.length === 0 && tasksObj[today].evening.length === 0 && tasksObj[today].night.length === 0)) {
          const defaultTasks = [
            { time_block: 'morning', title: 'Elite physical workout & meditation', priority: 'High', estimated_time: 60, completed: false, notes: '', goal_id: 'Become Consistent' },
            { time_block: 'afternoon', title: 'Cold calling & outreach campaign', priority: 'High', estimated_time: 120, completed: false, notes: '', goal_id: 'Get 10 Clients' },
            { time_block: 'afternoon', title: 'Study AI Agent architectures', priority: 'Medium', estimated_time: 90, completed: false, notes: '', goal_id: 'Complete AI Course' },
            { time_block: 'evening', title: 'Build lead finder automation script', priority: 'High', estimated_time: 120, completed: false, notes: '', goal_id: 'Complete Lead Finder AI' },
            { time_block: 'night', title: 'Read business development book & reflect', priority: 'Low', estimated_time: 30, completed: false, notes: '', goal_id: 'Become Consistent' }
          ];
          
          for (const t of defaultTasks) {
            const { data: insertedTask } = await supabase.from('tasks').insert({
              user_id: user.id,
              date_str: today,
              time_block: t.time_block,
              title: t.title,
              priority: t.priority,
              estimated_time: t.estimated_time,
              completed: t.completed,
              notes: t.notes,
              goal_id: t.goal_id
            }).select().single();
            
            if (insertedTask) {
              if (!tasksObj[today]) tasksObj[today] = { morning: [], afternoon: [], evening: [], night: [] };
              tasksObj[today][t.time_block].push({
                id: insertedTask.id,
                title: insertedTask.title,
                priority: insertedTask.priority,
                estimatedTime: Number(insertedTask.estimated_time),
                completed: insertedTask.completed,
                notes: insertedTask.notes || '',
                goalId: insertedTask.goal_id
              });
            }
          }
        }
        setTasks(tasksObj);
      }
    } catch (e) {
      console.error("Database fetch failed:", e);
    }
  };

  // 3. Sync Mutations to Supabase
  const logout = async () => {
    await supabase.auth.signOut();
  };

  const updateProfile = async (updated) => {
    setProfile(prev => ({ ...prev, ...updated }));
    if (user) {
      await supabase.from('profiles').update({
        name: updated.name,
        vision: updated.vision,
        mission: updated.mission,
        life_goal: updated.lifeGoal,
        birthday: updated.birthday,
        current_income: Number(updated.currentIncome || 0),
        target_income: Number(updated.targetIncome || 0),
        favorite_quote: updated.favoriteQuote,
        avatar: updated.avatar,
        current_me: updated.currentMe,
        future_me: updated.futureMe,
        reasons_why: updated.reasonsWhy,
        updated_at: new Date()
      }).eq('id', user.id);
    }
  };

  const addGoal = async (newGoal) => {
    if (user) {
      const { data } = await supabase.from('goals').insert({
        user_id: user.id,
        title: newGoal.title,
        target: newGoal.target,
        deadline: newGoal.deadline,
        reason: newGoal.reason,
        priority: newGoal.priority,
        progress: Number(newGoal.progress || 0),
        status: newGoal.status || 'In Progress'
      }).select().single();

      if (data) {
        setGoals(prev => [...prev, {
          id: data.id,
          title: data.title,
          target: data.target,
          deadline: data.deadline,
          reason: data.reason,
          priority: data.priority,
          progress: Number(data.progress || 0),
          status: data.status
        }]);
      }
    }
  };

  const updateGoal = async (id, updatedFields) => {
    setGoals(prev => prev.map(g => g.id === id ? { ...g, ...updatedFields } : g));
    if (user) {
      await supabase.from('goals').update({
        title: updatedFields.title,
        target: updatedFields.target,
        deadline: updatedFields.deadline,
        reason: updatedFields.reason,
        priority: updatedFields.priority,
        progress: updatedFields.progress !== undefined ? Number(updatedFields.progress) : undefined,
        status: updatedFields.status
      }).eq('id', id);
    }
  };

  const deleteGoal = async (id) => {
    setGoals(prev => prev.filter(g => g.id !== id));
    if (user) {
      await supabase.from('goals').delete().eq('id', id);
    }
  };

  const addTask = async (dateStr, period, taskData) => {
    if (user) {
      const { data } = await supabase.from('tasks').insert({
        user_id: user.id,
        date_str: dateStr,
        time_block: period,
        title: taskData.title,
        priority: taskData.priority,
        estimated_time: Number(taskData.estimatedTime || 0),
        completed: false,
        notes: taskData.notes || '',
        goal_id: taskData.goalId
      }).select().single();

      if (data) {
        setTasks(prev => {
          const updated = { ...prev };
          const dayTasks = updated[dateStr] || { morning: [], afternoon: [], evening: [], night: [] };
          const periodTasks = dayTasks[period] || [];
          updated[dateStr] = {
            ...dayTasks,
            [period]: [
              ...periodTasks,
              {
                id: data.id,
                title: data.title,
                priority: data.priority,
                estimatedTime: Number(data.estimated_time),
                completed: data.completed,
                notes: data.notes || '',
                goalId: data.goal_id
              }
            ]
          };
          return updated;
        });
      }
    }
  };

  const toggleTaskCompleted = async (dateStr, period, taskId) => {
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

    if (user) {
      await supabase.from('tasks').update({ completed: willBeCompleted }).eq('id', taskId);
      updateDailyScore(dateStr);
    }

    // Automatically increase linked goal's progress when a task is completed!
    if (taskLinkedGoalId) {
      setGoals(prevGoals => prevGoals.map(g => {
        if (g.id === taskLinkedGoalId || g.title === taskLinkedGoalId) {
          const increment = willBeCompleted ? 10 : -10;
          const newProgress = Math.min(100, Math.max(0, (g.progress || 0) + increment));
          const newStatus = newProgress === 100 ? 'Achieved' : 'In Progress';
          
          if (user) {
            supabase.from('goals').update({ progress: newProgress, status: newStatus }).eq('id', g.id).then();
          }
          
          return {
            ...g,
            progress: newProgress,
            status: newStatus
          };
        }
        return g;
      }));
    }
  };

  const deleteTask = async (dateStr, period, taskId) => {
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

    if (user) {
      await supabase.from('tasks').delete().eq('id', taskId);
      updateDailyScore(dateStr);
    }
  };

  const updateTaskNotes = async (dateStr, period, taskId, notes) => {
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

    if (user) {
      await supabase.from('tasks').update({ notes }).eq('id', taskId);
    }
  };

  const updateDailyScore = async (dateStr) => {
    if (!user) return;
    
    const { data: dbTasks } = await supabase.from('tasks').select('completed').eq('user_id', user.id).eq('date_str', dateStr);
    if (!dbTasks || dbTasks.length === 0) return;

    const total = dbTasks.length;
    const completed = dbTasks.filter(t => t.completed).length;
    const calculatedScore = Math.round((completed / total) * 100);

    setDailyScores(prev => ({
      ...prev,
      [dateStr]: { score: calculatedScore }
    }));

    // Upsert daily score
    const { data: existing } = await supabase.from('daily_scores').select('id').eq('user_id', user.id).eq('date_str', dateStr);
    if (existing && existing.length > 0) {
      await supabase.from('daily_scores').update({ score: calculatedScore }).eq('id', existing[0].id);
    } else {
      await supabase.from('daily_scores').insert({
        user_id: user.id,
        date_str: dateStr,
        score: calculatedScore
      });
    }
  };

  const updateDayMetadata = async (dateStr, fields) => {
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

  const incrementStreak = async (streakName) => {
    const today = getLocalDateString();
    setStreaks(prev => prev.map(s => {
      if (s.name === streakName) {
        if (s.lastCompletedDate === today) return s;
        const newStreak = s.currentStreak + 1;
        const newLongest = Math.max(s.longestStreak, newStreak);
        
        if (user) {
          supabase.from('streaks').update({
            current_streak: newStreak,
            longest_streak: newLongest,
            last_completed_date: today
          }).eq('id', s.id).then();
        }

        return {
          ...s,
          currentStreak: newStreak,
          longestStreak: newLongest,
          lastCompletedDate: today
        };
      }
      return s;
    }));
  };

  const resetStreak = async (streakName) => {
    setStreaks(prev => prev.map(s => {
      if (s.name === streakName) {
        if (user) {
          supabase.from('streaks').update({ current_streak: 0 }).eq('id', s.id).then();
        }
        return { ...s, currentStreak: 0 };
      }
      return s;
    }));
  };

  const saveJournal = async (dateStr, journalData) => {
    setJournals(prev => ({
      ...prev,
      [dateStr]: { content: journalData.content }
    }));

    if (user) {
      const { data: existing } = await supabase.from('journals').select('id').eq('user_id', user.id).eq('date_str', dateStr);
      if (existing && existing.length > 0) {
        await supabase.from('journals').update({ content: journalData.content }).eq('id', existing[0].id);
      } else {
        await supabase.from('journals').insert({
          user_id: user.id,
          date_str: dateStr,
          content: journalData.content
        });
      }
    }
  };

  const addAffirmation = async (text) => {
    if (!text.trim()) return;
    setAffirmations(prev => [...prev, text]);
    if (user) {
      await supabase.from('affirmations').insert({
        user_id: user.id,
        text
      });
    }
  };

  const removeAffirmation = async (index) => {
    const textToRemove = affirmations[index];
    setAffirmations(prev => prev.filter((_, i) => i !== index));
    if (user && textToRemove) {
      await supabase.from('affirmations').delete().eq('user_id', user.id).eq('text', textToRemove);
    }
  };

  const addReminder = async (rem) => {
    if (user) {
      const { data } = await supabase.from('reminders').insert({
        user_id: user.id,
        task: rem.task,
        message: rem.message,
        goal_id: rem.goalId,
        active: true,
        time: rem.time
      }).select().single();

      if (data) {
        setReminders(prev => [
          ...prev,
          {
            id: data.id,
            task: data.task,
            message: data.message,
            goalId: data.goal_id,
            active: data.active,
            time: data.time
          }
        ]);
      }
    }
  };

  const toggleReminderActive = async (id) => {
    let targetVal = false;
    setReminders(prev => prev.map(r => {
      if (r.id === id) {
        targetVal = !r.active;
        return { ...r, active: targetVal };
      }
      return r;
    }));

    if (user) {
      await supabase.from('reminders').update({ active: targetVal }).eq('id', id);
    }
  };

  const deleteReminder = async (id) => {
    setReminders(prev => prev.filter(r => r.id !== id));
    if (user) {
      await supabase.from('reminders').delete().eq('id', id);
    }
  };

  const completeSudoku = async (timeInSecs) => {
    const today = getLocalDateString();
    setSudoku(prev => {
      const isDailyCompleted = prev.dailyCompletedDate === today;
      const newStreak = isDailyCompleted ? prev.streak : prev.streak + 1;
      const newScore = prev.score + 100;

      if (user) {
        supabase.from('sudoku_stats').update({
          streak: newStreak,
          score: newScore,
          daily_completed_date: today,
          last_played_date: today
        }).eq('user_id', user.id).then();
      }

      return {
        score: newScore,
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
      user,
      loading,
      logout,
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
