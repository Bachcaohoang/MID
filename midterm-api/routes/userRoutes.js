
const express = require("express");
const router = express.Router();
const User = require("../models/userModel");
const crypto = require("crypto");

// API đăng ký
router.post("/register", async (req, res) => {
  const { userName, email, password } = req.body;
  if (!userName || !email || !password)
    return res.status(400).json({ message: "Thiếu thông tin bắt buộc" });

  const exist = await User.findOne({ email });
  if (exist) return res.status(400).json({ message: "Email đã tồn tại" });

  const user = new User({ userName, email, password });
  await user.save();
  res.json({ message: "Đăng ký thành công", user });
});

// API đăng nhập
router.post("/login", async (req, res) => {
  const { email, password } = req.body;
  const user = await User.findOne({ email, password });
  if (!user) return res.status(400).json({ message: "Sai thông tin đăng nhập" });

  const random = crypto.randomBytes(4).toString("hex");
  const apiKey = `mern$${user._id}$${email}$${random}`;
  res.json({ message: "Đăng nhập thành công", apiKey });
});

module.exports = router;
