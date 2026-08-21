-- ============================================================================
-- IELTS Writing 8.0 — initial schema
--
-- Design notes:
--   * Every user-owned table carries `user_id uuid references profiles(id)`
--     and has Row Level Security enabled with an "owner can do everything,
--     nobody else can see anything" policy. There is currently no concept of
--     shared/public writing, so the policies are intentionally simple.
--   * `profiles.id` is the same value as `auth.users.id` (1:1), following the
--     standard Supabase pattern.
--   * Timestamps use `timestamptz` and default to `now()`.
--   * Money/points-free: this schema has no billing tables yet (see roadmap
--     in README for Stripe/subscriptions).
-- ============================================================================

create extension if not exists "pgcrypto";

-- ----------------------------------------------------------------------------
-- profiles
-- ----------------------------------------------------------------------------
create table if not exists profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  full_name text,
  email text not null,
  target_band numeric(2,1) not null default 7.0,
  current_estimated_band numeric(2,1) not null default 5.5,
  minutes_per_day integer not null default 30,
  exam_date date,
  onboarded boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table profiles enable row level security;

create policy "profiles_select_own" on profiles
  for select using (auth.uid() = id);
create policy "profiles_insert_own" on profiles
  for insert with check (auth.uid() = id);
create policy "profiles_update_own" on profiles
  for update using (auth.uid() = id);

-- ----------------------------------------------------------------------------
-- mission_phases (reference data, readable by all authenticated users)
-- ----------------------------------------------------------------------------
create table if not exists mission_phases (
  id integer primary key,
  name text not null,
  range_start integer not null,
  range_end integer not null,
  description text not null,
  focus text not null
);

alter table mission_phases enable row level security;
create policy "mission_phases_read_all" on mission_phases
  for select using (true);

