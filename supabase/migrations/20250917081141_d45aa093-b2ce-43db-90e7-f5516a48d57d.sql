-- Create ad_rewards table to track daily ads and rewards
CREATE TABLE public.ad_rewards (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID NOT NULL,
  reward_type TEXT NOT NULL CHECK (reward_type IN ('spin', 'energy', 'level_progress')),
  reward_amount INTEGER NOT NULL DEFAULT 1,
  ad_type TEXT NOT NULL CHECK (ad_type IN ('daily_spin', 'energy_refill', 'level_unlock')),
  date_earned DATE NOT NULL DEFAULT CURRENT_DATE,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Enable RLS
ALTER TABLE public.ad_rewards ENABLE ROW LEVEL SECURITY;

-- Create policies
CREATE POLICY "Users can view their own ad rewards" 
ON public.ad_rewards 
FOR SELECT 
USING (auth.uid() = user_id);

CREATE POLICY "Users can insert their own ad rewards" 
ON public.ad_rewards 
FOR INSERT 
WITH CHECK (auth.uid() = user_id);

-- Add level_ads_shown to game_progress to track ads shown during gameplay
ALTER TABLE public.game_progress 
ADD COLUMN level_ads_shown INTEGER DEFAULT 0;

-- Add daily_ads_watched to user_credits to track daily ad limit
ALTER TABLE public.user_credits 
ADD COLUMN daily_ads_watched INTEGER DEFAULT 0,
ADD COLUMN last_ad_date DATE DEFAULT CURRENT_DATE;

-- Create trigger for ad_rewards timestamps
CREATE TRIGGER update_ad_rewards_updated_at
BEFORE UPDATE ON public.ad_rewards
FOR EACH ROW
EXECUTE FUNCTION public.update_updated_at_column();