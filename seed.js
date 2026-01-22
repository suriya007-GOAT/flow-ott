const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");

const User = require("./user/user.model");
const Movie = require("./movie/movie.model");

mongoose.connect("mongodb://127.0.0.1:27017/flow-ott");

async function seed() {
  await User.deleteMany();
  await Movie.deleteMany();

  const password = await bcrypt.hash("123456", 10);

  const user = await User.create({
    email: "admin@flow.com",
    password
  });

  await Movie.create([
    {
      title: "Sample Movie",
      videoUrl: "/videos/movie1.mp4"
    }
  ]);

  console.log("✅ Database seeded successfully");
  process.exit();
}

seed();
