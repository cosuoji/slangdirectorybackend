import Slang from "../models/Slang.js";

export const getSlangs = async (req, res) => {
  try {
    const { search, alpha } = req.query;
    let filter = {};

    // ✅ Search by word (existing feature if you had it)
    if (search) {
      filter.word = { $regex: search, $options: "i" };
    }

    // ✅ Filter by first letter (NEW)
    if (alpha) {
      // ^A matches words starting with A (case-insensitive)
      filter.word = { $regex: `^${alpha}`, $options: "i" };
    }

    const slangs = await Slang.find(filter).sort({ word: 1 });
    res.json(slangs);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server Error" });
  }
};

export const randomSlang = async (req, res) => {
  const count = await Slang.countDocuments({ status: "approved" });
  const rand = Math.floor(Math.random() * count);
  const slang = await Slang.findOne({ status: "approved" }).skip(rand);
  res.json(slang);
};

export const createSlang = async (req, res) => {
  const slang = await Slang.create({
    ...req.body,
    contributor: req.user._id
  });
  res.status(201).json(slang);
};


export const voteSlang = async (req, res) => {
  try {
    const { vote } = req.body; // 'up' or 'down'
    const userId = req.user.id;

    if (!["up", "down"].includes(vote)) {
      return res.status(400).json({ message: "Invalid vote type." });
    }

    const slang = await Slang.findById(req.params.id);
    if (!slang) return res.status(404).json({ message: "Slang not found." });

    // ✅ Check if user already voted
    const existingVote = slang.voters.find(
      (v) => v.userId.toString() === userId
    );

    if (existingVote) {
      if (existingVote.vote === vote) {
        return res.status(400).json({ message: "You already voted this way." });
      }

      // User changes vote → adjust counters
      if (existingVote.vote === "up") slang.upvotes--;
      else slang.downvotes--;

      if (vote === "up") slang.upvotes++;
      else slang.downvotes++;

      existingVote.vote = vote;
    } else {
      // First time voting → record and increment
      slang.voters.push({ userId, vote });
      if (vote === "up") slang.upvotes++;
      else slang.downvotes++;
    }

    await slang.save();
    res.json({
      _id: slang._id,
      word: slang.word,
      meaning: slang.meaning,
      example: slang.example,
      upvotes: slang.upvotes,
      downvotes: slang.downvotes,
    });
  } catch (err) {
    console.error("Vote error:", err);
    res.status(500).json({ message: "Server error" });
  }
};



export const getSlangById = async (req, res) => {
  try {
    const slang = await Slang.findById(req.params.id);

    if (!slang) {
      return res.status(404).json({ message: "Slang not found" });
    }

    res.json(slang);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};

// routes/slangs.js or controller
export const getSlangBySlug = async (req, res) => {
  const slang = await Slang.findOne({ slug: req.params.slug })
    .populate("contributor", "username"); // ✅ Only bring username
  if (!slang) return res.status(404).json({ message: "Slang not found" });
  res.json(slang);
};

export const getRandomSlang = async(req, res) => {
      try {
    const count = await Slang.countDocuments({ status: "approved" });
    if (count === 0) {
      return res.status(404).json({ message: "No slangs found" });
    }

    const random = Math.floor(Math.random() * count);
    const slang = await Slang.findOne({ status: "approved" }).skip(random);
    res.json(slang);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Error fetching random slang" });
  }
}