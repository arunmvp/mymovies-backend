import { fetchTMDB } from "../utils/fetcher.js";

/* MOVIES BY TAB */
export const getMoviesByTab = async (req, res) => {
  try {
    const { tab } = req.params;
    const page = req.query.page || 1;

    const map = {
      popular: "popular",
      upcoming: "upcoming",
      top_rated: "top_rated",
      now_playing: "now_playing",
    };

    if (!map[tab]) {
      return res.status(400).json({ message: "Invalid movie tab" });
    }

    const data = await fetchTMDB(
      `/movie/${map[tab]}?page=${page}`
    );

    res.json({
      page: data.page,
      totalPages: data.total_pages,
      results: data.results,
    });
  } catch (err) {
    console.error("Movie tab error:", err.message);
    res.status(500).json({ message: "Movie fetch failed" });
  }
};

/* FULL MOVIE DETAILS */
export const getFullMovieDetails = async (req, res) => {
  try {
    const id = req.params.id;
    const safe = (p) => p.catch(() => null);

    const [movie, credits, videos, images, similar] = await Promise.all([
      fetchTMDB(`/movie/${id}`),
      safe(fetchTMDB(`/movie/${id}/credits`)),
      safe(fetchTMDB(`/movie/${id}/videos`)),
      safe(fetchTMDB(`/movie/${id}/images`)),
      safe(fetchTMDB(`/movie/${id}/similar`)),
    ]);

    res.json({
      movie,
      cast: credits?.cast || [],
      crew: credits?.crew || [],
      videos: videos?.results || [],
      images: images?.backdrops || [],
      similar: similar?.results || [],
    });
  } catch (err) {
    console.error("Movie detail error:", err.message);
    res.status(500).json({ message: "Movie detail fetch failed" });
  }
};
