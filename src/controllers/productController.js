import {
    createProduct,
    getAllProducts,
    getProductById,
    updateProduct,
    deleteProduct,
} from "../services/productService.js";

const create = async (req, res) => {
    try {
        const product = await createProduct(
            req.body,
            req.user.id
        );

        res.status(201).json({
            message: "Product created successfully",
            product,
        });
    } catch (error) {
        res.status(error.status || 500).json({
            message: error.message || "Failed to create product",
        });
    }
};

const getAll = async (req, res) => {
    try {
        const products = await getAllProducts();

        res.status(200).json({
            message: "Products fetched successfully",
            products,
        });
    } catch (error) {
        res.status(error.status || 500).json({
            message: error.message || "Failed to fetch products",
        });
    }
};

const getById = async (req, res) => {
    try {
        const product = await getProductById(req.params.id);

        res.status(200).json({
            message: "Product fetched successfully",
            product,
        });
    } catch (error) {
        res.status(error.status || 500).json({
            message: error.message || "Failed to fetch product",
        });
    }
};

const update = async (req, res) => {
    try {
        const product = await updateProduct(
            req.params.id,
            req.user.id,
            req.body
        );

        res.status(200).json({
            message: "Product updated successfully",
            product,
        });
    } catch (error) {
        res.status(error.status || 500).json({
            message: error.message || "Failed to update product",
        });
    }
};

const remove = async (req, res) => {
    try {
        await deleteProduct(
            req.params.id,
            req.user.id
        );

        res.status(200).json({
            message: "Product deleted successfully",
        });
    } catch (error) {
        res.status(error.status || 500).json({
            message: error.message || "Failed to delete product",
        });
    }
};

export {
    create,
    getAll,
    getById,
    update,
    remove,
};