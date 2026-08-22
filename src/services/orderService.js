import Order from "../models/Order.js";
import Cart from "../models/Cart.js";
import Product from "../models/Product.js";
import {
    order_staus_CANCELLED,
    order_staus_CONFIRMED,
    order_staus_DELIVERED,
    order_staus_PENDING,
    order_staus_SHIPPED
} from "../constants/orderStatus.js";


const createOrder = async (userId, shippingAddress) => {

    const cart = await Cart.findOne({
        user: userId
    }).populate("items.product");

    if (!cart || cart.items.length === 0) {
        throw {
            status: 400,
            message: "Cart is empty"
        };
    }


    const orderItems = [];
    let totalAmount = 0;

    for (const item of cart.items) {

        const product = item.product;

        if (!product) {
            throw {
                status: 404,
                message: "Product not found"
            };
        }

        if (product.stock < item.quantity) {
            throw {
                status: 400,
                message: `Not enough stock for ${product.name}`
            };
        }

        const itemTotal = product.price * item.quantity;

        totalAmount += itemTotal;

        orderItems.push({
            product: product._id,
            quantity: item.quantity,
            price: product.price
        });
    }


    const order = await Order.create({
        user: userId,
        items: orderItems,
        totalAmount,
        shippingAddress
    });


    for (const item of cart.items) {

        await Product.findByIdAndUpdate(
            item.product._id,
            {
                $inc: {
                    stock: -item.quantity
                }
            }
        );
    }


    cart.items = [];
    await cart.save();


    return await Order.findById(order._id)
        .populate("user", "name email")
        .populate("items.product", "name price images");
};

const getMyOrdersService = async (userId) => {

    const orders = await Order.find({
        user: userId
    })
        .populate("items.product", "name price images")
        .sort({ createdAt: -1 });

    return orders;
};

const getOrderById = async (orderId, userId) => {

    const order = await Order.findOne({
        _id: orderId,
        user: userId
    })
        .populate("user", "name email")
        .populate("items.product", "name price images");

    if (!order) {
        throw {
            status: 404,
            message: "Order not found"
        };
    }

    return order;
};

const updateOrderStatus = async (orderId, status) => {

    const order = await Order.findById(orderId);
    if (!order) {
        throw {
            status: 404,
            message: "Order not found"
        };
    }

    const allowedStatus = [
        order_staus_PENDING,
        order_staus_CONFIRMED,
        order_staus_SHIPPED,
        order_staus_DELIVERED,
        order_staus_CANCELLED
    ];

    if (!allowedStatus.includes(status)) {
        throw {
            status: 400,
            message: "Invalid order status"
        };
    }

    order.status = status;

    await order.save();

    return await Order.findById(orderId)
        .populate("user", "name email")
        .populate("items.product", "name price images");
};

const cancelOrder = async (orderId, userId) => {

    const order = await Order.findOne({
        _id: orderId,
        user: userId
    });

    if (!order) {
        throw {
            status: 404,
            message: "Order not found"
        };
    }

    if (order.status !== order_staus_PENDING) {
        throw {
            status: 400,
            message: "Only pending orders can be cancelled"
        };
    }

    order.status = order_staus_CANCELLED;

    await order.save();

    return order;
};
export {
    createOrder,
    getMyOrdersService,
    getOrderById,
    updateOrderStatus,
    cancelOrder
}