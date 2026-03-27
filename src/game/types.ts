export type TetrominoType = 'I' | 'O' | 'T' | 'S' | 'Z' | 'J' | 'L';
export type Cell = TetrominoType | null;
export type Board = Cell[][];
export type GameStatus = 'idle' | 'playing' | 'gameOver';
export type MoveDirection = 'left' | 'right';

export type Point = {
  x: number;
  y: number;
};

export type ActivePiece = {
  type: TetrominoType;
  rotation: number;
  position: Point;
};

export type GameState = {
  board: Board;
  activePiece: ActivePiece;
  nextPiece: TetrominoType;
  score: number;
  linesCleared: number;
  status: GameStatus;
};
