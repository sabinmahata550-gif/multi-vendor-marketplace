import { createOrder,
    getMyOrdersService ,
    getOrderById,
    updateOrderStatus,
cancelOrder} from "../services/orderService.js";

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


 const getMyOrders = async (req, res) => {
    try {

        const orders = await getMyOrdersService(
            req.user.id
        );

        res.status(200).json({
            message: "Orders fetched successfully",
            orders
        });

    } catch (error) {

        res.status(error.status || 500).json({
            message: error.message || "Failed to fetch orders"
        });

    }
};

const getOrderByIdController = async (req, res) => {
    try {

        const { orderId } = req.params;

        const order = await getOrderById(
            orderId,
            req.user.id
        );

        res.status(200).json({
            message: "Order fetched successfully",
            order
        });

    } catch (error) {

        res.status(error.status || 500).json({
            message: error.message || "Failed to fetch order"
        });

    }
};

 const updateOrderStatusController = async (req, res) => {
    try {

        const { orderId } = req.params;
        const { status } = req.body;

        const order = await updateOrderStatus(
            orderId,
            status
        );

        res.status(200).json({
            message: "Order status updated successfully",
            order
        });

    } catch (error) {

        res.status(error.status || 500).json({
            message: error.message || "Failed to update order status"
        });

    }
};
 const cancelOrderController = async (req, res) => {
    try {

        const { orderId } = req.params;

        const order = await cancelOrder(
            orderId,
            req.user.id
        );

        res.status(200).json({
            message: "Order cancelled successfully",
            order
        });

    } catch (error) {

        res.status(error.status || 500).json({
            message: error.message || "Failed to cancel order"
        });

    }
};
export{
    createOrderController,
    getMyOrders,
    getOrderByIdController,
    updateOrderStatusController,
    cancelOrderController
}