import { createLeaderboardClient, normalizePlayerName } from "./leaderboard";

test("normalizePlayerName trims whitespace and limits names to 20 characters", () => {
  expect(normalizePlayerName("  Rin Player  ")).toBe("Rin Player");
  expect(normalizePlayerName("1234567890123456789012345")).toBe("12345678901234567890");
});

test("fetchTopScores reads the top ten rows from the rin_block schema", async () => {
  const rows = [{ id: 1, player_name: "Rin", score: 1200 }];
  const fetchImpl = jest.fn().mockResolvedValue({
    ok: true,
    json: async () => rows
  });
  const client = createLeaderboardClient({
    url: "https://example.supabase.co",
    anonKey: "public-anon-key",
    fetchImpl
  });

  await expect(client.fetchTopScores()).resolves.toEqual(rows);
  expect(fetchImpl).toHaveBeenCalledWith(
    "https://example.supabase.co/rest/v1/scores?select=id%2Cplayer_name%2Cscore%2Clines%2Clevel%2Ccreated_at&order=score.desc%2Ccreated_at.asc&limit=10",
    expect.objectContaining({
      headers: expect.objectContaining({
        apikey: "public-anon-key",
        Authorization: "Bearer public-anon-key",
        "Accept-Profile": "rin_block"
      })
    })
  );
});

test("submitScore writes a normalized score to the rin_block schema", async () => {
  const fetchImpl = jest.fn().mockResolvedValue({
    ok: true,
    json: async () => [{ id: 7 }]
  });
  const client = createLeaderboardClient({
    url: "https://example.supabase.co",
    anonKey: "public-anon-key",
    fetchImpl
  });

  await client.submitScore({ playerName: "  Wata  ", score: 999.8, lines: 4, level: 2 });

  expect(fetchImpl).toHaveBeenCalledWith(
    "https://example.supabase.co/rest/v1/scores",
    expect.objectContaining({
      method: "POST",
      headers: expect.objectContaining({
        "Content-Profile": "rin_block",
        Prefer: "return=representation"
      }),
      body: JSON.stringify({ player_name: "Wata", score: 999, lines: 4, level: 2 })
    })
  );
});
