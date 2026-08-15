import express from "express";

import {
    create,
    getAll,
    getById,
    update,
    remove,
} from "../controllers/brandController.js";

import authMiddleware from "../middlewares/authMiddleware.js";
import roleMiddleware from "../middlewares/roleMiddleware.js";
import { ADMIN_ROLE } from "../constants/roles.js";
import validate from "../middlewares/validateMiddleware.js";
import brandSchema from "../validators/brandValidator.js";

const router = express.Router();

router.get("/", getAll);

router.get("/:id", getById);

router.post(
    "/",
    authMiddleware,
    validate(brandSchema),
    roleMiddleware(ADMIN_ROLE),
    create
);

router.patch(
    "/:id",
    authMiddleware,
    validate(brandSchema),
    roleMiddleware(ADMIN_ROLE),
    update
);

router.delete(
    "/:id",
    authMiddleware,
    roleMiddleware(ADMIN_ROLE),
    remove
);

export default router;