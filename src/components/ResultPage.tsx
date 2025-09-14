import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Trophy, Coins, Star, ArrowRight, Home, Clock } from 'lucide-react';
import { GameResult, Player, GameState } from '../types/game';

interface ResultPageProps {
  result: GameResult | null;
  currentPlayer: Player | null;
  level: number;
  score: number;
  gameState: GameState;
  onNextLevel: () => void;
  onBackToMenu: () => void;
  onRestart: () => void;
}

export const ResultPage = ({ 
  result, 
  currentPlayer, 
  level, 
  score, 
  gameState,
  onNextLevel, 
  onBackToMenu, 
  onRestart 
}: ResultPageProps) => {
  const isCorrect = result?.correct || false;
  const timeExpired = gameState.timeExpired || false;
  return (
    <div className="min-h-screen field-pattern flex items-center justify-center p-4">
      <Card className="team-card max-w-md w-full p-8 text-center space-y-6">
        {/* Result Icon */}
        <div className="fade-in">
          {timeExpired ? (
            <div className="w-20 h-20 mx-auto bg-gradient-to-br from-destructive to-red-600 rounded-full 
                          flex items-center justify-center mb-4">
              <Clock className="text-destructive-foreground" size={40} />
            </div>
          ) : isCorrect ? (
            <div className="w-20 h-20 mx-auto bg-gradient-to-br from-pitch-green to-accent rounded-full 
                          flex items-center justify-center mb-4 shadow-game">
              <Trophy className="text-primary-foreground" size={40} />
            </div>
          ) : (
            <div className="w-20 h-20 mx-auto bg-gradient-to-br from-destructive to-red-600 rounded-full 
                          flex items-center justify-center mb-4">
              <Star className="text-destructive-foreground" size={40} />
            </div>
          )}
        </div>

        {/* Result Text */}
        <div className="space-y-2 slide-up">
          <h1 className="text-3xl font-bold">
            {timeExpired ? 'Tempo Esaurito!' : isCorrect ? 'Corretto!' : 'Riprova!'}
          </h1>
          <p className="text-xl text-muted-foreground">
            Era: <span className="text-pitch-green font-semibold">{currentPlayer?.name}</span>
          </p>
          {/* Show curiosity for retro mode */}
          {isCorrect && gameState.gameMode === 'retro' && result?.curiosity && (
            <div className="bg-gradient-to-r from-muted/50 to-accent/20 border border-border/50 rounded-lg p-4 mt-4">
              <h3 className="font-semibold text-football-gold mb-2">💡 Curiosità:</h3>
              <p className="text-sm text-muted-foreground">{result.curiosity}</p>
            </div>
          )}
        </div>

        {/* Score Details */}
        {isCorrect && (
          <div className="space-y-4 slide-up" style={{ animationDelay: '0.2s' }}>
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-gradient-to-br from-pitch-green/20 to-accent/20 
                            border border-pitch-green/30 rounded-lg p-4">
                <div className="text-2xl font-bold text-pitch-green">{result?.pointsEarned || 0}</div>
                <div className="text-sm text-muted-foreground">Punti guadagnati</div>
              </div>
              <div className="bg-gradient-to-br from-football-gold/20 to-yellow-500/20 
                            border border-football-gold/30 rounded-lg p-4">
                <div className="text-2xl font-bold text-football-gold flex items-center justify-center gap-1">
                  <Coins size={20} />
                  {result?.creditsEarned || 0}
                </div>
                <div className="text-sm text-muted-foreground">Crediti guadagnati</div>
              </div>
            </div>

            {/* Total Stats */}
            <div className="bg-gradient-to-r from-muted/50 to-accent/20 border border-border/50 rounded-lg p-4">
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <div className="text-lg font-bold text-foreground">{score}</div>
                  <div className="text-muted-foreground">Punti totali</div>
                </div>
                <div>
                  <div className="text-lg font-bold text-football-gold flex items-center justify-center gap-1">
                    <Coins size={16} />
                    {gameState.credits}
                  </div>
                  <div className="text-muted-foreground">Crediti totali</div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Level Progress */}
        <div className="slide-up" style={{ animationDelay: '0.3s' }}>
          <div className="mb-2 text-sm text-muted-foreground">
            {gameState.gameMode === 'survival' ? 'Modalità Sopravvivenza' : isCorrect ? 'Prossimo livello' : 'Livello attuale'}
          </div>
          <Badge className="bg-gradient-to-r from-primary to-accent text-primary-foreground text-lg px-4 py-2">
            {gameState.gameMode === 'survival' ? `Punteggio: ${gameState.survivalScore}` : `Livello ${level}`}
          </Badge>
        </div>

        {/* Action Buttons */}
        <div className="space-y-3 slide-up" style={{ animationDelay: '0.4s' }}>
          {gameState.gameMode === 'survival' ? (
            <Button 
              className="game-button w-full text-lg py-6" 
              onClick={onRestart}
            >
              <Star className="mr-2" size={24} />
              Riprova Sopravvivenza
            </Button>
          ) : isCorrect ? (
            <Button 
              className="game-button w-full text-lg py-6" 
              onClick={onNextLevel}
            >
              <ArrowRight className="mr-2" size={24} />
              Prossimo Livello
            </Button>
          ) : (
            <Button 
              className="game-button w-full text-lg py-6" 
              onClick={onRestart}
            >
              <Star className="mr-2" size={24} />
              Riprova
            </Button>
          )}
          
          <Button 
            variant="outline" 
            className="w-full border-muted-foreground text-muted-foreground hover:bg-muted hover:text-foreground"
            onClick={onBackToMenu}
          >
            <Home className="mr-2" size={20} />
            Torna al Menu
          </Button>
        </div>

        {/* Motivational Message */}
        <div className="text-sm text-muted-foreground fade-in" style={{ animationDelay: '0.5s' }}>
          {isCorrect ? 
            "Ottimo lavoro! Continua così per diventare un esperto!" :
            "Non mollare! Ogni errore ti rende più forte!"
          }
        </div>
      </Card>
    </div>
  );
};