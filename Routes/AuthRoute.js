import express from "express";
import passport from "passport";
import {
  Register,
  SignIn,
  logout,
  googleCallbackController,
} from "../Controller/AuthController.js";

const router = express.Router();

router.post("/register", Register);

router.post("/login", SignIn);

router.post("/logout", logout);

// desc Google Callback
//  http://localhost:8000/api/v1/auth/google/callback

router.get(
  "/google/callback",
  passport.authenticate("google", { failureRedirect: "/login" }),
  googleCallbackController
);

export default router;
