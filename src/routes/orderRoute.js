import express from "express";
import authMiddleware from "../middlewares/authMiddleware.js";
import {
    cancelOrderController,
    createOrderController,
    getMyOrders,
    getOrderByIdController,
    updateOrderStatusController
} from "../controllers/orderController.js";
import roleMiddleware from "../middlewares/roleMiddleware.js";
import { ADMIN_ROLE, SELLER_ROLE } from "../constants/roles.js";

const router = express.Router();

router.post(
    "/",
    authMiddleware,
    createOrderController
);

router.get(
    "/my-orders",
    authMiddleware,
    getMyOrders
);

router.get(
    "/:orderId",
    authMiddleware,
    getOrderByIdController
);

router.patch(
    "/:orderId/status",
    authMiddleware,
    roleMiddleware(ADMIN_ROLE, SELLER_ROLE),

    updateOrderStatusController
);
router.patch(
    "/:orderId/cancel",
    authMiddleware,
    cancelOrderController
);
export default router;