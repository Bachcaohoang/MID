
const express = require("express");
const router = express.Router();
const Post = require("../models/postModel");

// middleware kiểm tra apiKey
function checkApiKey(req, res, next) {
  const apiKey = req.query.apiKey;
  if (!apiKey) return res.status(401).json({ message: "Thiếu apiKey" });

  const parts = apiKey.split("$");
  if (parts.length < 4 || parts[0] !== "mern")
    return res.status(401).json({ message: "apiKey không hợp lệ" });

  req.userId = parts[1];
  next();
}

// API tạo post
router.post("/", checkApiKey, async (req, res) => {
  const { content } = req.body;
  if (!content) return res.status(400).json({ message: "Thiếu nội dung bài viết" });

  const post = new Post({ userId: req.userId, content });
  await post.save();
  res.json({ message: "Tạo bài viết thành công", post });
});

// API cập nhật post
router.put("/:id", checkApiKey, async (req, res) => {
  const { id } = req.params;
  const { content } = req.body;

  const post = await Post.findById(id);
  if (!post) return res.status(404).json({ message: "Không tìm thấy bài viết" });

  if (post.userId !== req.userId)
    return res.status(403).json({ message: "Không có quyền sửa bài viết này" });

  post.content = content || post.content;
  post.updatedAt = new Date();
  await post.save();

  res.json({ message: "Cập nhật bài viết thành công", post });
});

module.exports = router;
