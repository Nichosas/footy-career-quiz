import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Player } from '../types/game';
import { Eye, Lightbulb, SkipForward, Coins, Target, Trophy, Timer, Heart, Zap } from 'lucide-react';
import { toast } from '@/hooks/use-toast';
import { AdBanner } from './AdBanner';

interface GamePageProps {
  player: Player;
  revealedTeams: number;
  credits: number;
  level: number;
  score: number;
  gameMode: 'classic' | 'retro' | 'survival';
  lives?: number;
  streak?: number;
  timeLeft?: number;
  survivalScore?: number;
  energy?: number;
  attemptsLeft?: number;
  onRevealNext: () => void;
  onSubmitAnswer: (answer: string) => Promise<{ correct: boolean; pointsEarned: number; creditsEarned: number; curiosity?: string; streak?: number }>;
  onUseHint: (cost: number) => void;
  onSkipLevel: () => void;
  onBackToMenu: () => void;
  onBuyExtraLife?: () => void;
  onWatchAd?: (rewardType: 'spin' | 'energy' | 'level_progress', amount: number) => void;
}

export const GamePage = ({ 
  player, 
  revealedTeams, 
  credits, 
  level,
  score,
  gameMode,
  lives = 1,
  streak = 0,
  timeLeft = 20,
  survivalScore = 0,
  energy = 25,
  attemptsLeft = 5,
  onRevealNext, 
  onSubmitAnswer, 
  onUseHint, 
  onSkipLevel,
  onBackToMenu,
  onBuyExtraLife,
  onWatchAd
}: GamePageProps) => {
  const [answer, setAnswer] = useState('');
  const [showHints, setShowHints] = useState<{ [key: string]: boolean }>({});
  const [showAdBanner, setShowAdBanner] = useState(false);

  // Show ad banner every 3-4 levels
  useEffect(() => {
    if (level > 0 && (level % 3 === 0 || level % 4 === 0)) {
      setShowAdBanner(true);
    }
  }, [level]);

  const handleSubmit = async () => {
    if (!answer.trim()) {
      toast({
        title: "Inserisci una risposta",
        description: "Scrivi il nome del calciatore per continuare",
        variant: "destructive"
      });
      return;
    }

    const result = await onSubmitAnswer(answer);
    if (result.correct) {
      if (result.curiosity) {
        toast({
          title: "Risposta corretta! 🎉",
          description: `Curiosità: ${result.curiosity}`,
          duration: 3000
        });
      }
      if (gameMode === 'survival' && result.streak && result.streak % 5 === 0) {
        toast({
          title: "COMBO BONUS! 🔥",
          description: `${result.streak} risposte consecutive! +5 punti bonus`,
          duration: 2000
        });
      }
    } else {
      const description = gameMode === 'survival' 
        ? "Game Over! Hai perso la tua unica vita"
        : "Riprova o usa un indizio per aiutarti";
      
      toast({
        title: "Risposta sbagliata",
        description,
        variant: "destructive"
      });
      setAnswer('');
    }
  };

  const handleHint = (type: string, cost: number, content: string) => {
    if (credits < cost) {
      toast({
        title: "Crediti insufficienti",
        description: `Servono ${cost} crediti per questo indizio`,
        variant: "destructive"
      });
      return;
    }

    onUseHint(cost);
    setShowHints(prev => ({ ...prev, [type]: true }));
    toast({
      title: "Indizio sbloccato!",
      description: content,
    });
  };

  const handleRevealNext = () => {
    if (credits < 5) {
      toast({
        title: "Crediti insufficienti",
        description: "Servono 5 crediti per rivelare la prossima squadra",
        variant: "destructive"
      });
      return;
    }
    onRevealNext();
  };

  const canRevealMore = revealedTeams < player.career.length;
  
  const getModeDisplay = () => {
    switch (gameMode) {
      case 'classic': return 'Classica';
      case 'retro': return 'Retro';
      case 'survival': return 'Sopravvivenza';
      default: return 'Classica';
    }
  };

  const getTimerColor = () => {
    if (timeLeft > 10) return 'text-pitch-green';
    if (timeLeft > 5) return 'text-football-gold';
    return 'text-destructive';
  };

  const getTimerBorderClass = () => {
    if (timeLeft <= 3) return 'border-destructive border-2 animate-pulse';
    return '';
  };

  return (
    <div className="min-h-screen field-pattern p-4">
      <div className="max-w-2xl mx-auto space-y-6">
        {/* Header */}
        <div className="flex justify-between items-center">
          <div className="space-y-1">
            <h1 className="text-2xl font-bold text-pitch-green">
              {gameMode === 'survival' ? 'Sopravvivenza' : `Livello ${level}`}
            </h1>
            <Badge className="bg-pitch-green text-white">
              {getModeDisplay()}
            </Badge>
          </div>
          <div className="flex gap-4 text-sm">
            {gameMode === 'survival' ? (
              <>
                <div className="flex items-center gap-1 text-destructive">
                  <Heart size={16} />
                  {lives}
                </div>
                <div className="flex items-center gap-1 text-football-gold">
                  <Zap size={16} />
                  Streak: {streak}
                </div>
                <div className={`flex items-center gap-1 ${getTimerColor()}`}>
                  <Timer size={16} />
                  {timeLeft}s
                </div>
                <div className="flex items-center gap-1 text-pitch-green">
                  <Trophy size={16} />
                  {survivalScore}
                </div>
              </>
            ) : (
              <>
                <div className="flex items-center gap-1 text-football-gold">
                  <Trophy size={16} />
                  {score}
                </div>
              </>
            )}
            <div className="flex items-center gap-1 text-football-gold">
              <Coins size={16} />
              {credits}
            </div>
            <div className={`flex items-center gap-1 ${energy > 5 ? 'text-pitch-green' : energy > 0 ? 'text-football-gold' : 'text-destructive'}`}>
              ⚡ {energy}
            </div>
          </div>
        </div>

        {/* Career Teams */}
        <Card className="team-card p-6">
          <h2 className="text-xl font-bold mb-4 text-center">Carriera del Calciatore</h2>
          <div className="space-y-3">
            {player.career.slice(0, revealedTeams).map((team, index) => (
              <div 
                key={index} 
                className="slide-up bg-gradient-to-r from-pitch-green/20 to-accent/20 
                          border border-pitch-green/30 rounded-lg p-4 
                          flex justify-between items-center"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="font-semibold text-lg">{team.name}</div>
                <Badge variant="outline" className="border-field-lines text-field-lines">
                  {team.years}
                </Badge>
              </div>
            ))}
          </div>
          
          {gameMode !== 'survival' && (
            <div className="mt-4 p-3 bg-accent/20 rounded-lg text-center">
              <p className="text-sm text-muted-foreground">
                💡 Hai {attemptsLeft} tentativi rimasti. Se finiscono, perdi una vita!
              </p>
            </div>
          )}
        </Card>

        {/* Hints Section */}
        <Card className="team-card p-6">
          <h3 className="text-lg font-bold mb-4">Indizi disponibili</h3>
          <div className="grid grid-cols-2 gap-3">
            <Button
              variant="outline"
              size="sm"
              className="border-football-gold text-football-gold hover:bg-football-gold hover:text-primary-foreground"
              onClick={() => handleHint('nationality', 10, `Nazionalità: ${player.nationality}`)}
              disabled={credits < 10 || showHints.nationality}
            >
              <Lightbulb className="mr-2" size={14} />
              {showHints.nationality ? player.nationality : 'Nazionalità (10)'}
            </Button>
            
            <Button
              variant="outline"
              size="sm"
              className="border-football-gold text-football-gold hover:bg-football-gold hover:text-primary-foreground"
              onClick={() => handleHint('position', 15, `Ruolo: ${player.position}`)}
              disabled={credits < 15 || showHints.position}
            >
              <Target className="mr-2" size={14} />
              {showHints.position ? player.position : 'Ruolo (15)'}
            </Button>
            
            <Button
              variant="outline"
              size="sm"
              className="border-football-gold text-football-gold hover:bg-football-gold hover:text-primary-foreground"
              onClick={() => handleHint('birthYear', 20, `Anno di nascita: ${player.birthYear}`)}
              disabled={credits < 20 || showHints.birthYear}
            >
              <Lightbulb className="mr-2" size={14} />
              {showHints.birthYear ? `${player.birthYear}` : 'Anno nascita (20)'}
            </Button>
            
            {gameMode === 'survival' && onBuyExtraLife ? (
              <Button
                variant="outline"
                size="sm"
                className="border-destructive text-destructive hover:bg-destructive hover:text-destructive-foreground"
                onClick={onBuyExtraLife}
                disabled={credits < 50}
              >
                <Heart className="mr-2" size={14} />
                Vita Extra (50)
              </Button>
            ) : (
              <Button
                variant="outline"
                size="sm"
                className="border-destructive text-destructive hover:bg-destructive hover:text-destructive-foreground"
                onClick={onSkipLevel}
                disabled={credits < 50}
              >
                <SkipForward className="mr-2" size={14} />
                Salta (50)
              </Button>
            )}
          </div>
        </Card>

        {/* Answer Section */}
        <Card className={`team-card p-6 ${getTimerBorderClass()}`}>
          <h3 className="text-lg font-bold mb-4">Chi è questo calciatore?</h3>
          <div className="space-y-4">
            <Input
              placeholder="Inserisci il nome del calciatore..."
              value={answer}
              onChange={(e) => setAnswer(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSubmit()}
              className="bg-background/50 border-pitch-green/50 focus:border-pitch-green"
            />
            <div className="flex gap-3">
              <Button 
                className="game-button flex-1" 
                onClick={handleSubmit}
              >
                Conferma Risposta
              </Button>
              <Button 
                variant="outline" 
                onClick={onBackToMenu}
                className="border-muted-foreground text-muted-foreground hover:bg-muted hover:text-foreground"
              >
                Menu
              </Button>
            </div>
          </div>
        </Card>

        {/* Progress indicator */}
        <div className="text-center text-sm text-muted-foreground">
          {gameMode === 'survival' ? (
            <div className="space-y-1">
              <div>Sopravvivenza • Streak: {streak} • Punteggio: {survivalScore}</div>
              <div className={getTimerColor()}>
                ⏱️ Tempo rimasto: {timeLeft}s {timeLeft <= 3 && '🔥'}
              </div>
            </div>
          ) : (
            <div>Squadre rivelate: {revealedTeams} / {player.career.length}</div>
          )}
        </div>

        {/* Ad Banner */}
        <AdBanner
          level={level}
          autoShow={true}
          onAdCompleted={() => {
            onWatchAd?.('level_progress', 1);
            setShowAdBanner(false);
          }}
          onSkipAd={() => setShowAdBanner(false)}
        />
      </div>
    </div>
  );
};