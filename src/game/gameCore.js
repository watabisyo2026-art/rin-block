export const isValidPosition = (map, piece, position) => {
  const [positionY, positionX] = position;

  for (let y = 0; y < piece.matrix.length; y += 1) {
    for (let x = 0; x < piece.matrix[y].length; x += 1) {
      if (!piece.matrix[y][x]) continue;

      const mapY = positionY + y;
      const mapX = positionX + x;
      if (
        mapY < 0 ||
        mapY >= map.length ||
        mapX < 0 ||
        mapX >= map[0].length ||
        map[mapY][mapX].fill === 1
      ) {
        return false;
      }
    }
  }

  return true;
};

export const findGhostPosition = (map, piece, position) => {
  let ghostPosition = [...position];

  while (isValidPosition(map, piece, [ghostPosition[0] + 1, ghostPosition[1]])) {
    ghostPosition = [ghostPosition[0] + 1, ghostPosition[1]];
  }

  return ghostPosition;
};

export const holdPiece = ({ current, next, held, canHold }, createNextPiece) => {
  if (!canHold) return { current, next, held, canHold };

  return {
    current: held || next,
    next: held ? next : createNextPiece(),
    held: current,
    canHold: false
  };
};
