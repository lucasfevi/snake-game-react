import { GRID_SIZE } from "../constants";
import type { Direction, Position } from "../types";

export const spawnFood = (snake: Position[]): Position => {
  const snakeSet = new Set(snake.map((segment) => `${segment.x},${segment.y}`));

  const food: Position = {
    x: Math.floor(Math.random() * GRID_SIZE),
    y: Math.floor(Math.random() * GRID_SIZE),
  };

  if (snakeSet.has(`${food.x},${food.y}`)) {
    return spawnFood(snake);
  }

  return food;
};

export const getNextHeadPosition = (
  headPosition: Position,
  direction: Direction,
): Position => {
  return {
    x:
      direction === "right"
        ? headPosition.x + 1
        : direction === "left"
          ? headPosition.x - 1
          : headPosition.x,
    y:
      direction === "down"
        ? headPosition.y + 1
        : direction === "up"
          ? headPosition.y - 1
          : headPosition.y,
  };
};

export const validateNewDirection = (
  currentDirection: Direction,
  newDirection: Direction,
): Direction => {
  if (currentDirection === "up" && newDirection === "down") {
    return currentDirection;
  }

  if (currentDirection === "down" && newDirection === "up") {
    return currentDirection;
  }

  if (currentDirection === "left" && newDirection === "right") {
    return currentDirection;
  }

  if (currentDirection === "right" && newDirection === "left") {
    return currentDirection;
  }

  return newDirection;
};

export const checkIfWillCollide = (
  nextHeadPosition: Position,
  snake: Position[],
): boolean => {
  const snakeSet = new Set(snake.map((segment) => `${segment.x},${segment.y}`));
  const willCollideWithItself = snakeSet.has(
    `${nextHeadPosition.x},${nextHeadPosition.y}`,
  );
  const willCollideWithWall =
    nextHeadPosition.x < 0 ||
    nextHeadPosition.x >= GRID_SIZE ||
    nextHeadPosition.y < 0 ||
    nextHeadPosition.y >= GRID_SIZE;

  return willCollideWithItself || willCollideWithWall;
};

export const checkIfWillEatFood = (
  nextHeadPosition: Position,
  food?: Position,
): boolean => {
  return (
    !!food && nextHeadPosition.x === food.x && nextHeadPosition.y === food.y
  );
};

export const moveSnake = (
  snake: Position[],
  nextHeadPosition: Position,
  willEatFood: boolean,
): Position[] => {
  if (willEatFood) {
    return [nextHeadPosition, ...snake];
  }

  return [nextHeadPosition, ...snake.slice(0, -1)];
};
