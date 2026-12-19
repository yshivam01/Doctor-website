
import mongoose from "mongoose";

const connectDb = async () => {
  try {
    if (!process.env.MONGODB_URL) {
      throw new Error("MONGODB_URL is missing in .env file");
    }

    mongoose.connection.on("connected", () => {
      console.log("Database Connected Successfully");
    });

    mongoose.connection.on("error", (error) => {
      console.error("MongoDB Connection Error:", error.message);
    });

    await mongoose.connect(
      `${process.env.MONGODB_URL}/prescripto`
    );

    return true;

  } catch (error) {
    console.error("Database Connection Failed:", error.message);
    throw error;
  }
};

export default connectDb;
