import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { X, Play, Clock } from 'lucide-react';
import { Progress } from '@/components/ui/progress';

interface AdBannerProps {
  level: number;
  onAdCompleted: () => void;
  onSkipAd: () => void;
  autoShow?: boolean;
}

export const AdBanner = ({ level, onAdCompleted, onSkipAd, autoShow = false }: AdBannerProps) => {
  const [isVisible, setIsVisible] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [countdown, setCountdown] = useState(5);
  const [canSkip, setCanSkip] = useState(false);

  useEffect(() => {
    // Show ad every 3-4 levels
    if (autoShow && level > 0 && (level % 3 === 0 || level % 4 === 0)) {
      setIsVisible(true);
    }
  }, [level, autoShow]);

  useEffect(() => {
    if (isPlaying) {
      const interval = setInterval(() => {
        setProgress(prev => {
          if (prev >= 100) {
            clearInterval(interval);
            setIsPlaying(false);
            onAdCompleted();
            setIsVisible(false);
            return 100;
          }
          return prev + (100 / 15); // 15 second ad
        });
      }, 1000);

      // Allow skip after 5 seconds
      const skipTimer = setTimeout(() => {
        setCanSkip(true);
      }, 5000);

      // Countdown for skip button
      const countdownTimer = setInterval(() => {
        setCountdown(prev => {
          if (prev <= 1) {
            clearInterval(countdownTimer);
            return 0;
          }
          return prev - 1;
        });
      }, 1000);

      return () => {
        clearInterval(interval);
        clearTimeout(skipTimer);
        clearInterval(countdownTimer);
      };
    }
  }, [isPlaying, onAdCompleted]);

  const startAd = () => {
    setIsPlaying(true);
    setProgress(0);
    setCanSkip(false);
    setCountdown(5);
  };

  const handleSkip = () => {
    if (canSkip) {
      setIsVisible(false);
      onSkipAd();
    }
  };

  const handleClose = () => {
    setIsVisible(false);
    onSkipAd();
  };

  if (!isVisible) return null;

  return (
    <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 p-4">
      <Card className="max-w-md w-full p-6 bg-gradient-to-br from-purple-900 to-blue-900 text-white relative">
        {!isPlaying && (
          <Button
            variant="ghost"
            size="sm"
            className="absolute top-2 right-2 text-white hover:text-white hover:bg-white/20"
            onClick={handleClose}
          >
            <X size={20} />
          </Button>
        )}

        <div className="text-center space-y-4">
          <div className="space-y-2">
            <h2 className="text-xl font-bold">🎯 Livello {level} Completato!</h2>
            <p className="text-sm text-purple-200">
              Guarda un breve annuncio per sostenere il gioco
            </p>
          </div>

          {!isPlaying ? (
            <div className="space-y-4">
              <div className="bg-black/30 rounded-lg p-4">
                <div className="text-4xl mb-2">📺</div>
                <p className="text-sm">Annuncio sponsorizzato</p>
                <p className="text-xs text-purple-200">Durata: ~15 secondi</p>
              </div>

              <Button
                className="w-full bg-gradient-to-r from-green-500 to-blue-500 hover:from-green-600 hover:to-blue-600"
                onClick={startAd}
              >
                <Play className="mr-2" size={16} />
                Guarda Annuncio
              </Button>

              <Button
                variant="outline"
                className="w-full border-white/30 text-white hover:bg-white/10"
                onClick={handleClose}
              >
                Salta (nessuna ricompensa)
              </Button>
            </div>
          ) : (
            <div className="space-y-4">
              <div className="bg-black/30 rounded-lg p-6">
                <div className="text-6xl animate-pulse mb-4">📱</div>
                <p className="text-sm mb-2">Annuncio in riproduzione...</p>
                <Progress value={progress} className="w-full mb-2" />
                <p className="text-xs">
                  {Math.round(15 - (progress / 100) * 15)}s rimanenti
                </p>
              </div>

              {canSkip ? (
                <Button
                  variant="outline"
                  className="w-full border-white/30 text-white hover:bg-white/10"
                  onClick={handleSkip}
                >
                  <X className="mr-2" size={16} />
                  Salta Annuncio
                </Button>
              ) : (
                <div className="flex items-center justify-center text-sm text-purple-200">
                  <Clock className="mr-2" size={16} />
                  Salta disponibile tra {countdown}s
                </div>
              )}

              <div className="text-xs text-center text-purple-300 p-3 bg-black/20 rounded">
                💡 In un'app reale, qui verrebbe mostrato un vero annuncio pubblicitario
              </div>
            </div>
          )}
        </div>
      </Card>
    </div>
  );
};