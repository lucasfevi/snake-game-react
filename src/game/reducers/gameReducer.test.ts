import { describe, expect, test, vi } from "vitest";
import type { GameState } from "../types";
import { gameReducer, initialState } from "./gameReducer";

vi.mock("./helpers", async (importOriginal) => {
  const actual = await importOriginal();

  return {
    ...(actual as Record<string, unknown>),
    spawnFood: vi.fn().mockReturnValue({ x: 5, y: 5 }),
  };
});

describe("gameReducer", () => {
  describe("startGameReducer", () => {
    test("should return the initial state with the status running and the food spawned", () => {
      const state = gameReducer(initialState, { type: "START_GAME" });

      expect(state).toEqual({
        ...initialState,
        status: "running",
        food: { x: 5, y: 5 },
      });
    });
  });

  describe("tickReducer", () => {
    test("should return the state with the status game_over if the snake will collide with itself", () => {
      const gameState: GameState = {
        ...initialState,
        snake: [
          { x: 10, y: 10 },
          { x: 9, y: 10 },
          { x: 9, y: 9 },
          { x: 10, y: 9 },
        ],
        direction: "up",
        directionLocked: true,
        food: { x: 5, y: 5 },
        score: 0,
        status: "running",
      };

      const state = gameReducer(gameState, { type: "TICK" });

      expect(state).toEqual({
        ...gameState,
        status: "game_over",
      });
    });

    test("should return the state with the status game_won if the snake will eat the food and the score is greater than the winning score", () => {
      const gameState: GameState = {
        ...initialState,
        snake: [
          { x: 10, y: 10 },
          { x: 9, y: 10 },
        ],
        food: { x: 11, y: 10 },
        direction: "right",
        directionLocked: true,
        score: 27,
        status: "running",
      };

      const state = gameReducer(gameState, { type: "TICK" });

      expect(state).toEqual({
        ...gameState,
        snake: [
          { x: 11, y: 10 },
          { x: 10, y: 10 },
          { x: 9, y: 10 },
        ],
        score: 30,
        status: "game_won",
      });
    });

    test("should return the state with the direction locked to false and the snake moved", () => {
      const gameState: GameState = {
        ...initialState,
        snake: [
          { x: 10, y: 10 },
          { x: 9, y: 10 },
        ],
        direction: "right",
        directionLocked: true,
        food: { x: 5, y: 5 },
        score: 0,
        status: "running",
      };

      const state = gameReducer(gameState, { type: "TICK" });

      expect(state).toEqual({
        ...gameState,
        directionLocked: false,
        snake: [
          { x: 11, y: 10 },
          { x: 10, y: 10 },
        ],
      });
    });

    test("should return the state with the food spawned and score updated when the snake will eat food", () => {
      const gameState: GameState = {
        ...initialState,
        snake: [
          { x: 10, y: 10 },
          { x: 9, y: 10 },
        ],
        direction: "right",
        directionLocked: true,
        food: { x: 11, y: 10 },
        score: 0,
        status: "running",
      };

      const state = gameReducer(gameState, { type: "TICK" });

      expect(state).toEqual({
        ...gameState,
        directionLocked: false,
        snake: [
          { x: 11, y: 10 },
          { x: 10, y: 10 },
          { x: 9, y: 10 },
        ],
        score: 3,
        food: { x: 5, y: 5 },
        status: "running",
      });
    });
  });

  describe("changeDirectionReducer", () => {
    test("should return the state with the direction locked to true if the direction is valid", () => {
      const gameState: GameState = {
        ...initialState,
        direction: "right",
        directionLocked: false,
        food: { x: 5, y: 5 },
        score: 0,
        status: "running",
      };

      const state = gameReducer(gameState, {
        type: "CHANGE_DIRECTION",
        payload: { direction: "up" },
      });

      expect(state).toEqual({
        ...gameState,
        direction: "up",
        directionLocked: true,
      });
    });

    test("should return the state with the direction locked to false if the direction is invalid", () => {
      const gameState: GameState = {
        ...initialState,
        direction: "right",
        directionLocked: false,
        food: { x: 5, y: 5 },
        score: 0,
        status: "running",
      };

      const state = gameReducer(gameState, {
        type: "CHANGE_DIRECTION",
        payload: { direction: "left" },
      });

      expect(state).toEqual({
        ...gameState,
        direction: "right",
        directionLocked: false,
      });
    });
  });
});
