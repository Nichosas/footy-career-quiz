import React from 'react';
import { useGameState } from '../hooks/useGameState';
import { useAuth } from '../hooks/useAuth';
import AuthPage from '../components/AuthPage';
import { HomePage } from '../components/HomePage';
import GamePage from '../components/GamePage';
import ResultPage from '../components/ResultPage';
import LeaderboardDataPage from '../components/LeaderboardDataPage';
import CreditShopPage from '../components/CreditShopPage';
import EnergyShopPage from '../components/EnergyShopPage';
import RulesPage from '../components/RulesPage';
import ModeSelectionPage from '../components/ModeSelectionPage';
import DailySpinPage from '../components/DailySpinPage';

const Index = () => {
  const gameState = useGameState();
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-900 via-purple-900 to-green-900 flex items-center justify-center">
        <div className="text-white text-xl">Caricamento...</div>
      </div>
    );
  }

  if (!user) {
    return <AuthPage onAuthSuccess={() => {}} />;
  }

  const renderCurrentPage = () => {
    switch (gameState.gameState.gamePhase) {
      case 'menu':
        return (
          <HomePage
            credits={gameState.gameState.credits}
            currentLevel={gameState.gameState.currentLevel}
            score={gameState.gameState.score}
            energy={gameState.gameState.energy.current}
            gameMode={gameState.gameState.gameMode}
            spinsAvailable={gameState.gameState.dailySpin.spinsAvailable}
            onStartGame={() => gameState.startNewGame()}
            onShowModeSelection={() => gameState.setGamePhase('mode-selection')}
            onShowLeaderboard={() => gameState.setGamePhase('leaderboard')}
            onShowShop={() => gameState.setGamePhase('shop')}
            onShowRules={() => gameState.setGamePhase('rules')}
            onShowEnergyShop={() => gameState.setGamePhase('energy-shop')}
            onShowDailySpin={() => gameState.setGamePhase('daily-spin')}
          />
        );
      case 'mode-selection':
        return (
          <ModeSelectionPage
            currentMode={gameState.gameState.gameMode}
            onSelectMode={(mode) => {
              gameState.setGameMode(mode);
              gameState.setGamePhase('menu');
            }}
            onBackToMenu={() => gameState.setGamePhase('menu')}
          />
        );
      case 'playing':
        return (
          <GamePage
            gameState={gameState.gameState}
            onSubmitAnswer={async (answer) => {
              const result = await gameState.submitAnswer(answer);
              return result;
            }}
            onUseHint={gameState.useHint}
            onRevealTeam={gameState.revealNextTeam}
            onSkip={gameState.skipLevel}
            onBackToMenu={() => gameState.setGamePhase('menu')}
          />
        );
      case 'result':
        return (
          <ResultPage
            result={{
              correct: gameState.gameState.streak > 0,
              pointsEarned: gameState.gameState.score,
              creditsEarned: Math.floor(gameState.gameState.score * 0.1),
              timeBonus: 0,
              curiosity: gameState.gameState.currentPlayer?.curiosity,
              streak: gameState.gameState.streak
            }}
            playerName={gameState.gameState.currentPlayer?.name || ''}
            onNextLevel={() => gameState.startNewGame()}
            onBackToMenu={() => gameState.setGamePhase('menu')}
            gameMode={gameState.gameState.gameMode}
            lives={gameState.gameState.lives}
            canContinue={gameState.gameState.lives > 0}
            timeExpired={gameState.gameState.timeExpired}
          />
        );
      case 'leaderboard':
        return <LeaderboardDataPage onBackToMenu={() => gameState.setGamePhase('menu')} />;
      case 'shop':
        return (
          <CreditShopPage
            credits={gameState.gameState.credits}
            onPurchase={(amount) => gameState.buyCredits(amount, amount * 0.5)}
            onBackToMenu={() => gameState.setGamePhase('menu')}
          />
        );
      case 'energy-shop':
        return (
          <EnergyShopPage
            credits={gameState.gameState.credits}
            energy={gameState.gameState.energy}
            onPurchase={(amount) => gameState.buyEnergy(amount, amount * 20)}
            onBackToMenu={() => gameState.setGamePhase('menu')}
          />
        );
      case 'rules':
        return <RulesPage onBackToMenu={() => gameState.setGamePhase('menu')} />;
      case 'daily-spin':
        return (
          <DailySpinPage
            dailySpin={gameState.gameState.dailySpin}
            onSpin={async () => {
              const result = await gameState.performDailySpin();
              return result || { type: 'credits', amount: 0, description: 'Nessun premio' };
            }}
            onBackToMenu={() => gameState.setGamePhase('menu')}
          />
        );
      default:
        return (
          <HomePage
            credits={gameState.gameState.credits}
            currentLevel={gameState.gameState.currentLevel}
            score={gameState.gameState.score}
            energy={gameState.gameState.energy.current}
            gameMode={gameState.gameState.gameMode}
            spinsAvailable={gameState.gameState.dailySpin.spinsAvailable}
            onStartGame={() => gameState.startNewGame()}
            onShowModeSelection={() => gameState.setGamePhase('mode-selection')}
            onShowLeaderboard={() => gameState.setGamePhase('leaderboard')}
            onShowShop={() => gameState.setGamePhase('shop')}
            onShowRules={() => gameState.setGamePhase('rules')}
            onShowEnergyShop={() => gameState.setGamePhase('energy-shop')}
            onShowDailySpin={() => gameState.setGamePhase('daily-spin')}
          />
        );
    }
  };

  return <div>{renderCurrentPage()}</div>;
};

export default Index;