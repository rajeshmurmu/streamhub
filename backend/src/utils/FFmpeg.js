import { spawn } from "child_process";
import path from "path";
import { cwd } from "process";

const inputFile = path.join(cwd(), "/public/videos/video.mp4");
const outputDir = path.join(cwd(), "/public/live");

// console.log({ inputFile, outputDir });

let ffmpegProcess = null;

export function startFFmpeg() {
  if (ffmpegProcess) {
    ffmpegProcess.kill("SIGKILL"); // stop old process if running
  }

  console.log(`🎬 Playing A Live Video: ${path.basename(inputFile)}`);
  const ffmpegCmd = [
    "-re",
    "-i",
    inputFile, // no -stream_loop
    "-c:v",
    "libx264",
    "-preset",
    "veryfast",
    "-maxrate",
    "1500k",
    "-bufsize",
    "3000k",
    "-c:a",
    "aac",
    "-ar",
    "44100",
    "-b:a",
    "128k",
    "-f",
    "hls",
    "-hls_time",
    "4",
    "-hls_list_size",
    "10",
    "-hls_flags",
    "delete_segments",
    `${outputDir}/stream.m3u8`,
  ];

  ffmpegProcess = spawn("ffmpeg", ffmpegCmd);

  // log the chunk data
  ffmpegProcess.stderr.on("data", (data) => {
    console.log("FFmpeg:", data.toString());
  });

  ffmpegProcess.on("close", () => {
    console.log("✅ Video finished.");
  });
}
