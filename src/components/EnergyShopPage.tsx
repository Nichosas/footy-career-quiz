import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { EnergyState } from '../types/game';
import { Battery, Clock, Coins, ArrowLeft, Zap, Video, Play } from 'lucide-react';
import { toast } from '@/hooks/use-toast';
import { GoogleAdsModal } from './GoogleAdsModal';

interface EnergyShopPageProps {
  energy: EnergyState;
  credits: number;
  timeToNextEnergy: number;
  onBuyEnergy: (amount: number) => void;
  onBackToMenu: () => void;
  onWatchAd?: (rewardType: 'spin' | 'energy' | 'level_progress', amount: number) => void;
}

export const EnergyShopPage = ({ 
  energy, 
  credits, 
  timeToNextEnergy,
  onBuyEnergy, 
  onBackToMenu,
  onWatchAd
}: EnergyShopPageProps) => {
  const [showAdModal, setShowAdModal] = useState(false);

  const handleBuyEnergy = (amount: number) => {
    const cost = amount * 20;
    if (credits < cost) {
      toast({
        title: "Crediti insufficienti",
        description: `Servono ${cost} crediti per acquistare ${amount} energia`,
        variant: "destructive"
      });
      return;
    }
    
    if (energy.current >= energy.max) {
      toast({
        title: "Energia già al massimo",
        description: "La tua energia è già completamente carica!",
        variant: "destructive"
      });
      return;
    }

    onBuyEnergy(amount);
    toast({
      title: "Energia acquistata!",
      description: `Hai ottenuto ${amount} unità di energia`,
    });
  };

  const formatTime = (minutes: number) => {
    if (minutes <= 0) return "Pronta!";
    return `${minutes}m`;
  };

  const getEnergyPercentage = () => {
    return (energy.current / energy.max) * 100;
  };

  const getBatteryColor = () => {
    const percentage = getEnergyPercentage();
    if (percentage > 60) return 'text-pitch-green';
    if (percentage > 30) return 'text-football-gold';
    return 'text-destructive';
  };

  return (
    <div className="min-h-screen field-pattern p-4">
      <div className="max-w-md mx-auto space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <Button 
            variant="ghost" 
            onClick={onBackToMenu}
            className="text-muted-foreground hover:text-foreground"
          >
            <ArrowLeft className="mr-2" size={20} />
            Menu
          </Button>
          <div className="flex items-center gap-2 text-football-gold">
            <Coins size={16} />
            {credits}
          </div>
        </div>

        <div className="text-center space-y-2">
          <h1 className="text-3xl font-bold text-pitch-green">⚡ Energia</h1>
          <p className="text-muted-foreground">
            Gestisci la tua energia per continuare a giocare
          </p>
        </div>

        {/* Energy Status */}
        <Card className="team-card p-6">
          <div className="text-center space-y-4">
            <div className={`text-6xl ${getBatteryColor()}`}>
              <Battery size={80} className="mx-auto" />
            </div>
            
            <div className="space-y-2">
              <div className="text-2xl font-bold">
                {energy.current} / {energy.max}
              </div>
              <div className="w-full bg-secondary rounded-full h-3">
                <div 
                  className="bg-gradient-to-r from-pitch-green to-football-gold h-3 rounded-full transition-all duration-500"
                  style={{ width: `${getEnergyPercentage()}%` }}
                ></div>
              </div>
            </div>

            {energy.current < energy.max && (
              <div className="flex items-center justify-center gap-2 text-sm text-muted-foreground">
                <Clock size={16} />
                Prossima energia: {formatTime(timeToNextEnergy)}
              </div>
            )}
          </div>
        </Card>

        {/* Energy Options */}
        <div className="space-y-4">
          <h2 className="text-xl font-bold text-center">Ricarica Energia</h2>
          
          {/* Wait Option */}
          <Card className="team-card p-4">
            <div className="flex items-center justify-between">
              <div className="space-y-1">
                <h3 className="font-semibold">Aspetta la ricarica</h3>
                <p className="text-sm text-muted-foreground">
                  +1 energia ogni 10 minuti
                </p>
              </div>
              <Badge variant="outline" className="border-pitch-green text-pitch-green">
                Gratis
              </Badge>
            </div>
          </Card>

          {/* Buy with Credits */}
          <Card className="team-card p-4">
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <div className="space-y-1">
                  <h3 className="font-semibold">Compra con Crediti</h3>
                  <p className="text-sm text-muted-foreground">
                    Ricarica istantanea
                  </p>
                </div>
                <div className="text-football-gold">
                  <Coins size={20} />
                </div>
              </div>
              
              <div className="grid grid-cols-2 gap-3">
                <Button
                  variant="outline"
                  size="sm"
                  className="border-football-gold text-football-gold hover:bg-football-gold hover:text-primary-foreground"
                  onClick={() => handleBuyEnergy(1)}
                  disabled={credits < 20 || energy.current >= energy.max}
                >
                  <Zap className="mr-1" size={14} />
                  1 Energia (20)
                </Button>
                
                <Button
                  variant="outline"
                  size="sm"
                  className="border-football-gold text-football-gold hover:bg-football-gold hover:text-primary-foreground"
                  onClick={() => handleBuyEnergy(5)}
                  disabled={credits < 100 || energy.current >= energy.max}
                >
                  <Zap className="mr-1" size={14} />
                  5 Energia (100)
                </Button>
              </div>
            </div>
          </Card>

          {/* Watch Video Option */}
          <Card className="team-card p-4">
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <div className="space-y-1">
                  <h3 className="font-semibold">Guarda Video</h3>
                  <p className="text-sm text-muted-foreground">
                    +5 energia guardando un annuncio (1 volta al giorno)
                  </p>
                </div>
                <div className="text-pitch-green">
                  <Play size={20} />
                </div>
              </div>
              
              <Button
                className="w-full bg-pitch-green hover:bg-pitch-green/90 text-primary-foreground"
                onClick={() => setShowAdModal(true)}
                disabled={energy.current >= energy.max}
              >
                <Video className="mr-2" size={16} />
                Guarda Annuncio per +5 Energia
              </Button>
            </div>
          </Card>
        </div>

        {/* Info Box */}
        <Card className="team-card p-4 bg-accent/20">
          <div className="space-y-2">
            <h3 className="font-semibold text-center">📱 Come funziona l'energia</h3>
            <div className="text-sm text-muted-foreground space-y-1">
              <div>• Ogni partita consuma 1 unità di energia</div>
              <div>• L'energia si ricarica automaticamente (+1 ogni 10 min)</div>
              <div>• Massimo 25 unità di energia</div>
              <div>• Puoi ricaricare istantaneamente con i crediti</div>
            </div>
          </div>
        </Card>

        {/* Google Ads Modal */}
        <GoogleAdsModal
          isOpen={showAdModal}
          onClose={() => setShowAdModal(false)}
          adType="energy_refill"
          onAdCompleted={(rewardType, amount) => {
            onWatchAd?.(rewardType, amount);
            setShowAdModal(false);
          }}
        />
      </div>
    </div>
  );
};