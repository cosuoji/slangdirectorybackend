// seedSlangs.js
import mongoose from "mongoose";
import dotenv from "dotenv";
import slugify from "slugify";
import Slang from "./models/Slang.js";   // adjust path if needed

dotenv.config(); // Ensure .env contains MONGO_URI

const seedData = [
  {
    word: "Jollof",
    meaning: "Something exciting or impressive; from the beloved rice dish.",
    example: "That party last night was pure jollof!",
    upvotes: 12,
    downvotes: 2,
  },
  {
    word: "Omo",
    meaning: "Exclamation used for surprise or emphasis.",
    example: "Omo! That gist shock me.",
    upvotes: 8,
    downvotes: 1,
  },
  {
    word: "Shey",
    meaning: "Used to confirm or seek agreement; like 'right?'",
    example: "You dey hear me, shey?",
    upvotes: 5,
    downvotes: 0,
  },
  {
    word: "Chop Life",
    meaning: "To enjoy life to the fullest.",
    example: "Guy, na weekend o, make we chop life!",
    upvotes: 15,
    downvotes: 3,
  },
];

const seedSlangs = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });

    console.log("✅ MongoDB Connected");

    // Clear old data
    await Slang.deleteMany();

    // Add slug to each item
    const withSlugs = seedData.map((item) => ({
      ...item,
      slug: slugify(item.word, { lower: true, strict: true }),
    }));

    // Insert
    await Slang.insertMany(withSlugs);

    console.log(`🌱 Seed completed with ${withSlugs.length} slangs`);
  } catch (err) {
    console.error("❌ Error seeding slangs:", err);
  } finally {
    mongoose.connection.close();
  }
};

seedSlangs();
