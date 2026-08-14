import {
    createBrand,
    getAllBrands,
    getBrandById,
    updateBrand,
    deleteBrand,
} from "../services/brandService.js";

const create = async (req, res) => {
    try {
        const brand = await createBrand(req.body);

        res.status(201).json({
            message: "Brand created successfully",
            brand,
        });
    } catch (error) {
        res.status(error.status || 500).json({
            message: error.message || "Failed to create brand",
        });
    }
};

const getAll = async (req, res) => {
    try {
        const brands = await getAllBrands();

        res.status(200).json({
            message: "Brands fetched successfully",
            brands,
        });
    } catch (error) {
        res.status(error.status || 500).json({
            message: error.message || "Failed to fetch brands",
        });
    }
};

const getById = async (req, res) => {
    try {
        const brand = await getBrandById(req.params.id);

        res.status(200).json({
            message: "Brand fetched successfully",
            brand,
        });
    } catch (error) {
        res.status(error.status || 500).json({
            message: error.message || "Failed to fetch brand",
        });
    }
};

const update = async (req, res) => {
    try {
        const brand = await updateBrand(
            req.params.id,
            req.body
        );

        res.status(200).json({
            message: "Brand updated successfully",
            brand,
        });
    } catch (error) {
        res.status(error.status || 500).json({
            message: error.message || "Failed to update brand",
        });
    }
};

const remove = async (req, res) => {
    try {
        await deleteBrand(req.params.id);

        res.status(200).json({
            message: "Brand deleted successfully",
        });
    } catch (error) {
        res.status(error.status || 500).json({
            message: error.message || "Failed to delete brand",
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