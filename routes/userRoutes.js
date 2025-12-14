const express = require("express");
const User = require("../models/User");
const auth = require("../middleware/authMiddleware");

const router = express.Router();

/* Follow */
router.post("/follow/:id", auth, async (req, res) => {
  const user = await User.findById(req.user);
  const target = await User.findById(req.params.id);

  user.following.push(target._id);
  target.followers.push(user._id);

  await user.save();
  await target.save();

  res.json({ message: "Followed successfully" });
});

/* Unfollow */
router.post("/unfollow/:id", auth, async (req, res) => {
  const user = await User.findById(req.user);
  const target = await User.findById(req.params.id);

  user.following.pull(target._id);
  target.followers.pull(user._id);

  await user.save();
  await target.save();

  res.json({ message: "Unfollowed successfully" });
});

module.exports = router;
