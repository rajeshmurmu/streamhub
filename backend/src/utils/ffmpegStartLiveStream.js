import { spawn } from "child_process";
import fs from "fs-extra";
import path from "path";

export async function ffmpegStartLiveStream({ videoId, streamUrl, localUrl }) {
  let ffmpegProcess = null;

  const newFolder = path.join(process.cwd(), `/public/live/${videoId}`);

  await fs.remove(newFolder);

  await fs.ensureDir(newFolder);

  const inputFile = localUrl;
  const outputDir = newFolder;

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

  console.log(`🎬 Starting Live Stream: ${path.basename(inputFile)}`);
  ffmpegProcess = spawn("ffmpeg", ffmpegCmd);

  // log the chunk data
  // ffmpegProcess.stderr.on("data", (data) => {
  //   console.log("FFmpeg:", data.toString());
  // });

  ffmpegProcess.on("close", () => {
    console.log("✅ Video finished.");
  });
}
