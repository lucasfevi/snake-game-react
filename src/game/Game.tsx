import Board from "./Board";
import GameOverlay from "./GameOverlay";
import { BOARD_SIZE } from "./constants";
import useSnakeGame from "./hooks/useSnakeGame";

const Game = () => {
  // Context omitted intentionally — props are one level deep,
  // so the indirection isn't justified here.
  const { state, dispatch } = useSnakeGame();

  return (
    <div className="flex flex-col items-center w-full h-full">
      <h1 className="text-2xl font-bold text-center mb-4">Snake Game</h1>

      <div className="flex flex-col justify-center">
        <div className="mb-2">Score: {state.score}</div>
        <div className={`w-[${BOARD_SIZE}px] h-[${BOARD_SIZE}px] relative`}>
          <Board snake={state.snake} food={state.food} />
          <GameOverlay
            status={state.status}
            score={state.score}
            dispatch={dispatch}
          />
        </div>
      </div>
    </div>
  );
};

export default Game;
