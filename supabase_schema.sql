-- ==========================================
-- SAKSHI OS DATABASE SCHEMA
-- Run this script in the Supabase SQL Editor
-- ==========================================

-- 1. PROFILES TABLE
create table public.profiles (
  id uuid references auth.users on delete cascade primary key,
  updated_at timestamp with time zone default timezone('utc'::text, now()) not null,
  name text,
  vision text,
  margin text,
  mission text,
  life_goal text,
  birthday date,
  current_income numeric default 0,
  target_income numeric default 0,
  favorite_quote text,
  avatar text,
  current_me text[] default array['Struggling to maintain 100% daily consistency.', 'Earning ₹15,000/month in freelancer revenue.', 'Occasionally distracted by social media scrolling.', 'Working out 3 times a week, aiming for elite status.'],
  future_me text[] default array['Maintaining an unbreakable 95%+ daily execution score.', 'Earning ₹1,00,000+/month with proprietary SaaS products.', 'Laser focus. Deep work blocks are strictly non-negotiable.', 'Physically elite, highly energetic, and mentally bulletproof.'],
  reasons_why text[] default array['To provide absolute financial runway and security for my loved ones.', 'To build proprietary software that scales value globally.', 'To prove to myself that I possess the discipline to control my own destiny.', 'To break away from corporate constraints and operate with total sovereignty.']
);

-- 2. GOALS TABLE
create table public.goals (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references auth.users on delete cascade not null,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  title text not null,
  target text,
  deadline date,
  reason text,
  priority text default 'Medium',
  progress numeric default 0,
  status text default 'In Progress'
);

-- 3. TASKS TABLE
create table public.tasks (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references auth.users on delete cascade not null,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  date_str text not null, -- YYYY-MM-DD
  time_block text not null, -- 'morning', 'afternoon', 'evening', 'night'
  title text not null,
  priority text default 'Medium',
  estimated_time numeric default 0,
  completed boolean default false,
  notes text,
  goal_id text
);

-- 4. STREAKS TABLE
create table public.streaks (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references auth.users on delete cascade not null,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  name text not null,
  current_streak integer default 0,
  longest_streak integer default 0,
  last_completed_date text
);

-- 5. JOURNALS TABLE
create table public.journals (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references auth.users on delete cascade not null,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  date_str text not null, -- YYYY-MM-DD
  content text not null
);

-- 6. AFFIRMATIONS TABLE
create table public.affirmations (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references auth.users on delete cascade not null,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  text text not null
);

-- 7. REMINDERS TABLE
create table public.reminders (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references auth.users on delete cascade not null,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  task text not null,
  message text,
  goal_id text,
  active boolean default true,
  time text not null -- HH:MM
);

-- 8. DAILY_SCORES TABLE
create table public.daily_scores (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references auth.users on delete cascade not null,
  date_str text not null, -- YYYY-MM-DD
  score integer default 0
);

-- 9. SUDOKU_STATS TABLE
create table public.sudoku_stats (
  user_id uuid references auth.users on delete cascade primary key,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  streak integer default 0,
  score integer default 0,
  daily_completed_date text,
  last_played_date text
);


-- ==========================================
-- AUTOMATION TRIGGER FOR USER SIGNUP
-- ==========================================

