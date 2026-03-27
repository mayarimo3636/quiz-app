import { useEffect, useState } from 'react';
import { GameBoard } from './components/GameBoard';
import { ScorePanel } from './components/ScorePanel';
import {
  TICK_INTERVAL_MS,
  createDisplayBoard,
  createInitialGameState,
  dropPiece,
  movePiece,
  resetGame,
  rotatePiece,
  startGame,
  tickGame
} from './game/engine';
import type { GameState } from './game/types';

function App() {
  const [gameState, setGameState] = useState<GameState>(() => createInitialGameState());

  useEffect(() => {
    if (gameState.status !== 'playing') {
      return undefined;
    }

    const intervalId = window.setInterval(() => {
      setGameState((currentState) => tickGame(currentState));
    }, TICK_INTERVAL_MS);

    return () => {
      window.clearInterval(intervalId);
    };
  }, [gameState.status]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key.startsWith('Arrow') || event.key === ' ') {
        event.preventDefault();
      }

      setGameState((currentState) => {
        switch (event.key) {
          case 'ArrowLeft':
            return movePiece(currentState, 'left');
          case 'ArrowRight':
            return movePiece(currentState, 'right');
          case 'ArrowDown':
            return dropPiece(currentState);
          case 'ArrowUp':
          case ' ':
            return rotatePiece(currentState);
          default:
            return currentState;
        }
      });
    };

    window.addEventListener('keydown', onKeyDown);

    return () => {
      window.removeEventListener('keydown', onKeyDown);
    };
  }, []);

  const handleStart = () => {
    setGameState((currentState) => {
      if (currentState.status === 'gameOver') {
        return startGame(resetGame());
      }

      return startGame(currentState);
    });
  };

  const handleReset = () => {
    setGameState(resetGame());
  };

  return (
    <main className="app-shell">
      <section className="game-panel">
        <header className="game-header">
          <div>
            <p className="eyebrow">React + TypeScript</p>
            <h1>Tetris v1</h1>
          </div>
          <p className="game-copy">
            Arrow keys move the piece. Use <kbd>Up</kbd> or <kbd>Space</kbd> to rotate.
          </p>
        </header>

        <div className="game-layout">
          <GameBoard board={createDisplayBoard(gameState)} />
          <ScorePanel gameState={gameState} onStart={handleStart} onReset={handleReset} />
        </div>
      </section>
    </main>
  );
}

export default App;
