import jwt from "jsonwebtoken";
import User from "../model/userModel.js";


const JWT_SECRET = process.env.JWT_SECRET || "your_jwt_secret_here";

// ✅ Authentication Middleware
export default async function authMiddleware(req, res, next) {
  const authHeader = req.headers.authorization;

  // Check if authorization header exists and starts with Bearer
  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return res.status(401).json({ success: false, message: "Not authorized, no token" });
  }

  const token = authHeader.split(" ")[1];
  console.log("Token received:", token);

  try {
    // Verify token
    const payload = jwt.verify(token, JWT_SECRET);

    // Find user (exclude password)
    const user = await User.findById(payload.id).select("-password");

    if (!user) {
      return res.status(401).json({ success: false, message: "User not found" });
    }

    // Attach user to request for next middleware or route
    req.user = user;
    next();
  } catch (err) {
    console.error(err);
    res.status(401).json({ success: false, message: "Not authorized, invalid token" });
  }
}
