
const express = require("express");
const bodyParser = require("body-parser");
const mongoose = require("mongoose");
const { MongoMemoryServer } = require("mongodb-memory-server");

const userRoutes = require("./routes/userRoutes");
const postRoutes = require("./routes/postRoutes");

const app = express();
app.use(bodyParser.json());

// Kết nối MongoDB (dạng bộ nhớ tạm, không cần cài)
async function start() {
  const mongod = await MongoMemoryServer.create();
  const uri = mongod.getUri();
  await mongoose.connect(uri);
  console.log("✅ Đã kết nối MongoDB (memory)");

  app.use("/users", userRoutes);
  app.use("/posts", postRoutes);

  const PORT = 3000;
  app.listen(PORT, () => console.log(`🚀 Server chạy tại http://localhost:${PORT}`));
}

start();
