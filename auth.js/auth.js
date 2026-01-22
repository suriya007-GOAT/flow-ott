const express = require("express");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const User = require("./User");

const router = express.Router();

router.post("/login", async (req, res) => {
  const u = await User.findOne({ email: req.body.email });
  if (!u) return res.sendStatus(401);

  const ok = await bcrypt.compare(req.body.password, u.password);
  if (!ok) return res.sendStatus(401);

  res.json({ token: jwt.sign({ id: u._id }, "flowsecret") });
});

module.exports = router;
