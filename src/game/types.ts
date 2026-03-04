export type GameStatus = "idle" | "running" | "game_over" | "game_won";

export type Direction = "up" | "down" | "left" | "right";

export type Position = { x: number; y: number };

export interface GameState {
  snake: Position[];
  direction: Direction;
  directionLocked: boolean;
  food?: Position;
  score: number;
  status: GameStatus;
}

export interface GameAction {
  type: "START_GAME" | "TICK" | "CHANGE_DIRECTION";
  payload?: {
    direction?: Direction;
  };
}
