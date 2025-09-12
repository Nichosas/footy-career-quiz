import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Player } from '../types/game';
import { Eye, Lightbulb, SkipForward, Coins, Target, Trophy } from 'lucide-react';
import { toast } from '@/hooks/use-toast';

interface GamePageProps {
  player: Player;
  revealedTeams: number;
  credits: number;
  level: number;
  score: number;
  onRevealNext: () => void;
  onSubmitAnswer: (answer: string) => { correct: boolean; pointsEarned: number; creditsEarned: number };
  onUseHint: (cost: number) => void;
  onSkipLevel: () => void;
  onBackToMenu: () => void;
}

export const GamePage = ({ 
  player, 
  revealedTeams, 
  credits, 
  level,
  score,
  onRevealNext, 
  onSubmitAnswer, 
  onUseHint, 
  onSkipLevel,
  onBackToMenu 
}: GamePageProps) => {
  const [answer, setAnswer] = useState('');
  const [showHints, setShowHints] = useState<{ [key: string]: boolean }>({});

  const handleSubmit = () => {
    if (!answer.trim()) {
      toast({
        title: "Inserisci una risposta",
        description: "Scrivi il nome del calciatore per continuare",
        variant: "destructive"
      });
      return;
    }

    const result = onSubmitAnswer(answer);
    if (!result.correct) {
      toast({
        title: "Risposta sbagliata",
        description: "Riprova o usa un indizio per aiutarti",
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
  const difficulty = level <= 3 ? 'Facile' : level <= 7 ? 'Medio' : 'Difficile';
  const difficultyColor = level <= 3 ? 'bg-pitch-green' : level <= 7 ? 'bg-football-gold' : 'bg-destructive';

  return (
    <div className="min-h-screen field-pattern p-4">
      <div className="max-w-2xl mx-auto space-y-6">
        {/* Header */}
        <div className="flex justify-between items-center">
          <div className="space-y-1">
            <h1 className="text-2xl font-bold text-pitch-green">Livello {level}</h1>
            <Badge className={`${difficultyColor} text-white`}>
              {difficulty}
            </Badge>
          </div>
          <div className="flex gap-4 text-sm">
            <div className="flex items-center gap-1 text-football-gold">
              <Trophy size={16} />
              {score}
            </div>
            <div className="flex items-center gap-1 text-football-gold">
              <Coins size={16} />
              {credits}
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
          
          {canRevealMore && (
            <Button 
              variant="outline" 
              className="w-full mt-4 border-pitch-green text-pitch-green hover:bg-pitch-green hover:text-primary-foreground"
              onClick={handleRevealNext}
              disabled={credits < 5}
            >
              <Eye className="mr-2" size={16} />
              Rivela prossima squadra (5 crediti)
            </Button>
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
          </div>
        </Card>

        {/* Answer Section */}
        <Card className="team-card p-6">
          <h3 className="text-lg font-bold mb-4">Chi è questo calciatore?</h3>
          <div className="space-y-4">
            <Input
              placeholder="Inserisci il nome del calciatore..."
              value={answer}
              onChange={(e) => setAnswer(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleSubmit()}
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
          Squadre rivelate: {revealedTeams} / {player.career.length}
        </div>
      </div>
    </div>
  );
};