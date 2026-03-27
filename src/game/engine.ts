import type {
  ActivePiece,
  Board,
  Cell,
  GameState,
  MoveDirection,
  Point,
  TetrominoType
} from './types';

export const BOARD_WIDTH = 10;
export const BOARD_HEIGHT = 20;
export const PREVIEW_SIZE = 4;
export const TICK_INTERVAL_MS = 700;

const SCORE_BY_LINES = [0, 100, 300, 500, 800];

const TETROMINO_ORDER: TetrominoType[] = ['I', 'O', 'T', 'S', 'Z', 'J', 'L'];

const TETROMINO_SHAPES: Record<TetrominoType, Point[][]> = {
  I: [
    [
      { x: 0, y: 1 },
      { x: 1, y: 1 },
      { x: 2, y: 1 },
      { x: 3, y: 1 }
    ],
    [
      { x: 2, y: 0 },
      { x: 2, y: 1 },
      { x: 2, y: 2 },
      { x: 2, y: 3 }
    ],
    [
      { x: 0, y: 2 },
      { x: 1, y: 2 },
      { x: 2, y: 2 },
      { x: 3, y: 2 }
    ],
    [
      { x: 1, y: 0 },
      { x: 1, y: 1 },
      { x: 1, y: 2 },
      { x: 1, y: 3 }
    ]
  ],
  O: [
    [
      { x: 1, y: 0 },
      { x: 2, y: 0 },
      { x: 1, y: 1 },
      { x: 2, y: 1 }
    ],
    [
      { x: 1, y: 0 },
      { x: 2, y: 0 },
      { x: 1, y: 1 },
      { x: 2, y: 1 }
    ],
    [
      { x: 1, y: 0 },
      { x: 2, y: 0 },
      { x: 1, y: 1 },
      { x: 2, y: 1 }
    ],
    [
      { x: 1, y: 0 },
      { x: 2, y: 0 },
      { x: 1, y: 1 },
      { x: 2, y: 1 }
    ]
  ],
  T: [
    [
      { x: 1, y: 0 },
      { x: 0, y: 1 },
      { x: 1, y: 1 },
      { x: 2, y: 1 }
    ],
    [
      { x: 1, y: 0 },
      { x: 1, y: 1 },
      { x: 2, y: 1 },
      { x: 1, y: 2 }
    ],
    [
      { x: 0, y: 1 },
      { x: 1, y: 1 },
      { x: 2, y: 1 },
      { x: 1, y: 2 }
    ],
    [
      { x: 1, y: 0 },
      { x: 0, y: 1 },
      { x: 1, y: 1 },
      { x: 1, y: 2 }
    ]
  ],
  S: [
    [
      { x: 1, y: 0 },
      { x: 2, y: 0 },
      { x: 0, y: 1 },
      { x: 1, y: 1 }
    ],
    [
      { x: 1, y: 0 },
      { x: 1, y: 1 },
      { x: 2, y: 1 },
      { x: 2, y: 2 }
    ],
    [
      { x: 1, y: 1 },
      { x: 2, y: 1 },
      { x: 0, y: 2 },
      { x: 1, y: 2 }
    ],
    [
      { x: 0, y: 0 },
      { x: 0, y: 1 },
      { x: 1, y: 1 },
      { x: 1, y: 2 }
    ]
  ],
  Z: [
    [
      { x: 0, y: 0 },
      { x: 1, y: 0 },
      { x: 1, y: 1 },
      { x: 2, y: 1 }
    ],
    [
      { x: 2, y: 0 },
      { x: 1, y: 1 },
      { x: 2, y: 1 },
      { x: 1, y: 2 }
    ],
    [
      { x: 0, y: 1 },
      { x: 1, y: 1 },
      { x: 1, y: 2 },
      { x: 2, y: 2 }
    ],
    [
      { x: 1, y: 0 },
      { x: 0, y: 1 },
      { x: 1, y: 1 },
      { x: 0, y: 2 }
    ]
  ],
  J: [
    [
      { x: 0, y: 0 },
      { x: 0, y: 1 },
      { x: 1, y: 1 },
      { x: 2, y: 1 }
    ],
    [
      { x: 1, y: 0 },
      { x: 2, y: 0 },
      { x: 1, y: 1 },
      { x: 1, y: 2 }
    ],
    [
      { x: 0, y: 1 },
      { x: 1, y: 1 },
      { x: 2, y: 1 },
      { x: 2, y: 2 }
    ],
    [
      { x: 1, y: 0 },
      { x: 1, y: 1 },
      { x: 0, y: 2 },
      { x: 1, y: 2 }
    ]
  ],
  L: [
    [
      { x: 2, y: 0 },
      { x: 0, y: 1 },
      { x: 1, y: 1 },
      { x: 2, y: 1 }
    ],
    [
      { x: 1, y: 0 },
      { x: 1, y: 1 },
      { x: 1, y: 2 },
      { x: 2, y: 2 }
    ],
    [
      { x: 0, y: 1 },
      { x: 1, y: 1 },
      { x: 2, y: 1 },
      { x: 0, y: 2 }
    ],
    [
      { x: 0, y: 0 },
      { x: 1, y: 0 },
      { x: 1, y: 1 },
      { x: 1, y: 2 }
    ]
  ]
};

