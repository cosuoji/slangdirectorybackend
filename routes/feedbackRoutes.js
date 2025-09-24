import express from "express";
import Feedback from "../models/Feedback.js"; // Create this model
const router = express.Router();

router.post("/", async (req, res) => {
  try {
    const { name, email, message } = req.body;
    if (!name || !email || !message)
      return res.status(400).json({ message: "All fields are required" });

    await Feedback.create({ name, email, message });
    res.json({ message: "Feedback received" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

export default router;
