const express = require("express");
const Announcement = require("../models/Announcement");
const { verifyToken, allowRoles } = require("../middleware/auth");

const router = express.Router();

// GET /api/announcements - everyone logged in can read
router.get("/", verifyToken, async (req, res) => {
  const list = await Announcement.find()
    .populate("postedBy", "name")
    .sort({ createdAt: -1 });
  res.json(list);
});

// POST /api/announcements - HR posts
router.post("/", verifyToken, allowRoles("hr"), async (req, res) => {
  try {
    const { title, message } = req.body;
    const item = await Announcement.create({ title, message, postedBy: req.user.id });
    res.status(201).json(item);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// DELETE /api/announcements/:id - HR deletes
router.delete("/:id", verifyToken, allowRoles("hr"), async (req, res) => {
  await Announcement.findByIdAndDelete(req.params.id);
  res.json({ message: "Announcement deleted" });
});

module.exports = router;