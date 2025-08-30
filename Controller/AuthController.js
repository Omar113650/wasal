import jwt from "jsonwebtoken";
import asyncHandler from "express-async-handler";
import { User } from "../model/user.js";
import bcrypt from "bcryptjs";
import "../config/Passport.js";
// @desc   Register
// @route  POST /api/auth
export const Register = asyncHandler(async (req, res) => {
  const { UserName, Password, ContactNumber, Email } = req.body || {};

  if (!UserName || !Password || !ContactNumber || !Email)
    return res.status(403).json({ message: "All fields are required" });

  const existingUser = await User.findOne({ Email });
  if (existingUser)
    return res.status(403).json({ message: "Email already exists" });

  const hashedPassword = await bcrypt.hash(Password, 10);
  const user = await User.create({
    Email,
    Password: hashedPassword,
    ContactNumber,
    UserName,
  });

  const accessToken = jwt.sign(
    { id: user._id, role: user.role },
    process.env.JWT_SECRET,
    { expiresIn: "15m" }
  );

  const refreshToken = jwt.sign(
    { id: user._id, role: user.role },
    process.env.JWT_SECRET,
    { expiresIn: "7d" }
  );

  res.cookie("refreshToken", refreshToken, {
    httpOnly: true,
    maxAge: 7 * 24 * 60 * 60 * 1000,
  });

  res.status(201).json({
    message: "Success Register",
    user: {
      _id: user._id,
      Email: user.Email,
      ContactNumber: user.ContactNumber,
      UserName: user.UserName,
    },
    accessToken,
  });
});
// @desc   Signin
// @route  POST /api/auth
export const SignIn = asyncHandler(async (req, res) => {
  const { Password, Email } = req.body || {};

  if (!Email || !Password)
    return res.status(400).json({ message: "All fields are required" });

  const user = await User.findOne({ Email });
  if (!user)
    return res.status(401).json({ message: "Invalid email or password" });

  const isMatch = await bcrypt.compare(Password, user.Password);
  if (!isMatch)
    return res.status(401).json({ message: "Invalid email or password" });

  const accessToken = jwt.sign(
    { id: user._id, role: user.role },
    process.env.JWT_SECRET,
    { expiresIn: "15m" }
  );

  const refreshToken = jwt.sign(
    { id: user._id, role: user.role },
    process.env.JWT_SECRET,
    { expiresIn: "7d" }
  );

  res.cookie("refreshToken", refreshToken, {
    httpOnly: true,
    maxAge: 7 * 24 * 60 * 60 * 1000,
  });

  res.status(200).json({
    message: "Login successful",
    user: {
      _id: user._id,
      Email: user.Email,
      ContactNumber: user.ContactNumber,
      UserName: user.UserName,
    },
    accessToken,
  });
});
// @desc   logout
// @route  POST /api/auth
export const logout = asyncHandler(async (req, res) => {
  res.clearCookie("refreshToken", {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
  });
  res.status(200).json({ message: "Logged out successfully" });
});

// Google callback
export const googleCallbackController = (req, res) => {
  const user = req.user;

  if (!user) {
    return res.status(401).json({ message: "Login failed" });
  }

  const token = jwt.sign({ email: user.email }, process.env.JWT_SECRET, {
    expiresIn: "1d",
  });

  return res.redirect(`${process.env.CLIENT_URL}/login/success?token=${token}`);
};
