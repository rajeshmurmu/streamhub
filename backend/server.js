import express from "express";
import cors from "cors";
import path from "path";

const app = express();
const PORT = 5000;

// m3u8 stream middleware
app.use((req, res, next) => {
  if (req.url.endsWith(".m3u8")) {
    res.setHeader("Content-Type", "application/vnd.apple.mpegurl");
  } else if (req.url.endsWith(".ts")) {
    res.setHeader("Content-Type", "video/mp2t");
  }
  next();
});

// cors middleware
app.use(cors("*"));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Serve static HLS files
app.use(express.static(path.join("public")));

// Simple API endpoint to confirm stream
app.get("/api/status", (req, res) => {
  res.json({ status: "live", url: "/hls/stream.m3u8" });
});

import apiRoutes from "./src/routes/index.routes.js";
import liveVideoWorker from "./src/utils/videoWorker.bullmq.js";
import { connectMongoDB } from "./src/config/db.mongodb.js";
app.use("/api", apiRoutes);

connectMongoDB()
  .then(() => {
    app.listen(PORT, () => {
      liveVideoWorker.on("ready", () => {
        console.log("🎬 Live Video Worker Is Ready...");
      });
      console.log(`Server running on http://localhost:${PORT}`);
    });
  })
  .catch((error) => {
    console.error("Error connecting to MongoDB:", error);
  });
