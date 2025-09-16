import { useState, useEffect, useCallback } from 'react';
import { GameState, Player, GameResult, ModeProgress, EnergyState, DailySpinState, SpinReward } from '../types/game';
import { getRandomPlayer, getRandomRetroPlayer } from '../data/players';

const initialModeProgress: ModeProgress = {
  level: 1,
  score: 0,
  totalScore: 0,
  gamesPlayed: 0,
  bestStreak: 0
};

const initialEnergyState: EnergyState = {
  current: 25, // Start with full energy
  max: 25,
  lastRechargeTime: Date.now(),
  rechargeRate: 10 // 10 minutes per energy unit
};

const initialDailySpinState: DailySpinState = {
  lastSpinDate: '',
  consecutiveDays: 0,
  spinsAvailable: 0,
  hasSpunToday: false
};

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
  lives: 1,
  streak: 0,
  timeLeft: 20,
  survivalScore: 0,
  attemptsLeft: 5,
  modeProgress: {
    classic: { ...initialModeProgress },
    retro: { ...initialModeProgress },
    survival: { ...initialModeProgress }
  },
  energy: { ...initialEnergyState },
  dailySpin: { ...initialDailySpinState }
};

export const useGameState = () => {
  const [gameState, setGameState] = useState<GameState>(() => {
    const saved = localStorage.getItem('footballGameState');
    if (saved) {
      const parsedState = JSON.parse(saved);
      // Ensure dailySpin exists for backward compatibility
      return {
        ...parsedState,
        dailySpin: parsedState.dailySpin || { ...initialDailySpinState },
        attemptsLeft: parsedState.attemptsLeft ?? 5 // Also ensure attemptsLeft exists
      };
    }
    return initialGameState;
  });

  // Save game state to localStorage
  useEffect(() => {
    localStorage.setItem('footballGameState', JSON.stringify(gameState));
  }, [gameState]);

  // Energy management
  const updateEnergy = useCallback(() => {
    const now = Date.now();
    const timeDiff = now - gameState.energy.lastRechargeTime;
    const energyToAdd = Math.floor(timeDiff / (gameState.energy.rechargeRate * 60 * 1000));
    
    if (energyToAdd > 0) {
      setGameState(prev => ({
        ...prev,
        energy: {
          ...prev.energy,
          current: Math.min(prev.energy.max, prev.energy.current + energyToAdd),
          lastRechargeTime: now
        }
      }));
    }
  }, [gameState.energy]);

  const consumeEnergy = () => {
    setGameState(prev => ({
      ...prev,
      energy: {
        ...prev.energy,
        current: Math.max(0, prev.energy.current - 1)
      }
    }));
  };

  const buyEnergy = (amount: number) => {
    const cost = amount * 20; // 20 credits per energy
    if (gameState.credits >= cost) {
      setGameState(prev => ({
        ...prev,
        credits: prev.credits - cost,
        energy: {
          ...prev.energy,
          current: Math.min(prev.energy.max, prev.energy.current + amount)
        }
      }));
    }
  };

  const getTimeToNextEnergy = () => {
    if (gameState.energy.current >= gameState.energy.max) return 0;
    
    const now = Date.now();
    const timeSinceLastRecharge = now - gameState.energy.lastRechargeTime;
    const timeToNext = (gameState.energy.rechargeRate * 60 * 1000) - (timeSinceLastRecharge % (gameState.energy.rechargeRate * 60 * 1000));
    return Math.ceil(timeToNext / 1000 / 60); // minutes
  };

  const startNewGame = (mode?: 'classic' | 'retro' | 'survival') => {
    // Check energy only for survival mode (not for classic/retro)
    if (gameState.energy.current <= 0 && (mode === 'survival' || gameState.gameMode === 'survival')) {
      return false; // Not enough energy
    }

    const gameMode = mode || gameState.gameMode;
    const currentModeProgress = gameState.modeProgress[gameMode];
    const difficulty = currentModeProgress.level <= 3 ? 'easy' : 
                     currentModeProgress.level <= 7 ? 'medium' : 'hard';
    
    let newPlayer: Player;
    if (gameMode === 'retro') {
      newPlayer = getRandomRetroPlayer(difficulty);
    } else if (gameMode === 'survival') {
      // Mix of retro and current players for survival
      newPlayer = Math.random() > 0.5 ? getRandomRetroPlayer(difficulty) : getRandomPlayer(difficulty);
      // Consume energy only for survival mode
      consumeEnergy();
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
      timeLeft: gameMode === 'survival' ? 20 : prev.timeLeft,
      streak: gameMode === 'survival' ? 0 : prev.streak,
      attemptsLeft: gameMode === 'survival' ? 1 : 5 // 1 attempt for survival, 5 for others
    }));

    return true; // Game started successfully
  };

  const revealNextTeam = () => {
    setGameState(prev => ({
      ...prev,
      revealedTeams: Math.min(prev.revealedTeams + 1, prev.currentPlayer?.career.length || 0),
      credits: Math.max(0, prev.credits - 5)
    }));
  };

  const useHint = (cost: number) => {
    setGameState(prev => ({
      ...prev,
      credits: Math.max(0, prev.credits - cost),
      hintsUsed: prev.hintsUsed + 1
    }));
  };

  const submitAnswer = (answer: string): GameResult => {
    if (!gameState.currentPlayer) {
      return { correct: false, pointsEarned: 0, creditsEarned: 0, timeBonus: 0 };
    }
    
    let isCorrect = false;
    
    // For all modes, check if answer contains the full surname
    const playerName = gameState.currentPlayer?.name.toLowerCase() || '';
    const answerLower = answer.toLowerCase().trim();
    const nameParts = playerName.split(' ');
    const surname = nameParts[nameParts.length - 1];
    isCorrect = answerLower.includes(surname) && surname.length > 1;
    
    if (isCorrect) {
      let pointsEarned = 100;
      
      // Survival mode scoring
      if (gameState.gameMode === 'survival') {
        if (gameState.revealedTeams === 1) pointsEarned = 10;
        else if (gameState.revealedTeams === 2) pointsEarned = 7;
        else if (gameState.revealedTeams === 3) pointsEarned = 5;
        else pointsEarned = 3;
        
        // Combo bonus every 5 correct answers
        const newStreak = gameState.streak + 1;
        if (newStreak % 5 === 0) {
          pointsEarned += 5;
        }
      } else {
        // Classic/Retro mode scoring
        const teamBonus = Math.max(0, (gameState.currentPlayer?.career.length || 0) - gameState.revealedTeams) * 10;
        const hintPenalty = gameState.hintsUsed * 15;
        pointsEarned = Math.max(10, pointsEarned + teamBonus - hintPenalty);
      }

      const creditsEarned = Math.floor(pointsEarned / 2);
      const newStreak = gameState.gameMode === 'survival' ? gameState.streak + 1 : 0;

      setGameState(prev => {
        const updatedModeProgress = {
          ...prev.modeProgress,
          [prev.gameMode]: {
            ...prev.modeProgress[prev.gameMode],
            level: prev.gameMode === 'survival' ? prev.modeProgress[prev.gameMode].level : prev.modeProgress[prev.gameMode].level + 1,
            score: prev.modeProgress[prev.gameMode].score + pointsEarned,
            totalScore: prev.modeProgress[prev.gameMode].totalScore + pointsEarned,
            gamesPlayed: prev.modeProgress[prev.gameMode].gamesPlayed + 1,
            bestStreak: Math.max(prev.modeProgress[prev.gameMode].bestStreak, newStreak)
          }
        };

        return {
          ...prev,
          score: prev.score + pointsEarned,
          credits: prev.credits + creditsEarned,
          currentLevel: updatedModeProgress[prev.gameMode].level,
          survivalScore: prev.gameMode === 'survival' ? prev.survivalScore + pointsEarned : prev.survivalScore,
          streak: newStreak,
          isGameActive: prev.gameMode === 'survival',
          gamePhase: prev.gameMode === 'survival' ? 'playing' : 'result',
          modeProgress: updatedModeProgress
        };
      });

      // Start next player immediately in survival mode
      if (gameState.gameMode === 'survival') {
        setTimeout(() => {
          const difficulty = gameState.currentLevel <= 3 ? 'easy' : 
                           gameState.currentLevel <= 7 ? 'medium' : 'hard';
          const newPlayer = getRandomPlayer(difficulty);
          
          setGameState(prev => ({
            ...prev,
            currentPlayer: newPlayer,
            revealedTeams: newPlayer.career.length,
            hintsUsed: 0,
            timeLeft: 20
          }));
        }, 1500);
      }

      return {
        correct: true,
        pointsEarned,
        creditsEarned,
        timeBonus: 0,
        curiosity: gameState.currentPlayer?.curiosity,
        streak: newStreak
      };
    } else {
      // Handle wrong answer
      if (gameState.gameMode === 'survival') {
        // Game over in survival mode
        setGameState(prev => ({
          ...prev,
          lives: 0,
          isGameActive: false,
          gamePhase: 'result'
        }));
      } else {
        // Classic/Retro mode: decrement attempts and check if player loses life
        const newAttemptsLeft = gameState.attemptsLeft - 1;
        
        if (newAttemptsLeft <= 0) {
          // No attempts left, lose a life and end level
          const newLives = gameState.lives - 1;
          setGameState(prev => ({
            ...prev,
            lives: newLives,
            attemptsLeft: 0,
            isGameActive: false,
            gamePhase: newLives <= 0 ? 'result' : 'result'
          }));
        } else {
          // Still have attempts, auto-reveal next team if available
          const nextRevealedTeams = gameState.revealedTeams < (gameState.currentPlayer?.career.length || 0) 
            ? gameState.revealedTeams + 1 
            : gameState.revealedTeams;
          
          setGameState(prev => ({
            ...prev,
            attemptsLeft: newAttemptsLeft,
            revealedTeams: nextRevealedTeams
          }));
        }
      }
      
      return {
        correct: false,
        pointsEarned: 0,
        creditsEarned: 0,
        timeBonus: 0
      };
    }
  };

  const skipLevel = () => {
    if (gameState.credits >= 50) {
      setGameState(prev => ({
        ...prev,
        credits: prev.credits - 50,
        currentLevel: prev.currentLevel + 1,
        isGameActive: false,
        gamePhase: 'result'
      }));
    }
  };

  const resetGame = () => {
    setGameState(initialGameState);
  };

  const purchaseCredits = (amount: number) => {
    setGameState(prev => ({
      ...prev,
      credits: prev.credits + amount
    }));
  };

  const setGamePhase = (phase: GameState['gamePhase']) => {
    setGameState(prev => ({ ...prev, gamePhase: phase }));
  };

  const setGameMode = (mode: 'classic' | 'retro' | 'survival') => {
    setGameState(prev => ({ 
      ...prev, 
      gameMode: mode,
      lives: mode === 'survival' ? 1 : prev.lives,
      streak: 0,
      survivalScore: 0
    }));
  };

  const buyExtraLife = () => {
    if (gameState.credits >= 50) {
      setGameState(prev => ({
        ...prev,
        credits: prev.credits - 50,
        lives: prev.lives + 1
      }));
    }
  };

  const decrementTime = useCallback(() => {
    if (gameState.gameMode === 'survival' && gameState.isGameActive && gameState.timeLeft > 0) {
      setGameState(prev => ({
        ...prev,
        timeLeft: prev.timeLeft - 1
      }));
    }
  }, [gameState.gameMode, gameState.isGameActive, gameState.timeLeft]);

  // Timer for survival mode
  useEffect(() => {
    if (gameState.gameMode === 'survival' && gameState.isGameActive && gameState.timeLeft > 0) {
      const timer = setInterval(decrementTime, 1000);
      return () => clearInterval(timer);
    } else if (gameState.gameMode === 'survival' && gameState.timeLeft === 0 && gameState.isGameActive) {
      // Time's up - treat as wrong answer
      setGameState(prev => ({
        ...prev,
        lives: 0,
        isGameActive: false,
        gamePhase: 'result',
        timeExpired: true
      }));
    }
  }, [gameState.gameMode, gameState.isGameActive, gameState.timeLeft, decrementTime]);

  // Energy recharge timer
  useEffect(() => {
    const timer = setInterval(updateEnergy, 60000); // Check every minute
    return () => clearInterval(timer);
  }, [updateEnergy]);

  // Daily spin logic
  const updateDailySpin = useCallback(() => {
    // Safety check to ensure dailySpin exists
    if (!gameState.dailySpin) {
      setGameState(prev => ({
        ...prev,
        dailySpin: { ...initialDailySpinState }
      }));
      return;
    }

    const today = new Date().toDateString();
    const lastSpinDate = gameState.dailySpin.lastSpinDate;
    
    if (lastSpinDate !== today) {
      const yesterday = new Date();
      yesterday.setDate(yesterday.getDate() - 1);
      const isConsecutive = lastSpinDate === yesterday.toDateString();
      
      const newConsecutiveDays = isConsecutive ? gameState.dailySpin.consecutiveDays + 1 : 1;
      const spinsAvailable = newConsecutiveDays >= 7 ? 3 : newConsecutiveDays >= 4 ? 2 : 1;
      
      setGameState(prev => ({
        ...prev,
        dailySpin: {
          lastSpinDate: today,
          consecutiveDays: newConsecutiveDays,
          spinsAvailable,
          hasSpunToday: false
        }
      }));
    }
  }, [gameState.dailySpin]);

  const performDailySpin = (): SpinReward => {
    // Safety check to ensure dailySpin exists
    if (!gameState.dailySpin || gameState.dailySpin.hasSpunToday || gameState.dailySpin.spinsAvailable <= 0) {
      return { type: 'credits', amount: 0, description: 'Nessun spin disponibile' };
    }

    const rewards: SpinReward[] = [
      { type: 'credits', amount: 50, description: '50 Crediti' },
      { type: 'credits', amount: 100, description: '100 Crediti' },
      { type: 'energy', amount: 5, description: '5 Energia' },
      { type: 'hint', amount: 1, description: 'Indizio Gratis' },
      { type: 'skip', amount: 1, description: 'Salta Livello' },
    ];

    // Better rewards for consecutive days
    if (gameState.dailySpin.consecutiveDays >= 7) {
      rewards.push(
        { type: 'credits', amount: 200, description: '200 Crediti JACKPOT!' },
        { type: 'life', amount: 1, description: 'Vita Extra' }
      );
    } else if (gameState.dailySpin.consecutiveDays >= 4) {
      rewards.push({ type: 'credits', amount: 150, description: '150 Crediti Bonus' });
    }

    const randomReward = rewards[Math.floor(Math.random() * rewards.length)];
    
    // Apply reward
    setGameState(prev => ({
      ...prev,
      credits: prev.credits + (randomReward.type === 'credits' ? randomReward.amount : 0),
      energy: {
        ...prev.energy,
        current: Math.min(prev.energy.max, prev.energy.current + (randomReward.type === 'energy' ? randomReward.amount : 0))
      },
      lives: prev.lives + (randomReward.type === 'life' ? randomReward.amount : 0),
      dailySpin: {
        ...prev.dailySpin,
        spinsAvailable: prev.dailySpin.spinsAvailable - 1,
        hasSpunToday: prev.dailySpin.spinsAvailable === 1
      }
    }));

    return randomReward;
  };

  // Update energy on component mount
  useEffect(() => {
    updateEnergy();
    updateDailySpin();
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
    purchaseCredits,
    setGameMode,
    buyExtraLife,
    // Energy system
    buyEnergy,
    getTimeToNextEnergy,
    updateEnergy,
    // Daily spin system
    performDailySpin,
    updateDailySpin
  };
};