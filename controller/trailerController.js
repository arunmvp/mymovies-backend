import { fetchTMDB } from "../utils/fetcher.js";

export const getUpcomingTrailers = async (req, res) => {
  try {
    // 1️⃣ Get upcoming movies
    const movies = await fetchTMDB("/movie/upcoming?page=1");

    if (!movies?.results) {
      return res.status(200).json([]);
    }

    const limited = movies.results.slice(0, 15);

    // 2️⃣ Fetch trailers safely
    const trailers = await Promise.all(
      limited.map(async (movie) => {
        try {
          const videoData = await fetchTMDB(
            `/movie/${movie.id}/videos`
          );

          const trailer = videoData?.results?.find(
            (v) => v.site === "YouTube" && v.type === "Trailer"
          );

          if (!trailer) return null;

          return {
            id: movie.id,
            title: movie.title,
            backdrop: movie.backdrop_path,
            youtubeKey: trailer.key,
          };
        } catch (err) {
          // ❗ DO NOT CRASH ENTIRE API
          console.error(
            `Trailer fetch failed for movie ${movie.id}`
          );
          return null;
        }
      })
    );

    res.status(200).json(trailers.filter(Boolean));
  } catch (error) {
    console.error("Upcoming trailer error:", error.message);
    res.status(500).json({
      message: "Upcoming trailer fetch failed",
    });
  }
};
