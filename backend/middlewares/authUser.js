
import jwt from "jsonwebtoken";

// User Authentication Middleware
const authUser = async (req, res, next) => {
  try {

    // Check JWT Secret
    if (!process.env.JWT_SECRET) {
      console.error("JWT_SECRET is missing in .env");

      return res.status(500).json({
        success: false,
        message: "Server authentication configuration error"
      });
    }

    // Get token from headers
    let token = req.headers.token;

    // Support Bearer token also
    if (!token && req.headers.authorization) {
      const authHeader = req.headers.authorization;
      if (authHeader.startsWith("Bearer ")) {
        token = authHeader.split(" ")[1];
      }
    }

    // Check token
    if (!token) {
      return res.status(401).json({
        success: false,
        message: "Not Authorized. Please Login Again."
      });
    }

    // Verify JWT
    const decoded = jwt.verify(
      token,
      process.env.JWT_SECRET
    );

    // Store user ID
    req.user = {
      userId: decoded.id
    };

    // Continue
    next();

  } catch (error) {

    console.log("Authentication Error:", error.message);

    return res.status(401).json({
      success: false,
      message: "Invalid or expired token. Please login again."
    });
  }
};

export default authUser;