create or replace function public.handle_new_user()
returns trigger as $$
begin
  -- 1. Create default profile parameters
  insert into public.profiles (id, name, vision, mission, life_goal, favorite_quote, avatar, current_me, future_me, reasons_why)
  values (
    new.id,
    'Sakshi',
    'Build world-class AI solutions that empower millions and achieve absolute personal and financial freedom.',
    'Deliver exceptional value daily through code, maintain peak physical fitness, and master agentic AI.',
    'Become a self-actualized tech builder with multiple active SaaS products and absolute sovereignty.',
    'Discipline equals freedom. Focus is your superpower.',
    'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=256&h=256&fit=crop',
    array['Struggling to maintain 100% daily consistency.', 'Earning ₹15,000/month in freelancer revenue.', 'Occasionally distracted by social media scrolling.', 'Working out 3 times a week, aiming for elite status.'],
    array['Maintaining an unbreakable 95%+ daily execution score.', 'Earning ₹1,00,000+/month with proprietary SaaS products.', 'Laser focus. Deep work blocks are strictly non-negotiable.', 'Physically elite, highly energetic, and mentally bulletproof.'],
    array['To provide absolute financial runway and security for my loved ones.', 'To build proprietary software that scales value globally.', 'To prove to myself that I possess the discipline to control my own destiny.', 'To break away from corporate constraints and operate with total sovereignty.']
  );

  -- 2. Setup initial streaks preset
  insert into public.streaks (user_id, name, current_streak, longest_streak) values
    (new.id, 'Cold Calling', 0, 0),
    (new.id, 'Exercise', 0, 0),
    (new.id, 'Reading', 0, 0),
    (new.id, 'Learning', 0, 0),
    (new.id, 'Meditation', 0, 0),
    (new.id, 'Sleep', 0, 0),
    (new.id, 'Coding', 0, 0);

  -- 3. Setup initial goals preset
  insert into public.goals (user_id, title, target, deadline, reason, priority, progress, status) values
    (new.id, 'Earn ₹50,000/month', 'Generate 50k monthly recurring revenue', '2026-12-31', 'Achieve financial runway to support bootstrap development.', 'High', 0, 'In Progress'),
    (new.id, 'Get 10 Clients', 'Acquire 10 active business retainers', '2026-09-30', 'Validate core service offerings and build SaaS pipeline.', 'High', 0, 'In Progress'),
    (new.id, 'Complete AI Course', 'Master deep learning & agent frameworks', '2026-08-31', 'Implement cutting-edge cognitive features into projects.', 'Medium', 0, 'In Progress'),
    (new.id, 'Complete Lead Finder AI', 'Build and launch Lead Finder SaaS', '2026-10-15', 'Create the first proprietary automation product.', 'High', 0, 'In Progress'),
    (new.id, 'Become Consistent', 'Maintain 90%+ daily completion score for 30 consecutive days', '2026-08-15', 'Forge unbreakable execution habits and self-mastery.', 'High', 0, 'In Progress');

  -- 4. Setup initial affirmations preset
  insert into public.affirmations (user_id, text) values
    (new.id, 'I finish what I start.'),
    (new.id, 'Discipline creates freedom.'),
    (new.id, 'Every call brings me closer to a client.'),
    (new.id, 'I am becoming stronger every day.'),
    (new.id, 'I never quit.'),
    (new.id, 'Focus on execution, not the noise.'),
    (new.id, 'I construct my future through today''s efforts.'),
    (new.id, 'Energy flows where attention goes.');

  -- 5. Setup initial reminders preset
  insert into public.reminders (user_id, task, message, goal_id, active, time) values
    (new.id, 'Drink Water', 'Hydration keeps the cognitive performance peak.', 'Become Consistent', true, '10:00'),
    (new.id, 'Cold Calling', 'The next client is behind this next dial. Do not delay.', 'Get 10 Clients', true, '11:00'),
    (new.id, 'Study AI', 'Technological edge compounds. Read one paper.', 'Complete AI Course', true, '14:00'),
    (new.id, 'Workout', 'Physical stamina fuels intellectual endurance.', 'Become Consistent', true, '18:00'),
    (new.id, 'Read', 'Expand mental models. Expand life limits.', 'Become Consistent', true, '21:30');

  -- 6. Setup default Sudoku scores
  insert into public.sudoku_stats (user_id, streak, score) values
    (new.id, 0, 0);

  return new;
end;
$$ language plpgsql security definer;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();


-- ==========================================
-- ROW LEVEL SECURITY (RLS) POLICIES
-- ==========================================

