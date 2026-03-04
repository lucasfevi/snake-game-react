// @vitest-environment jsdom
import { act, renderHook } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, test, vi } from "vitest";
import { TICK_INTERVAL } from "../constants";
import { initialState } from "../reducers/gameReducer";
import useSnakeGame from "./useSnakeGame";

vi.mock("../reducers/helpers", async (importOriginal) => {
  const actual = await importOriginal();

  return {
    ...(actual as Record<string, unknown>),
    spawnFood: vi.fn().mockReturnValue({ x: 5, y: 5 }),
  };
});

describe("useSnakeGame", () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  test("should initialize with the initial state", () => {
    const { result } = renderHook(() => useSnakeGame());
    expect(result.current.state).toEqual(initialState);
  });

  test("should start the game on START_GAME dispatch", () => {
    const { result } = renderHook(() => useSnakeGame());

    act(() => {
      result.current.dispatch({ type: "START_GAME" });
    });

    expect(result.current.state.status).toBe("running");
    expect(result.current.state.food).toEqual({ x: 5, y: 5 });
  });

  test("should tick at the correct interval when running", () => {
    const { result } = renderHook(() => useSnakeGame());

    act(() => {
      result.current.dispatch({ type: "START_GAME" });
    });

    const snakeBefore = result.current.state.snake;

    act(() => {
      vi.advanceTimersByTime(TICK_INTERVAL);
    });

    expect(result.current.state.snake).not.toEqual(snakeBefore);
  });

  test("should not tick when the game is idle", () => {
    const { result } = renderHook(() => useSnakeGame());
    const snakeBefore = result.current.state.snake;

    act(() => {
      vi.advanceTimersByTime(TICK_INTERVAL * 5);
    });

    expect(result.current.state.snake).toEqual(snakeBefore);
  });

  test("should stop ticking on game over", () => {
    const { result } = renderHook(() => useSnakeGame());

    act(() => {
      result.current.dispatch({ type: "START_GAME" });
    });

    // Advance enough ticks for the snake to hit the wall
    // (starts at x=10 moving right, wall at x=20 → 10 ticks)
    act(() => {
      vi.advanceTimersByTime(TICK_INTERVAL * 10);
    });

    expect(result.current.state.status).toBe("game_over");

    const snakeAfterGameOver = result.current.state.snake;

    act(() => {
      vi.advanceTimersByTime(TICK_INTERVAL * 5);
    });

    expect(result.current.state.snake).toEqual(snakeAfterGameOver);
  });

  test("should change direction on arrow key press", () => {
    const { result } = renderHook(() => useSnakeGame());

    act(() => {
      result.current.dispatch({ type: "START_GAME" });
    });

    act(() => {
      window.dispatchEvent(new KeyboardEvent("keydown", { key: "ArrowDown" }));
    });

    expect(result.current.state.direction).toBe("down");
  });

  test("should ignore non-arrow keys", () => {
    const { result } = renderHook(() => useSnakeGame());

    act(() => {
      result.current.dispatch({ type: "START_GAME" });
    });

    act(() => {
      window.dispatchEvent(new KeyboardEvent("keydown", { key: "Space" }));
    });

    expect(result.current.state.direction).toBe("right");
  });

  test("should clean up the interval on unmount", () => {
    const clearIntervalSpy = vi.spyOn(global, "clearInterval");
    const { result, unmount } = renderHook(() => useSnakeGame());

    act(() => {
      result.current.dispatch({ type: "START_GAME" });
    });

    unmount();

    expect(clearIntervalSpy).toHaveBeenCalled();
    clearIntervalSpy.mockRestore();
  });

  test("should clean up the keydown listener on unmount", () => {
    const removeEventListenerSpy = vi.spyOn(window, "removeEventListener");
    const { unmount } = renderHook(() => useSnakeGame());

    unmount();

    expect(removeEventListenerSpy).toHaveBeenCalledWith(
      "keydown",
      expect.any(Function),
    );
    removeEventListenerSpy.mockRestore();
  });
});
