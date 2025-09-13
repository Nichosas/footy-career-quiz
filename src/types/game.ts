export interface Player {
  id: string;
  name: string;
  nationality: string;
  position: string;
  birthYear: number;
  career: Team[];
  difficulty: 'easy' | 'medium' | 'hard';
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
  gamePhase: 'menu' | 'playing' | 'result' | 'leaderboard' | 'shop' | 'rules';
}

export interface GameResult {
  correct: boolean;
  pointsEarned: number;
  creditsEarned: number;
  timeBonus: number;
}

export interface LeaderboardEntry {
  name: string;
  score: number;
  level: number;
  date: string;
}

export interface Hint {
  type: 'nationality' | 'position' | 'birthYear' | 'nextTeam';
  cost: number;
  description: string;
}