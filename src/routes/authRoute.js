import userController from "../controllers/authController.js";
import express, { Router } from "express";
const router = express.Router();

router.post("/register", userController.registerUser);
router.post("/login", userController.loginUser);



export default router;

