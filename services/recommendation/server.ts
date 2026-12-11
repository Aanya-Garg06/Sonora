import express from "express";

type SongInput = {
  id?: string;
  title?: string;
  artist?: string;
  genre?: string;
  category?: string;
  likesCount?: number;
};

const app = express();
const PORT = Number(process.env.PORT) || 4001;
app.use(express.json({ limit: "10mb" }));

app.get("/health", (_req, res) => {
  res.json({ ok: true, service: "sonora-recommendation-service" });
});

app.post("/recommendations", (req, res) => {
  const songs = Array.isArray(req.body?.songs) ? (req.body.songs as SongInput[]) : [];
  const preferredGenre = typeof req.body?.preferredGenre === "string"
    ? req.body.preferredGenre.toLowerCase().trim()
    : "";

  const ranked = songs
    .filter((song) => song && typeof song.id === "string")
    .map((song) => {
      const genre = String(song.genre || "").toLowerCase();
      const genreMatch = preferredGenre && genre.includes(preferredGenre) ? 100 : 0;
      const popularity = Math.min(50, Math.max(0, Number(song.likesCount) || 0));
      return { song, score: genreMatch + popularity };
    })
    .sort((a, b) => b.score - a.score)
    .slice(0, 12)
    .map(({ song, score }) => ({ ...song, recommendationScore: score }));

  res.json({
    strategy: preferredGenre ? "genre-match + popularity" : "catalogue popularity",
    count: ranked.length,
    recommendations: ranked,
  });
});

app.listen(PORT, "0.0.0.0", () => {
  console.log(`[Sonora Recommendation Service] listening on port ${PORT}`);
});
