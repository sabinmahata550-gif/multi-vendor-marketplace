import express from "express";

import {
    create,
    getAll,
    getById,
    update,
    remove,
} from "../controllers/productController.js";

import authMiddleware from "../middlewares/authMiddleware.js";
import roleMiddleware from "../middlewares/roleMiddleware.js";
import { ADMIN_ROLE, SELLER_ROLE } from "../constants/roles.js";

const router = express.Router();

router.get("/", getAll);

router.get("/:id", getById);

router.post(
    "/",
    authMiddleware,
    roleMiddleware(SELLER_ROLE, ADMIN_ROLE),
    create
);

router.patch(
    "/:id",
    authMiddleware,
    roleMiddleware(SELLER_ROLE, ADMIN_ROLE),
    update
);

router.delete(
    "/:id",
    authMiddleware,
    roleMiddleware(SELLER_ROLE, ADMIN_ROLE),
    remove
);

export default router;