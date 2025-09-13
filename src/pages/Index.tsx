import { useGameState } from '../hooks/useGameState';
import { HomePage } from '../components/HomePage';
import { GamePage } from '../components/GamePage';
import { ResultPage } from '../components/ResultPage';
import { LeaderboardPage } from '../components/LeaderboardPage';
import { CreditShopPage } from '../components/CreditShopPage';
import { RulesPage } from '../components/RulesPage';
import { ModeSelectionPage } from '../components/ModeSelectionPage';

const Index = () => {
  const {
    gameState,
    startNewGame,
    revealNextTeam,
    useHint,
    submitAnswer,
    skipLevel,
    resetGame,
    setGamePhase,
    purchaseCredits,
    setGameMode,
    buyExtraLife
  } = useGameState();

  const handlePurchaseCredits = (amount: number) => {
    purchaseCredits(amount);
  };

  const renderCurrentPage = () => {
    switch (gameState.gamePhase) {
      case 'playing':
        if (!gameState.currentPlayer) return null;
        return (
          <GamePage
            player={gameState.currentPlayer}
            revealedTeams={gameState.revealedTeams}
            credits={gameState.credits}
            level={gameState.currentLevel}
            score={gameState.score}
            gameMode={gameState.gameMode}
            lives={gameState.lives}
            streak={gameState.streak}
            timeLeft={gameState.timeLeft}
            survivalScore={gameState.survivalScore}
            onRevealNext={revealNextTeam}
            onSubmitAnswer={submitAnswer}
            onUseHint={useHint}
            onSkipLevel={skipLevel}
            onBackToMenu={() => setGamePhase('menu')}
            onBuyExtraLife={buyExtraLife}
          />
        );

      case 'result':
        if (!gameState.currentPlayer) return null;
        return (
          <ResultPage
            isCorrect={true} // This would be determined by the game logic
            playerName={gameState.currentPlayer.name}
            pointsEarned={50} // This would come from the game result
            creditsEarned={25} // This would come from the game result
            currentLevel={gameState.currentLevel}
            totalScore={gameState.score}
            totalCredits={gameState.credits}
            onNextLevel={startNewGame}
            onBackToMenu={() => setGamePhase('menu')}
          />
        );

      case 'leaderboard':
        return (
          <LeaderboardPage
            onBackToMenu={() => setGamePhase('menu')}
          />
        );

      case 'shop':
        return (
          <CreditShopPage
            credits={gameState.credits}
            onBackToMenu={() => setGamePhase('menu')}
            onPurchaseCredits={handlePurchaseCredits}
          />
        );

      case 'rules':
        return (
          <RulesPage
            onBackToMenu={() => setGamePhase('menu')}
          />
        );

      case 'mode-selection':
        return (
          <ModeSelectionPage
            onSelectMode={(mode) => {
              setGameMode(mode);
              setGamePhase('menu');
            }}
            onBackToMenu={() => setGamePhase('menu')}
          />
        );

      default:
        return (
          <HomePage
            credits={gameState.credits}
            currentLevel={gameState.currentLevel}
            score={gameState.score}
            gameMode={gameState.gameMode}
            onStartGame={() => startNewGame(gameState.gameMode)}
            onShowModeSelection={() => setGamePhase('mode-selection')}
            onShowLeaderboard={() => setGamePhase('leaderboard')}
            onShowShop={() => setGamePhase('shop')}
            onShowRules={() => setGamePhase('rules')}
          />
        );
    }
  };

  return renderCurrentPage();
};

export default Index;
