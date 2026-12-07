const express = require("express");
const Leave = require("../models/Leave");
const { verifyToken, allowRoles } = require("../middleware/auth");

const router = express.Router();

// POST /api/leaves - employee applies for leave
router.post("/", verifyToken, async (req, res) => {
  try {
    const { type, fromDate, toDate, reason } = req.body;
    const leave = await Leave.create({
      employee: req.user.id, type, fromDate, toDate, reason,
    });
    res.status(201).json(leave);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// GET /api/leaves/my - my own leave requests
router.get("/my", verifyToken, async (req, res) => {
  const leaves = await Leave.find({ employee: req.user.id }).sort({ createdAt: -1 });
  res.json(leaves);
});

// GET /api/leaves - HR and manager see all requests
router.get("/", verifyToken, allowRoles("hr", "manager"), async (req, res) => {
  const leaves = await Leave.find()
    .populate("employee", "name email department")
    .sort({ createdAt: -1 });
  res.json(leaves);
});

// PUT /api/leaves/:id - approve or reject
router.put("/:id", verifyToken, allowRoles("hr", "manager"), async (req, res) => {
  try {
    const { status } = req.body; // "approved" or "rejected"
    const leave = await Leave.findByIdAndUpdate(req.params.id, { status }, { new: true });
    if (!leave) return res.status(404).json({ message: "Leave not found" });
    res.json(leave);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;