import express from "express";
import {
  getSlangs,
  randomSlang,
  createSlang,
  voteSlang,
  getSlangById,
  getSlangBySlug,
  getRandomSlang
} from "../controllers/slangController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

router.get("/", getSlangs);
router.get("/random", randomSlang);
router.post("/", protect, createSlang);
router.patch("/:id/vote", protect, voteSlang);
router.get("/slug/:slug", getSlangBySlug);
router.get("/random", getRandomSlang)
//router.get("/:id", getSlangById); // 👈 new route



export default router;
