import Order from "../models/Order.js";
import Cart from "../models/Cart.js";
import Product from "../models/Product.js";


 const createOrder = async (userId, shippingAddress) => {

    // 1. Find user's cart
    const cart = await Cart.findOne({
        user: userId
    }).populate("items.product");

    if (!cart || cart.items.length === 0) {
        throw {
            status: 400,
            message: "Cart is empty"
        };
    }


    // 2. Check stock and prepare order items
    const orderItems = [];
    let totalAmount = 0;

    for (const item of cart.items) {

        const product = item.product;

        // Check product still exists
        if (!product) {
            throw {
                status: 404,
                message: "Product not found"
            };
        }

        // Check stock
        if (product.stock < item.quantity) {
            throw {
                status: 400,
                message: `Not enough stock for ${product.name}`
            };
        }

        // Calculate item total
        const itemTotal = product.price * item.quantity;

        totalAmount += itemTotal;

        orderItems.push({
            product: product._id,
            quantity: item.quantity,
            price: product.price
        });
    }


    // 3. Create Order
    const order = await Order.create({
        user: userId,
        items: orderItems,
        totalAmount,
        shippingAddress
    });


    // 4. Reduce product stock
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


    // 5. Clear Cart
    cart.items = [];
    await cart.save();


    // 6. Return Order
    return await Order.findById(order._id)
        .populate("user", "name email")
        .populate("items.product", "name price images");
};

export {
    createOrder
}