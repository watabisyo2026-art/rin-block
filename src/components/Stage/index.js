import React from "react";
import styled from "styled-components";

import background from "../../images/background.jpg";
import LoseGame from "../LoseGame";

const Shell = styled.main`
  min-height: 100vh;
  padding: 16px;
  box-sizing: border-box;
  color: white;
  background: linear-gradient(rgba(3, 7, 18, 0.7), rgba(3, 7, 18, 0.9)),
    url(${background}) center / cover fixed;
`;

const Title = styled.h1`
  margin: 0 0 12px;
  text-align: center;
  color: #fcdc4d;
  font: clamp(2rem, 5vw, 3.6rem) "ZCOOL QingKe HuangYou", sans-serif;
  letter-spacing: 0.08em;
  text-shadow: 0 3px 0 #95190c;
`;

const Layout = styled.div`
  display: grid;
  grid-template-columns: minmax(130px, 190px) auto minmax(150px, 210px);
  justify-content: center;
  align-items: start;
  gap: 14px;

  @media (max-width: 760px) {
    width: 100%;
    max-width: 440px;
    margin: 0 auto;
    display: flex;
    flex-direction: column;
    align-items: center;
  }
`;

const Side = styled.aside`
  display: flex;
  flex-direction: column;
  gap: 12px;
  grid-column: ${props => (props.order === 1 ? 1 : 3)};
  grid-row: 1 / span 2;

  @media (max-width: 760px) {
    width: 100%;
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    align-items: stretch;
    order: ${props => (props.order === 1 ? 1 : 4)};
  }
`;

const BoardWrap = styled.section`
  position: relative;
  grid-column: 2;
  grid-row: 1;

  @media (max-width: 760px) {
    order: 2;
    justify-self: center;
  }
`;

const Paused = styled.div`
  position: absolute;
  inset: 0;
  z-index: 5;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #fcdc4d;
  background: rgba(0, 0, 0, 0.7);
  font: 2rem "ZCOOL QingKe HuangYou", sans-serif;
`;

const Board = styled.div`
  width: min(42vw, 360px);
  aspect-ratio: 10 / 18;
  display: grid;
  grid-template-columns: repeat(10, 1fr);
  grid-template-rows: repeat(18, 1fr);
  overflow: hidden;
  border: 3px solid white;
  background: rgba(0, 0, 0, 0.88);
  box-shadow: 0 14px 40px rgba(0, 0, 0, 0.55);

  @media (max-width: 760px) {
    width: min(86vw, 340px);
  }
`;

const Cell = styled.div`
  box-sizing: border-box;
  border-top: 1px solid rgba(255, 255, 255, 0.055);
  border-left: 1px solid rgba(255, 255, 255, 0.055);
  background: ${props => props.color || "transparent"};
  box-shadow: ${props =>
    props.ghost ? `inset 0 0 0 2px ${props.ghostColor}` : props.color ? "inset 2px 2px rgba(255,255,255,.22), inset -2px -2px rgba(0,0,0,.2)" : "none"};
`;

const Card = styled.section`
  min-width: 112px;
  padding: 10px;
  box-sizing: border-box;
  border: 2px solid rgba(255, 255, 255, 0.8);
  border-radius: 8px;
  background: rgba(0, 0, 0, 0.84);
  text-align: center;
`;

const Label = styled.h2`
  margin: 0 0 8px;
  color: #fcdc4d;
  font: 1rem "ZCOOL QingKe HuangYou", sans-serif;
  letter-spacing: 0.1em;
`;

const PreviewGrid = styled.div`
  width: 76px;
  height: 76px;
  margin: auto;
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  grid-template-rows: repeat(4, 1fr);
`;

const PreviewCell = styled.div`
  background: ${props => props.color || "transparent"};
  box-shadow: ${props => (props.color ? "inset 1px 1px rgba(255,255,255,.25)" : "none")};
`;

const Stats = styled.dl`
  margin: 0;
  display: grid;
  gap: 8px;

  div {
    display: flex;
    justify-content: space-between;
    gap: 12px;
  }

  dt {
    color: #cbd5e1;
  }

  dd {
    margin: 0;
    color: #fcdc4d;
    font-weight: 700;
  }
`;

const Controls = styled.div`
  width: min(92vw, 440px);
  margin: 14px auto 0;
  display: grid;
  grid-column: 2;
  grid-row: 2;
  grid-template-columns: repeat(5, 1fr);
  gap: 7px;
  touch-action: manipulation;

  @media (max-width: 760px) {
    width: 100%;
    order: 3;
  }
`;

