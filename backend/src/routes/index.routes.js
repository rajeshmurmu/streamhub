import express from "express";
import liveVideoRoutes from "./live.video.routes.js";
import videoRoutes from "./video.routes.js";

const router = express.Router();

// live video routes
router.use("/live", liveVideoRoutes);

// video routes
router.use("/videos", videoRoutes);

export default router;
