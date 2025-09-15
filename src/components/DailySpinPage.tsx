import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { SpinReward, DailySpinState } from '../types/game';
import { ArrowLeft, Gift, Coins, Zap, Heart, Eye, SkipForward } from 'lucide-react';
import { toast } from '@/hooks/use-toast';

interface DailySpinPageProps {
  dailySpin: DailySpinState;
  onSpin: () => SpinReward;
  onBack: () => void;
}

export const DailySpinPage = ({ dailySpin, onSpin, onBack }: DailySpinPageProps) => {
  const [spinning, setSpinning] = useState(false);
  const [lastReward, setLastReward] = useState<SpinReward | null>(null);

  const handleSpin = () => {
    if (dailySpin.hasSpunToday || dailySpin.spinsAvailable <= 0) {
      toast({
        title: "Nessun spin disponibile",
        description: "Torna domani per un nuovo spin!",
        variant: "destructive"
      });
      return;
    }

    setSpinning(true);
    
    setTimeout(() => {
      const reward = onSpin();
      setLastReward(reward);
      setSpinning(false);
      
      toast({
        title: "Premio vinto! 🎉",
        description: reward.description,
        duration: 3000
      });
    }, 2000);
  };

  const getRewardIcon = (type: string) => {
    switch (type) {
      case 'credits': return <Coins className="text-football-gold" />;
      case 'energy': return <Zap className="text-pitch-green" />;
      case 'hint': return <Eye className="text-blue-500" />;
      case 'skip': return <SkipForward className="text-purple-500" />;
      case 'life': return <Heart className="text-destructive" />;
      default: return <Gift />;
    }
  };

  const getConsecutiveDayBonus = () => {
    if (dailySpin.consecutiveDays >= 7) return "🎰 JACKPOT - 3 Spin";
    if (dailySpin.consecutiveDays >= 4) return "💎 PREMIUM - 2 Spin";
    if (dailySpin.consecutiveDays >= 2) return "🔥 STREAK";
    return "⭐ BENVENUTO";
  };

  return (
    <div className="min-h-screen field-pattern p-4">
      <div className="max-w-md mx-auto space-y-6">
        {/* Header */}
        <div className="flex items-center gap-4">
          <Button variant="ghost" size="sm" onClick={onBack}>
            <ArrowLeft size={20} />
          </Button>
          <h1 className="text-2xl font-bold text-pitch-green">Ruota della Fortuna</h1>
        </div>

        {/* Consecutive Days Info */}
        <Card className="team-card p-4 text-center">
          <div className="space-y-2">
            <Badge className="bg-football-gold text-white px-3 py-1">
              {getConsecutiveDayBonus()}
            </Badge>
            <div className="text-lg font-bold">
              Giorno {dailySpin.consecutiveDays} consecutivo
            </div>
            <div className="text-sm text-muted-foreground">
              {dailySpin.spinsAvailable > 0 
                ? `${dailySpin.spinsAvailable} spin disponibili` 
                : "Nessun spin rimasto"
              }
            </div>
          </div>
        </Card>

        {/* Spin Wheel */}
        <Card className="team-card p-8">
          <div className="flex flex-col items-center space-y-6">
            <div 
              className={`
                w-48 h-48 rounded-full border-8 border-pitch-green
                bg-gradient-to-br from-football-gold via-pitch-green to-destructive
                flex items-center justify-center relative overflow-hidden
                ${spinning ? 'animate-spin' : ''}
              `}
              style={{ 
                animationDuration: spinning ? '2s' : '0s',
                animationTimingFunction: 'cubic-bezier(0.4, 0, 0.2, 1)'
              }}
            >
              {/* Wheel segments */}
              <div className="absolute inset-4 rounded-full bg-background/90 flex items-center justify-center">
                {spinning ? (
                  <div className="text-4xl animate-pulse">🎰</div>
                ) : (
                  <div className="text-6xl">🎁</div>
                )}
              </div>
              
              {/* Pointer */}
              <div className="absolute -top-2 left-1/2 transform -translate-x-1/2 w-0 h-0 border-l-4 border-r-4 border-b-8 border-transparent border-b-destructive"></div>
            </div>

            {/* Last Reward Display */}
            {lastReward && (
              <Card className="p-4 bg-gradient-to-r from-football-gold/20 to-pitch-green/20 border-football-gold">
                <div className="flex items-center gap-3">
                  {getRewardIcon(lastReward.type)}
                  <div>
                    <div className="font-bold text-football-gold">Ultimo Premio:</div>
                    <div className="text-sm">{lastReward.description}</div>
                  </div>
                </div>
              </Card>
            )}

            {/* Spin Button */}
            <Button
              className="game-button px-8 py-4 text-lg"
              onClick={handleSpin}
              disabled={spinning || dailySpin.hasSpunToday || dailySpin.spinsAvailable <= 0}
            >
              {spinning ? (
                <>🎰 Girando...</>
              ) : dailySpin.hasSpunToday ? (
                "Completato per oggi"
              ) : dailySpin.spinsAvailable <= 0 ? (
                "Nessun spin rimasto"
              ) : (
                `🎲 GIRA LA RUOTA (${dailySpin.spinsAvailable})`
              )}
            </Button>
          </div>
        </Card>

        {/* Possible Rewards */}
        <Card className="team-card p-4">
          <h3 className="font-bold mb-3 text-center">Premi Disponibili</h3>
          <div className="grid grid-cols-2 gap-2 text-xs">
            <div className="flex items-center gap-2">
              <Coins className="text-football-gold" size={16} />
              <span>50-200 Crediti</span>
            </div>
            <div className="flex items-center gap-2">
              <Zap className="text-pitch-green" size={16} />
              <span>5 Energia</span>
            </div>
            <div className="flex items-center gap-2">
              <Eye className="text-blue-500" size={16} />
              <span>Indizio Gratis</span>
            </div>
            <div className="flex items-center gap-2">
              <SkipForward className="text-purple-500" size={16} />
              <span>Salta Livello</span>
            </div>
            {dailySpin.consecutiveDays >= 7 && (
              <div className="flex items-center gap-2 col-span-2">
                <Heart className="text-destructive" size={16} />
                <span>Vita Extra (solo Jackpot)</span>
              </div>
            )}
          </div>
        </Card>

        {/* Daily Rules */}
        <Card className="team-card p-4 bg-muted/50">
          <h4 className="font-bold mb-2 text-sm">📋 Come Funziona</h4>
          <ul className="text-xs space-y-1 text-muted-foreground">
            <li>• Entra ogni giorno per mantenere la streak</li>
            <li>• Più giorni consecutivi = più spin e premi migliori</li>
            <li>• Giorno 4+: 2 spin disponibili</li>
            <li>• Giorno 7+: 3 spin + premi JACKPOT</li>
            <li>• Se salti un giorno, la streak si resetta</li>
          </ul>
        </Card>
      </div>
    </div>
  );
};