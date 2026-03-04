import { FOOD_SCORE, GRID_SIZE, WINNING_SCORE } from "../constants";
import type { GameAction, GameState } from "../types";
import {
  checkIfWillCollide,
  checkIfWillEatFood,
  getNextHeadPosition,
  moveSnake,
  spawnFood,
  validateNewDirection,
} from "./helpers";

export const initialState: GameState = {
  snake: [
    { x: GRID_SIZE / 2, y: GRID_SIZE / 2 },
    { x: GRID_SIZE / 2 - 1, y: GRID_SIZE / 2 },
  ],
  food: undefined,
  direction: "right",
  directionLocked: false,
  score: 0,
  status: "idle",
};

export const gameReducer = (
  state: GameState,
  action: GameAction,
): GameState => {
  switch (action.type) {
    case "START_GAME":
      return startGameReducer(state);
    case "TICK":
      return tickReducer(state);
    case "CHANGE_DIRECTION":
      return changeDirectionReducer(state, action);
    default:
      return state;
  }
};

const startGameReducer = (state: GameState): GameState => {
  return {
    ...initialState,
    status: "running",
    food: spawnFood(state.snake),
  };
};

const tickReducer = (state: GameState): GameState => {
  const nextHeadPosition = getNextHeadPosition(state.snake[0], state.direction);
  const willCollide = checkIfWillCollide(nextHeadPosition, state.snake);

  if (willCollide) {
    return {
      ...state,
      status: "game_over",
    };
  }

  const willEatFood = checkIfWillEatFood(nextHeadPosition, state.food);
  const snake = moveSnake(state.snake, nextHeadPosition, willEatFood);
  const updatedScore = willEatFood ? state.score + FOOD_SCORE : state.score;

  if (updatedScore >= WINNING_SCORE) {
    return {
      ...state,
      snake,
      score: updatedScore,
      status: "game_won",
    };
  }

  return {
    ...state,
    directionLocked: false,
    snake,
    score: updatedScore,
    food: willEatFood ? spawnFood(snake) : state.food,
  };
};

const changeDirectionReducer = (
  state: GameState,
  action: GameAction,
): GameState => {
  if (state.directionLocked || !action.payload?.direction) return state;

  const direction = validateNewDirection(
    state.direction,
    action.payload.direction,
  );

  const shouldLockDirection = direction !== state.direction;

  return { ...state, direction, directionLocked: shouldLockDirection };
};
