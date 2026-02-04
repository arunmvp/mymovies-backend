import { fetchTMDB } from "../utils/fetcher.js";

export const getCelebs = async (req, res) => {
  try {
    const page = req.query.page || 1;

    const data = await fetchTMDB(
      `/person/popular?page=${page}`
    );

    res.status(200).json({
      page: data.page,
      totalPages: data.total_pages,
      results: data.results,
    });
  } catch (error) {
    console.error("Celeb fetch error:", error.message);
    res.status(500).json({
      message: "Celeb fetch failed",
    });
  }
};
