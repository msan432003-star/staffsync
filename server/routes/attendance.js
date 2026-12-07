const express = require("express");
const Attendance = require("../models/Attendance");
const { verifyToken, allowRoles } = require("../middleware/auth");

const router = express.Router();

// POST /api/attendance/mark - mark today's attendance (once per day)
router.post("/mark", verifyToken, async (req, res) => {
  try {
    const today = new Date().toLocaleDateString("en-CA"); // YYYY-MM-DD
    const record = await Attendance.create({ employee: req.user.id, date: today });
    res.status(201).json(record);
  } catch (err) {
    if (err.code === 11000) {
      return res.status(400).json({ message: "Attendance already marked today" });
    }
    res.status(500).json({ message: err.message });
  }
});

// GET /api/attendance/my - my own attendance
router.get("/my", verifyToken, async (req, res) => {
  const records = await Attendance.find({ employee: req.user.id }).sort({ date: -1 });
  res.json(records);
});

// GET /api/attendance - HR sees everyone's attendance
router.get("/", verifyToken, allowRoles("hr"), async (req, res) => {
  const records = await Attendance.find()
    .populate("employee", "name email department")
    .sort({ date: -1 });
  res.json(records);
});

module.exports = router;