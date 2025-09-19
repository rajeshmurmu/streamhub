import multer from "multer";

const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, "./public/videos"); // keep file in local
  },

  filename: async function (req, file, cb) {
    cb(
      null,
      "video" + crypto.randomUUID() + "." + file.originalname.split(".").pop()
    );
  },
});

export const multerUploadVideo = multer({
  storage,
});
