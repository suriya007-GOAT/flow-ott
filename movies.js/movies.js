const express = require("express");
const Movie = require("./Movie");
const auth = require("./middleware");

const router = express.Router();

router.get("/", auth, async (_, res) => {
  const movies = await Movie.find();
  const grouped = {};
  movies.forEach(m => {
    if (!grouped[m.cat]) grouped[m.cat] = [];
    grouped[m.cat].push(m);
  });
  res.json(Object.keys(grouped).map(c => ({ cat: c, list: grouped[c] })));
});

module.exports = router;
