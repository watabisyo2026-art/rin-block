export const normalizePlayerName = name => String(name || "").trim().slice(0, 20);

const SCORE_COLUMNS = "id,player_name,score,lines,level,created_at";

export const createLeaderboardClient = ({ url, anonKey, fetchImpl = fetch }) => {
  const headers = {
    apikey: anonKey,
    Authorization: `Bearer ${anonKey}`
  };

  const fetchTopScores = async () => {
    const query = new URLSearchParams({
      select: SCORE_COLUMNS,
      order: "score.desc,created_at.asc",
      limit: "10"
    });
    const response = await fetchImpl(`${url}/rest/v1/scores?${query.toString()}`, {
      headers: { ...headers, "Accept-Profile": "rin_block" }
    });

    if (!response.ok) throw new Error("ランキングを取得できませんでした");
    return response.json();
  };

  const submitScore = async ({ playerName, score, lines, level }) => {
    const payload = {
      player_name: normalizePlayerName(playerName),
      score: Math.max(0, Math.trunc(Number(score) || 0)),
      lines: Math.max(0, Math.trunc(Number(lines) || 0)),
      level: Math.max(1, Math.trunc(Number(level) || 1))
    };
    const response = await fetchImpl(`${url}/rest/v1/scores`, {
      method: "POST",
      headers: {
        ...headers,
        "Content-Type": "application/json",
        "Content-Profile": "rin_block",
        Prefer: "return=representation"
      },
      body: JSON.stringify(payload)
    });

    if (!response.ok) throw new Error("スコアを保存できませんでした");
    return response.json();
  };

  return { fetchTopScores, submitScore };
};
