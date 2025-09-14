import { useState, useEffect, useCallback } from 'react';
import { GameState, Player, GameResult } from '../types/game';
import { getRandomPlayer, getRandomRetroPlayer } from '../data/players';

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
  survivalScore: 0
};

export const useGameState = () => {
  const [gameState, setGameState] = useState<GameState>(() => {
    const saved = localStorage.getItem('footballGameState');
    return saved ? JSON.parse(saved) : initialGameState;
  });

  // Save game state to localStorage
  useEffect(() => {
    localStorage.setItem('footballGameState', JSON.stringify(gameState));
  }, [gameState]);

  const startNewGame = (mode?: 'classic' | 'retro' | 'survival') => {
    const gameMode = mode || gameState.gameMode;
    const difficulty = gameState.currentLevel <= 3 ? 'easy' : 
                     gameState.currentLevel <= 7 ? 'medium' : 'hard';
    
    let newPlayer: Player;
    if (gameMode === 'retro') {
      newPlayer = getRandomRetroPlayer(difficulty);
    } else {
      newPlayer = getRandomPlayer(difficulty);
    }
    
    setGameState(prev => ({
      ...prev,
      currentPlayer: newPlayer,
      revealedTeams: gameMode === 'survival' ? newPlayer.career.length : 1,
      hintsUsed: 0,
      isGameActive: true,
      gamePhase: 'playing',
      gameMode,
      lives: gameMode === 'survival' ? 1 : prev.lives,
      timeLeft: gameMode === 'survival' ? 20 : prev.timeLeft,
      streak: gameMode === 'survival' ? 0 : prev.streak
    }));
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
    let isCorrect = false;
    
    if (gameState.gameMode === 'retro') {
      // For retro mode, check if answer contains the full surname
      const playerName = gameState.currentPlayer?.name.toLowerCase() || '';
      const answerLower = answer.toLowerCase().trim();
      const nameParts = playerName.split(' ');
      const surname = nameParts[nameParts.length - 1];
      isCorrect = answerLower.includes(surname) && surname.length > 1;
    } else {
      // For classic and survival, exact match required
      isCorrect = gameState.currentPlayer?.name.toLowerCase() === answer.toLowerCase().trim();
    }
    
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

      setGameState(prev => ({
        ...prev,
        score: prev.score + pointsEarned,
        credits: prev.credits + creditsEarned,
        currentLevel: prev.gameMode === 'survival' ? prev.currentLevel : prev.currentLevel + 1,
        survivalScore: prev.gameMode === 'survival' ? prev.survivalScore + pointsEarned : prev.survivalScore,
        streak: newStreak,
        isGameActive: prev.gameMode === 'survival',
        gamePhase: prev.gameMode === 'survival' ? 'playing' : 'result'
      }));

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
        // Auto-reveal next team in classic/retro mode
        if (gameState.revealedTeams < (gameState.currentPlayer?.career.length || 0)) {
          setGameState(prev => ({
            ...prev,
            revealedTeams: prev.revealedTeams + 1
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
    buyExtraLife
  };
};