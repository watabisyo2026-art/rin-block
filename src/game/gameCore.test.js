import { findGhostPosition, holdPiece } from "./gameCore";

const emptyCell = () => ({ fill: 0, color: [] });
const createMap = (height = 6, width = 4) =>
  Array.from({ length: height }, () => Array.from({ length: width }, emptyCell));

const square = {
  matrix: [
    [1, 1],
    [1, 1]
  ],
  color: "#5de4c7",
  type: "O"
};

test("findGhostPosition stops immediately above occupied cells", () => {
  const map = createMap();
  map[5][1] = { fill: 1, color: "#fff" };
  map[5][2] = { fill: 1, color: "#fff" };

  expect(findGhostPosition(map, square, [0, 1])).toEqual([3, 1]);
});

test("holdPiece stores the current piece and promotes next only once per turn", () => {
  const current = { type: "T", matrix: [[1, 1, 1]], color: "#a78bfa" };
  const next = { type: "I", matrix: [[1, 1, 1, 1]], color: "#67e8f9" };
  const replacement = { type: "L", matrix: [[1, 0], [1, 1]], color: "#fb923c" };

  expect(
    holdPiece({ current, next, held: null, canHold: true }, () => replacement)
  ).toEqual({
    current: next,
    next: replacement,
    held: current,
    canHold: false
  });
});
