import "dotenv/config";

const SUPPORTED_MIMETYPES = [
  "image/png",
  "image/jpg",
  "image/jpeg",
  "image/webp",
  "image/avif",
  "image/gif",
  "image/svg",
];

const UPLOAD_IMAGE_SIZE_LIMIT = 2 * 1024 * 1024; //2 MB
const _config = {
  env: process.env.NODE_ENV,
  server_port: process.env.PORT,
  jwt_secret: process.env.JWT_SECRET,

  mongo_db_url: process.env.DATABASE_URL,
  mongo_db_name: process.env.DB_NAME,

  redis_db_host: process.env.REDIS_HOST,
  redis_db_password: process.env.REDIS_PASSWORD,
  redis_db_port: process.env.REDIS_PORT,

  static_dir: process.env.STATIC_DIR,
};

export const config = Object.freeze(_config);