const ControlButton = styled.button`
  min-height: 48px;
  padding: 8px 4px;
  border: 2px solid rgba(255, 255, 255, 0.85);
  border-radius: 8px;
  color: white;
  background: rgba(8, 12, 24, 0.92);
  font: 700 0.9rem sans-serif;
  cursor: pointer;
  user-select: none;

  &:active {
    color: #111827;
    background: #fcdc4d;
  }

  &:disabled {
    opacity: 0.42;
  }
`;

const ExitButton = styled.button`
  width: 100%;
  padding: 9px;
  border: 1px solid #94a3b8;
  border-radius: 6px;
  color: #e2e8f0;
  background: transparent;
  cursor: pointer;

  @media (max-width: 760px) {
    grid-column: 1 / -1;
  }
`;

const matrixValue = (piece, position, y, x) =>
  Boolean(piece.matrix[y - position[0]] && piece.matrix[y - position[0]][x - position[1]]);

const Preview = ({ title, piece, disabled }) => {
  const cells = Array.from({ length: 16 }, (_, index) => {
    const y = Math.floor(index / 4);
    const x = index % 4;
    const offsetY = piece ? Math.floor((4 - piece.matrix.length) / 2) : 0;
    const offsetX = piece ? Math.floor((4 - piece.matrix[0].length) / 2) : 0;
    const filled =
      piece &&
      piece.matrix[y - offsetY] &&
      piece.matrix[y - offsetY][x - offsetX];
    return <PreviewCell key={index} color={filled ? piece.color : ""} />;
  });

  return (
    <Card aria-label={`${title} piece`} style={disabled ? { opacity: 0.5 } : undefined}>
      <Label>{title}</Label>
      <PreviewGrid>{cells}</PreviewGrid>
    </Card>
  );
};

const Stage = ({
  map,
  current,
  next,
  held,
  canHold,
  position,
  ghostPosition,
  status,
  gameOver,
  paused,
  restartClick,
  stopClick,
  submitScore,
  rankingProps,
  controls
}) => (
  <Shell>
    <Title>RIN BLOCK</Title>
    <Layout>
      <Side order={1}>
        <Preview title="HOLD" piece={held} disabled={!canHold} />
        <Preview title="NEXT" piece={next} />
      </Side>
      <BoardWrap>
        {paused && <Paused>PAUSED</Paused>}
        <Board role="grid" aria-label="RIN BLOCK game board">
          {map.map((row, y) =>
            row.map((cell, x) => {
              const active = matrixValue(current, position, y, x);
              const ghost =
                !active && !cell.fill && matrixValue(current, ghostPosition, y, x);
              return (
                <Cell
                  role="gridcell"
                  key={`${y}-${x}`}
                  color={active ? current.color : cell.fill ? cell.color : ""}
                  ghost={ghost}
                  ghostColor={current.color}
                />
              );
            })
          )}
        </Board>
      </BoardWrap>
      <Controls aria-label="Touch controls">
        <ControlButton onClick={controls.left} aria-label="Move left">←</ControlButton>
        <ControlButton onClick={controls.rotate} aria-label="Rotate">↻</ControlButton>
        <ControlButton onClick={controls.right} aria-label="Move right">→</ControlButton>
        <ControlButton onClick={controls.down} aria-label="Soft drop">↓</ControlButton>
        <ControlButton onClick={controls.hold} disabled={!canHold} aria-label="Hold piece">HOLD</ControlButton>
        <ControlButton onClick={controls.drop} aria-label="Hard drop" style={{ gridColumn: "1 / -1" }}>DROP</ControlButton>
      </Controls>
      <Side order={2}>
        <Card>
          <Label>STATUS</Label>
          <Stats>
            <div><dt>Score</dt><dd>{status.score}</dd></div>
            <div><dt>Level</dt><dd>{status.level}</dd></div>
            <div><dt>Lines</dt><dd>{status.lines}</dd></div>
          </Stats>
        </Card>
        <Card>
          <Label>KEYS</Label>
          <small>← → move · ↑ rotate<br />↓ soft drop · Space drop<br />C / Shift hold</small>
        </Card>
        <ExitButton onClick={stopClick}>Back to rankings</ExitButton>
      </Side>
    </Layout>
    {gameOver && (
      <LoseGame
        status={status}
        restartClick={restartClick}
        stopClick={stopClick}
        submitScore={submitScore}
        rankingProps={rankingProps}
      />
    )}
  </Shell>
);

export default Stage;