-- ----------------------------------------------------------------------------
-- missions (reference/content data, readable by all authenticated users)
-- ----------------------------------------------------------------------------
create table if not exists missions (
  id uuid primary key default gen_random_uuid(),
  mission_number integer not null unique,
  title text not null,
  phase integer not null references mission_phases (id),
  difficulty text not null check (difficulty in ('foundation','developing','proficient','advanced','mastery')),
  estimated_minutes integer not null default 20,
  task_type text not null check (task_type in ('task1','task2','general')),
  ielts_criterion text[] not null default '{}',
  learning_objective text not null,
  lesson_content jsonb not null default '[]',
  question text,
  instructions text,
  min_words integer,
  max_words integer,
  mission_type text not null check (
    mission_type in ('lesson','sentence','paraphrase','introduction','paragraph','full_essay','task1_report','grammar','vocabulary','rewrite','exam')
  ),
  unlock_requirement integer,
  is_published boolean not null default true,
  has_full_content boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists idx_missions_phase on missions (phase);
alter table missions enable row level security;
create policy "missions_read_all" on missions
  for select using (true);

-- ----------------------------------------------------------------------------
-- writing_prompts — reusable Task 1 / Task 2 prompts (exam simulator, extra practice)
-- ----------------------------------------------------------------------------
create table if not exists writing_prompts (
  id uuid primary key default gen_random_uuid(),
  task_type text not null check (task_type in ('task1','task2')),
  chart_type text check (chart_type in ('line','bar','pie','table','mixed','process','map')),
  topic text not null,
  prompt text not null,
  image_url text,
  min_words integer not null,
  recommended_minutes integer not null,
  created_at timestamptz not null default now()
);

alter table writing_prompts enable row level security;
create policy "writing_prompts_read_all" on writing_prompts
  for select using (true);

-- ----------------------------------------------------------------------------
-- mission_attempts — one row per learner attempt at a mission
-- ----------------------------------------------------------------------------
create table if not exists mission_attempts (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references profiles (id) on delete cascade,
  mission_number integer not null references missions (mission_number),
  status text not null default 'in_progress' check (status in ('in_progress','submitted','completed')),
  started_at timestamptz not null default now(),
  completed_at timestamptz
);

create index if not exists idx_mission_attempts_user on mission_attempts (user_id);
alter table mission_attempts enable row level security;
create policy "mission_attempts_owner_all" on mission_attempts
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

-- ----------------------------------------------------------------------------
-- essays — a writing task instance (mission answer, free practice, or exam task)
-- ----------------------------------------------------------------------------
create table if not exists essays (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references profiles (id) on delete cascade,
  mission_attempt_id uuid references mission_attempts (id) on delete set null,
  exam_session_id uuid,
  task_type text not null check (task_type in ('task1','task2')),
  prompt text not null,
  source text not null default 'mission' check (source in ('mission','practice','exam')),
  created_at timestamptz not null default now()
);

create index if not exists idx_essays_user on essays (user_id);
alter table essays enable row level security;
create policy "essays_owner_all" on essays
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

-- ----------------------------------------------------------------------------
-- essay_versions — every attempt is kept; never overwritten
-- ----------------------------------------------------------------------------
create table if not exists essay_versions (
  id uuid primary key default gen_random_uuid(),
  essay_id uuid not null references essays (id) on delete cascade,
  user_id uuid not null references profiles (id) on delete cascade,
  attempt_number integer not null,
  content text not null,
  word_count integer not null,
  submitted_at timestamptz not null default now(),
  unique (essay_id, attempt_number)
);

create index if not exists idx_essay_versions_essay on essay_versions (essay_id);
alter table essay_versions enable row level security;
create policy "essay_versions_owner_all" on essay_versions
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

-- ----------------------------------------------------------------------------
-- essay_evaluations — AI examiner output for a given essay version
-- ----------------------------------------------------------------------------
create table if not exists essay_evaluations (
  id uuid primary key default gen_random_uuid(),
  essay_version_id uuid not null references essay_versions (id) on delete cascade,
  user_id uuid not null references profiles (id) on delete cascade,
  overall_band numeric(2,1) not null,
  strengths jsonb not null default '[]',
  problems jsonb not null default '[]',
  priority_fixes jsonb not null default '[]',
  sentence_feedback jsonb not null default '[]',
  vocabulary_feedback jsonb not null default '[]',
  grammar_feedback jsonb not null default '[]',
  better_expressions jsonb not null default '[]',
  why_not_band8 jsonb not null default '[]',
  model_provider text not null default 'mock',
  model_name text,
  created_at timestamptz not null default now()
);

create index if not exists idx_essay_evaluations_version on essay_evaluations (essay_version_id);
alter table essay_evaluations enable row level security;
create policy "essay_evaluations_owner_all" on essay_evaluations
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

-- ----------------------------------------------------------------------------
-- criterion_scores — normalised per-criterion scores for querying/trends
-- ----------------------------------------------------------------------------
create table if not exists criterion_scores (
  id uuid primary key default gen_random_uuid(),
  essay_evaluation_id uuid not null references essay_evaluations (id) on delete cascade,
  user_id uuid not null references profiles (id) on delete cascade,
  criterion text not null check (
    criterion in ('task_response','task_achievement','coherence_cohesion','lexical_resource','grammatical_range')
  ),
  band numeric(2,1) not null,
  summary text,
  created_at timestamptz not null default now()
);

create index if not exists idx_criterion_scores_user on criterion_scores (user_id, criterion, created_at);
alter table criterion_scores enable row level security;
create policy "criterion_scores_owner_all" on criterion_scores
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

-- ----------------------------------------------------------------------------
-- feedback_items — denormalised, queryable version of strengths/problems/fixes
-- ----------------------------------------------------------------------------
create table if not exists feedback_items (
  id uuid primary key default gen_random_uuid(),
  essay_evaluation_id uuid not null references essay_evaluations (id) on delete cascade,
  user_id uuid not null references profiles (id) on delete cascade,
  category text not null check (category in ('strength','problem','priority_fix')),
  criterion text not null,
  title text not null,
  detail text not null,
  evidence_quote text,
  impact text not null default 'medium' check (impact in ('high','medium','low')),
  created_at timestamptz not null default now()
);

alter table feedback_items enable row level security;
create policy "feedback_items_owner_all" on feedback_items
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

-- ----------------------------------------------------------------------------
-- grammar_errors — reference catalogue of known error types (seeded, read-only)
-- ----------------------------------------------------------------------------
create table if not exists grammar_errors (
  id uuid primary key default gen_random_uuid(),
  category text not null unique,
  label text not null,
  error_group text not null check (error_group in ('grammar','vocabulary','coherence','task_response')),
  description text
);

alter table grammar_errors enable row level security;
create policy "grammar_errors_read_all" on grammar_errors
  for select using (true);

-- ----------------------------------------------------------------------------
-- user_errors — aggregated per-user error frequency (the Personal Error Bank)
-- ----------------------------------------------------------------------------
create table if not exists user_errors (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references profiles (id) on delete cascade,
  category text not null references grammar_errors (category),
  occurrences integer not null default 0,
  last_seen_at timestamptz not null default now(),
  unique (user_id, category)
);

alter table user_errors enable row level security;
create policy "user_errors_owner_all" on user_errors
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

-- ----------------------------------------------------------------------------
-- error_occurrences — individual instances (sentence-level), feeds exercises
-- ----------------------------------------------------------------------------
create table if not exists error_occurrences (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references profiles (id) on delete cascade,
  essay_evaluation_id uuid references essay_evaluations (id) on delete cascade,
  category text not null references grammar_errors (category),
  original_text text not null,
  corrected_text text not null,
  explanation text not null,
  created_at timestamptz not null default now()
);

create index if not exists idx_error_occurrences_user on error_occurrences (user_id, category);
alter table error_occurrences enable row level security;
create policy "error_occurrences_owner_all" on error_occurrences
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

-- ----------------------------------------------------------------------------
-- personalised_exercises — generated from the learner's own errors
-- ----------------------------------------------------------------------------
create table if not exists personalised_exercises (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references profiles (id) on delete cascade,
  category text not null references grammar_errors (category),
  source_error_occurrence_id uuid references error_occurrences (id) on delete set null,
  prompt text not null,
  choices jsonb not null default '[]',
  correct_index integer not null,
  priority integer not null default 5,
  created_at timestamptz not null default now()
);

alter table personalised_exercises enable row level security;
create policy "personalised_exercises_owner_all" on personalised_exercises
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

-- ----------------------------------------------------------------------------
-- exercise_attempts
-- ----------------------------------------------------------------------------
create table if not exists exercise_attempts (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references profiles (id) on delete cascade,
  exercise_id uuid not null references personalised_exercises (id) on delete cascade,
  selected_index integer not null,
  is_correct boolean not null,
  attempted_at timestamptz not null default now()
);

alter table exercise_attempts enable row level security;
create policy "exercise_attempts_owner_all" on exercise_attempts
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

-- ----------------------------------------------------------------------------
-- topics — vocabulary topic categories (reference data)
-- ----------------------------------------------------------------------------
create table if not exists topics (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  name text not null,
  description text
);

alter table topics enable row level security;
create policy "topics_read_all" on topics
  for select using (true);

-- ----------------------------------------------------------------------------
-- vocabulary_items — catalogue of teachable vocabulary (reference data)
-- ----------------------------------------------------------------------------
create table if not exists vocabulary_items (
  id uuid primary key default gen_random_uuid(),
  word text not null,
  ipa text,
  part_of_speech text,
  definition text not null,
  synonyms text[] not null default '{}',
  antonyms text[] not null default '{}',
  collocations text[] not null default '{}',
  ielts_example text,
  topic_slug text references topics (slug)
);

create index if not exists idx_vocabulary_items_topic on vocabulary_items (topic_slug);
alter table vocabulary_items enable row level security;
create policy "vocabulary_items_read_all" on vocabulary_items
  for select using (true);

-- ----------------------------------------------------------------------------
-- user_vocabulary — a learner's personal vocabulary bank
-- ----------------------------------------------------------------------------
create table if not exists user_vocabulary (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references profiles (id) on delete cascade,
  vocabulary_item_id uuid not null references vocabulary_items (id) on delete cascade,
  learner_example text,
  mastery_level integer not null default 0 check (mastery_level between 0 and 5),
  next_review_at timestamptz,
  added_at timestamptz not null default now(),
  unique (user_id, vocabulary_item_id)
);

alter table user_vocabulary enable row level security;
create policy "user_vocabulary_owner_all" on user_vocabulary
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

-- ----------------------------------------------------------------------------
-- vocabulary_reviews — spaced-repetition review log
-- ----------------------------------------------------------------------------
create table if not exists vocabulary_reviews (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references profiles (id) on delete cascade,
  user_vocabulary_id uuid not null references user_vocabulary (id) on delete cascade,
  result text not null check (result in ('again','hard','good','easy')),
  reviewed_at timestamptz not null default now()
);

alter table vocabulary_reviews enable row level security;
create policy "vocabulary_reviews_owner_all" on vocabulary_reviews
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

-- ----------------------------------------------------------------------------
-- user_progress — one row per user; rolled-up progress counters
-- ----------------------------------------------------------------------------
create table if not exists user_progress (
  user_id uuid primary key references profiles (id) on delete cascade,
  missions_completed integer not null default 0,
  total_missions integer not null default 365,
  current_phase integer not null default 1,
  updated_at timestamptz not null default now()
);

alter table user_progress enable row level security;
create policy "user_progress_owner_all" on user_progress
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

-- ----------------------------------------------------------------------------
-- band_history — monthly/periodic snapshots of estimated band, for trend charts
-- ----------------------------------------------------------------------------
create table if not exists band_history (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references profiles (id) on delete cascade,
  recorded_at timestamptz not null default now(),
  overall numeric(2,1) not null,
  task_response numeric(2,1),
  coherence_cohesion numeric(2,1),
  lexical_resource numeric(2,1),
  grammatical_range numeric(2,1)
);

create index if not exists idx_band_history_user on band_history (user_id, recorded_at);
alter table band_history enable row level security;
create policy "band_history_owner_all" on band_history
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

-- ----------------------------------------------------------------------------
-- exam_sessions / exam_submissions — timed simulator
-- ----------------------------------------------------------------------------
create table if not exists exam_sessions (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references profiles (id) on delete cascade,
  task1_prompt_id uuid references writing_prompts (id),
  task2_prompt_id uuid references writing_prompts (id),
  started_at timestamptz not null default now(),
  completed_at timestamptz
);

alter table exam_sessions enable row level security;
create policy "exam_sessions_owner_all" on exam_sessions
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

create table if not exists exam_submissions (
  id uuid primary key default gen_random_uuid(),
  exam_session_id uuid not null references exam_sessions (id) on delete cascade,
  user_id uuid not null references profiles (id) on delete cascade,
  task_type text not null check (task_type in ('task1','task2')),
  content text not null,
  word_count integer not null,
  essay_evaluation_id uuid references essay_evaluations (id) on delete set null,
  submitted_at timestamptz not null default now()
);

alter table exam_submissions enable row level security;
create policy "exam_submissions_owner_all" on exam_submissions
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

-- ----------------------------------------------------------------------------
-- user_streaks
-- ----------------------------------------------------------------------------
create table if not exists user_streaks (
  user_id uuid primary key references profiles (id) on delete cascade,
  current_streak integer not null default 0,
  best_streak integer not null default 0,
  last_activity_date date,
  updated_at timestamptz not null default now()
);

alter table user_streaks enable row level security;
create policy "user_streaks_owner_all" on user_streaks
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

-- ----------------------------------------------------------------------------
-- ai_requests — cost/usage logging for every AI provider call
-- ----------------------------------------------------------------------------
create table if not exists ai_requests (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references profiles (id) on delete set null,
  task text not null,
  provider text not null,
  model text not null,
  prompt_tokens integer,
  completion_tokens integer,
  latency_ms integer,
  status text not null default 'ok' check (status in ('ok','error')),
  error_message text,
  created_at timestamptz not null default now()
);

create index if not exists idx_ai_requests_user on ai_requests (user_id, created_at);
alter table ai_requests enable row level security;
create policy "ai_requests_owner_select" on ai_requests
  for select using (auth.uid() = user_id);
-- ai_requests are written by server-side code with the service role key, which
-- bypasses RLS entirely — no insert policy is granted to regular users.

-- ----------------------------------------------------------------------------
-- updated_at helper trigger
-- ----------------------------------------------------------------------------
create or replace function set_updated_at()
returns trigger as $$
begin
  new.updated_at = now();
  return new;
end;
$$ language plpgsql;

create trigger trg_profiles_updated_at before update on profiles
  for each row execute function set_updated_at();
create trigger trg_missions_updated_at before update on missions
  for each row execute function set_updated_at();

-- ----------------------------------------------------------------------------
-- new-user bootstrap: create profile + progress + streak rows automatically
-- ----------------------------------------------------------------------------
create or replace function handle_new_user()
returns trigger as $$
begin
  insert into profiles (id, email, full_name)
  values (new.id, new.email, coalesce(new.raw_user_meta_data->>'full_name', ''));

  insert into user_progress (user_id) values (new.id);
  insert into user_streaks (user_id) values (new.id);

  return new;
end;
$$ language plpgsql security definer set search_path = public;

create trigger trg_on_auth_user_created
  after insert on auth.users
  for each row execute function handle_new_user();
