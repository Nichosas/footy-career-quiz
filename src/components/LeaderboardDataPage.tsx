import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Trophy, Medal, Award, ArrowLeft } from 'lucide-react';
import { supabase } from '@/integrations/supabase/client';

interface LeaderboardPageProps {
  onBackToMenu: () => void;
}

interface LeaderboardEntry {
  username: string;
  best_score: number;
  best_level: number;
  best_streak: number;
  total_games: number;
  game_mode: string;
}

const LeaderboardDataPage: React.FC<LeaderboardPageProps> = ({ onBackToMenu }) => {
  const [leaderboardData, setLeaderboardData] = useState<LeaderboardEntry[]>([]);
  const [selectedMode, setSelectedMode] = useState<'classic' | 'retro' | 'survival'>('classic');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadLeaderboard();
  }, [selectedMode]);

  const loadLeaderboard = async () => {
    setLoading(true);
    try {
      const { data, error } = await supabase
        .from('leaderboard')
        .select('*')
        .eq('game_mode', selectedMode)
        .order('best_score', { ascending: false })
        .limit(50);

      if (error) throw error;
      setLeaderboardData(data || []);
    } catch (error) {
      console.error('Error loading leaderboard:', error);
    } finally {
      setLoading(false);
    }
  };

  const getPositionIcon = (position: number): JSX.Element => {
    switch (position) {
      case 1:
        return <Trophy className="w-6 h-6 text-yellow-500" />;
      case 2:
        return <Medal className="w-6 h-6 text-gray-400" />;
      case 3:
        return <Award className="w-6 h-6 text-amber-600" />;
      default:
        return <span className="w-6 h-6 flex items-center justify-center font-bold text-gray-600">{position}</span>;
    }
  };

  const getPositionStyle = (position: number): string => {
    switch (position) {
      case 1:
        return "bg-gradient-to-r from-yellow-100 to-yellow-50 border-yellow-300";
      case 2:
        return "bg-gradient-to-r from-gray-100 to-gray-50 border-gray-300";
      case 3:
        return "bg-gradient-to-r from-amber-100 to-amber-50 border-amber-300";
      default:
        return "bg-white border-gray-200";
    }
  };

  const modeLabels = {
    classic: 'Classica',
    retro: 'Retro',
    survival: 'Sopravvivenza'
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-900 via-purple-900 to-green-900 p-4">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-white mb-2">
            🏆 Classifica
          </h1>
          <p className="text-blue-100 text-lg">
            I migliori giocatori per modalità
          </p>
        </div>

        {/* Mode Selection */}
        <div className="flex justify-center mb-6">
          <div className="bg-white/10 backdrop-blur-sm rounded-lg p-1 flex space-x-1">
            {Object.entries(modeLabels).map(([mode, label]) => (
              <Button
                key={mode}
                onClick={() => setSelectedMode(mode as 'classic' | 'retro' | 'survival')}
                variant={selectedMode === mode ? "default" : "ghost"}
                className={selectedMode === mode ? "bg-white text-black" : "text-white hover:bg-white/20"}
              >
                {label}
              </Button>
            ))}
          </div>
        </div>

        {/* Leaderboard */}
        <div className="space-y-3 mb-8">
          {loading ? (
            <Card className="p-6 text-center">
              <p>Caricamento classifica...</p>
            </Card>
          ) : leaderboardData.length === 0 ? (
            <Card className="p-6 text-center">
              <p>Nessun dato disponibile per questa modalità</p>
            </Card>
          ) : (
            leaderboardData.map((player, index) => {
              const position = index + 1;
              return (
                <Card key={`${player.username}-${position}`} className={`border-2 ${getPositionStyle(position)}`}>
                  <CardContent className="p-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-4">
                        {getPositionIcon(position)}
                        <div>
                          <h3 className="font-bold text-lg">{player.username}</h3>
                          <div className="flex space-x-4 text-sm text-gray-600">
                            <span>Punteggio: {player.best_score}</span>
                            <span>Livello: {player.best_level}</span>
                            <span>Serie: {player.best_streak}</span>
                          </div>
                        </div>
                      </div>
                      <div className="text-right text-sm text-gray-600">
                        <div>Partite: {player.total_games}</div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              );
            })
          )}
        </div>

        {/* Back Button */}
        <div className="text-center">
          <Button 
            onClick={onBackToMenu}
            className="bg-white text-black hover:bg-gray-100"
            size="lg"
          >
            <ArrowLeft className="w-5 h-5 mr-2" />
            Torna al Menu
          </Button>
        </div>
      </div>
    </div>
  );
};

export default LeaderboardDataPage;