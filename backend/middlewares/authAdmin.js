
import jwt from "jsonwebtoken";

const authAdmin = (req, res, next) => {
    try {
        const token = req.headers.atoken;

        if (!token) {
            return res.status(401).json({
                success: false,
                message: "Admin token missing. Login again.",
            });
        }

        const decoded = jwt.verify(token, process.env.JWT_SECRET);

        if (
            decoded.role !== "admin" ||
            decoded.email?.toLowerCase() !==
            process.env.ADMIN_EMAIL?.trim().toLowerCase()
        ) {
            return res.status(401).json({
                success: false,
                message: "Admin not authorized",
            });
        }

        next();

    } catch (error) {
        console.log("Admin Auth Error:", error.message);

        return res.status(401).json({
            success: false,
            message: "Invalid or expired token. Login again.",
        });
    }
};

export default authAdmin;