import express from "express";
import { getLatestNews, getAllNews } from "../controller/newsController.js";

const router = express.Router();

router.get("/latest", getLatestNews);
router.get("/", getAllNews);

export default router;