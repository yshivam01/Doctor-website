import crypto from "crypto";
import validator from "validator";
import bcrypt from "bcrypt";
import userModel from "../models/userModel.js";
import jwt from "jsonwebtoken";
import { v2 as cloudinary } from "cloudinary";
import doctorModel from "../models/doctorModel.js";
import appointmentModel from "../models/appointmentModel.js";
import Razorpay from "razorpay";

// Generate JWT Token
const generateToken = (userId) => {
  if (!process.env.JWT_SECRET) {
    throw new Error("JWT_SECRET is missing in environment variables");
  }

  return jwt.sign(
    { id: userId.toString() },
    process.env.JWT_SECRET,
    { expiresIn: "7d" }
  );
};

// REGISTER USER
const registerUser = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({
        success: false,
        message: "Missing Details"
      });
    }

    if (!validator.isEmail(email)) {
      return res.status(400).json({
        success: false,
        message: "Enter a valid email"
      });
    }

    if (password.length < 8) {
      return res.status(400).json({
        success: false,
        message: "Password must be at least 8 characters"
      });
    }

    const existingUser = await userModel.findOne({ email });

    if (existingUser) {
      return res.status(409).json({
        success: false,
        message: "User already exists"
      });
    }

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    const newUser = new userModel({
      name,
      email,
      password: hashedPassword
    });

    const user = await newUser.save();

    const token = generateToken(user._id);

    return res.status(201).json({
      success: true,
      message: "Registration successful",
      token
    });

  } catch (error) {
    console.log("Register Error:", error.message);

    return res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// LOGIN USER
const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: "Email and password are required"
      });
    }

    const user = await userModel.findOne({ email });

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User does not exist"
      });
    }

    const isMatch = await bcrypt.compare(
      password,
      user.password
    );

    if (!isMatch) {
      return res.status(401).json({
        success: false,
        message: "Invalid credentials"
      });
    }

    const token = generateToken(user._id);

    return res.json({
      success: true,
      message: "Login successful",
      token
    });

  } catch (error) {
    console.log("Login Error:", error.message);

    return res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// GET USER PROFILE
const getProfile = async (req, res) => {
  try {
    const userId = req.user.userId;

    const userData = await userModel
      .findById(userId)
      .select("-password");

    if (!userData) {
      return res.status(404).json({
        success: false,
        message: "User not found"
      });
    }

    return res.json({
      success: true,
      user: userData
    });

  } catch (error) {
    console.log("Profile Error:", error.message);

    return res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// UPDATE USER PROFILE
const updateProfile = async (req, res) => {
  try {
    const userId = req.user.userId;

    const { name, phone, address, dob, gender } = req.body;

    const imageFile = req.file;

    if (!name || !phone || !dob || !gender || !address) {
      return res.status(400).json({
        success: false,
        message: "Data Missing"
      });
    }

    let parsedAddress;

    try {
      parsedAddress =
        typeof address === "string"
          ? JSON.parse(address)
          : address;
    } catch {
      return res.status(400).json({
        success: false,
        message: "Invalid address format"
      });
    }

    const updateData = {
      name,
      phone,
      address: parsedAddress,
      dob,
      gender
    };

    if (imageFile) {
      const imageUpload = await cloudinary.uploader.upload(
        imageFile.path,
        { resource_type: "image" }
      );

      updateData.image = imageUpload.secure_url;
    }

    const updatedUser = await userModel.findByIdAndUpdate(
      userId,
      updateData,
      { new: true }
    ).select("-password");

    return res.json({
      success: true,
      message: "Profile Updated",
      user: updatedUser
    });

  } catch (error) {
    console.log("Update Profile Error:", error.message);

    return res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// BOOK APPOINTMENT
const bookAppointment = async (req, res) => {
  try {
    const userId = req.user.userId;

    const { docId, slotDate, slotTime } = req.body;

    if (!docId || !slotDate || !slotTime) {
      return res.status(400).json({
        success: false,
        message: "Missing appointment details"
      });
    }

    const docData = await doctorModel.findById(docId);

    if (!docData) {
      return res.status(404).json({
        success: false,
        message: "Doctor not found"
      });
    }

    if (!docData.available) {
      return res.status(400).json({
        success: false,
        message: "Doctor not available"
      });
    }

    const slotsBooked = docData.slots_booked || {};

    if (!slotsBooked[slotDate]) {
      slotsBooked[slotDate] = [];
    }

    if (slotsBooked[slotDate].includes(slotTime)) {
      return res.status(409).json({
        success: false,
        message: "Slot not available"
      });
    }

    const userData = await userModel
      .findById(userId)
      .select("-password");

    if (!userData) {
      return res.status(404).json({
        success: false,
        message: "User not found"
      });
    }

    slotsBooked[slotDate].push(slotTime);

    const appointmentData = {
      userId,
      docId,
      userData,
      docData: docData.toObject(),
      amount: docData.fees,
      slotTime,
      slotDate,
      date: Date.now()
    };

    const newAppointment = new appointmentModel(appointmentData);

    await newAppointment.save();

    await doctorModel.findByIdAndUpdate(docId, {
      slots_booked: slotsBooked
    });

    return res.json({
      success: true,
      message: "Appointment Booked"
    });

  } catch (error) {
    console.log("Book Appointment Error:", error.message);

    return res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// GET USER APPOINTMENTS
const listAppointment = async (req, res) => {
  try {
    const userId = req.user.userId;

    const appointments = await appointmentModel
      .find({ userId })
      .sort({ date: -1 });

    return res.json({
      success: true,
      appointments
    });

  } catch (error) {
    console.log("List Appointment Error:", error.message);

    return res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// CANCEL APPOINTMENT
const cancelAppointment = async (req, res) => {
  try {
    const userId = req.user.userId;

    const { appointmentId } = req.body;

    const appointmentData =
      await appointmentModel.findById(appointmentId);

    if (!appointmentData) {
      return res.status(404).json({
        success: false,
        message: "Appointment not found"
      });
    }

    if (appointmentData.userId.toString() !== userId) {
      return res.status(403).json({
        success: false,
        message: "Unauthorized action"
      });
    }

    if (appointmentData.cancelled) {
      return res.json({
        success: false,
        message: "Appointment already cancelled"
      });
    }

    await appointmentModel.findByIdAndUpdate(appointmentId, {
      cancelled: true
    });

    const { docId, slotDate, slotTime } = appointmentData;

    const doctorData = await doctorModel.findById(docId);

    if (doctorData?.slots_booked?.[slotDate]) {
      const slotsBooked = doctorData.slots_booked;

      slotsBooked[slotDate] = slotsBooked[slotDate].filter(
        (time) => time !== slotTime
      );

      await doctorModel.findByIdAndUpdate(docId, {
        slots_booked: slotsBooked
      });
    }

    return res.json({
      success: true,
      message: "Appointment Cancelled"
    });

  } catch (error) {
    console.log("Cancel Appointment Error:", error.message);

    return res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// RAZORPAY INSTANCE
/*const razorpayInstance = new Razorpay({
  key_id: process.env.RAZORPAY_KEY_ID,
  key_secret: process.env.RAZORPAY_KEY_SECRET
});*/

const getRazorpayInstance = () => {
  if (
    !process.env.RAZORPAY_KEY_ID ||
    !process.env.RAZORPAY_KEY_SECRET
  ) {
    throw new Error("Razorpay API keys are missing");
  }

  return new Razorpay({
    key_id: process.env.RAZORPAY_KEY_ID,
    key_secret: process.env.RAZORPAY_KEY_SECRET,
  });
};

// INITIALIZE RAZORPAY PAYMENT
const paymentRazorpay = async (req, res) => {
  try {
    const { appointmentId } = req.body;
    const userId = req.user.userId;

    if (!appointmentId) {
      return res.status(400).json({
        success: false,
        message: "Appointment ID is required",
      });
    }

    const appointmentData =
      await appointmentModel.findById(appointmentId);

    if (!appointmentData || appointmentData.cancelled) {
      return res.status(404).json({
        success: false,
        message: "Appointment not found or cancelled",
      });
    }

    if (appointmentData.userId.toString() !== userId.toString()) {
      return res.status(403).json({
        success: false,
        message: "Unauthorized payment request",
      });
    }

    const razorpay = getRazorpayInstance();

    const options = {
      amount: Math.round(appointmentData.amount * 100),
      currency: process.env.CURRENCY || "INR",
      receipt: appointmentId.toString(),
    };

    const order = await razorpay.orders.create(options);

    return res.json({
      success: true,
      order,
    });

  } catch (error) {
    console.log("Razorpay Payment Error:", error);

    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
// VERIFY PAYMENT
const verifyPayment = async (req, res) => {
  try {
    const {
      razorpay_order_id,
      razorpay_payment_id,
      razorpay_signature,
    } = req.body;

    const userId = req.user.userId;

    if (
      !razorpay_order_id ||
      !razorpay_payment_id ||
      !razorpay_signature
    ) {
      return res.status(400).json({
        success: false,
        message: "Payment verification details missing",
      });
    }

    const razorpaySecret = process.env.RAZORPAY_KEY_SECRET;

    const generatedSignature = crypto
      .createHmac("sha256", razorpaySecret)
      .update(`${razorpay_order_id}|${razorpay_payment_id}`)
      .digest("hex");

    const signatureBuffer = Buffer.from(
      generatedSignature,
      "hex"
    );

    const receivedBuffer = Buffer.from(
      razorpay_signature,
      "hex"
    );

    if (
      signatureBuffer.length !== receivedBuffer.length ||
      !crypto.timingSafeEqual(signatureBuffer, receivedBuffer)
    ) {
      return res.status(400).json({
        success: false,
        message: "Invalid payment signature",
      });
    }

    const razorpay = getRazorpayInstance();

    const order = await razorpay.orders.fetch(razorpay_order_id);

    if (order.status !== "paid") {
      return res.status(400).json({
        success: false,
        message: "Payment not completed",
      });
    }

    const appointmentId = order.receipt;

    const appointment = await appointmentModel.findById(
      appointmentId
    );

    if (
      !appointment ||
      appointment.userId.toString() !== userId.toString()
    ) {
      return res.status(404).json({
        success: false,
        message: "Appointment not found",
      });
    }

    if (appointment.cancelled) {
      return res.status(400).json({
        success: false,
        message: "Appointment is cancelled",
      });
    }

    await appointmentModel.findByIdAndUpdate(appointmentId, {
      payment: true,
      payment_status: "paid",
    });

    return res.json({
      success: true,
      message: "Payment Verified Successfully",
    });

  } catch (error) {
    console.log("Verify Payment Error:", error);

    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// EXPORT CONTROLLERS
export {
  registerUser,
  loginUser,
  getProfile,
  updateProfile,
  bookAppointment,
  listAppointment,
  cancelAppointment,
  paymentRazorpay,
  verifyPayment,
  getRazorpayInstance
};
