import express from "express";
import {
  getAllVideos,
  startLiveStream,
  uploadVideo,
} from "../controllers/video.controllers.js";
import { multerUploadVideo } from "../utils/multer.js";

const router = express.Router();

router.route("/").get(getAllVideos);

router.route("/upload").post(multerUploadVideo.single("video"), uploadVideo);

router.route("/:videoId").post(startLiveStream);

export default router;
