import mongoos from "mongoose";

const UserSchema = new mongoos.Schema(
  {
    username: {
      type: String,
      required: true,
      unique: true,
    },
    email: {
      type: String,
      required: true,
      unique: true,
    },
    password: {
      type: String,
      required: true,
    },
    role: {
      enum: ["user", "admin"],
      default: "admin",
    },
    videos: [
      {
        type: mongoos.Schema.Types.ObjectId,
        ref: "Video",
      },
    ],
  },
  { timestamps: true }
);

const User = mongoos.model("User", UserSchema);
export default User;
