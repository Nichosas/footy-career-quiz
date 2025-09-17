import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ArrowLeft, Coins, CreditCard, Shield, Star, RefreshCw } from 'lucide-react';
import { toast } from '@/hooks/use-toast';

interface CreditShopPageProps {
  credits: number;
  onBackToMenu: () => void;
  onPurchaseCredits: (amount: number) => void;
}

interface ShopItem {
  id: string;
  name: string;
  description: string;
  cost: number;
  icon: string;
  type: 'credits' | 'power-up' | 'cosmetic';
  popular?: boolean;
  costType: 'credits' | 'real_money';
  realCost?: number;
}

export const CreditShopPage = ({ credits, onBackToMenu, onPurchaseCredits }: CreditShopPageProps) => {
  
  const shopItems: ShopItem[] = [
    {
      id: 'credits_small',
      name: '100 Crediti',
      description: 'Pacchetto perfetto per iniziare',
      cost: 100,
      icon: '💰',
      type: 'credits',
      costType: 'real_money',
      realCost: 0.99
    },
    {
      id: 'credits_medium',
      name: '500 Crediti',
      description: 'Ottimo rapporto qualità-prezzo',
      cost: 500,
      icon: '💎',
      type: 'credits',
      popular: true,
      costType: 'real_money',
      realCost: 2.99
    },
    {
      id: 'credits_large',
      name: '1200 Crediti',
      description: 'Il miglior valore! +200 crediti bonus',
      cost: 1200,
      icon: '🏆',
      type: 'credits',
      costType: 'real_money',
      realCost: 4.99
    },
    {
      id: 'premium_pack',
      name: 'Pacchetto Premium',
      description: '2000 crediti + 10 energia + 3 vite bonus',
      cost: 2000,
      icon: '👑',
      type: 'power-up',
      costType: 'real_money',
      realCost: 7.99
    },
    {
      id: 'starter_pack',
      name: 'Pacchetto Starter',
      description: '300 crediti + 5 energia',
      cost: 300,
      icon: '🎯',
      type: 'power-up',
      costType: 'real_money',
      realCost: 1.49
    },
    {
      id: 'weekly_special',
      name: 'Offerta Settimanale',
      description: '800 crediti + bonus mystery box',
      cost: 800,
      icon: '🎁',
      type: 'power-up',
      costType: 'real_money',
      realCost: 3.49
    }
  ];

  const handlePurchase = async (item: ShopItem) => {
    if (item.costType === 'real_money') {
      // In a real app, this would integrate with payment providers
      toast({
        title: "Pagamento richiesto",
        description: `Questa funzione richiede l'integrazione con un sistema di pagamento reale per €${item.realCost}`,
        variant: "destructive"
      });
      return;
    }

    if (credits < item.cost) {
      toast({
        title: "Crediti insufficienti",
        description: `Servono ${item.cost} crediti per acquistare questo oggetto`,
        variant: "destructive"
      });
      return;
    }

    // Handle in-game currency purchases
    onPurchaseCredits(item.cost);
    toast({
      title: "Acquisto completato!",
      description: `Hai acquistato ${item.name}`,
    });
  };

  const getItemStyle = (item: ShopItem) => {
    const baseClasses = "team-card p-6 hover:scale-105 transition-all cursor-pointer relative overflow-hidden";
    
    if (item.popular) {
      return `${baseClasses} ring-2 ring-football-gold border-football-gold`;
    }
    
    if (item.type === 'power-up') {
      return `${baseClasses} border-purple-500/50`;
    }
    
    return `${baseClasses} border-pitch-green/50`;
  };

  return (
    <div className="min-h-screen field-pattern p-4">
      <div className="max-w-2xl mx-auto space-y-6">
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
          <h1 className="text-3xl font-bold text-pitch-green">💰 Negozio</h1>
          <p className="text-muted-foreground">
            Potenzia la tua esperienza di gioco
          </p>
        </div>

        {/* Shop Items */}
        <div className="grid gap-4">
          {shopItems.map((item) => (
            <Card 
              key={item.id} 
              className={getItemStyle(item)}
              onClick={() => handlePurchase(item)}
            >
              {item.popular && (
                <div className="absolute -top-2 -right-2">
                  <Badge className="bg-football-gold text-primary-foreground rotate-12">
                    Più Venduto!
                  </Badge>
                </div>
              )}
              
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="text-4xl">{item.icon}</div>
                  <div className="space-y-1">
                    <h3 className="font-bold text-lg">{item.name}</h3>
                    <p className="text-sm text-muted-foreground">{item.description}</p>
                  </div>
                </div>
                
                <div className="text-right">
                  {item.costType === 'real_money' ? (
                    <div className="space-y-1">
                      <div className="text-2xl font-bold text-pitch-green">
                        €{item.realCost}
                      </div>
                      <div className="text-sm text-muted-foreground">
                        Pagamento reale
                      </div>
                    </div>
                  ) : (
                    <div className="space-y-1">
                      <div className="text-2xl font-bold text-football-gold flex items-center gap-1">
                        <Coins size={20} />
                        {item.cost}
                      </div>
                      <div className="text-sm text-muted-foreground">
                        Crediti di gioco
                      </div>
                    </div>
                  )}
                </div>
              </div>
              
              <Button 
                className={`w-full mt-4 ${
                  item.popular 
                    ? 'bg-football-gold hover:bg-football-gold/90 text-primary-foreground' 
                    : 'game-button'
                }`}
                disabled={item.costType === 'credits' && credits < item.cost}
              >
                {item.costType === 'real_money' ? '💳 Acquista Ora' : '🛒 Compra'}
              </Button>
            </Card>
          ))}
        </div>

        {/* Payment Info */}
        <Card className="team-card p-6 bg-accent/20">
          <div className="space-y-3">
            <h3 className="font-bold text-center flex items-center justify-center gap-2">
              <CreditCard className="text-pitch-green" size={20} />
              Informazioni Pagamento
            </h3>
            <div className="text-sm text-muted-foreground space-y-2">
              <div className="flex items-center gap-2">
                <Shield className="text-pitch-green" size={16} />
                <span>Pagamenti sicuri con crittografia SSL</span>
              </div>
              <div className="flex items-center gap-2">
                <Star className="text-football-gold" size={16} />
                <span>Supporto per PayPal, carte di credito e Google Pay</span>
              </div>
              <div className="flex items-center gap-2">
                <RefreshCw className="text-blue-500" size={16} />
                <span>Acquisti ripristinati automaticamente</span>
              </div>
              <div className="text-xs text-center text-muted-foreground mt-4 p-3 bg-muted rounded">
                💡 Nota: Questa è una demo. I pagamenti reali richiedono l'integrazione 
                con Stripe, PayPal o altri provider di pagamento.
              </div>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
};