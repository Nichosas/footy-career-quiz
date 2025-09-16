-- Create enum types
CREATE TYPE public.game_mode AS ENUM ('classic', 'retro', 'survival');
CREATE TYPE public.reward_type AS ENUM ('credits', 'energy', 'hint', 'skip', 'life', 'bonus');

-- Create profiles table for user data
CREATE TABLE public.profiles (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  username TEXT NOT NULL UNIQUE,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  UNIQUE(user_id)
);

-- Create game_progress table for tracking progress in each mode
CREATE TABLE public.game_progress (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  game_mode public.game_mode NOT NULL,
  level INTEGER NOT NULL DEFAULT 1,
  score INTEGER NOT NULL DEFAULT 0,
  total_score INTEGER NOT NULL DEFAULT 0,
  games_played INTEGER NOT NULL DEFAULT 0,
  best_streak INTEGER NOT NULL DEFAULT 0,
  current_streak INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  UNIQUE(user_id, game_mode)
);

-- Create energy_system table
CREATE TABLE public.energy_system (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  current_energy INTEGER NOT NULL DEFAULT 5,
  max_energy INTEGER NOT NULL DEFAULT 5,
  last_recharge_time TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  recharge_rate INTEGER NOT NULL DEFAULT 30, -- minutes per energy unit
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  UNIQUE(user_id)
);

-- Create daily_spins table
CREATE TABLE public.daily_spins (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  last_spin_date DATE NOT NULL DEFAULT CURRENT_DATE,
  consecutive_days INTEGER NOT NULL DEFAULT 0,
  spins_available INTEGER NOT NULL DEFAULT 1,
  has_spun_today BOOLEAN NOT NULL DEFAULT false,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  UNIQUE(user_id)
);

-- Create user_credits table
CREATE TABLE public.user_credits (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  credits INTEGER NOT NULL DEFAULT 100,
  total_earned INTEGER NOT NULL DEFAULT 100,
  total_spent INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  UNIQUE(user_id)
);

