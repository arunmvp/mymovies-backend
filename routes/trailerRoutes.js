import express from "express";
import { getUpcomingTrailers } from "../controller/trailerController.js";

const router = express.Router();

router.get("/upcoming", getUpcomingTrailers);

export default router;
