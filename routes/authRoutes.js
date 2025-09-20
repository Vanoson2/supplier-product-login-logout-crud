import express from "express";
import { 
  showRegister, 
  register, 
  showLogin, 
  login, 
  logout, 
  showForgotPassword, 
  forgotPassword 
} from "../controllers/authController.js";
import { redirectIfAuth } from "../middleware/auth.js";

const router = express.Router();

// Registration routes
router.get("/register", redirectIfAuth, showRegister);
router.post("/register", redirectIfAuth, register);

// Login routes
router.get("/login", redirectIfAuth, showLogin);
router.post("/login", redirectIfAuth, login);

// Logout route
router.post("/logout", logout);
router.get("/logout", logout);

// Forgot password routes
router.get("/forgot-password", redirectIfAuth, showForgotPassword);
router.post("/forgot-password", redirectIfAuth, forgotPassword);

export default router;