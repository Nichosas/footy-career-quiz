import { useState, useEffect } from 'react';
import { GameState, Player, GameResult } from '../types/game';
import { getRandomPlayer } from '../data/players';

const initialGameState: GameState = {
  currentLevel: 1,
  currentPlayer: null,
  revealedTeams: 0,
  credits: 100,
  score: 0,
  hintsUsed: 0,
  isGameActive: false,
  gamePhase: 'menu'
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

  const startNewGame = () => {
    const difficulty = gameState.currentLevel <= 3 ? 'easy' : 
                     gameState.currentLevel <= 7 ? 'medium' : 'hard';
    
    const newPlayer = getRandomPlayer(difficulty);
    
    setGameState(prev => ({
      ...prev,
      currentPlayer: newPlayer,
      revealedTeams: 1,
      hintsUsed: 0,
      isGameActive: true,
      gamePhase: 'playing'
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
    const isCorrect = gameState.currentPlayer?.name.toLowerCase() === answer.toLowerCase().trim() || false;
    
    if (isCorrect) {
      const basePoints = 100;
      const teamBonus = Math.max(0, (gameState.currentPlayer?.career.length || 0) - gameState.revealedTeams) * 10;
      const hintPenalty = gameState.hintsUsed * 15;
      const pointsEarned = Math.max(10, basePoints + teamBonus - hintPenalty);
      const creditsEarned = Math.floor(pointsEarned / 2);

      setGameState(prev => ({
        ...prev,
        score: prev.score + pointsEarned,
        credits: prev.credits + creditsEarned,
        currentLevel: prev.currentLevel + 1,
        isGameActive: false,
        gamePhase: 'result'
      }));

      return {
        correct: true,
        pointsEarned,
        creditsEarned,
        timeBonus: teamBonus
      };
    } else {
      // Auto-reveal next team after wrong answer if available
      if (gameState.revealedTeams < (gameState.currentPlayer?.career.length || 0)) {
        setGameState(prev => ({
          ...prev,
          revealedTeams: prev.revealedTeams + 1
        }));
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

  return {
    gameState,
    startNewGame,
    revealNextTeam,
    useHint,
    submitAnswer,
    skipLevel,
    resetGame,
    setGamePhase,
    purchaseCredits
  };
};