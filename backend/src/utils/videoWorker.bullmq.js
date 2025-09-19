import { Worker } from "bullmq";
import Video from "../models/video.model.js";
import { ffmpegStartLiveStream } from "./ffmpegStartLiveStream.js";

const liveVideoWorker = new Worker(
  "live-video-queue",
  async (job) => {
    const { videoId, streamUrl, localUrl } = job.data;
    const video = await Video.findById(videoId);
    try {
      if (job.name === "start-live-stream") {
        // console.log("🎬 Live Video Worker Started:", job.data);

        video.status.startedAt = new Date();
        // Start FFmpeg process to handle live streaming
        await ffmpegStartLiveStream({ videoId, streamUrl, localUrl });

        video.status.isCompleted = true;
        await video.save();
      }
    } catch (error) {
      console.log("🎬 Live Video Started Error", error);
      // Update video status to live
      video.status.isLive = false;
      video.status.isScheduled = true;
      video.status.isCompleted = false;
      video.status.streamUrl = `http://localhost:5000/live/${videoId}`; // Example stream URL

      await video.save();
    }
  },
  {
    connection: {
      host: "localhost",
      port: 6379,
    },
  }
);

export default liveVideoWorker;
