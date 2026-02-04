import express from "express";
import { getCelebs } from "../controller/celebController.js";

const router = express.Router();
router.get("/", getCelebs);
export default router;
