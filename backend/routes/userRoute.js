
import express from "express";

import {
  registerUser,
  loginUser,
  getProfile,
  updateProfile,
  bookAppointment,
  listAppointment,
  cancelAppointment,
  paymentRazorpay,
  verifyPayment
} from "../controllers/userController.js";

import authUser from "../middlewares/authUser.js";
import upload from "../middlewares/multer.js";

const userRouter = express.Router();

// USER AUTHENTICATION
userRouter.post("/register", registerUser);
userRouter.post("/login", loginUser);

// USER PROFILE
userRouter.get("/get-profile", authUser, getProfile);

userRouter.post(
  "/update-profile",
  authUser,
  upload.single("image"),
  updateProfile
);

// APPOINTMENTS
userRouter.post(
  "/book-appointment",
  authUser,
  bookAppointment
);

userRouter.get(
  "/appointments",
  authUser,
  listAppointment
);

userRouter.post(
  "/cancel-appointment",
  authUser,
  cancelAppointment
);

// RAZORPAY PAYMENT
userRouter.post(
  "/payment-razorpay",
  authUser,
  paymentRazorpay
);

userRouter.post(
  "/verify-payment",
  authUser,
  verifyPayment
);

export default userRouter;
