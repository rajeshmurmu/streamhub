import Video from "../models/video.model.js";

export const getVideoStream = async (req, res) => {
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

    if (!video.status.streamUrl) {
      return res
        .status(400)
        .json({ success: false, error: "Stream URL not found" });
    }

    res.status(200).json({ success: true, streamUrl: video.status.streamUrl });
  } catch (error) {
    console.log("Error while fetching video stream", error);

    res
      .status(500)
      .json({ success: false, error: "Error while fetching video stream" });
  }
};
