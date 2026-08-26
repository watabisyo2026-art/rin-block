import React, { useState } from "react";
import styled from "styled-components";

import Leaderboard from "../Leaderboard";
import { normalizePlayerName } from "../../services/leaderboard";

const Overlay = styled.div`
  position: fixed;
  inset: 0;
  z-index: 100;
  padding: 18px;
  box-sizing: border-box;
  display: flex;
  justify-content: center;
  align-items: center;
  overflow-y: auto;
  background: rgba(0, 0, 0, 0.82);
`;

const Dialog = styled.div`
  width: min(92vw, 760px);
  max-height: 94vh;
  padding: 22px;
  box-sizing: border-box;
  overflow-y: auto;
  border: 3px solid white;
  border-radius: 12px;
  color: white;
  background: #080c18;
`;

const Title = styled.h2`
  margin: 0 0 14px;
  text-align: center;
  color: #fcdc4d;
  font: 2.2rem "ZCOOL QingKe HuangYou", sans-serif;
`;

const Score = styled.p`
  margin: 0 0 18px;
  text-align: center;
  font-size: 1.1rem;
`;

const Content = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 18px;
  align-items: start;

  @media (max-width: 620px) {
    grid-template-columns: 1fr;
  }
`;

const Form = styled.form`
  display: grid;
  gap: 10px;

  label {
    color: #cbd5e1;
  }

  input {
    padding: 12px;
    border: 2px solid #94a3b8;
    border-radius: 6px;
    font-size: 1rem;
  }
`;

const Button = styled.button`
  padding: 11px 14px;
  border: 2px solid white;
  border-radius: 7px;
  color: ${props => (props.primary ? "#111827" : "white")};
  background: ${props => (props.primary ? "#fcdc4d" : "transparent")};
  font-weight: 700;
  cursor: pointer;

  &:disabled {
    opacity: 0.5;
    cursor: default;
  }
`;

const Actions = styled.div`
  margin-top: 18px;
  display: flex;
  justify-content: center;
  flex-wrap: wrap;
  gap: 10px;
`;

const Notice = styled.p`
  min-height: 1.4em;
  margin: 0;
  color: ${props => (props.error ? "#fca5a5" : "#86efac")};
`;

const LoseGame = ({ status, restartClick, stopClick, submitScore, rankingProps }) => {
  const [playerName, setPlayerName] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [message, setMessage] = useState("");

  const handleSubmit = async event => {
    event.preventDefault();
    const normalizedName = normalizePlayerName(playerName);
    if (!normalizedName) {
      setMessage("Enter a player name.");
      return;
    }
    if (rankingProps.demoMode) {
      setSubmitted(true);
      setMessage("Demo mode: score kept locally for this game only.");
      return;
    }

    setSubmitting(true);
    setMessage("");
    try {
      await submitScore({ playerName: normalizedName, ...status });
      setSubmitted(true);
      setMessage("Score saved!");
    } catch (error) {
      setMessage(error.message || "Could not save score.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Overlay role="presentation">
      <Dialog role="dialog" aria-modal="true" aria-labelledby="game-over-title">
        <Title id="game-over-title">GAME OVER</Title>
        <Score>
          Score <strong>{status.score}</strong> · Level {status.level} · Lines {status.lines}
        </Score>
        <Content>
          <Form onSubmit={handleSubmit}>
            <label htmlFor="player-name">Player name</label>
            <input
              id="player-name"
              value={playerName}
              onChange={event => setPlayerName(event.target.value)}
              maxLength={20}
              autoComplete="nickname"
              autoFocus
              disabled={submitted || submitting}
              placeholder="Rin Player"
            />
            <Button primary type="submit" disabled={submitted || submitting}>
              {submitting ? "Saving…" : rankingProps.demoMode ? "Keep demo score" : "Submit score"}
            </Button>
            <Notice error={Boolean(message) && !submitted} role="status">{message}</Notice>
          </Form>
          <Leaderboard {...rankingProps} compact />
        </Content>
        <Actions>
          <Button primary onClick={restartClick}>Play again</Button>
          <Button onClick={stopClick}>Back to rankings</Button>
        </Actions>
      </Dialog>
    </Overlay>
  );
};

export default LoseGame;
