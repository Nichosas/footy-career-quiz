export interface Player {
  id: string;
  name: string;
  nationality: string;
  position: string;
  birthYear: number;
  career: Team[];
  difficulty: 'easy' | 'medium' | 'hard';
  curiosity?: string;
  isRetro?: boolean;
}

export interface Team {
  name: string;
  years: string;
  logo?: string;
}

export interface ModeProgress {
  level: number;
  score: number;
  totalScore: number;
  gamesPlayed: number;
  bestStreak: number;
}

export interface EnergyState {
  current: number;
  max: number;
  lastRechargeTime: number;
  rechargeRate: number; // minutes per energy unit
}

export interface DailySpinState {
  lastSpinDate: string;
  consecutiveDays: number;
  spinsAvailable: number;
  hasSpunToday: boolean;
}

export interface SpinReward {
  type: 'credits' | 'energy' | 'hint' | 'skip' | 'life' | 'bonus';
  amount: number;
  description: string;
}

export interface GameState {
  currentLevel: number;
  currentPlayer: Player | null;
  revealedTeams: number;
  credits: number;
  score: number;
  hintsUsed: number;
  isGameActive: boolean;
  gamePhase: 'menu' | 'playing' | 'result' | 'leaderboard' | 'shop' | 'rules' | 'mode-selection' | 'energy-shop' | 'daily-spin';
  gameMode: 'classic' | 'retro' | 'survival';
  lives: number;
  streak: number;
  timeLeft: number;
  survivalScore: number;
  timeExpired?: boolean;
  attemptsLeft: number; // New: track attempts for each level
  
  // Mode-specific progress
  modeProgress: {
    classic: ModeProgress;
    retro: ModeProgress;
    survival: ModeProgress;
  };
  
  // Energy system
  energy: EnergyState;
  
  // Daily spin system
  dailySpin: DailySpinState;
}

export interface GameResult {
  correct: boolean;
  pointsEarned: number;
  creditsEarned: number;
  timeBonus: number;
  curiosity?: string;
  streak?: number;
}

export interface LeaderboardEntry {
  name: string;
  score: number;
  level: number;
  date: string;
}

export interface Hint {
  type: 'nationality' | 'position' | 'birthYear' | 'nextTeam' | 'extraLife';
  cost: number;
  description: string;
}

export interface GameMode {
  id: 'classic' | 'retro' | 'survival';
  name: string;
  description: string;
  icon: string;
}