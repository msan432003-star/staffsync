const express = require("express");
const bcrypt = require("bcryptjs");
const User = require("../models/User");
const { verifyToken, allowRoles } = require("../middleware/auth");

const router = express.Router();

// GET /api/users/me - logged-in user's own profile
router.get("/me", verifyToken, async (req, res) => {
  const user = await User.findById(req.user.id).select("-password");
  res.json(user);
});

// PUT /api/users/me - employee edits own profile (name, phone only)
router.put("/me", verifyToken, async (req, res) => {
  const { name, phone } = req.body;
  const user = await User.findByIdAndUpdate(
    req.user.id,
    { name, phone },
    { new: true }
  ).select("-password");
  res.json(user);
});

// GET /api/users - HR and manager see all employees
router.get("/", verifyToken, allowRoles("hr", "manager"), async (req, res) => {
  const users = await User.find().select("-password").sort({ createdAt: -1 });
  res.json(users);
});

// POST /api/users - HR adds an employee
router.post("/", verifyToken, allowRoles("hr"), async (req, res) => {
  try {
    const { name, email, password, role, department, phone } = req.body;
    const exists = await User.findOne({ email });
    if (exists) return res.status(400).json({ message: "Email already registered" });

    const hashed = await bcrypt.hash(password, 10);
    const user = await User.create({ name, email, password: hashed, role, department, phone });
    res.status(201).json({ message: "Employee added", id: user._id });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// PUT /api/users/:id - HR edits an employee
router.put("/:id", verifyToken, allowRoles("hr"), async (req, res) => {
  try {
    const { name, role, department, phone } = req.body;
    const user = await User.findByIdAndUpdate(
      req.params.id,
      { name, role, department, phone },
      { new: true }
    ).select("-password");
    if (!user) return res.status(404).json({ message: "Employee not found" });
    res.json(user);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// DELETE /api/users/:id - HR deletes an employee
router.delete("/:id", verifyToken, allowRoles("hr"), async (req, res) => {
  try {
    await User.findByIdAndDelete(req.params.id);
    res.json({ message: "Employee deleted" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;