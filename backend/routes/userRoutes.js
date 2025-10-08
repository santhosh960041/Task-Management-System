import express from "express";
import {
  registerUser,
  loginUser,
  getCurrentUser,
  updateProfile,
  updatePassword,
} from "../controller/userController.js";
import authMiddleware from "../middleware/auth.js";

const userRouter = express.Router();

// REGISTER
userRouter.post("/register", registerUser);

// LOGIN
userRouter.post("/login", loginUser);

//  GET CURRENT USER (Protected)
userRouter.get("/me", authMiddleware, getCurrentUser);

//  UPDATE PROFILE (Protected)
userRouter.put("/update-profile", authMiddleware, updateProfile);

//  UPDATE PASSWORD (Protected)
userRouter.put("/update-password", authMiddleware, updatePassword);

export default userRouter;
