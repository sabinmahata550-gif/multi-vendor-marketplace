import {
    createProduct,
    getAllProducts,
    getProductById,
    updateProduct,
    getMyProducts,
    deleteProduct,
    totolCount,
    getProductStats
} from "../services/productService.js";
import uploadFile from "../utils/fileUploader.js";

const create = async (req, res) => {
    const files = req.files;
    const urls = await uploadFile(files)
    try {

        const product = await createProduct(
            req.body,
            req.user.id,
            urls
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
        const query = req.query;

        const products = await getAllProducts(query);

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

const getMy = async (req, res) => {
    try {
        const products = await getMyProducts(req.user.id);

        res.status(200).json({
            message: "Your products fetched successfully",
            products
        });
    } catch (error) {
        res.status(error.status || 500).json({
            message: error.message || "Failed to fetch your products"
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

const getTotalCount = async (req, res) => {
    const count = await totolCount();
    res.json(count);

}
const getStatsProducts = async (req, res) => {
    try {
        const stats = await getProductStats();

        res.status(200).json({
            message: "Product statistics fetched successfully",
            stats
        });

    } catch (error) {
        res.status(error.status || 500).json({
            message: error.message || "Failed to get product statistics"
        });
    }
};
export {
    create,
    getAll,
    getMy,
    getById,
    update,
    remove,
    getTotalCount,
    getStatsProducts
};