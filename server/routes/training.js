const express = require("express");
const Training = require("../models/Training");
const { verifyToken, allowRoles } = require("../middleware/auth");

const router = express.Router();

// GET /api/training - HR/manager see all, employees see only their own
router.get("/", verifyToken, async (req, res) => {
  const filter = req.user.role === "employee" ? { assignedTo: req.user.id } : {};
  const list = await Training.find(filter)
    .populate("assignedTo", "name")
    .sort({ date: -1 });
  res.json(list);
});

// POST /api/training - manager creates a program
router.post("/", verifyToken, allowRoles("manager", "hr"), async (req, res) => {
  try {
    const { title, description, date, assignedTo } = req.body; // assignedTo = array of user ids
    const item = await Training.create({
      title, description, date, assignedTo, createdBy: req.user.id,
    });
    res.status(201).json(item);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// DELETE /api/training/:id
router.delete("/:id", verifyToken, allowRoles("manager", "hr"), async (req, res) => {
  await Training.findByIdAndDelete(req.params.id);
  res.json({ message: "Training deleted" });
});

module.exports = router;