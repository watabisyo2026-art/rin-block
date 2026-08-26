import React from "react";
import styled from "styled-components";

const Panel = styled.section`
  width: 100%;
  max-width: 360px;
  padding: 18px;
  box-sizing: border-box;
  color: #f8fafc;
  background: rgba(8, 12, 24, 0.92);
  border: 2px solid rgba(255, 255, 255, 0.75);
  border-radius: 10px;
`;

const Heading = styled.h2`
  margin: 0 0 12px;
  color: #fcdc4d;
  font: 1.35rem "ZCOOL QingKe HuangYou", sans-serif;
  letter-spacing: 0.08em;
`;

const List = styled.ol`
  margin: 0;
  padding-left: 2rem;
`;

const Row = styled.li`
  padding: 4px 0;

  span {
    display: inline-flex;
    width: calc(100% - 8px);
    justify-content: space-between;
    gap: 16px;
  }
`;

const Message = styled.p`
  margin: 0;
  color: #cbd5e1;
  line-height: 1.4;
`;

const Leaderboard = ({ scores = [], loading, error, demoMode, compact = false }) => (
  <Panel aria-label="Top 10 rankings" style={compact ? { padding: 12 } : undefined}>
    <Heading>TOP 10</Heading>
    {demoMode && <Message>Local/demo mode — Supabase is not configured.</Message>}
    {!demoMode && loading && <Message>Loading rankings…</Message>}
    {!demoMode && error && <Message role="alert">{error}</Message>}
    {!demoMode && !loading && !error && scores.length === 0 && (
      <Message>No scores yet. Be the first!</Message>
    )}
    {!demoMode && scores.length > 0 && (
      <List>
        {scores.slice(0, 10).map((entry, index) => (
          <Row key={entry.id || `${entry.player_name}-${entry.score}-${index}`}>
            <span>
              <strong>{entry.player_name}</strong>
              <b>{entry.score}</b>
            </span>
          </Row>
        ))}
      </List>
    )}
  </Panel>
);

export default Leaderboard;
