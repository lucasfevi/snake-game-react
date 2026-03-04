import type { Dispatch } from "react";
import type { GameAction, GameStatus } from "./types";

interface GameOverlayProps {
  status: GameStatus;
  score: number;
  dispatch: Dispatch<GameAction>;
}

const GameOverlay = ({ status, score, dispatch }: GameOverlayProps) => {
  if (status === "running") return null;

  const dispatchStartGame = () => {
    dispatch({ type: "START_GAME" });
  };

  return (
    <div className="absolute top-0 left-0 w-full h-full flex flex-col items-center justify-center bg-black/80">
      <div className="bg-gray-900 p-4 rounded-md w-[50%] flex flex-col items-center justify-center gap-3 border-1 border-white/50">
        {(status === "game_over" || status === "game_won") && (
          <>
            <p className="text-white text-lg">
              {status === "game_over" && "Game Over!"}
              {status === "game_won" && "You Won!"}
            </p>
            <p className="text-white text-lg">Score: {score}</p>
          </>
        )}
        <button
          className="bg-blue-500 text-white text-xl p-2 rounded-md"
          onClick={dispatchStartGame}
        >
          {status === "idle" ? "Start Game" : "Play Again"}
        </button>
      </div>
    </div>
  );
};

export default GameOverlay;
