import { TMDB_BASE_URL } from "../config/tmdb.js";

export const fetchTMDB = async (url) => {
  const joiner = url.includes("?") ? "&" : "?";

  const res = await fetch(
    `${TMDB_BASE_URL}${url}${joiner}api_key=${process.env.TMDB_API_KEY}`
  );

  if (!res.ok) {
    const text = await res.text();
    throw new Error(text);
  }

  return res.json();
};
