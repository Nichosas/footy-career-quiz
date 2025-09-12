import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Trophy, Medal, Award, Home, Crown } from 'lucide-react';

interface LeaderboardPageProps {
  onBackToMenu: () => void;
}

export const LeaderboardPage = ({ onBackToMenu }: LeaderboardPageProps) => {
  // Mock leaderboard data - in a real app this would come from a database
  const leaderboard = [
    { name: 'Marco R.', score: 2450, level: 15, position: 1 },
    { name: 'Giulia M.', score: 2180, level: 12, position: 2 },
    { name: 'Alessandro P.', score: 1920, level: 11, position: 3 },
    { name: 'Francesca L.', score: 1750, level: 10, position: 4 },
    { name: 'Davide S.', score: 1680, level: 9, position: 5 },
    { name: 'Chiara B.', score: 1550, level: 8, position: 6 },
    { name: 'Lorenzo T.', score: 1420, level: 8, position: 7 },
    { name: 'Sofia G.', score: 1380, level: 7, position: 8 },
  ];

  const getPositionIcon = (position: number) => {
    switch (position) {
      case 1: return <Crown className="text-football-gold" size={24} />;
      case 2: return <Medal className="text-gray-400" size={20} />;
      case 3: return <Award className="text-orange-500" size={20} />;
      default: return <div className="w-6 h-6 rounded-full bg-muted flex items-center justify-center text-sm font-bold">{position}</div>;
    }
  };

  const getPositionStyle = (position: number) => {
    switch (position) {
      case 1: return 'bg-gradient-to-r from-football-gold/20 to-yellow-500/20 border-football-gold/50';
      case 2: return 'bg-gradient-to-r from-gray-400/20 to-gray-500/20 border-gray-400/50';
      case 3: return 'bg-gradient-to-r from-orange-500/20 to-orange-600/20 border-orange-500/50';
      default: return 'bg-gradient-to-r from-muted/50 to-accent/20 border-border/50';
    }
  };

  return (
    <div className="min-h-screen field-pattern p-4">
      <div className="max-w-2xl mx-auto space-y-6">
        {/* Header */}
        <div className="text-center space-y-4 fade-in">
          <div className="w-16 h-16 mx-auto bg-gradient-to-br from-pitch-green to-accent rounded-full 
                        flex items-center justify-center shadow-game">
            <Trophy className="text-primary-foreground" size={32} />
          </div>
          <h1 className="text-3xl font-bold bg-gradient-to-r from-pitch-green to-football-gold bg-clip-text text-transparent">
            Classifica
          </h1>
          <p className="text-muted-foreground">
            I migliori giocatori di FootballCareer
          </p>
        </div>

        {/* Leaderboard */}
        <div className="space-y-3">
          {leaderboard.map((player, index) => (
            <Card 
              key={player.name}
              className={`team-card p-4 ${getPositionStyle(player.position)} slide-up`}
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  {getPositionIcon(player.position)}
                  <div>
                    <div className="font-bold text-lg">{player.name}</div>
                    <div className="text-sm text-muted-foreground">
                      Livello {player.level}
                    </div>
                  </div>
                </div>
                
                <div className="text-right">
                  <div className="text-xl font-bold text-pitch-green">
                    {player.score.toLocaleString()}
                  </div>
                  <div className="text-xs text-muted-foreground">punti</div>
                </div>
              </div>
            </Card>
          ))}
        </div>

        {/* Your Stats */}
        <Card className="team-card p-6 border-pitch-green/50 slide-up" style={{ animationDelay: '0.8s' }}>
          <h3 className="text-lg font-bold mb-4 text-center">Le tue statistiche</h3>
          <div className="grid grid-cols-3 gap-4 text-center">
            <div>
              <div className="text-2xl font-bold text-pitch-green">-</div>
              <div className="text-xs text-muted-foreground">Posizione</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-football-gold">-</div>
              <div className="text-xs text-muted-foreground">Punti</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-foreground">-</div>
              <div className="text-xs text-muted-foreground">Livello</div>
            </div>
          </div>
          <p className="text-center text-sm text-muted-foreground mt-4">
            Gioca per entrare in classifica!
          </p>
        </Card>

        {/* Back Button */}
        <Button 
          variant="outline" 
          className="w-full border-muted-foreground text-muted-foreground hover:bg-muted hover:text-foreground"
          onClick={onBackToMenu}
        >
          <Home className="mr-2" size={20} />
          Torna al Menu
        </Button>
      </div>
    </div>
  );
};