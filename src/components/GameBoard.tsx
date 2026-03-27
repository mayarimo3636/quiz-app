import type { Board } from '../game/types';

type GameBoardProps = {
  board: Board;
};

export function GameBoard({ board }: GameBoardProps) {
  return (
    <section className="board-panel" aria-label="Tetris board">
      <div className="board-grid">
        {board.flatMap((row, rowIndex) =>
          row.map((cell, cellIndex) => (
            <div
              key={`${rowIndex}-${cellIndex}`}
              className={`board-cell ${cell ? `cell-${cell}` : 'cell-empty'}`}
            />
          ))
        )}
      </div>
    </section>
  );
}
