import express from "express";
import authMiddleware from "../middlewares/authMiddleware.js";
import { createToMyCart, fetchMyCart } from "../controllers/cartController.js";

const router = express.Router();

router.post(
    "/",
    authMiddleware,
    createToMyCart
);

router.get(
    "/",
    authMiddleware,
    fetchMyCart
);

export default router;