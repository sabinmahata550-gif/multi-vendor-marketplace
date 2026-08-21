import express from "express";
import authMiddleware from "../middlewares/authMiddleware.js";
import { createOrderController } from "../controllers/orderController.js";

const router = express.Router();

router.post(
    "/",
    authMiddleware,
    createOrderController
);

export default router;