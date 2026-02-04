import { fetchTMDB } from "../utils/fetcher.js";


/* TV BY TAB */
export const getTVByTab = async (req, res) => {
  try {
    const { tab } = req.params;
    const page = req.query.page || 1;

    const map = {
      popular: "popular",
      top_rated: "top_rated",
      on_the_air: "on_the_air",
      airing_today: "airing_today",
    };

    if (!map[tab]) {
      return res.status(400).json({ message: "Invalid TV tab" });
    }

    const data = await fetchTMDB(
      `/tv/${map[tab]}?page=${page}`
    );

    res.json({
      page: data.page,
      totalPages: data.total_pages,
      results: data.results,
    });
  } catch (err) {
    console.error("TV tab error:", err.message);
    res.status(500).json({ message: "TV fetch failed" });
  }
};


/* FULL TV DETAILS */
export const getFullTVDetails = async (req, res) => {
  try {
    const id = req.params.id;
    const safe = (p) => p.catch(() => null);

    const [tv, credits, videos, images, similar] = await Promise.all([
      fetchTMDB(`/tv/${id}`),
      safe(fetchTMDB(`/tv/${id}/credits`)),
      safe(fetchTMDB(`/tv/${id}/videos`)),
      safe(fetchTMDB(`/tv/${id}/images`)),
      safe(fetchTMDB(`/tv/${id}/similar`)),
    ]);

    res.json({
      tv,
      cast: credits?.cast || [],
      crew: credits?.crew || [],
      videos: videos?.results || [],
      images: images?.backdrops || [],
      similar: similar?.results || [],
      seasons: tv.seasons || [],
    });
  } catch {
    res.status(500).json({ message: "TV detail fetch failed" });
  }
};

/* SEASON DETAILS */
export const getSeasonDetails = async (req, res) => {
  try {
    const { id, season } = req.params;
    const data = await fetchTMDB(`/tv/${id}/season/${season}`);
    res.json(data);
  } catch {
    res.status(500).json({ message: "Season fetch failed" });
  }
};