-- Enable RLS
alter table public.profiles enable row level security;
alter table public.goals enable row level security;
alter table public.tasks enable row level security;
alter table public.streaks enable row level security;
alter table public.journals enable row level security;
alter table public.affirmations enable row level security;
alter table public.reminders enable row level security;
alter table public.daily_scores enable row level security;
alter table public.sudoku_stats enable row level security;

-- Profiles policies
create policy "Allow owners to view their own profile" on public.profiles for select using (auth.uid() = id);
create policy "Allow owners to update their own profile" on public.profiles for update using (auth.uid() = id);

-- Goals policies
create policy "Allow owners to view their own goals" on public.goals for select using (auth.uid() = user_id);
create policy "Allow owners to insert their own goals" on public.goals for insert with check (auth.uid() = user_id);
create policy "Allow owners to update their own goals" on public.goals for update using (auth.uid() = user_id);
create policy "Allow owners to delete their own goals" on public.goals for delete using (auth.uid() = user_id);

-- Tasks policies
create policy "Allow owners to view their own tasks" on public.tasks for select using (auth.uid() = user_id);
create policy "Allow owners to insert their own tasks" on public.tasks for insert with check (auth.uid() = user_id);
create policy "Allow owners to update their own tasks" on public.tasks for update using (auth.uid() = user_id);
create policy "Allow owners to delete their own tasks" on public.tasks for delete using (auth.uid() = user_id);

-- Streaks policies
create policy "Allow owners to view their own streaks" on public.streaks for select using (auth.uid() = user_id);
create policy "Allow owners to insert their own streaks" on public.streaks for insert with check (auth.uid() = user_id);
create policy "Allow owners to update their own streaks" on public.streaks for update using (auth.uid() = user_id);
create policy "Allow owners to delete their own streaks" on public.streaks for delete using (auth.uid() = user_id);

-- Journals policies
create policy "Allow owners to view their own journals" on public.journals for select using (auth.uid() = user_id);
create policy "Allow owners to insert their own journals" on public.journals for insert with check (auth.uid() = user_id);
create policy "Allow owners to update their own journals" on public.journals for update using (auth.uid() = user_id);
create policy "Allow owners to delete their own journals" on public.journals for delete using (auth.uid() = user_id);

-- Affirmations policies
create policy "Allow owners to view their own affirmations" on public.affirmations for select using (auth.uid() = user_id);
create policy "Allow owners to insert their own affirmations" on public.affirmations for insert with check (auth.uid() = user_id);
create policy "Allow owners to update their own affirmations" on public.affirmations for update using (auth.uid() = user_id);
create policy "Allow owners to delete their own affirmations" on public.affirmations for delete using (auth.uid() = user_id);

-- Reminders policies
create policy "Allow owners to view their own reminders" on public.reminders for select using (auth.uid() = user_id);
create policy "Allow owners to insert their own reminders" on public.reminders for insert with check (auth.uid() = user_id);
create policy "Allow owners to update their own reminders" on public.reminders for update using (auth.uid() = user_id);
create policy "Allow owners to delete their own reminders" on public.reminders for delete using (auth.uid() = user_id);

-- Daily Scores policies
create policy "Allow owners to view their own daily_scores" on public.daily_scores for select using (auth.uid() = user_id);
create policy "Allow owners to insert their own daily_scores" on public.daily_scores for insert with check (auth.uid() = user_id);
create policy "Allow owners to update their own daily_scores" on public.daily_scores for update using (auth.uid() = user_id);
create policy "Allow owners to delete their own daily_scores" on public.daily_scores for delete using (auth.uid() = user_id);

-- Sudoku Stats policies
create policy "Allow owners to view their own sudoku_stats" on public.sudoku_stats for select using (auth.uid() = user_id);
create policy "Allow owners to insert their own sudoku_stats" on public.sudoku_stats for insert with check (auth.uid() = user_id);
create policy "Allow owners to update their own sudoku_stats" on public.sudoku_stats for update using (auth.uid() = user_id);
create policy "Allow owners to delete their own sudoku_stats" on public.sudoku_stats for delete using (auth.uid() = user_id);
