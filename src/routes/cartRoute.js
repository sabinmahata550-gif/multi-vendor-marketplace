import express from "express";
import authMiddleware from "../middlewares/authMiddleware.js";
import { createToMyCart, fetchMyCart, removeCartItem,updateCartitem } from "../controllers/cartController.js";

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

router.patch(
    "/",
    authMiddleware,
    updateCartitem
);

router.delete(
    "/item",
    authMiddleware,
    removeCartItem
);

export default router;