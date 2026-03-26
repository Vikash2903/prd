-- Create Users Table (extending auth.users)
CREATE TABLE public.profiles (
  id UUID REFERENCES auth.users ON DELETE CASCADE PRIMARY KEY,
  email TEXT UNIQUE NOT NULL,
  full_name TEXT,
  role TEXT DEFAULT 'subscriber' CHECK (role IN ('subscriber', 'admin')),
  stripe_customer_id TEXT,
  subscription_status TEXT DEFAULT 'inactive' CHECK (subscription_status IN ('active', 'inactive', 'canceled', 'past_due')),
  selected_charity_id UUID,
  custom_charity_percentage NUMERIC DEFAULT 10.0,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create Charities Table
CREATE TABLE public.charities (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT UNIQUE NOT NULL,
  description TEXT,
  image_url TEXT,
  featured BOOLEAN DEFAULT FALSE,
  total_raised NUMERIC DEFAULT 0.0,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Add Reference to Profiles
ALTER TABLE public.profiles ADD CONSTRAINT fk_charity FOREIGN KEY (selected_charity_id) REFERENCES public.charities(id) ON DELETE SET NULL;

-- Create Scores Table
CREATE TABLE public.scores (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES public.profiles(id) ON DELETE CASCADE NOT NULL,
  score INTEGER NOT NULL CHECK (score >= 1 AND score <= 45),
  date DATE NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create Draws Table (Monthly Execution)
CREATE TABLE public.draws (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  draw_date DATE NOT NULL,
  logic TEXT DEFAULT 'random' CHECK (logic IN ('random', 'algorithmic')),
  winning_numbers INTEGER[] DEFAULT '{}',
  status TEXT DEFAULT 'pending' CHECK (status IN ('pending', 'simulated', 'published')),
  pool_5_match NUMERIC DEFAULT 0.0,
  pool_4_match NUMERIC DEFAULT 0.0,
  pool_3_match NUMERIC DEFAULT 0.0,
  jackpot_rollover NUMERIC DEFAULT 0.0,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create Winners Table (Verified Users)
CREATE TABLE public.winners (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  draw_id UUID REFERENCES public.draws(id) ON DELETE CASCADE NOT NULL,
  user_id UUID REFERENCES public.profiles(id) ON DELETE CASCADE NOT NULL,
  match_type TEXT NOT NULL CHECK (match_type IN ('5_match', '4_match', '3_match')),
  prize_amount NUMERIC NOT NULL,
  proof_url TEXT,
  payment_status TEXT DEFAULT 'pending' CHECK (payment_status IN ('pending', 'paid')),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- RLS Policies
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.charities ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.scores ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.draws ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.winners ENABLE ROW LEVEL SECURITY;

-- Profiles: Users can read and update their own profile. Admins can read/write all.
CREATE POLICY "Users view own profile" ON public.profiles FOR SELECT USING (auth.uid() = id);
CREATE POLICY "Users update own profile" ON public.profiles FOR UPDATE USING (auth.uid() = id);

-- Charities: Everyone can view charities. Only admins edit.
CREATE POLICY "Charities are visible to everyone" ON public.charities FOR SELECT USING (TRUE);

-- Scores: Users manage their own scores. 
CREATE POLICY "Users manage own scores" ON public.scores FOR ALL USING (auth.uid() = user_id);

-- Draws: Everyone can view published draws
CREATE POLICY "Everyone views published draws" ON public.draws FOR SELECT USING (status = 'published');

-- Winners: Winners can see their own status and all users can see public winner list (without private PII if needed)
CREATE POLICY "Winners visible to everyone" ON public.winners FOR SELECT USING (TRUE);
CREATE POLICY "Winners update own proof" ON public.winners FOR UPDATE USING (auth.uid() = user_id);

-- RLS bypass for admins would be implemented natively or via service role key on backend.
