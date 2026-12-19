
import express from "express";
import cors from "cors";
import "dotenv/config";
//import dotenv from "dotenv";
//dotenv.config();

import connectDb from "./config/mongodb.js";
import connectCloudinary from "./config/cloudinary.js";

import adminRouter from "./routes/adminRoute.js";
import doctorRouter from "./routes/doctorRoute.js";
import userRouter from "./routes/userRoute.js";

// Express App
const app = express();

const port = process.env.PORT || 4000;

// Middlewares
app.use(cors());
app.use(express.json());

// API Routes
app.use("/api/admin", adminRouter);
app.use("/api/doctor", doctorRouter);
app.use("/api/user", userRouter);

// Test API
app.get("/", (req, res) => {
  res.status(200).send("Prescripto API Working Successfully");
});

// Start Server
const startServer = async () => {
  try {
    await connectDb();

    await connectCloudinary();

    app.listen(port, () => {
      console.log(`Server is running on port ${port}`);
    });

  } catch (error) {
    console.error("Server Startup Error:", error.message);
    process.exit(1);
  }
};

startServer();
