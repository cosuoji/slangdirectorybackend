import mongoose from "mongoose";
import slugify from "slugify";

const slangSchema = new mongoose.Schema(
  {
    word: { type: String, required: true, unique: true, trim: true },
    slug: { type: String, unique: true, index: true },
    meaning: { type: String, required: true },
    example: String,
    category: String,
    status: { type: String, enum: ["pending", "approved"], default: "pending" },
    upvotes: { type: Number, default: 0 },
    downvotes: { type: Number, default: 0 },
    contributor: { type: mongoose.Schema.Types.ObjectId, ref: "User" },

    // ✅ Track votes by user
    voters: [
      {
        userId: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
        vote: { type: String, enum: ["up", "down"] },
      },
    ],
  },
  { timestamps: true }
);

// Auto-generate slug
slangSchema.pre("save", function (next) {
  if (this.isModified("word")) {
    this.slug = slugify(this.word, { lower: true, strict: true });
  }
  next();
});

export default mongoose.model("Slang", slangSchema);
