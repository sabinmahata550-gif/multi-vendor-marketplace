import userController from "../controllers/authController.js";
import express, { Router } from "express";
import validate from "../middlewares/validateMiddleware.js";
import { loginSchema, registerSchema } from "../validators/authValidator.js";
const router = express.Router();

router.post("/register",validate(registerSchema), userController.registerUser);
router.post("/login",validate(loginSchema), userController.loginUser);



export default router;

