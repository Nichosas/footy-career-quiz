import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Trophy, Coins, Play, BookOpen, Gift } from 'lucide-react';
import UserProfile from './UserProfile';

interface HomePageProps {
  credits: number;
  currentLevel: number;
  score: number;
  energy: number;
  gameMode: 'classic' | 'retro' | 'survival';
  spinsAvailable: number;
  onStartGame: () => void;
  onShowModeSelection: () => void;
  onShowLeaderboard: () => void;
  onShowShop: () => void;
  onShowRules: () => void;
  onShowEnergyShop: () => void;
  onShowDailySpin: () => void;
}

export const HomePage = ({ 
  credits, 
  currentLevel, 
  score, 
  energy,
  gameMode,
  spinsAvailable,
  onStartGame, 
  onShowModeSelection,
  onShowLeaderboard, 
  onShowShop,
  onShowRules,
  onShowEnergyShop,
  onShowDailySpin
}: HomePageProps) => {
  
  const getModeDisplay = () => {
    switch (gameMode) {
      case 'classic': return 'Classica';
      case 'retro': return 'Retro';
      case 'survival': return 'Sopravvivenza';
      default: return 'Classica';
    }
  };

  const getModeColor = () => {
    switch (gameMode) {
      case 'classic': return 'text-pitch-green';
      case 'retro': return 'text-football-gold';
      case 'survival': return 'text-destructive';
      default: return 'text-pitch-green';
    }
  };
  return (
    <div className="min-h-screen field-pattern flex flex-col items-center justify-center p-4 relative">
      {/* Daily Spin Button - Fixed position */}
      <Button
        className="fixed top-4 right-4 z-10 w-16 h-16 rounded-full bg-gradient-to-br from-football-gold to-pitch-green hover:scale-110 transition-transform shadow-lg"
        onClick={onShowDailySpin}
      >
        <div className="flex flex-col items-center">
          <Gift size={20} className="text-white" />
          {spinsAvailable > 0 && (
            <div className="absolute -top-1 -right-1 w-5 h-5 bg-destructive rounded-full flex items-center justify-center text-xs text-white font-bold animate-pulse">
              {spinsAvailable}
            </div>
          )}
        </div>
      </Button>
      
      <div className="max-w-md w-full space-y-6 fade-in">
        <UserProfile credits={credits} energy={{ current: energy, max: 25 }} />
        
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
        <div className="grid grid-cols-4 gap-2">
          <Card className="team-card text-center p-2">
            <div className="text-lg font-bold text-pitch-green">{currentLevel}</div>
            <div className="text-xs text-muted-foreground">Livello</div>
          </Card>
          <Card className="team-card text-center p-2">
            <div className="text-lg font-bold text-football-gold">{score}</div>
            <div className="text-xs text-muted-foreground">Punti</div>
          </Card>
          <Card className="team-card text-center p-2 cursor-pointer hover:scale-110 transition-transform" onClick={onShowShop}>
            <div className="text-lg font-bold text-football-gold flex items-center justify-center gap-1">
              <Coins size={16} />
              {credits}
            </div>
            <div className="text-xs text-muted-foreground">Crediti</div>
          </Card>
          <Card className="team-card text-center p-2 cursor-pointer hover:scale-110 transition-transform" onClick={onShowEnergyShop}>
            <div className={`text-lg font-bold flex items-center justify-center gap-1 ${energy > 5 ? 'text-pitch-green' : energy > 0 ? 'text-football-gold' : 'text-destructive'}`}>
              ⚡ {energy}
            </div>
            <div className="text-xs text-muted-foreground">Energia</div>
          </Card>
        </div>

        {/* Current Mode Display */}
        <div className="text-center p-3 bg-muted/50 rounded-lg">
          <div className="text-sm text-muted-foreground mb-1">Modalità Attuale</div>
          <div className={`font-semibold ${getModeColor()}`}>
            {getModeDisplay()}
          </div>
        </div>

        {/* Main Actions */}
        <div className="space-y-3">
          <Button 
            className="game-button w-full text-lg py-6" 
            onClick={onStartGame}
          >
            <Play className="mr-2" size={24} />
            Gioca {getModeDisplay()}
          </Button>
          
          <div className="grid grid-cols-3 gap-2">
            <Button 
              variant="outline" 
              className="border-pitch-green text-pitch-green hover:bg-pitch-green hover:text-primary-foreground text-xs py-2"
              onClick={onShowModeSelection}
            >
              Modalità
            </Button>
            
            <Button 
              variant="outline" 
              className="border-pitch-green text-pitch-green hover:bg-pitch-green hover:text-primary-foreground text-xs py-2"
              onClick={onShowLeaderboard}
            >
              <Trophy className="mr-1" size={16} />
              Classifica
            </Button>
            
            <Button 
              variant="outline"
              className="border-football-gold text-football-gold hover:bg-football-gold hover:text-primary-foreground text-xs py-2"
              onClick={onShowShop}
            >
              <Coins className="mr-1" size={16} />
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

        
        {gameMode === 'survival' && (
          <div className="text-center text-sm text-destructive">
            <div className="mb-2">🔥 Modalità Sopravvivenza Attiva</div>
            <div className="text-xs text-muted-foreground">
              Una vita sola • Timer 20s • Combo bonus
            </div>
          </div>
        )}
      </div>
    </div>
  );
};