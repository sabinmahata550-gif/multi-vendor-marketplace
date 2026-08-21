import { createOrder } from "../services/orderService.js";

const createOrderController = async (req, res) => {
    try {
        const { shippingAddress } = req.body;

        const order = await createOrder(
            req.user.id,
            shippingAddress
        );

        res.status(201).json({
            message: "Order created successfully",
            order
        });

    } catch (error) {
        res.status(error.status || 500).json({
            message: error.message || "Failed to create order"
        });
    }
};

export{
    createOrderController
}