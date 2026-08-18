import express from "express";

import {
    create,
    getAll,
    getById,
    getMy,
    update,
    remove,
    getTotalCount,
    getStatsProducts,
} from "../controllers/productController.js";
import authMiddleware from "../middlewares/authMiddleware.js";
import roleMiddleware from "../middlewares/roleMiddleware.js";
import { ADMIN_ROLE, SELLER_ROLE } from "../constants/roles.js";
import validate from "../middlewares/validateMiddleware.js";
import { productSchema } from "../validators/productValidator.js";

const router = express.Router();

router.get("/", getAll);

router.get(
    "/my-products",
    authMiddleware,
    getMy
);

router.get(
    "/stats",
    authMiddleware,
    roleMiddleware("ADMIN"),
    getStatsProducts
);
router.get("/count", getTotalCount);
router.get("/:id", getById);



router.post(
    "/",
    authMiddleware,
    roleMiddleware(SELLER_ROLE, ADMIN_ROLE),
    validate(productSchema),
    create
);


router.patch(
    "/:id",
    authMiddleware,
    validate(productSchema),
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