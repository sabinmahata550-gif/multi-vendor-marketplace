import { addToCart, getMyCart,updateCartItem ,removeCartItemService} from "../services/cartService.js";

const createToMyCart = async (req, res) => {
    try {

        const { productId, quantity } = req.body;

        const cart = await addToCart(
            req.user.id,
            productId,
            quantity
        );

        res.status(200).json({
            message: "Product added to cart successfully",
            cart
        });

    } catch (error) {

        res.status(error.status || 500).json({
            message: error.message || "Failed to add product to cart"
        });

    }
};


const fetchMyCart = async (req, res) => {
    try {

        const cart = await getMyCart(
            req.user.id
        );

        res.status(200).json({
            message: "Cart fetched successfully",
            cart
        });

    } catch (error) {

        res.status(error.status || 500).json({
            message: error.message || "Failed to fetch cart"
        });

    }
};


const updateCartitem = async (req, res) => {
    try {
        const { productId, quantity } = req.body;

        const cart = await updateCartItem(
            req.user.id,
            productId,
            quantity
        );

        res.status(200).json({
            message: "Cart item updated successfully",
            cart
        });

    } catch (error) {
        res.status(error.status || 500).json({
            message: error.message || "Failed to update cart"
        });
    }
};


const removeCartItem = async (req, res) => {
    try {

        const { productId } = req.body;

        const cart = await removeCartItemService(
            req.user.id,
            productId
        );

        res.status(200).json({
            message: "Product removed from cart successfully",
            cart
        });

    } catch (error) {

        res.status(error.status || 500).json({
            message: error.message || "Failed to remove product from cart"
        });

    }
};
export {
    createToMyCart,
    fetchMyCart,
    updateCartitem,
   removeCartItem
};