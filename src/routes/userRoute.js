import express from "express";
import multer from "multer";
import {
    getProfile,
    updateProfile,
    deactivateUserAccount,
    getByUserId,
} from "../controllers/userController.js";
const upload = multer({ storage:multer.memoryStorage()})

import authMiddleware from "../middlewares/authMiddleware.js";
import { update } from "../controllers/productController.js";

const router = express.Router();

router.get("/profile", authMiddleware, getProfile);

router.patch("/profile", authMiddleware,upload.single("image"),updateProfile);

router.patch("/deactivate", authMiddleware, deactivateUserAccount);

router.get("/:id", getByUserId);

export default router;