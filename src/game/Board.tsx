import {
  BACKGROUND_COLOR,
  BOARD_SIZE,
  CELL_SIZE,
  FOOD_COLOR,
  GRID_SIZE,
  SNAKE_COLOR,
} from "./constants";
import type { Position } from "./types";

interface BoardProps {
  snake: Position[];
  food?: Position;
}

const Board = ({ snake, food }: BoardProps) => {
  const snakeSet = new Set(snake.map((segment) => `${segment.x},${segment.y}`));
  const cells = [];

  for (let row = 0; row < GRID_SIZE; row++) {
    for (let col = 0; col < GRID_SIZE; col++) {
      const isSnake = snakeSet.has(`${col},${row}`);
      const isFood = food && food.x === col && food.y === row;

      cells.push(
        <div
          key={`${row}-${col}`}
          className="outline outline-1 outline-gray-300"
          style={{
            width: CELL_SIZE + "px",
            height: CELL_SIZE + "px",
            backgroundColor: isSnake
              ? SNAKE_COLOR
              : isFood
                ? FOOD_COLOR
                : BACKGROUND_COLOR,
          }}
        />,
      );
    }
  }

  return (
    <div
      className="flex flex-row flex-wrap outline outline-1 outline-gray-300"
      style={{
        width: BOARD_SIZE + "px",
        height: BOARD_SIZE + "px",
      }}
    >
      {cells}
    </div>
  );
};

export default Board;
