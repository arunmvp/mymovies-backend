import fetch from "node-fetch";
import { TMDB_BASE_URL } from "../config/tmdb.js";

const IMAGE_BASE = "https://image.tmdb.org/t/p/w500";

export const getLatestNews = async (req, res) => {
  const page = req.query.page || 1;

  try {
    const response = await fetch(
      `${TMDB_BASE_URL}/trending/movie/week?api_key=${process.env.TMDB_API_KEY}&page=${page}`
    );

    if (!response.ok) {
      throw new Error("TMDB error");
    }

    const data = await response.json();

    const news = (data.results || []).map(movie => ({
      id: movie.id,
      title: movie.title,
      overview: movie.overview,
      image: movie.poster_path
        ? `${IMAGE_BASE}${movie.poster_path}`
        : null,
      time: "13 hours ago",
    }));

    res.json({
      page: data.page,
      total_pages: data.total_pages,
      results: news,
    });
  } catch (err) {
    console.error("Latest news error:", err.message);

    // 🔥 IMPORTANT: still return results array
    res.status(500).json({
      page: 1,
      total_pages: 0,
      results: [],
      message: "Failed to fetch latest news",
    });
  }
};


export const getAllNews = async (req, res) => {
  const page = req.query.page || 1;

  try {
    const response = await fetch(
      `${TMDB_BASE_URL}/movie/now_playing?api_key=${process.env.TMDB_API_KEY}&page=${page}`
    );

    if (!response.ok) {
      throw new Error("TMDB error");
    }

    const data = await response.json();

    const news = (data.results || []).map(movie => ({
      id: movie.id,
      title: movie.title,
      overview: movie.overview,
      image: movie.backdrop_path
        ? `${IMAGE_BASE}${movie.backdrop_path}`
        : null,
      time: "13 hours ago",
    }));

    res.json({
      page: data.page,
      total_pages: data.total_pages,
      results: news,
    });
  } catch (err) {
    console.error("All news error:", err.message);

    res.status(500).json({
      page: 1,
      total_pages: 0,
      results: [],
      message: "Failed to fetch all news",
    });
  }
};
