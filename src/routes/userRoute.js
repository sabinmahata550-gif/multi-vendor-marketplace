import express from "express";

import {
    getProfile,
    updateProfile,
    deactivateUserAccount,
    getByUserId,
} from "../controllers/userController.js";

import authMiddleware from "../middlewares/authMiddleware.js";

const router = express.Router();

router.get("/profile", authMiddleware, getProfile);

router.patch("/profile", authMiddleware, updateProfile);

router.patch("/deactivate", authMiddleware, deactivateUserAccount);

router.get("/:id", getByUserId);

export default router;