-- Create spin_rewards table to track spin results
CREATE TABLE public.spin_rewards (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  reward_type public.reward_type NOT NULL,
  amount INTEGER NOT NULL,
  description TEXT NOT NULL,
  spin_date DATE NOT NULL DEFAULT CURRENT_DATE,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Create leaderboard table
CREATE TABLE public.leaderboard (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  username TEXT NOT NULL,
  game_mode public.game_mode NOT NULL,
  best_score INTEGER NOT NULL DEFAULT 0,
  best_level INTEGER NOT NULL DEFAULT 1,
  best_streak INTEGER NOT NULL DEFAULT 0,
  total_games INTEGER NOT NULL DEFAULT 0,
  last_updated TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  UNIQUE(user_id, game_mode)
);

-- Create purchases table for shop transactions
CREATE TABLE public.purchases (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  item_type TEXT NOT NULL,
  item_name TEXT NOT NULL,
  cost INTEGER NOT NULL,
  quantity INTEGER NOT NULL DEFAULT 1,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Enable RLS on all tables
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.game_progress ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.energy_system ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.daily_spins ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.user_credits ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.spin_rewards ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.leaderboard ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.purchases ENABLE ROW LEVEL SECURITY;

-- Create RLS policies for profiles
CREATE POLICY "Users can view all profiles" ON public.profiles FOR SELECT USING (true);
CREATE POLICY "Users can update their own profile" ON public.profiles FOR UPDATE USING (auth.uid() = user_id);
CREATE POLICY "Users can insert their own profile" ON public.profiles FOR INSERT WITH CHECK (auth.uid() = user_id);

-- Create RLS policies for game_progress
CREATE POLICY "Users can view their own progress" ON public.game_progress FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users can update their own progress" ON public.game_progress FOR UPDATE USING (auth.uid() = user_id);
CREATE POLICY "Users can insert their own progress" ON public.game_progress FOR INSERT WITH CHECK (auth.uid() = user_id);

-- Create RLS policies for energy_system
CREATE POLICY "Users can view their own energy" ON public.energy_system FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users can update their own energy" ON public.energy_system FOR UPDATE USING (auth.uid() = user_id);
CREATE POLICY "Users can insert their own energy" ON public.energy_system FOR INSERT WITH CHECK (auth.uid() = user_id);

-- Create RLS policies for daily_spins
CREATE POLICY "Users can view their own spins" ON public.daily_spins FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users can update their own spins" ON public.daily_spins FOR UPDATE USING (auth.uid() = user_id);
CREATE POLICY "Users can insert their own spins" ON public.daily_spins FOR INSERT WITH CHECK (auth.uid() = user_id);

-- Create RLS policies for user_credits
CREATE POLICY "Users can view their own credits" ON public.user_credits FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users can update their own credits" ON public.user_credits FOR UPDATE USING (auth.uid() = user_id);
CREATE POLICY "Users can insert their own credits" ON public.user_credits FOR INSERT WITH CHECK (auth.uid() = user_id);

-- Create RLS policies for spin_rewards
CREATE POLICY "Users can view their own rewards" ON public.spin_rewards FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users can insert their own rewards" ON public.spin_rewards FOR INSERT WITH CHECK (auth.uid() = user_id);

-- Create RLS policies for leaderboard (public read, user can update own)
CREATE POLICY "Everyone can view leaderboard" ON public.leaderboard FOR SELECT USING (true);
CREATE POLICY "Users can update their own leaderboard entry" ON public.leaderboard FOR UPDATE USING (auth.uid() = user_id);
CREATE POLICY "Users can insert their own leaderboard entry" ON public.leaderboard FOR INSERT WITH CHECK (auth.uid() = user_id);

-- Create RLS policies for purchases
CREATE POLICY "Users can view their own purchases" ON public.purchases FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users can insert their own purchases" ON public.purchases FOR INSERT WITH CHECK (auth.uid() = user_id);

-- Create function to update timestamps
CREATE OR REPLACE FUNCTION public.update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SET search_path = public;

-- Create triggers for automatic timestamp updates
CREATE TRIGGER update_profiles_updated_at BEFORE UPDATE ON public.profiles FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();
CREATE TRIGGER update_game_progress_updated_at BEFORE UPDATE ON public.game_progress FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();
CREATE TRIGGER update_energy_system_updated_at BEFORE UPDATE ON public.energy_system FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();
CREATE TRIGGER update_daily_spins_updated_at BEFORE UPDATE ON public.daily_spins FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();
CREATE TRIGGER update_user_credits_updated_at BEFORE UPDATE ON public.user_credits FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();

-- Create function to handle new user registration
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
  -- Insert into profiles
  INSERT INTO public.profiles (user_id, username)
  VALUES (NEW.id, COALESCE(NEW.raw_user_meta_data->>'username', 'Player_' || substr(NEW.id::text, 1, 8)));
  
  -- Initialize game progress for all modes
  INSERT INTO public.game_progress (user_id, game_mode) VALUES
    (NEW.id, 'classic'),
    (NEW.id, 'retro'),
    (NEW.id, 'survival');
  
  -- Initialize energy system
  INSERT INTO public.energy_system (user_id) VALUES (NEW.id);
  
  -- Initialize daily spins
  INSERT INTO public.daily_spins (user_id) VALUES (NEW.id);
  
  -- Initialize credits
  INSERT INTO public.user_credits (user_id) VALUES (NEW.id);
  
  -- Initialize leaderboard entries
  INSERT INTO public.leaderboard (user_id, username, game_mode) VALUES
    (NEW.id, COALESCE(NEW.raw_user_meta_data->>'username', 'Player_' || substr(NEW.id::text, 1, 8)), 'classic'),
    (NEW.id, COALESCE(NEW.raw_user_meta_data->>'username', 'Player_' || substr(NEW.id::text, 1, 8)), 'retro'),
    (NEW.id, COALESCE(NEW.raw_user_meta_data->>'username', 'Player_' || substr(NEW.id::text, 1, 8)), 'survival');
  
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER SET search_path = public;

-- Create trigger for new user registration
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

-- Create function to recharge energy
CREATE OR REPLACE FUNCTION public.recharge_energy(user_uuid UUID)
RETURNS INTEGER AS $$
DECLARE
  energy_record RECORD;
  minutes_passed INTEGER;
  energy_to_add INTEGER;
  new_energy INTEGER;
BEGIN
  SELECT * INTO energy_record 
  FROM public.energy_system 
  WHERE user_id = user_uuid;
  
  IF NOT FOUND THEN
    RETURN 0;
  END IF;
  
  minutes_passed := EXTRACT(EPOCH FROM (now() - energy_record.last_recharge_time)) / 60;
  energy_to_add := minutes_passed / energy_record.recharge_rate;
  new_energy := LEAST(energy_record.current_energy + energy_to_add, energy_record.max_energy);
  
  IF new_energy > energy_record.current_energy THEN
    UPDATE public.energy_system 
    SET current_energy = new_energy, 
        last_recharge_time = now()
    WHERE user_id = user_uuid;
  END IF;
  
  RETURN new_energy;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER SET search_path = public;

-- Create function to use energy
CREATE OR REPLACE FUNCTION public.use_energy(user_uuid UUID, amount INTEGER DEFAULT 1)
RETURNS BOOLEAN AS $$
DECLARE
  current_energy INTEGER;
BEGIN
  -- First recharge energy
  PERFORM public.recharge_energy(user_uuid);
  
  SELECT current_energy INTO current_energy 
  FROM public.energy_system 
  WHERE user_id = user_uuid;
  
  IF current_energy >= amount THEN
    UPDATE public.energy_system 
    SET current_energy = current_energy - amount
    WHERE user_id = user_uuid;
    RETURN true;
  END IF;
  
  RETURN false;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER SET search_path = public;