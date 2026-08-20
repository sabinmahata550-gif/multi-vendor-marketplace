import Cart from "../models/Cart.js";
import Product from "../models/Product.js";


const addToCart = async (userId, productId, quantity) => {

    const product = await Product.findById(productId);

    if (!product) {
        throw {
            status: 404,
            message: "Product not found"
        };
    }

    if (product.stock < quantity) {
        throw {
            status: 400,
            message: "Not enough stock available"
        };
    }

    let cart = await Cart.findOne({
        user: userId
    });

    if (!cart) {

        cart = await Cart.create({
            user: userId,
            items: [
                {
                    product: productId,
                    quantity: quantity
                }
            ]
        });

        return await cart.populate("items.product");
    }

    const existingItem = cart.items.find((item) =>item.product.toString() === productId.toString());

    if (existingItem) {
        const newQuantity = existingItem.quantity + quantity;

        if (product.stock < newQuantity) {
            throw {
                status: 400,
                message: "Not enough stock available"
            };
        }

        existingItem.quantity = newQuantity;

    } else {
        cart.items.push({
            product: productId,
            quantity: quantity
        });
    }

    await cart.save();

    return await cart.populate("items.product");
};


const getMyCart = async (userId) => {

    const cart = await Cart.findOne({
        user: userId
    }).populate("items.product");

    if (!cart) {
        return {
            user: userId,
            items: []
        };
    }

    return cart;
};


export  {
    addToCart,
    getMyCart
};