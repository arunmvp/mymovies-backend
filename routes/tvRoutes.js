import express from "express";
import { getTVByTab , getFullTVDetails , getSeasonDetails } from "../controller/tvController.js";

const router = express.Router();

router.get("/:tab", getTVByTab);
router.get("/:id/full", getFullTVDetails);
router.get("/:id/season/:season", getSeasonDetails);

export default router;
