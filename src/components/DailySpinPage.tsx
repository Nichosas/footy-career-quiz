import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { SpinReward, DailySpinState } from '../types/game';
import { ArrowLeft, Gift, Coins, Zap, Heart, Eye, SkipForward } from 'lucide-react';
import { toast } from '@/hooks/use-toast';

interface DailySpinPageProps {
  dailySpin: DailySpinState;
  onSpin: () => Promise<SpinReward>;
  onBackToMenu: () => void;
}

export const DailySpinPage = ({ dailySpin, onSpin, onBackToMenu }: DailySpinPageProps) => {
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
    
    setTimeout(async () => {
      const reward = await onSpin();
      setLastReward(reward);
      setSpinning(false);
      
      toast({
        title: "🎉 PREMIO VINTO!",
        description: reward.description,
        duration: 4000
      });
    }, 3000); // Increased duration to match wheel animation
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
          <Button variant="ghost" size="sm" onClick={onBackToMenu}>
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
            <div className="relative">
              {/* Wheel container */}
              <div 
                className={`
                  w-64 h-64 rounded-full relative overflow-hidden border-4 border-football-gold
                  ${spinning ? 'animate-spin' : ''}
                `}
                style={{ 
                  animationDuration: spinning ? '3s' : '0s',
                  animationTimingFunction: 'cubic-bezier(0.4, 0, 0.2, 1)',
                  animationIterationCount: spinning ? '3' : '1'
                }}
              >
                {/* Wheel segments */}
                <svg width="256" height="256" viewBox="0 0 256 256" className="absolute inset-0">
                  {/* Segment 1 - Credits 50 */}
                  <path
                    d="M128,128 L128,8 A120,120 0 0,1 219.4,68 Z"
                    fill="#FFD700"
                    stroke="#FFF"
                    strokeWidth="2"
                  />
                  <text x="170" y="50" textAnchor="middle" className="text-xs font-bold fill-black">
                    50 💰
                  </text>
                  
                  {/* Segment 2 - Energy */}
                  <path
                    d="M128,128 L219.4,68 A120,120 0 0,1 219.4,188 Z"
                    fill="#00FF7F"
                    stroke="#FFF"
                    strokeWidth="2"
                  />
                  <text x="200" y="128" textAnchor="middle" className="text-xs font-bold fill-black">
                    5 ⚡
                  </text>
                  
                  {/* Segment 3 - Credits 100 */}
                  <path
                    d="M128,128 L219.4,188 A120,120 0 0,1 128,248 Z"
                    fill="#FF6B6B"
                    stroke="#FFF"
                    strokeWidth="2"
                  />
                  <text x="170" y="205" textAnchor="middle" className="text-xs font-bold fill-white">
                    100 💰
                  </text>
                  
                  {/* Segment 4 - Hint */}
                  <path
                    d="M128,128 L128,248 A120,120 0 0,1 36.6,188 Z"
                    fill="#4ECDC4"
                    stroke="#FFF"
                    strokeWidth="2"
                  />
                  <text x="85" y="205" textAnchor="middle" className="text-xs font-bold fill-black">
                    💡 Indizio
                  </text>
                  
                  {/* Segment 5 - Skip */}
                  <path
                    d="M128,128 L36.6,188 A120,120 0 0,1 36.6,68 Z"
                    fill="#A8E6CF"
                    stroke="#FFF"
                    strokeWidth="2"
                  />
                  <text x="55" y="128" textAnchor="middle" className="text-xs font-bold fill-black">
                    ⏭️ Skip
                  </text>
                  
                  {/* Segment 6 - Credits 150 (bonus) */}
                  <path
                    d="M128,128 L36.6,68 A120,120 0 0,1 128,8 Z"
                    fill="#9B59B6"
                    stroke="#FFF"
                    strokeWidth="2"
                  />
                  <text x="85" y="50" textAnchor="middle" className="text-xs font-bold fill-white">
                    {dailySpin.consecutiveDays >= 4 ? '150 💰' : 'BONUS'}
                  </text>
                  
                  {/* Center circle */}
                  <circle
                    cx="128"
                    cy="128"
                    r="20"
                    fill="#1a1a1a"
                    stroke="#FFD700"
                    strokeWidth="3"
                  />
                  <text x="128" y="133" textAnchor="middle" className="text-xs font-bold fill-yellow-400">
                    🎯
                  </text>
                </svg>
                
                {/* Spinning indicator */}
                {spinning && (
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-16 h-16 rounded-full bg-black/50 flex items-center justify-center">
                      <div className="text-2xl animate-pulse">🎰</div>
                    </div>
                  </div>
                )}
              </div>
              
              {/* Pointer/Arrow */}
              <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 z-10">
                <div className="w-0 h-0 border-l-6 border-r-6 border-b-12 border-transparent border-b-red-600 drop-shadow-lg"></div>
                <div className="w-4 h-4 bg-red-600 rounded-full -mt-1 ml-0.5 border-2 border-white"></div>
              </div>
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
              className="game-button px-8 py-4 text-lg relative overflow-hidden"
              onClick={handleSpin}
              disabled={spinning || dailySpin.hasSpunToday || dailySpin.spinsAvailable <= 0}
            >
              <div className="flex items-center gap-2">
                {spinning ? (
                  <>
                    <div className="animate-spin">🎰</div>
                    <span>Girando...</span>
                  </>
                ) : dailySpin.hasSpunToday ? (
                  <>
                    <span>✅ Completato per oggi</span>
                  </>
                ) : dailySpin.spinsAvailable <= 0 ? (
                  <>
                    <span>❌ Nessun spin rimasto</span>
                  </>
                ) : (
                  <>
                    <div className="text-xl">🎯</div>
                    <span>GIRA LA RUOTA ({dailySpin.spinsAvailable})</span>
                  </>
                )}
              </div>
              
              {/* Button glow effect */}
              {!spinning && !dailySpin.hasSpunToday && dailySpin.spinsAvailable > 0 && (
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent animate-pulse"></div>
              )}
            </Button>
          </div>
        </Card>

        {/* Wheel Legend */}
        <Card className="team-card p-4">
          <h3 className="font-bold mb-3 text-center">🎯 Settori della Ruota</h3>
          <div className="grid grid-cols-2 gap-2 text-xs">
            <div className="flex items-center gap-2 p-2 bg-yellow-100 rounded">
              <div className="w-4 h-4 bg-yellow-400 rounded"></div>
              <span>50 Crediti</span>
            </div>
            <div className="flex items-center gap-2 p-2 bg-green-100 rounded">
              <div className="w-4 h-4 bg-green-400 rounded"></div>
              <span>5 Energia</span>
            </div>
            <div className="flex items-center gap-2 p-2 bg-red-100 rounded">
              <div className="w-4 h-4 bg-red-400 rounded"></div>
              <span>100 Crediti</span>
            </div>
            <div className="flex items-center gap-2 p-2 bg-teal-100 rounded">
              <div className="w-4 h-4 bg-teal-400 rounded"></div>
              <span>Indizio Gratis</span>
            </div>
            <div className="flex items-center gap-2 p-2 bg-emerald-100 rounded">
              <div className="w-4 h-4 bg-emerald-300 rounded"></div>
              <span>Salta Livello</span>
            </div>
            <div className="flex items-center gap-2 p-2 bg-purple-100 rounded">
              <div className="w-4 h-4 bg-purple-500 rounded"></div>
              <span>{dailySpin.consecutiveDays >= 4 ? '150 Crediti' : 'Bonus Streak'}</span>
            </div>
            {dailySpin.consecutiveDays >= 7 && (
              <div className="flex items-center gap-2 col-span-2 p-2 bg-gradient-to-r from-yellow-200 to-orange-200 rounded border-2 border-yellow-400">
                <Heart className="text-red-500" size={16} />
                <span className="font-bold">JACKPOT: Vita Extra disponibile!</span>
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