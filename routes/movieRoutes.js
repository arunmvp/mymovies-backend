import express from "express";
import {
  getMoviesByTab,
  getFullMovieDetails,
} from "../controller/movieController.js";

const router = express.Router();


router.get("/:tab", getMoviesByTab);
router.get("/:id/full", getFullMovieDetails);

export default router;
