import { useEffect, useReducer } from "react";
import { TICK_INTERVAL } from "../constants";
import { gameReducer, initialState } from "../reducers/gameReducer";

const useSnakeGame = () => {
  const [state, dispatch] = useReducer(gameReducer, initialState);

  useEffect(() => {
    if (state.status === "running") {
      const interval = setInterval(() => {
        dispatch({ type: "TICK" });
      }, TICK_INTERVAL);
      return () => clearInterval(interval);
    }
  }, [state.status]);

  const handleChangeDirection = (event: KeyboardEvent) => {
    switch (event.key) {
      case "ArrowUp":
        dispatch({ type: "CHANGE_DIRECTION", payload: { direction: "up" } });
        break;
      case "ArrowDown":
        dispatch({ type: "CHANGE_DIRECTION", payload: { direction: "down" } });
        break;
      case "ArrowLeft":
        dispatch({ type: "CHANGE_DIRECTION", payload: { direction: "left" } });
        break;
      case "ArrowRight":
        dispatch({ type: "CHANGE_DIRECTION", payload: { direction: "right" } });
        break;
    }
  };

  useEffect(() => {
    window.addEventListener("keydown", handleChangeDirection);

    return () => {
      window.removeEventListener("keydown", handleChangeDirection);
    };
  }, []);

  return { state, dispatch };
};

export default useSnakeGame;
