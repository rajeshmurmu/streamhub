import express from "express";
import { getVideoStream } from "../controllers/live.video.controllers.js";

const router = express.Router();

router.route("/stream/:videoId").get(getVideoStream);

export default router;
