import Brand from "../models/Brand.js";

const createBrand = async (data) => {
    const { name, description } = data;

    const existingBrand = await Brand.findOne({ name });

    if (existingBrand) {
        throw {
            status: 400,
            message: "Brand already exists",
        };
    }

    const brand = await Brand.create({
        name,
        description,
    });

    return brand;
};

const getAllBrands = async () => {
    return await Brand.find().sort({ createdAt: -1 });
};

const getBrandById = async (brandId) => {
    const brand = await Brand.findById(brandId);

    if (!brand) {
        throw {
            status: 404,
            message: "Brand not found",
        };
    }

    return brand;
};

const updateBrand = async (brandId, data) => {
    const { name, description, isActive } = data;

    const brand = await Brand.findById(brandId);

    if (!brand) {
        throw {
            status: 404,
            message: "Brand not found",
        };
    }

    if (name !== undefined) {
        brand.name = name;
    }

    if (description !== undefined) {
        brand.description = description;
    }

    if (isActive !== undefined) {
        brand.isActive = isActive;
    }

    await brand.save();

    return brand;
};

const deleteBrand = async (brandId) => {
    const brand = await Brand.findById(brandId);

    if (!brand) {
        throw {
            status: 404,
            message: "Brand not found",
        };
    }

    await brand.deleteOne();

    return true;
};

export {
    createBrand,
    getAllBrands,
    getBrandById,
    updateBrand,
    deleteBrand,
};