export function createInitialGameState(): GameState {
  return {
    board: createEmptyBoard(),
    activePiece: spawnPiece(randomTetrominoType()),
    nextPiece: randomTetrominoType(),
    score: 0,
    linesCleared: 0,
    status: 'idle'
  };
}

export function resetGame(): GameState {
  return createInitialGameState();
}

export function startGame(state: GameState): GameState {
  if (state.status === 'playing') {
    return state;
  }

  return {
    ...state,
    status: 'playing'
  };
}

export function movePiece(state: GameState, direction: MoveDirection): GameState {
  if (state.status !== 'playing') {
    return state;
  }

  const offset = direction === 'left' ? -1 : 1;
  const nextPiece = {
    ...state.activePiece,
    position: {
      ...state.activePiece.position,
      x: state.activePiece.position.x + offset
    }
  };

  if (hasCollision(state.board, nextPiece)) {
    return state;
  }

  return {
    ...state,
    activePiece: nextPiece
  };
}

export function rotatePiece(state: GameState): GameState {
  if (state.status !== 'playing') {
    return state;
  }

  const nextPiece = {
    ...state.activePiece,
    rotation: (state.activePiece.rotation + 1) % 4
  };

  if (hasCollision(state.board, nextPiece)) {
    return state;
  }

  return {
    ...state,
    activePiece: nextPiece
  };
}

export function dropPiece(state: GameState): GameState {
  if (state.status !== 'playing') {
    return state;
  }

  return advanceGame(state);
}

export function tickGame(state: GameState): GameState {
  if (state.status !== 'playing') {
    return state;
  }

  return advanceGame(state);
}

export function createDisplayBoard(state: GameState): Board {
  return placePieceOnBoard(state.board, state.activePiece);
}

export function createPreviewGrid(type: TetrominoType): Board {
  const preview = Array.from({ length: PREVIEW_SIZE }, () =>
    Array<Cell>(PREVIEW_SIZE).fill(null)
  );

  for (const cell of TETROMINO_SHAPES[type][0]) {
    preview[cell.y][cell.x] = type;
  }

  return preview;
}

function advanceGame(state: GameState): GameState {
  const movedPiece = {
    ...state.activePiece,
    position: {
      ...state.activePiece.position,
      y: state.activePiece.position.y + 1
    }
  };

  if (!hasCollision(state.board, movedPiece)) {
    return {
      ...state,
      activePiece: movedPiece
    };
  }

  return lockActivePiece(state);
}

function lockActivePiece(state: GameState): GameState {
  const boardWithPiece = placePieceOnBoard(state.board, state.activePiece);
  const { board, clearedLines } = clearCompletedLines(boardWithPiece);
  const nextActivePiece = spawnPiece(state.nextPiece);
  const upcomingPiece = randomTetrominoType();

  if (hasCollision(board, nextActivePiece)) {
    return {
      ...state,
      board,
      activePiece: nextActivePiece,
      nextPiece: upcomingPiece,
      score: state.score + SCORE_BY_LINES[clearedLines],
      linesCleared: state.linesCleared + clearedLines,
      status: 'gameOver'
    };
  }

  return {
    ...state,
    board,
    activePiece: nextActivePiece,
    nextPiece: upcomingPiece,
    score: state.score + SCORE_BY_LINES[clearedLines],
    linesCleared: state.linesCleared + clearedLines
  };
}

function clearCompletedLines(board: Board): { board: Board; clearedLines: number } {
  const remainingRows = board.filter((row) => row.some((cell) => cell === null));
  const clearedLines = BOARD_HEIGHT - remainingRows.length;

  if (clearedLines === 0) {
    return {
      board,
      clearedLines: 0
    };
  }

  const nextBoard = [
    ...Array.from({ length: clearedLines }, () => Array<Cell>(BOARD_WIDTH).fill(null)),
    ...remainingRows
  ];

  return {
    board: nextBoard,
    clearedLines
  };
}

function placePieceOnBoard(board: Board, piece: ActivePiece): Board {
  const nextBoard = board.map((row) => [...row]);

  for (const cell of getPieceCells(piece)) {
    if (cell.y >= 0 && cell.y < BOARD_HEIGHT && cell.x >= 0 && cell.x < BOARD_WIDTH) {
      nextBoard[cell.y][cell.x] = piece.type;
    }
  }

  return nextBoard;
}

function hasCollision(board: Board, piece: ActivePiece): boolean {
  return getPieceCells(piece).some((cell) => {
    if (cell.x < 0 || cell.x >= BOARD_WIDTH || cell.y < 0 || cell.y >= BOARD_HEIGHT) {
      return true;
    }

    return board[cell.y][cell.x] !== null;
  });
}

function getPieceCells(piece: ActivePiece): Point[] {
  return TETROMINO_SHAPES[piece.type][piece.rotation].map((cell) => ({
    x: cell.x + piece.position.x,
    y: cell.y + piece.position.y
  }));
}

function spawnPiece(type: TetrominoType): ActivePiece {
  return {
    type,
    rotation: 0,
    position: {
      x: 3,
      y: 0
    }
  };
}

function createEmptyBoard(): Board {
  return Array.from({ length: BOARD_HEIGHT }, () => Array<Cell>(BOARD_WIDTH).fill(null));
}

function randomTetrominoType(): TetrominoType {
  const index = Math.floor(Math.random() * TETROMINO_ORDER.length);
  return TETROMINO_ORDER[index];
}
