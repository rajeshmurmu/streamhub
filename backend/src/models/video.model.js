import mongoose from "mongoose";

const statusSchema = new mongoose.Schema({
  isLive: {
    type: Boolean,
    default: false,
  },
  isScheduled: {
    type: Boolean,
    default: true,
  },
  scheduledDate: {
    type: Date,
  },
  scheduledTime: {
    type: Date,
  },
  streamUrl: {
    type: String,
  },
  isCompleted: {
    type: Boolean,
    default: false,
  },
  startedAt: {
    type: Date,
  },
  completedAt: {
    type: Date,
  },
});

const VideoSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
    },
    description: {
      type: String,
      required: true,
    },
    remoteUrl: {
      type: String,
      //   required: true,
    },
    localUrl: {
      type: String,
      //   required: true,
    },
    thumbnailUrl: {
      type: String,
      // required: true,
    },
    // userId: {
    //   type: mongoose.Schema.Types.ObjectId,
    //   required: true,
    // },
    tags: {
      type: [String],
      default: [],
    },
    status: {
      type: statusSchema,
    },
  },
  { timestamps: true }
);

const Video = mongoose.model("Video", VideoSchema);
export default Video;
