import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Progress } from '@/components/ui/progress';
import { Coins, Zap, RotateCcw, Clock, Gift } from 'lucide-react';
import { toast } from '@/hooks/use-toast';

interface GoogleAdsModalProps {
  isOpen: boolean;
  onClose: () => void;
  adType: 'daily_spin' | 'energy_refill' | 'level_unlock';
  onAdCompleted: (rewardType: 'spin' | 'energy' | 'level_progress', amount: number) => void;
}

export const GoogleAdsModal = ({ isOpen, onClose, adType, onAdCompleted }: GoogleAdsModalProps) => {
  const [adProgress, setAdProgress] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [adCompleted, setAdCompleted] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setAdProgress(0);
      setIsPlaying(false);
      setAdCompleted(false);
    }
  }, [isOpen]);

  const getAdInfo = () => {
    switch (adType) {
      case 'daily_spin':
        return {
          title: 'Guarda un annuncio per uno spin extra!',
          description: 'Ottieni un giro extra della ruota della fortuna',
          icon: <RotateCcw className="text-pitch-green" size={24} />,
          reward: 'spin',
          amount: 1,
          rewardText: '+1 Spin della Ruota'
        };
      case 'energy_refill':
        return {
          title: 'Guarda un annuncio per energia!',
          description: 'Ottieni 5 unità di energia per continuare a giocare',
          icon: <Zap className="text-football-gold" size={24} />,
          reward: 'energy',
          amount: 5,
          rewardText: '+5 Energia'
        };
      case 'level_unlock':
        return {
          title: 'Sblocca il prossimo livello!',
          description: 'Guarda un annuncio per avanzare al livello successivo',
          icon: <Gift className="text-purple-500" size={24} />,
          reward: 'level_progress',
          amount: 1,
          rewardText: 'Livello Sbloccato'
        };
      default:
        return {
          title: 'Guarda un annuncio',
          description: 'Ottieni ricompense gratuite',
          icon: <Coins className="text-football-gold" size={24} />,
          reward: 'spin',
          amount: 1,
          rewardText: 'Ricompensa'
        };
    }
  };

  const adInfo = getAdInfo();

  const startAd = () => {
    setIsPlaying(true);
    setAdProgress(0);
    
    // Simulate ad playing for 30 seconds
    const interval = setInterval(() => {
      setAdProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          setIsPlaying(false);
          setAdCompleted(true);
          return 100;
        }
        return prev + (100 / 30); // 30 seconds ad
      });
    }, 1000);
  };

  const claimReward = () => {
    onAdCompleted(adInfo.reward as 'spin' | 'energy' | 'level_progress', adInfo.amount);
    toast({
      title: "Ricompensa ottenuta!",
      description: `Hai ricevuto: ${adInfo.rewardText}`,
    });
    onClose();
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            {adInfo.icon}
            {adInfo.title}
          </DialogTitle>
        </DialogHeader>
        
        <div className="space-y-6">
          <Card className="p-4 bg-gradient-to-r from-accent/20 to-primary/20">
            <div className="text-center space-y-2">
              <div className="text-lg font-semibold">{adInfo.description}</div>
              <div className="text-2xl font-bold text-pitch-green">{adInfo.rewardText}</div>
            </div>
          </Card>

          {!isPlaying && !adCompleted && (
            <div className="space-y-4">
              <div className="text-center text-muted-foreground">
                <Clock className="mx-auto mb-2" size={32} />
                <p>Durata annuncio: 30 secondi</p>
                <p className="text-sm">Rimani sulla pagina fino alla fine per ottenere la ricompensa</p>
              </div>
              
              <Button
                className="w-full game-button"
                onClick={startAd}
              >
                <div className="flex items-center gap-2">
                  📺 Guarda Annuncio
                </div>
              </Button>
            </div>
          )}

          {isPlaying && (
            <div className="space-y-4">
              <div className="text-center">
                <div className="text-6xl animate-pulse mb-4">📺</div>
                <div className="text-lg font-semibold mb-2">Annuncio in riproduzione...</div>
                <Progress value={adProgress} className="w-full" />
                <div className="text-sm text-muted-foreground mt-2">
                  {Math.round(30 - (adProgress / 100) * 30)}s rimanenti
                </div>
              </div>
              
              <div className="p-4 bg-muted rounded-lg text-center">
                <div className="text-sm text-muted-foreground">
                  🎯 Suggerimento: Questa è una simulazione. In un'app reale, qui verrebbe mostrato 
                  un vero annuncio di Google AdMob o altra piattaforma pubblicitaria.
                </div>
              </div>
            </div>
          )}

          {adCompleted && (
            <div className="space-y-4">
              <div className="text-center">
                <div className="text-6xl mb-4">🎉</div>
                <div className="text-lg font-semibold text-pitch-green mb-2">
                  Annuncio completato!
                </div>
                <div className="text-muted-foreground">
                  Clicca per ottenere la tua ricompensa
                </div>
              </div>
              
              <Button
                className="w-full game-button"
                onClick={claimReward}
              >
                <div className="flex items-center gap-2">
                  <Gift size={20} />
                  Ottieni {adInfo.rewardText}
                </div>
              </Button>
            </div>
          )}

          <Button
            variant="outline"
            className="w-full"
            onClick={onClose}
          >
            Chiudi
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
};