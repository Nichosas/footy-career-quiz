import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Coins, Zap, Gift, ShoppingCart, Home, Star } from 'lucide-react';
import { toast } from '@/hooks/use-toast';
import type { ReactNode } from 'react';

interface CreditShopPageProps {
  credits: number;
  onBackToMenu: () => void;
  onPurchaseCredits?: (amount: number) => void;
}

interface ShopItem {
  id: string;
  name: string;
  description: string;
  cost: number;
  icon: ReactNode;
  type: 'credits' | 'power-up' | 'cosmetic';
  popular?: boolean;
}

export const CreditShopPage = ({ credits, onBackToMenu, onPurchaseCredits }: CreditShopPageProps) => {
  const shopItems: ShopItem[] = [
    {
      id: 'credits-small',
      name: '100 Crediti',
      description: 'Pacchetto base di crediti per continuare a giocare',
      cost: 0, // Free for demo
      icon: <Coins className="text-football-gold" size={24} />,
      type: 'credits'
    },
    {
      id: 'credits-medium',
      name: '500 Crediti',
      description: 'Pacchetto conveniente per molti indizi e salti',
      cost: 0, // Free for demo
      icon: <Coins className="text-football-gold" size={24} />,
      type: 'credits',
      popular: true
    },
    {
      id: 'credits-large',
      name: '1000 Crediti',
      description: 'Il pacchetto migliore per i giocatori più esperti',
      cost: 0, // Free for demo
      icon: <Coins className="text-football-gold" size={24} />,
      type: 'credits'
    },
    {
      id: 'free-hint',
      name: 'Indizio Gratuito',
      description: 'Ottieni un indizio senza spendere crediti',
      cost: 50,
      icon: <Zap className="text-pitch-green" size={24} />,
      type: 'power-up'
    },
    {
      id: 'double-points',
      name: 'Punti Doppi',
      description: 'Raddoppia i punti per il prossimo livello',
      cost: 75,
      icon: <Star className="text-football-gold" size={24} />,
      type: 'power-up'
    },
    {
      id: 'reveal-all',
      name: 'Rivela Tutto',
      description: 'Mostra tutta la carriera del calciatore',
      cost: 100,
      icon: <Gift className="text-destructive" size={24} />,
      type: 'power-up'
    }
  ];

  const handlePurchase = (item: ShopItem) => {
    if (item.type === 'credits') {
      // For demo purposes, give free credits
      const amount = parseInt(item.name.split(' ')[0]);
      onPurchaseCredits?.(amount);
      toast({
        title: "Crediti aggiunti!",
        description: `Hai ricevuto ${amount} crediti gratuiti!`,
      });
    } else if (item.cost <= credits) {
      toast({
        title: "Acquisto completato!",
        description: `Hai acquistato: ${item.name}`,
      });
    } else {
      toast({
        title: "Crediti insufficienti",
        description: `Servono ${item.cost} crediti per questo oggetto`,
        variant: "destructive"
      });
    }
  };

  const getItemStyle = (item: ShopItem) => {
    if (item.popular) {
      return 'bg-gradient-to-br from-pitch-green/20 to-accent/20 border-pitch-green/50 relative';
    }
    if (item.type === 'credits') {
      return 'bg-gradient-to-br from-football-gold/20 to-yellow-500/20 border-football-gold/30';
    }
    return 'bg-gradient-to-br from-muted/50 to-accent/20 border-border/50';
  };

  return (
    <div className="min-h-screen field-pattern p-4">
      <div className="max-w-2xl mx-auto space-y-6">
        {/* Header */}
        <div className="text-center space-y-4 fade-in">
          <div className="w-16 h-16 mx-auto bg-gradient-to-br from-football-gold to-yellow-500 rounded-full 
                        flex items-center justify-center shadow-game">
            <ShoppingCart className="text-primary-foreground" size={32} />
          </div>
          <h1 className="text-3xl font-bold bg-gradient-to-r from-football-gold to-yellow-500 bg-clip-text text-transparent">
            Negozio Crediti
          </h1>
          <div className="flex items-center justify-center gap-2 text-lg">
            <Coins className="text-football-gold" size={20} />
            <span className="font-bold text-football-gold">{credits}</span>
            <span className="text-muted-foreground">crediti disponibili</span>
          </div>
        </div>

        {/* Shop Items */}
        <div className="grid gap-4">
          {shopItems.map((item, index) => (
            <Card 
              key={item.id}
              className={`team-card p-6 ${getItemStyle(item)} slide-up`}
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {item.popular && (
                <Badge className="absolute -top-2 -right-2 bg-pitch-green text-primary-foreground">
                  Popolare
                </Badge>
              )}
              
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-background/50 flex items-center justify-center">
                    {item.icon}
                  </div>
                  <div>
                    <h3 className="font-bold text-lg">{item.name}</h3>
                    <p className="text-sm text-muted-foreground max-w-xs">
                      {item.description}
                    </p>
                  </div>
                </div>
                
                <div className="text-right space-y-2">
                  <div className="text-lg font-bold">
                    {item.type === 'credits' ? (
                      <Badge className="bg-pitch-green text-primary-foreground">
                        GRATIS
                      </Badge>
                    ) : (
                      <div className="flex items-center gap-1 text-football-gold">
                        <Coins size={16} />
                        {item.cost}
                      </div>
                    )}
                  </div>
                  <Button
                    size="sm"
                    className={`${
                      item.type === 'credits' 
                        ? 'bg-pitch-green hover:bg-pitch-green/80' 
                        : item.cost <= credits 
                          ? 'bg-football-gold hover:bg-football-gold/80' 
                          : 'bg-muted'
                    } text-primary-foreground`}
                    onClick={() => handlePurchase(item)}
                    disabled={item.type !== 'credits' && item.cost > credits}
                  >
                    {item.type === 'credits' ? 'Prendi' : 'Acquista'}
                  </Button>
                </div>
              </div>
            </Card>
          ))}
        </div>

        {/* Info Box */}
        <Card className="team-card p-6 border-pitch-green/50">
          <div className="text-center space-y-2">
            <h3 className="font-bold text-lg text-pitch-green">Come ottenere crediti</h3>
            <div className="text-sm text-muted-foreground space-y-1">
              <p>• Completa i livelli per guadagnare crediti</p>
              <p>• Più veloce indovini, più crediti ottieni</p>
              <p>• Usa meno indizi per bonus maggiori</p>
              <p>• Torna ogni giorno per crediti bonus</p>
            </div>
          </div>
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