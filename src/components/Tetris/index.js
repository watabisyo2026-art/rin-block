import React, { useCallback, useEffect, useMemo, useState } from "react";

import StartPage from "../StartPage";
import Game from "../Game";
import { createLeaderboardClient } from "../../services/leaderboard";

const Tetris = () => {
  const [running, setRunning] = useState(false);
  const [scores, setScores] = useState([]);
  const [rankingState, setRankingState] = useState({ loading: false, error: "" });

  const supabaseUrl = process.env.REACT_APP_SUPABASE_URL;
  const supabaseAnonKey = process.env.REACT_APP_SUPABASE_ANON_KEY;
  const demoMode = !supabaseUrl || !supabaseAnonKey;
  const leaderboard = useMemo(
    () =>
      demoMode
        ? null
        : createLeaderboardClient({ url: supabaseUrl, anonKey: supabaseAnonKey }),
    [demoMode, supabaseAnonKey, supabaseUrl]
  );

  const refreshScores = useCallback(async () => {
    if (!leaderboard) return [];
    setRankingState({ loading: true, error: "" });
    try {
      const rows = await leaderboard.fetchTopScores();
      setScores(rows);
      setRankingState({ loading: false, error: "" });
      return rows;
    } catch (error) {
      setRankingState({ loading: false, error: error.message });
      return [];
    }
  }, [leaderboard]);

  useEffect(() => {
    refreshScores();
  }, [refreshScores]);

  const submitScore = useCallback(
    async result => {
      if (!leaderboard) return;
      await leaderboard.submitScore(result);
      await refreshScores();
    },
    [leaderboard, refreshScores]
  );

  const rankingProps = {
    scores,
    loading: rankingState.loading,
    error: rankingState.error,
    demoMode
  };

  return running ? (
    <Game
      stopClick={() => setRunning(false)}
      submitScore={submitScore}
      rankingProps={rankingProps}
    />
  ) : (
    <StartPage startClick={() => setRunning(true)} rankingProps={rankingProps} />
  );
};

export default Tetris;
