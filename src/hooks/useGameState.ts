import { useState, useCallback, useEffect } from 'react';
import { Player, GameState, GameResult, ModeProgress, EnergyState, DailySpinState, SpinReward } from '../types/game';
import { players } from '../data/players';
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from './useAuth';
import { useToast } from './use-toast';

// Initial game state
const initialGameState: GameState = {
  currentLevel: 1,
  currentPlayer: null,
  revealedTeams: 0,
  credits: 100,
  score: 0,
  hintsUsed: 0,
  isGameActive: false,
  gamePhase: 'menu',
  gameMode: 'classic',
  lives: 3,
  streak: 0,
  timeLeft: 60,
  survivalScore: 0,
  attemptsLeft: 5,
  
  modeProgress: {
    classic: { level: 1, score: 0, totalScore: 0, gamesPlayed: 0, bestStreak: 0 },
    retro: { level: 1, score: 0, totalScore: 0, gamesPlayed: 0, bestStreak: 0 },
    survival: { level: 1, score: 0, totalScore: 0, gamesPlayed: 0, bestStreak: 0 },
  },
  
  energy: {
    current: 5,
    max: 5,
    lastRechargeTime: Date.now(),
    rechargeRate: 30,
  },
  
  dailySpin: {
    lastSpinDate: '',
    consecutiveDays: 0,
    spinsAvailable: 1,
    hasSpunToday: false,
  },
};

const getRandomPlayer = (difficulty: 'easy' | 'medium' | 'hard' = 'easy'): Player => {
  const filteredPlayers = players.filter(p => p.difficulty === difficulty);
  return filteredPlayers[Math.floor(Math.random() * filteredPlayers.length)];
};

const getRandomRetroPlayer = (difficulty: 'easy' | 'medium' | 'hard' = 'easy'): Player => {
  const retroPlayers = players.filter(p => p.isRetro && p.difficulty === difficulty);
  return retroPlayers[Math.floor(Math.random() * retroPlayers.length)];
};

