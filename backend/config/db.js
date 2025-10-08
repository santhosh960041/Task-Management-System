import mongoose from "mongoose";

export const connectDB = async () => {
  try {
    await mongoose.connect(
      "mongodb+srv://santhoshar2101_db_user:taskflow25@cluster0.hhrmmpg.mongodb.net/taskflow",
      {
        useNewUrlParser: true,
        useUnifiedTopology: true,
        serverSelectionTimeoutMS: 5000, // Retry for 5 seconds
      }
    );
    console.log("MongoDB connected successfully!");
  } catch (err) {
    console.error("MongoDB connection failed:", err.message);
    // Retry connection after 5 seconds
    setTimeout(connectDB, 5000);
  }
};
