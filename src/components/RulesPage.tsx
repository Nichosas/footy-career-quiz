import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Home, Target, Lightbulb, Trophy, Coins } from 'lucide-react';

interface RulesPageProps {
  onBackToMenu: () => void;
}

export const RulesPage = ({ onBackToMenu }: RulesPageProps) => {
  return (
    <div className="min-h-screen field-pattern p-4">
      <div className="max-w-2xl mx-auto space-y-6">
        {/* Header */}
        <div className="text-center space-y-4 fade-in">
          <div className="w-16 h-16 mx-auto bg-gradient-to-br from-pitch-green to-accent rounded-full 
                        flex items-center justify-center shadow-game">
            <Target className="text-primary-foreground" size={32} />
          </div>
          <h1 className="text-3xl font-bold bg-gradient-to-r from-pitch-green to-football-gold bg-clip-text text-transparent">
            Come si gioca
          </h1>
          <p className="text-muted-foreground">
            Tutto quello che devi sapere su FootballCareer
          </p>
        </div>

        {/* Game Rules */}
        <div className="space-y-4">
          <Card className="team-card p-6 slide-up">
            <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
              <Target className="text-pitch-green" size={20} />
              Obiettivo del gioco
            </h3>
            <p className="text-muted-foreground">
              Indovina il nome del calciatore basandoti sulla sua carriera nelle diverse squadre. 
              Più squadre riesci a indovinare con meno informazioni, più punti guadagni!
            </p>
          </Card>

          <Card className="team-card p-6 slide-up" style={{ animationDelay: '0.1s' }}>
            <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
              <Lightbulb className="text-football-gold" size={20} />
              Come giocare
            </h3>
            <div className="space-y-3 text-muted-foreground">
              <div className="flex gap-3">
                <span className="text-pitch-green font-bold">1.</span>
                <span>Ti viene mostrata la prima squadra della carriera del calciatore</span>
              </div>
              <div className="flex gap-3">
                <span className="text-pitch-green font-bold">2.</span>
                <span>Scrivi il nome completo del calciatore per vincere</span>
              </div>
              <div className="flex gap-3">
                <span className="text-pitch-green font-bold">3.</span>
                <span>Se sbagli, viene rivelata automaticamente la prossima squadra</span>
              </div>
              <div className="flex gap-3">
                <span className="text-pitch-green font-bold">4.</span>
                <span>Usa gli indizi disponibili se hai bisogno di aiuto</span>
              </div>
            </div>
          </Card>

          <Card className="team-card p-6 slide-up" style={{ animationDelay: '0.2s' }}>
            <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
              <Coins className="text-football-gold" size={20} />
              Sistema dei crediti
            </h3>
            <div className="space-y-3 text-muted-foreground">
              <div className="flex gap-3">
                <span className="text-football-gold font-bold">•</span>
                <span>Inizi con 100 crediti gratuiti</span>
              </div>
              <div className="flex gap-3">
                <span className="text-football-gold font-bold">•</span>
                <span>Gli indizi costano crediti: Nazionalità (10), Ruolo (15), Anno nascita (20)</span>
              </div>
              <div className="flex gap-3">
                <span className="text-football-gold font-bold">•</span>
                <span>Saltare un livello costa 50 crediti</span>
              </div>
              <div className="flex gap-3">
                <span className="text-football-gold font-bold">•</span>
                <span>Guadagni crediti completando i livelli</span>
              </div>
            </div>
          </Card>

          <Card className="team-card p-6 slide-up" style={{ animationDelay: '0.3s' }}>
            <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
              <Trophy className="text-pitch-green" size={20} />
              Sistema di punteggio
            </h3>
            <div className="space-y-3 text-muted-foreground">
              <div className="flex gap-3">
                <span className="text-pitch-green font-bold">•</span>
                <span>Punti base: 100 per risposta corretta</span>
              </div>
              <div className="flex gap-3">
                <span className="text-pitch-green font-bold">•</span>
                <span>Bonus squadre: +10 punti per ogni squadra non rivelata</span>
              </div>
              <div className="flex gap-3">
                <span className="text-pitch-green font-bold">•</span>
                <span>Penalità indizi: -15 punti per ogni indizio usato</span>
              </div>
              <div className="flex gap-3">
                <span className="text-pitch-green font-bold">•</span>
                <span>Punteggio minimo: 10 punti garantiti</span>
              </div>
            </div>
          </Card>

          <Card className="team-card p-6 slide-up border-pitch-green/50" style={{ animationDelay: '0.4s' }}>
            <h3 className="text-lg font-bold mb-4 text-pitch-green">Difficoltà</h3>
            <div className="grid grid-cols-3 gap-3 text-center">
              <div className="bg-pitch-green/20 border border-pitch-green/50 rounded-lg p-3">
                <div className="font-bold text-pitch-green">Facile</div>
                <div className="text-sm text-muted-foreground">Livelli 1-3</div>
              </div>
              <div className="bg-football-gold/20 border border-football-gold/50 rounded-lg p-3">
                <div className="font-bold text-football-gold">Medio</div>
                <div className="text-sm text-muted-foreground">Livelli 4-7</div>
              </div>
              <div className="bg-destructive/20 border border-destructive/50 rounded-lg p-3">
                <div className="font-bold text-destructive">Difficile</div>
                <div className="text-sm text-muted-foreground">Livelli 8+</div>
              </div>
            </div>
          </Card>
        </div>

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