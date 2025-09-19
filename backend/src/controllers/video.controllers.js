import Video from "../models/video.model.js";
import liveVideoQueue from "../utils/videoQueue.bullmq.js";

export const uploadVideo = async (req, res) => {
  try {
    const video = req.file;
    const { title, description, tags, sheduleDate, sheduleTime } = req.body;

    // console.log("🎬 Video:", video);

    const videoTags = tags.split(",").map((tag) => tag.trim());

    if (!video || !title || !description || !tags) {
      return res
        .status(400)
        .json({ success: false, error: "All fields are required" });
    }

    const createdVideo = await Video.create({
      title,
      description,
      localUrl: video.path,
      userId: req?.user?._id,
      tags: videoTags,

      status: {
        isScheduled: true,
        scheduledTime:
          sheduleDate && sheduleTime
            ? new Date(`${sheduleDate}T${sheduleTime}`)
            : null,
        isLive: false,
        isCompleted: false,
        streamUrl: null,
        startedAt: null,
        completedAt: null,
        scheduledDate: sheduleDate ? new Date(sheduleDate) : null,
      },
    });

    res.json({
      success: true,
      sheduledData: createdVideo,
      message: "Video uploaded and scheduled successfully",
    });
  } catch (error) {
    console.log("Error while uploading video", error);
    res
      .status(500)
      .json({ success: false, error: "Error while uploading video" });
  }
};

export const getAllVideos = async (req, res) => {
  try {
    const videos = await Video.find().sort({ createdAt: -1 });

    if (!videos) {
      return res.status(404).json({ success: false, error: "No videos found" });
    }

    res.status(200).json({ success: true, videos });
  } catch (error) {
    console.log("Error while fetching videos", error);
    res
      .status(500)
      .json({ success: false, error: "Error while fetching videos" });
  }
};

export const startLiveStream = async (req, res) => {
  try {
    const { videoId } = req.params;

    const video = await Video.findById(videoId);

    if (!video) {
      return res.status(404).json({ success: false, error: "Video not found" });
    }

    // Update video status to live
    video.status.isLive = true;
    video.status.isScheduled = false;
    video.status.isCompleted = false;
    video.status.startedAt = new Date();
    video.status.streamUrl = `http://localhost:5000/live/${videoId}/stream.m3u8`; // Example stream URL

    await video.save();

    // Add job to BullMQ queue to handle live stream start
    liveVideoQueue.add("start-live-stream", {
      videoId: video._id,
      localUrl: video.localUrl,
      streamUrl: video.status.streamUrl,
    });

    res.status(200).json({
      success: true,
      message: "Live stream started",
      streamUrl: video.status.streamUrl,
    });
  } catch (error) {
    console.log("Error while starting live stream", error);
    res
      .status(500)
      .json({ success: false, error: "Error while starting live stream" });
  }
};

export const endLiveStream = async (req, res) => {
  try {
    const { videoId } = req.params;

    const video = await Video.findById(videoId);

    if (!video) {
      return res.status(404).json({ success: false, error: "Video not found" });
    }

    if (!video.status.isLive) {
      return res
        .status(400)
        .json({ success: false, error: "Video is not live" });
    }

    // Update video status to completed
    video.status.isLive = false;
    video.status.isCompleted = true;
    video.status.completedAt = new Date();

    await video.save();

    res.status(200).json({
      success: true,
      message: "Live stream ended",
      video,
    });
  } catch (error) {
    console.log("Error while ending live stream", error);
    res
      .status(500)
      .json({ success: false, error: "Error while ending live stream" });
  }
};
