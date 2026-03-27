import {
  BOARD_HEIGHT,
  BOARD_WIDTH,
  createInitialGameState,
  dropPiece,
  movePiece,
  rotatePiece,
  tickGame
} from './engine';
import type { Board, GameState } from './types';

function createEmptyBoard(): Board {
  return Array.from({ length: BOARD_HEIGHT }, () => Array(BOARD_WIDTH).fill(null));
}

function createState(overrides: Partial<GameState>): GameState {
  return {
    board: createEmptyBoard(),
    activePiece: {
      type: 'T',
      rotation: 0,
      position: { x: 3, y: 0 }
    },
    nextPiece: 'O',
    score: 0,
    linesCleared: 0,
    status: 'playing',
    ...overrides
  };
}

describe('tetris engine', () => {
  it('creates an idle initial game state', () => {
    const gameState = createInitialGameState();

    expect(gameState.board).toHaveLength(BOARD_HEIGHT);
    expect(gameState.board[0]).toHaveLength(BOARD_WIDTH);
    expect(gameState.status).toBe('idle');
  });

  it('moves a piece left and right on an empty board', () => {
    const initialState = createState({});

    const movedLeft = movePiece(initialState, 'left');
    const movedRight = movePiece(initialState, 'right');

    expect(movedLeft.activePiece.position.x).toBe(2);
    expect(movedRight.activePiece.position.x).toBe(4);
  });

  it('prevents movement through the wall', () => {
    const blockedState = createState({
      activePiece: {
        type: 'J',
        rotation: 0,
        position: { x: 0, y: 0 }
      }
    });

    const nextState = movePiece(blockedState, 'left');

    expect(nextState).toEqual(blockedState);
  });

  it('prevents movement into occupied cells', () => {
    const board = createEmptyBoard();
    board[1][6] = 'O';
    const blockedState = createState({ board });

    const nextState = movePiece(blockedState, 'right');

    expect(nextState).toEqual(blockedState);
  });

  it('rotates when there is room', () => {
    const initialState = createState({});

    const nextState = rotatePiece(initialState);

    expect(nextState.activePiece.rotation).toBe(1);
  });

  it('cancels rotation when the rotated piece would collide', () => {
    const board = createEmptyBoard();
    board[2][4] = 'L';
    const blockedState = createState({ board });

    const nextState = rotatePiece(blockedState);

    expect(nextState).toEqual(blockedState);
  });

  it('locks pieces at the floor and clears completed rows', () => {
    const board = createEmptyBoard();
    for (let x = 0; x < BOARD_WIDTH; x += 1) {
      if (x < 3 || x > 6) {
        board[BOARD_HEIGHT - 1][x] = 'J';
      }
    }

    const state = createState({
      board,
      activePiece: {
        type: 'I',
        rotation: 0,
        position: { x: 3, y: BOARD_HEIGHT - 2 }
      }
    });

    const nextState = tickGame(state);

    expect(nextState.score).toBe(100);
    expect(nextState.linesCleared).toBe(1);
    expect(nextState.board[BOARD_HEIGHT - 1].every((cell) => cell === null)).toBe(true);
  });

  it('drops a piece by one row when space is available', () => {
    const initialState = createState({});

    const nextState = dropPiece(initialState);

    expect(nextState.activePiece.position.y).toBe(1);
  });

  it('ends the game when the next piece cannot spawn', () => {
    const board = createEmptyBoard();
    board[0][4] = 'S';
    board[0][5] = 'S';
    board[1][4] = 'S';
    board[1][5] = 'S';

    const state = createState({
      board,
      activePiece: {
        type: 'I',
        rotation: 0,
        position: { x: 3, y: BOARD_HEIGHT - 2 }
      },
      nextPiece: 'O'
    });

    const nextState = tickGame(state);

    expect(nextState.status).toBe('gameOver');
  });
});
