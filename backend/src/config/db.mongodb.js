import mongoose from "mongoose";
import { config } from "./conf.js";

export async function connectMongoDB() {
  try {
    const connection = await mongoose.connect(config.mongo_db_url);

    console.log(`MONGODB CONNECTED: ${connection.connection.host}`);
  } catch (error) {
    console.error("Error connecting to MongoDB:", error);
  }
}
