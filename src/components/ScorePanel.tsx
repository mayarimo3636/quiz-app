import { PREVIEW_SIZE, createPreviewGrid } from '../game/engine';
import type { GameState } from '../game/types';

type ScorePanelProps = {
  gameState: GameState;
  onStart: () => void;
  onReset: () => void;
};

export function ScorePanel({ gameState, onStart, onReset }: ScorePanelProps) {
  const preview = createPreviewGrid(gameState.nextPiece);
  const buttonLabel = gameState.status === 'playing' ? 'Playing' : 'Start';

  return (
    <aside className="score-panel">
      <div className="stat-card">
        <span className="stat-label">Status</span>
        <strong>{gameState.status}</strong>
      </div>

      <div className="stat-card">
        <span className="stat-label">Score</span>
        <strong>{gameState.score}</strong>
      </div>

      <div className="stat-card">
        <span className="stat-label">Lines</span>
        <strong>{gameState.linesCleared}</strong>
      </div>

      <div className="stat-card">
        <span className="stat-label">Next Piece</span>
        <div
          className="preview-grid"
          style={{ gridTemplateColumns: `repeat(${PREVIEW_SIZE}, 1fr)` }}
          aria-label="Next piece preview"
        >
          {preview.flatMap((row, rowIndex) =>
            row.map((cell, cellIndex) => (
              <div
                key={`${rowIndex}-${cellIndex}`}
                className={`preview-cell ${cell ? `cell-${cell}` : 'cell-empty'}`}
              />
            ))
          )}
        </div>
      </div>

      <div className="button-row">
        <button type="button" onClick={onStart} disabled={gameState.status === 'playing'}>
          {buttonLabel}
        </button>
        <button type="button" onClick={onReset}>
          Reset
        </button>
      </div>
    </aside>
  );
}
