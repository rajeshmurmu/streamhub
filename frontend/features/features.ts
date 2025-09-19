import axios from "axios";

// fetch videos or video streams
export async function fetchStreams() {
  try {
    const response = await axios.get("http://localhost:5000/api/videos");

    if (!response.data.success) {
      alert("Failed to fetch streams");
      return;
    }
    return response.data.videos;
  } catch (error) {
    console.error("Error fetching streams:", error);
  }
}

// Start Live Now
export async function startLiveNow({ videoId }: { videoId: string }) {
  try {
    const response = await axios.post(
      `http://localhost:5000/api/videos/${videoId}`
    );

    if (!response?.data?.success) {
      throw new Error("Failed to start live now");
    }

    return response?.data?.streamUrl;
  } catch (error) {
    console.log("Error in start Live Now:", error);
  }
}

// fetch live video stream url
export async function fetchLiveStreamUrl({ videoId }: { videoId: string }) {
  try {
    const response = await axios.get(
      `http://localhost:5000/api/live/stream/${videoId}?videoId=${videoId}`
    );

    if (!response?.data?.success) {
      throw new Error("Failed to fetch live stream url");
    }

    return response?.data?.streamUrl;
  } catch (error) {
    console.log("Error in fetch Live Stream Url:", error);
  }
}
