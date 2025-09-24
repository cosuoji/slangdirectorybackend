// controllers/adminController.js
import Slang from "../models/Slang.js";

export const listPending = async (req, res) => {
  try {
    const slangs = await Slang.find({ status: "pending" });
    res.json(slangs);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const approveSlang = async (req, res) => {
  try {
    const slang = await Slang.findByIdAndUpdate(
      req.params.id,
      { status: "approved" },
      { new: true }
    );
    if (!slang) return res.status(404).json({ message: "Slang not found" });
    res.json(slang);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const deleteSlang = async (req, res) => {
  try {
    const slang = await Slang.findByIdAndDelete(req.params.id);
    if (!slang) return res.status(404).json({ message: "Slang not found" });
    res.json({ message: "Slang deleted" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
