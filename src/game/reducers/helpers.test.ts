import { describe, expect, test } from "vitest";
import { GRID_SIZE } from "../constants";
import type { Direction, Position } from "../types";
import {
  checkIfWillCollide,
  checkIfWillEatFood,
  getNextHeadPosition,
  moveSnake,
  spawnFood,
  validateNewDirection,
} from "./helpers";

describe("helpers", () => {
  describe("spawnFood", () => {
    test("should spawn food at a different position than the snake", () => {
      const snake: Position[] = [
        { x: 10, y: 10 },
        { x: 9, y: 10 },
      ];

      const food = spawnFood(snake);

      expect(food).not.toEqual({ x: 10, y: 10 });
      expect(food).not.toEqual({ x: 9, y: 10 });
    });
  });

  describe("getNextHeadPosition", () => {
    test.each([
      { direction: "right", expected: { x: 11, y: 10 } },
      { direction: "left", expected: { x: 9, y: 10 } },
      { direction: "up", expected: { x: 10, y: 9 } },
      { direction: "down", expected: { x: 10, y: 11 } },
    ])(
      "when the direction is $direction, it should return the next head position",
      ({ direction, expected }) => {
        const headPosition: Position = { x: 10, y: 10 };
        const nextHeadPosition = getNextHeadPosition(
          headPosition,
          direction as Direction,
        );

        expect(nextHeadPosition).toEqual(expected);
      },
    );
  });

  describe("validateNewDirection", () => {
    test("should able to change the direction", () => {
      expect(validateNewDirection("right", "up")).toEqual("up");
      expect(validateNewDirection("left", "down")).toEqual("down");
      expect(validateNewDirection("up", "left")).toEqual("left");
      expect(validateNewDirection("down", "right")).toEqual("right");
    });

    test("should not able to reverse the direction", () => {
      expect(validateNewDirection("right", "left")).toEqual("right");
      expect(validateNewDirection("left", "right")).toEqual("left");
      expect(validateNewDirection("up", "down")).toEqual("up");
      expect(validateNewDirection("down", "up")).toEqual("down");
    });
  });

  describe("checkIfWillCollide", () => {
    test("should return true if the snake will collide with itself", () => {
      const snake: Position[] = [
        { x: 10, y: 10 },
        { x: 9, y: 10 },
        { x: 9, y: 9 },
        { x: 10, y: 9 },
      ];

      const nextHeadPosition: Position = { x: 10, y: 9 };
      const willCollide = checkIfWillCollide(nextHeadPosition, snake);

      expect(willCollide).toEqual(true);
    });

    test("should return true if the snake will collide with the wall", () => {
      const snake: Position[] = [
        { x: 0, y: 10 },
        { x: 1, y: 10 },
      ];

      expect(checkIfWillCollide({ x: -1, y: 10 }, snake)).toEqual(true);
      expect(checkIfWillCollide({ x: 11, y: -1 }, snake)).toEqual(true);
      expect(checkIfWillCollide({ x: GRID_SIZE, y: 10 }, snake)).toEqual(true);
      expect(checkIfWillCollide({ x: 10, y: GRID_SIZE }, snake)).toEqual(true);
    });

    test("should return false if the snake will not collide with the wall or itself", () => {
      const snake: Position[] = [
        { x: 10, y: 10 },
        { x: 9, y: 10 },
      ];
      expect(checkIfWillCollide({ x: 11, y: 10 }, snake)).toEqual(false);
      expect(checkIfWillCollide({ x: 9, y: 11 }, snake)).toEqual(false);
    });
  });

  describe("checkIfWillEatFood", () => {
    test("should return true if the snake will eat food", () => {
      const nextHeadPosition: Position = { x: 10, y: 10 };
      const food: Position = { x: 10, y: 10 };
      expect(checkIfWillEatFood(nextHeadPosition, food)).toEqual(true);
    });

    test("should return false if the snake will not eat food", () => {
      const nextHeadPosition: Position = { x: 10, y: 10 };
      const food: Position = { x: 11, y: 10 };
      expect(checkIfWillEatFood(nextHeadPosition, food)).toEqual(false);
    });
  });

  describe("moveSnake", () => {
    test("should move the snake to the next position", () => {
      const snake: Position[] = [
        { x: 10, y: 10 },
        { x: 10, y: 9 },
      ];
      const nextHeadPosition: Position = { x: 10, y: 11 };
      const willEatFood = false;
      const newSnake = moveSnake(snake, nextHeadPosition, willEatFood);

      expect(newSnake).toEqual([
        { x: 10, y: 11 },
        { x: 10, y: 10 },
      ]);
    });

    test("when the snake eats food, it should grow in size", () => {
      const snake: Position[] = [
        { x: 10, y: 10 },
        { x: 10, y: 9 },
      ];
      const nextHeadPosition: Position = { x: 10, y: 11 };
      const willEatFood = true;
      const newSnake = moveSnake(snake, nextHeadPosition, willEatFood);

      expect(newSnake).toEqual([
        { x: 10, y: 11 },
        { x: 10, y: 10 },
        { x: 10, y: 9 },
      ]);
    });
  });
});
