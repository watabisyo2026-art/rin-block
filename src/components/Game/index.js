import React, { useCallback, useEffect, useState } from "react";

import Stage from "../Stage";
import { useInterval } from "../../hooks/useInterval";
import { findGhostPosition, holdPiece, isValidPosition } from "../../game/gameCore";

const STAGE_HEIGHT = 18;
const STAGE_WIDTH = 10;

const PIECES = {
  I: [[0, 0, 0, 0], [1, 1, 1, 1], [0, 0, 0, 0], [0, 0, 0, 0]],
  O: [[1, 1], [1, 1]],
  T: [[0, 0, 0], [1, 1, 1], [0, 1, 0]],
  J: [[0, 1, 0], [0, 1, 0], [1, 1, 0]],
  L: [[0, 1, 0], [0, 1, 0], [0, 1, 1]],
  S: [[0, 1, 1], [1, 1, 0], [0, 0, 0]],
  Z: [[1, 1, 0], [0, 1, 1], [0, 0, 0]]
};

const COLORS = {
  I: "#67e8f9",
  O: "#fcdc4d",
  T: "#c084fc",
  J: "#60a5fa",
  L: "#fb923c",
  S: "#4ade80",
  Z: "#f87171"
};

const createEmptyMap = () =>
  Array.from({ length: STAGE_HEIGHT }, () =>
    Array.from({ length: STAGE_WIDTH }, () => ({ fill: 0, color: "" }))
  );

const createPiece = () => {
  const types = Object.keys(PIECES);
  const type = types[Math.floor(Math.random() * types.length)];
  return {
    type,
    color: COLORS[type],
    matrix: PIECES[type].map(row => [...row])
  };
};

const spawnPosition = piece => [0, Math.floor((STAGE_WIDTH - piece.matrix[0].length) / 2)];

const createInitialGame = () => {
  const current = createPiece();
  return {
    map: createEmptyMap(),
    current,
    next: createPiece(),
    held: null,
    canHold: true,
    position: spawnPosition(current),
    score: 0,
    lines: 0,
    level: 1,
    gameOver: false
  };
};

const placePiece = (map, piece, position) => {
  const nextMap = map.map(row => row.map(cell => ({ ...cell })));
  piece.matrix.forEach((row, y) => {
    row.forEach((fill, x) => {
      if (fill) {
        nextMap[position[0] + y][position[1] + x] = {
          fill: 1,
          color: piece.color
        };
      }
    });
  });
  return nextMap;
};

const clearRows = map => {
  const remaining = map.filter(row => !row.every(cell => cell.fill === 1));
  const cleared = STAGE_HEIGHT - remaining.length;
  const emptyRows = Array.from({ length: cleared }, () =>
    Array.from({ length: STAGE_WIDTH }, () => ({ fill: 0, color: "" }))
  );
  return { map: [...emptyRows, ...remaining], cleared };
};

const Game = ({ stopClick, submitScore, rankingProps }) => {
  const [game, setGame] = useState(createInitialGame);
  const [paused, setPaused] = useState(false);

  const lockPiece = useCallback((state, position) => {
    const placed = placePiece(state.map, state.current, position);
    const result = clearRows(placed);
    const nextCurrent = state.next;
    const nextPosition = spawnPosition(nextCurrent);
    const lines = state.lines + result.cleared;
    const level = Math.floor(lines / 10) + 1;
    const linePoints = [0, 100, 300, 500, 800][result.cleared] || 0;

    return {
      ...state,
      map: result.map,
      current: nextCurrent,
      next: createPiece(),
      position: nextPosition,
      canHold: true,
      lines,
      level,
      score: state.score + linePoints * state.level,
      gameOver: !isValidPosition(result.map, nextCurrent, nextPosition)
    };
  }, []);

  const move = useCallback(direction => {
    setGame(state => {
      if (state.gameOver) return state;
      const delta = direction === "left" ? -1 : 1;
      const nextPosition = [state.position[0], state.position[1] + delta];
      return isValidPosition(state.map, state.current, nextPosition)
        ? { ...state, position: nextPosition }
        : state;
    });
  }, []);

  const softDrop = useCallback(() => {
    setGame(state => {
      if (state.gameOver) return state;
      const nextPosition = [state.position[0] + 1, state.position[1]];
      return isValidPosition(state.map, state.current, nextPosition)
        ? { ...state, position: nextPosition }
        : lockPiece(state, state.position);
    });
  }, [lockPiece]);

  const hardDrop = useCallback(() => {
    setGame(state => {
      if (state.gameOver) return state;
      return lockPiece(
        state,
        findGhostPosition(state.map, state.current, state.position)
      );
    });
  }, [lockPiece]);

  const rotate = useCallback(() => {
    setGame(state => {
      if (state.gameOver) return state;
      const rotatedMatrix = state.current.matrix[0].map((_, index) =>
        state.current.matrix.map(row => row[index]).reverse()
      );
      const rotated = { ...state.current, matrix: rotatedMatrix };
      const kickOffsets = [0, -1, 1, -2, 2];
      const offset = kickOffsets.find(value =>
        isValidPosition(state.map, rotated, [state.position[0], state.position[1] + value])
      );
      return offset === undefined
        ? state
        : {
            ...state,
            current: rotated,
            position: [state.position[0], state.position[1] + offset]
          };
    });
  }, []);

  const hold = useCallback(() => {
    setGame(state => {
      if (state.gameOver || !state.canHold) return state;
      const heldState = holdPiece(state, createPiece);
      const position = spawnPosition(heldState.current);
      return {
        ...state,
        ...heldState,
        position,
        gameOver: !isValidPosition(state.map, heldState.current, position)
      };
    });
  }, []);

  const restartGame = useCallback(() => setGame(createInitialGame()), []);

  useInterval(
    softDrop,
    game.gameOver || paused ? null : Math.max(100, 480 - (game.level - 1) * 35)
  );

  useEffect(() => {
    const handleKeyDown = event => {
      if (paused) return;
      const key = event.key;
      if (["ArrowLeft", "ArrowRight", "ArrowDown", "ArrowUp", " ", "c", "C", "Shift"].includes(key)) {
        event.preventDefault();
      }
      if (key === "ArrowLeft") move("left");
      if (key === "ArrowRight") move("right");
      if (key === "ArrowDown") softDrop();
      if (key === "ArrowUp") rotate();
      if (key === " ") hardDrop();
      if (key === "c" || key === "C" || key === "Shift") hold();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [hardDrop, hold, move, paused, rotate, softDrop]);

  useEffect(() => {
    const pauseWhenHidden = () => setPaused(document.hidden);
    document.addEventListener("visibilitychange", pauseWhenHidden);
    return () => document.removeEventListener("visibilitychange", pauseWhenHidden);
  }, []);

  const ghostPosition = findGhostPosition(game.map, game.current, game.position);

  return (
    <Stage
      map={game.map}
      current={game.current}
      next={game.next}
      held={game.held}
      canHold={game.canHold}
      position={game.position}
      ghostPosition={ghostPosition}
      status={{ lines: game.lines, score: game.score, level: game.level }}
      gameOver={game.gameOver}
      paused={paused}
      restartClick={restartGame}
      stopClick={stopClick}
      submitScore={submitScore}
      rankingProps={rankingProps}
      controls={{
        left: () => move("left"),
        right: () => move("right"),
        down: softDrop,
        rotate,
        hold,
        drop: hardDrop
      }}
    />
  );
};

export default Game;
