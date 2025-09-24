// routes/adminRoutes.js
import express from "express";
import { listPending, approveSlang, deleteSlang } from "../controllers/adminController.js";
import { protect, adminOnly } from "../middleware/authMiddleware.js";

const router = express.Router();

// All admin routes are protected + admin-only
router.get("/slangs/pending", protect, adminOnly, listPending);
router.patch("/slangs/:id/approve", protect, adminOnly, approveSlang);
router.delete("/slangs/:id", protect, adminOnly, deleteSlang);

export default router;
