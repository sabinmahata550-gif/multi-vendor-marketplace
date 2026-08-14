import {
    createCategory,
    getAllCategories,
    getCategoryById,
    updateCategory,
    deleteCategory,
} from "../services/categoryService.js";

const create = async (req, res) => {
    try {
        const category = await createCategory(req.body);

        res.status(201).json({
            message: "Category created successfully",
            category,
        });
    } catch (error) {
        res.status(error.status || 500).json({
            message: error.message || "Failed to create category",
        });
    }
};

const getAll = async (req, res) => {
    try {
        const categories = await getAllCategories();

        res.status(200).json({
            message: "Categories fetched successfully",
            categories,
        });
    } catch (error) {
        res.status(error.status || 500).json({
            message: error.message || "Failed to fetch categories",
        });
    }
};

const getById = async (req, res) => {
    try {
        const category = await getCategoryById(req.params.id);

        res.status(200).json({
            message: "Category fetched successfully",
            category,
        });
    } catch (error) {
        res.status(error.status || 500).json({
            message: error.message || "Failed to fetch category",
        });
    }
};

const update = async (req, res) => {
    try {
        const category = await updateCategory(
            req.params.id,
            req.body
        );

        res.status(200).json({
            message: "Category updated successfully",
            category,
        });
    } catch (error) {
        res.status(error.status || 500).json({
            message: error.message || "Failed to update category",
        });
    }
};

const remove = async (req, res) => {
    try {
        await deleteCategory(req.params.id);

        res.status(200).json({
            message: "Category deleted successfully",
        });
    } catch (error) {
        res.status(error.status || 500).json({
            message: error.message || "Failed to delete category",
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