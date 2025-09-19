import { Queue } from "bullmq";

const liveVideoQueue = new Queue("live-video-queue", {
  connection: {
    host: "localhost",
    port: 6379,
  },
  defaultJobOptions: {
    attempts: 3,
    removeOnComplete: true,
    removeOnFail: false,
  },
});

export default liveVideoQueue;
