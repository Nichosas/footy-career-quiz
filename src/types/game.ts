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

export interface GameState {
  currentLevel: number;
  currentPlayer: Player | null;
  revealedTeams: number;
  credits: number;
  score: number;
  hintsUsed: number;
  isGameActive: boolean;
  gamePhase: 'menu' | 'playing' | 'result' | 'leaderboard' | 'shop' | 'rules' | 'mode-selection';
  gameMode: 'classic' | 'retro' | 'survival';
  lives: number;
  streak: number;
  timeLeft: number;
  survivalScore: number;
  timeExpired?: boolean;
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