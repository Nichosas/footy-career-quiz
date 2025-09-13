import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { ArrowLeft, Trophy, Clock, Heart } from 'lucide-react';
import { GameMode } from '../types/game';

interface ModeSelectionPageProps {
  onSelectMode: (mode: 'classic' | 'retro' | 'survival') => void;
  onBackToMenu: () => void;
}

export const ModeSelectionPage = ({ onSelectMode, onBackToMenu }: ModeSelectionPageProps) => {
  const gameModes: GameMode[] = [
    {
      id: 'classic',
      name: 'Classica',
      description: 'Modalità tradizionale con giocatori attuali. Livelli progressivi con difficoltà crescente.',
      icon: '⚽'
    },
    {
      id: 'retro',
      name: 'Retro',
      description: 'Giocatori leggendari che hanno chiuso la carriera entro il 2015. Scopri curiosità storiche!',
      icon: '🏆'
    },
    {
      id: 'survival',
      name: 'Sopravvivenza',
      description: 'Una sola vita, timer di 20 secondi. Quanti giocatori riesci a indovinare consecutivamente?',
      icon: '⚡'
    }
  ];

  const getModeIcon = (modeId: string) => {
    switch (modeId) {
      case 'classic':
        return <Trophy className="w-8 h-8 text-pitch-green" />;
      case 'retro':
        return <Clock className="w-8 h-8 text-football-gold" />;
      case 'survival':
        return <Heart className="w-8 h-8 text-destructive" />;
      default:
        return <Trophy className="w-8 h-8" />;
    }
  };

  const getModeColor = (modeId: string) => {
    switch (modeId) {
      case 'classic':
        return 'border-pitch-green hover:bg-pitch-green';
      case 'retro':
        return 'border-football-gold hover:bg-football-gold';
      case 'survival':
        return 'border-destructive hover:bg-destructive';
      default:
        return 'border-pitch-green hover:bg-pitch-green';
    }
  };

  return (
    <div className="min-h-screen field-pattern flex flex-col items-center justify-center p-4">
      <div className="max-w-md w-full space-y-6 fade-in">
        <div className="flex items-center gap-4 mb-6">
          <Button
            variant="ghost"
            size="sm"
            onClick={onBackToMenu}
            className="text-muted-foreground hover:text-foreground"
          >
            <ArrowLeft className="w-4 h-4" />
          </Button>
          <h1 className="text-2xl font-bold text-center flex-1">
            Scegli Modalità
          </h1>
        </div>

        <div className="space-y-4">
          {gameModes.map((mode) => (
            <Card 
              key={mode.id} 
              className="team-card p-6 cursor-pointer hover:scale-105 transition-all duration-200"
              onClick={() => onSelectMode(mode.id)}
            >
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0">
                  {getModeIcon(mode.id)}
                </div>
                <div className="flex-1">
                  <h3 className="text-lg font-semibold mb-2">{mode.name}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {mode.description}
                  </p>
                </div>
              </div>
              
              <Button 
                className={`w-full mt-4 transition-colors ${getModeColor(mode.id)} hover:text-primary-foreground`}
                variant="outline"
              >
                Gioca {mode.name}
              </Button>
            </Card>
          ))}
        </div>

        {/* Survival Mode Details */}
        <Card className="team-card p-4 bg-muted/50">
          <h4 className="font-semibold text-sm mb-2 text-destructive">
            📋 Regole Sopravvivenza
          </h4>
          <div className="text-xs text-muted-foreground space-y-1">
            <div>• 1 vita sola, timer 20 secondi</div>
            <div>• Punti: 10→7→5→3 (per squadra mostrata)</div>
            <div>• Bonus combo: +5 ogni 5 risposte corrette</div>
            <div>• Indizi e vita extra con crediti</div>
          </div>
        </Card>
      </div>
    </div>
  );
};