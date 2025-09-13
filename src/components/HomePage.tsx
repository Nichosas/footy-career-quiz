import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Trophy, Coins, Play, BookOpen } from 'lucide-react';

interface HomePageProps {
  credits: number;
  currentLevel: number;
  score: number;
  onStartGame: () => void;
  onShowLeaderboard: () => void;
  onShowShop: () => void;
  onShowRules: () => void;
}

export const HomePage = ({ 
  credits, 
  currentLevel, 
  score, 
  onStartGame, 
  onShowLeaderboard, 
  onShowShop,
  onShowRules 
}: HomePageProps) => {
  return (
    <div className="min-h-screen field-pattern flex flex-col items-center justify-center p-4">
      <div className="max-w-md w-full space-y-6 fade-in">
        {/* Game Title */}
        <div className="text-center space-y-4">
          <h1 className="text-4xl font-bold bg-gradient-to-r from-pitch-green to-football-gold bg-clip-text text-transparent">
            FootballCareer
          </h1>
          <p className="text-xl text-muted-foreground">
            Indovina il Calciatore
          </p>
          <div className="text-sm text-field-lines">
            Dalla sua carriera nelle squadre
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-3 gap-3">
          <Card className="team-card text-center p-3">
            <div className="text-2xl font-bold text-pitch-green">{currentLevel}</div>
            <div className="text-xs text-muted-foreground">Livello</div>
          </Card>
          <Card className="team-card text-center p-3">
            <div className="text-2xl font-bold text-football-gold">{score}</div>
            <div className="text-xs text-muted-foreground">Punti</div>
          </Card>
          <Card className="team-card text-center p-3 cursor-pointer hover:scale-110 transition-transform" onClick={onShowShop}>
            <div className="text-2xl font-bold text-football-gold flex items-center justify-center gap-1">
              <Coins size={20} />
              {credits}
            </div>
            <div className="text-xs text-muted-foreground">Crediti</div>
          </Card>
        </div>

        {/* Main Actions */}
        <div className="space-y-3">
          <Button 
            className="game-button w-full text-lg py-6" 
            onClick={onStartGame}
          >
            <Play className="mr-2" size={24} />
            Gioca
          </Button>
          
          <div className="grid grid-cols-2 gap-3">
            <Button 
              variant="outline" 
              className="border-pitch-green text-pitch-green hover:bg-pitch-green hover:text-primary-foreground"
              onClick={onShowLeaderboard}
            >
              <Trophy className="mr-2" size={20} />
              Classifica
            </Button>
            
            <Button 
              variant="outline"
              className="border-football-gold text-football-gold hover:bg-football-gold hover:text-primary-foreground"
              onClick={onShowShop}
            >
              <Coins className="mr-2" size={20} />
              Negozio
            </Button>
          </div>
        </div>

        {/* Rules Button */}
        <Button 
          variant="ghost" 
          size="sm"
          className="w-full text-muted-foreground hover:text-foreground"
          onClick={onShowRules}
        >
          <BookOpen className="mr-2" size={16} />
          Come si gioca
        </Button>

        {/* Difficulty Indicator */}
        <div className="text-center text-sm text-muted-foreground">
          <div className="mb-2">Difficoltà attuale:</div>
          <div className="flex justify-center gap-2">
            {['Facile', 'Medio', 'Difficile'].map((level, index) => (
              <div 
                key={level}
                className={`px-3 py-1 rounded-full text-xs ${
                  currentLevel <= 3 && index === 0 ? 'bg-pitch-green text-primary-foreground' :
                  currentLevel > 3 && currentLevel <= 7 && index === 1 ? 'bg-football-gold text-primary-foreground' :
                  currentLevel > 7 && index === 2 ? 'bg-destructive text-destructive-foreground' :
                  'bg-muted text-muted-foreground'
                }`}
              >
                {level}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};