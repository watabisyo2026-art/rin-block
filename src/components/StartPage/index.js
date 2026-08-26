import React from "react";
import styled from "styled-components";

import Leaderboard from "../Leaderboard";
import background from "../../images/background.jpg";

const StyledStartPage = styled.main`
  min-height: 100vh;
  padding: 32px 20px;
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 24px;
  color: white;
  background: linear-gradient(rgba(5, 8, 18, 0.74), rgba(5, 8, 18, 0.9)),
    url(${background}) center / cover;
`;

const Title = styled.h1`
  margin: 0;
  color: #fcdc4d;
  font: clamp(3rem, 10vw, 6.5rem) "ZCOOL QingKe HuangYou", sans-serif;
  letter-spacing: 0.08em;
  text-shadow: 0 5px 0 #95190c;
`;

const StartButton = styled.button`
  min-width: 220px;
  padding: 18px 42px;
  border: 2px solid white;
  border-radius: 8px;
  color: #111827;
  background: #fcdc4d;
  font: 1.8rem "ZCOOL QingKe HuangYou", sans-serif;
  cursor: pointer;
  box-shadow: 0 7px 0 #95190c;

  &:hover,
  &:focus-visible {
    transform: translateY(2px);
    box-shadow: 0 5px 0 #95190c;
  }
`;

const Controls = styled.p`
  max-width: 620px;
  margin: 0;
  text-align: center;
  color: #e2e8f0;
  line-height: 1.55;
`;

const StartPage = ({ startClick, rankingProps }) => (
  <StyledStartPage>
    <Title>RIN BLOCK</Title>
    <Controls>
      Move with arrow keys, rotate with ↑, hard drop with Space, and hold with C or Shift.
      Touch controls are available in game.
    </Controls>
    <StartButton onClick={startClick}>PLAY</StartButton>
    <Leaderboard {...rankingProps} />
  </StyledStartPage>
);

export default StartPage;