export const useGameState = () => {
  const [gameState, setGameState] = useState<GameState>(initialGameState);
  const { user } = useAuth();
  const { toast } = useToast();

  // Load game state from database when user logs in
  useEffect(() => {
    if (user) {
      loadUserData();
    } else {
      // Reset to initial state when user logs out
      setGameState(initialGameState);
    }
  }, [user]);

  const loadUserData = async () => {
    if (!user) return;

    try {
      // Load user credits
      const { data: creditsData } = await supabase
        .from('user_credits')
        .select('*')
        .eq('user_id', user.id)
        .single();

      // Load game progress for all modes
      const { data: progressData } = await supabase
        .from('game_progress')
        .select('*')
        .eq('user_id', user.id);

      // Load energy system
      const { data: energyData } = await supabase
        .from('energy_system')
        .select('*')
        .eq('user_id', user.id)
        .single();

      // Load daily spins
      const { data: spinData } = await supabase
        .from('daily_spins')
        .select('*')
        .eq('user_id', user.id)
        .single();

      // Update recharge energy
      if (energyData) {
        await supabase.rpc('recharge_energy', { user_uuid: user.id });
        const { data: updatedEnergyData } = await supabase
          .from('energy_system')
          .select('*')
          .eq('user_id', user.id)
          .single();
        
        if (updatedEnergyData) {
          energyData.current_energy = updatedEnergyData.current_energy;
        }
      }

      // Build mode progress object
      const modeProgress = {
        classic: { level: 1, score: 0, totalScore: 0, gamesPlayed: 0, bestStreak: 0 },
        retro: { level: 1, score: 0, totalScore: 0, gamesPlayed: 0, bestStreak: 0 },
        survival: { level: 1, score: 0, totalScore: 0, gamesPlayed: 0, bestStreak: 0 },
      };

      if (progressData) {
        progressData.forEach((progress) => {
          const mode = progress.game_mode as 'classic' | 'retro' | 'survival';
          modeProgress[mode] = {
            level: progress.level,
            score: progress.score,
            totalScore: progress.total_score,
            gamesPlayed: progress.games_played,
            bestStreak: progress.best_streak,
          };
        });
      }

      setGameState(prev => ({
        ...prev,
        credits: creditsData?.credits || 100,
        modeProgress,
        energy: {
          current: energyData?.current_energy || 5,
          max: energyData?.max_energy || 5,
          lastRechargeTime: energyData?.last_recharge_time ? new Date(energyData.last_recharge_time).getTime() : Date.now(),
          rechargeRate: energyData?.recharge_rate || 30,
        },
        dailySpin: {
          lastSpinDate: spinData?.last_spin_date || '',
          consecutiveDays: spinData?.consecutive_days || 0,
          spinsAvailable: spinData?.spins_available || 1,
          hasSpunToday: spinData?.has_spun_today || false,
        },
      }));
    } catch (error) {
      console.error('Error loading user data:', error);
      toast({
        title: "Errore",
        description: "Errore nel caricamento dei dati utente",
        variant: "destructive",
      });
    }
  };

  const saveGameProgress = async (mode: 'classic' | 'retro' | 'survival', updates: Partial<ModeProgress>) => {
    if (!user) return;

    try {
      await supabase
        .from('game_progress')
        .update({
          level: updates.level,
          score: updates.score,
          total_score: updates.totalScore,
          games_played: updates.gamesPlayed,
          best_streak: updates.bestStreak,
          current_streak: gameState.streak,
        })
        .eq('user_id', user.id)
        .eq('game_mode', mode);
    } catch (error) {
      console.error('Error saving game progress:', error);
    }
  };

  const updateCredits = async (newCredits: number) => {
    if (!user) return;

    try {
      await supabase
        .from('user_credits')
        .update({ credits: newCredits })
        .eq('user_id', user.id);
    } catch (error) {
      console.error('Error updating credits:', error);
    }
  };

  const updateEnergy = async (newEnergy: number) => {
    if (!user) return;

    try {
      await supabase
        .from('energy_system')
        .update({ 
          current_energy: newEnergy,
          last_recharge_time: new Date().toISOString()
        })
        .eq('user_id', user.id);
    } catch (error) {
      console.error('Error updating energy:', error);
    }
  };

  const updateLeaderboard = async (mode: 'classic' | 'retro' | 'survival', score: number, level: number, streak: number) => {
    if (!user) return;

    try {
      const { data: profile } = await supabase
        .from('profiles')
        .select('username')
        .eq('user_id', user.id)
        .single();

      await supabase
        .from('leaderboard')
        .update({
          best_score: score,
          best_level: level,
          best_streak: streak,
          total_games: gameState.modeProgress[mode as keyof typeof gameState.modeProgress].gamesPlayed + 1,
          last_updated: new Date().toISOString(),
        })
        .eq('user_id', user.id)
        .eq('game_mode', mode);
    } catch (error) {
      console.error('Error updating leaderboard:', error);
    }
  };

  const startNewGame = useCallback((mode?: 'classic' | 'retro' | 'survival') => {
    const gameMode = mode || gameState.gameMode;
    const currentModeProgress = gameState.modeProgress[gameMode];
    const difficulty = currentModeProgress.level <= 3 ? 'easy' : 
                     currentModeProgress.level <= 7 ? 'medium' : 'hard';
    
    let newPlayer: Player;
    if (gameMode === 'retro') {
      newPlayer = getRandomRetroPlayer(difficulty);
    } else if (gameMode === 'survival') {
      newPlayer = Math.random() > 0.5 ? getRandomRetroPlayer(difficulty) : getRandomPlayer(difficulty);
    } else {
      newPlayer = getRandomPlayer(difficulty);
    }
    
    setGameState(prev => ({
      ...prev,
      currentLevel: currentModeProgress.level,
      currentPlayer: newPlayer,
      revealedTeams: gameMode === 'survival' ? newPlayer.career.length : 1,
      hintsUsed: 0,
      isGameActive: true,
      gamePhase: 'playing',
      gameMode,
      lives: gameMode === 'survival' ? 1 : prev.lives,
      timeLeft: gameMode === 'survival' ? 20 : 60,
      streak: gameMode === 'survival' ? 0 : prev.streak,
      attemptsLeft: gameMode === 'survival' ? 1 : 5
    }));

    return true;
  }, [gameState]);

  const submitAnswer = useCallback(async (answer: string): Promise<GameResult> => {
    if (!gameState.currentPlayer || !gameState.isGameActive || gameState.attemptsLeft <= 0) {
      return { correct: false, pointsEarned: 0, creditsEarned: 0, timeBonus: 0 };
    }

    const normalizedAnswer = answer.toLowerCase().trim();
    const playerLastName = gameState.currentPlayer.name.split(' ').pop()?.toLowerCase() || '';
    const isCorrect = normalizedAnswer === playerLastName;

    let pointsEarned = 0;
    let creditsEarned = 0;
    let timeBonus = 0;

    if (isCorrect) {
      const basePoints = 100;
      const difficultyMultiplier = gameState.currentPlayer.difficulty === 'hard' ? 2 : 
                                  gameState.currentPlayer.difficulty === 'medium' ? 1.5 : 1;
      timeBonus = Math.max(0, gameState.timeLeft - 10);
      pointsEarned = Math.round((basePoints * difficultyMultiplier + timeBonus) * (1 + gameState.streak * 0.1));
      creditsEarned = Math.round(pointsEarned * 0.1);

      setGameState(prev => {
        const newStreak = prev.streak + 1;
        const newScore = prev.score + pointsEarned;
        const newCredits = prev.credits + creditsEarned;
        const currentMode = prev.gameMode;
        const currentProgress = prev.modeProgress[currentMode];
        
        const updatedProgress = {
          ...currentProgress,
          score: newScore,
          totalScore: currentProgress.totalScore + pointsEarned,
          gamesPlayed: currentProgress.gamesPlayed + 1,
          bestStreak: Math.max(currentProgress.bestStreak, newStreak),
        };

        const newState = {
          ...prev,
          score: newScore,
          credits: newCredits,
          streak: newStreak,
          gamePhase: 'result' as const,
          isGameActive: false,
          modeProgress: {
            ...prev.modeProgress,
            [currentMode]: updatedProgress,
          },
        };

        // Save to database
        if (user) {
          updateCredits(newCredits);
          saveGameProgress(currentMode, updatedProgress);
          updateLeaderboard(currentMode, newScore, updatedProgress.level, newStreak);
        }

        return newState;
      });
    } else {
      setGameState(prev => {
        const newAttemptsLeft = prev.attemptsLeft - 1;
        
        if (newAttemptsLeft <= 0) {
          // Game over - lost all attempts
          const currentMode = prev.gameMode;
          const currentProgress = prev.modeProgress[currentMode];
          
          const updatedProgress = {
            ...currentProgress,
            gamesPlayed: currentProgress.gamesPlayed + 1,
          };

          let newLives = prev.lives;
          if (currentMode !== 'survival') {
            newLives = Math.max(0, prev.lives - 1);
          }

          // Save to database
          if (user) {
            saveGameProgress(currentMode, updatedProgress);
          }

          return {
            ...prev,
            attemptsLeft: 0,
            lives: newLives,
            streak: 0,
            gamePhase: 'result' as const,
            isGameActive: false,
            modeProgress: {
              ...prev.modeProgress,
              [currentMode]: updatedProgress,
            },
          };
        }

        return {
          ...prev,
          attemptsLeft: newAttemptsLeft,
        };
      });
    }

    return { 
      correct: isCorrect, 
      pointsEarned, 
      creditsEarned, 
      timeBonus,
      streak: gameState.streak + (isCorrect ? 1 : 0),
      curiosity: isCorrect ? gameState.currentPlayer.curiosity : undefined
    };
  }, [gameState, user]);

  const useHint = useCallback(async (cost: number) => {
    if (gameState.credits >= cost) {
      const newCredits = gameState.credits - cost;
      setGameState(prev => ({
        ...prev,
        credits: newCredits,
        hintsUsed: prev.hintsUsed + 1,
      }));

      if (user) {
        await updateCredits(newCredits);
      }

      return true;
    }
    return false;
  }, [gameState.credits, user]);

  const buyCredits = useCallback(async (amount: number, cost: number) => {
    // In a real app, this would integrate with a payment system
    const newCredits = gameState.credits + amount;
    setGameState(prev => ({
      ...prev,
      credits: newCredits,
    }));

    if (user) {
      await updateCredits(newCredits);
      // Record purchase
      await supabase
        .from('purchases')
        .insert({
          user_id: user.id,
          item_type: 'credits',
          item_name: `${amount} Credits`,
          cost: cost,
          quantity: amount,
        });
    }

    return true;
  }, [gameState.credits, user]);

  const buyEnergy = useCallback(async (amount: number, cost: number) => {
    if (gameState.credits >= cost) {
      const newCredits = gameState.credits - cost;
      const newEnergy = Math.min(gameState.energy.current + amount, gameState.energy.max);
      
      setGameState(prev => ({
        ...prev,
        credits: newCredits,
        energy: {
          ...prev.energy,
          current: newEnergy,
        },
      }));

      if (user) {
        await updateCredits(newCredits);
        await updateEnergy(newEnergy);
        // Record purchase
        await supabase
          .from('purchases')
          .insert({
            user_id: user.id,
            item_type: 'energy',
            item_name: `${amount} Energy`,
            cost: cost,
            quantity: amount,
          });
      }

      return true;
    }
    return false;
  }, [gameState.credits, gameState.energy, user]);

  const performDailySpin = useCallback(async (): Promise<SpinReward | null> => {
    const today = new Date().toDateString();
    
    if (gameState.dailySpin.hasSpunToday || gameState.dailySpin.spinsAvailable <= 0 || !user) {
      return null;
    }

    const rewards = [
      { type: 'credits' as const, amount: 50, description: '50 Crediti' },
      { type: 'energy' as const, amount: 2, description: '2 Energia' },
      { type: 'hint' as const, amount: 1, description: '1 Suggerimento Gratis' },
      { type: 'skip' as const, amount: 1, description: '1 Salta Livello' },
      { type: 'bonus' as const, amount: 100, description: '100 Punti Bonus' },
      { type: 'life' as const, amount: 1, description: '1 Vita Extra' },
    ];

    const randomReward = rewards[Math.floor(Math.random() * rewards.length)];

    setGameState(prev => {
      const newState = {
        ...prev,
        dailySpin: {
          ...prev.dailySpin,
          lastSpinDate: today,
          hasSpunToday: true,
          spinsAvailable: 0,
        },
      };

      // Apply the reward
      switch (randomReward.type) {
        case 'credits':
          newState.credits += randomReward.amount;
          break;
        case 'energy':
          newState.energy.current = Math.min(
            newState.energy.current + randomReward.amount,
            newState.energy.max
          );
          break;
        case 'life':
          newState.lives += randomReward.amount;
          break;
      }

      return newState;
    });

    // Save to database
    try {
      // Update daily spin status
      await supabase
        .from('daily_spins')
        .update({
          last_spin_date: new Date().toISOString().split('T')[0],
          has_spun_today: true,
          spins_available: 0,
        })
        .eq('user_id', user.id);

      // Record the reward
      await supabase
        .from('spin_rewards')
        .insert({
          user_id: user.id,
          reward_type: randomReward.type,
          amount: randomReward.amount,
          description: randomReward.description,
        });

      // Apply reward to user data
      if (randomReward.type === 'credits') {
        await updateCredits(gameState.credits + randomReward.amount);
      } else if (randomReward.type === 'energy') {
        await updateEnergy(Math.min(
          gameState.energy.current + randomReward.amount,
          gameState.energy.max
        ));
      }
    } catch (error) {
      console.error('Error saving spin reward:', error);
    }

    return randomReward;
  }, [gameState.dailySpin, gameState.credits, gameState.energy, user]);

  const revealNextTeam = useCallback(() => {
    setGameState(prev => ({
      ...prev,
      revealedTeams: Math.min(prev.revealedTeams + 1, prev.currentPlayer?.career.length || 0),
      credits: Math.max(0, prev.credits - 5)
    }));
  }, []);

  const skipLevel = useCallback(() => {
    if (gameState.credits >= 50) {
      setGameState(prev => ({
        ...prev,
        credits: prev.credits - 50,
        currentLevel: prev.currentLevel + 1,
        isGameActive: false,
        gamePhase: 'result'
      }));
    }
  }, [gameState.credits]);

  const resetGame = useCallback(() => {
    setGameState(initialGameState);
  }, []);

  const setGamePhase = useCallback((phase: GameState['gamePhase']) => {
    setGameState(prev => ({ ...prev, gamePhase: phase }));
  }, []);

  const setGameMode = useCallback((mode: 'classic' | 'retro' | 'survival') => {
    setGameState(prev => ({ 
      ...prev, 
      gameMode: mode,
      lives: mode === 'survival' ? 1 : prev.lives,
      streak: 0,
      survivalScore: 0
    }));
  }, []);

  return {
    gameState,
    startNewGame,
    revealNextTeam,
    useHint,
    submitAnswer,
    skipLevel,
    resetGame,
    setGamePhase,
    setGameMode,
    buyCredits,
    buyEnergy,
    performDailySpin,
  };
};