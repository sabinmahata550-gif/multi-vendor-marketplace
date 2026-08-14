import Category from "../models/Category.js";

const createCategory = async (data) => {
    const { name, description } = data;

    const existingCategory = await Category.findOne({ name });

    if (existingCategory) {
        throw {
            status: 400,
            message: "Category already exists",
        };
    }

    const category = await Category.create({
        name,
        description,
    });

    return category;
};

const getAllCategories = async () => {
    return await Category.find().sort({ createdAt: -1 });
};

const getCategoryById = async (categoryId) => {
    const category = await Category.findById(categoryId);

    if (!category) {
        throw {
            status: 404,
            message: "Category not found",
        };
    }

    return category;
};

const updateCategory = async (categoryId, data) => {
    const { name, description, isActive } = data;

    const category = await Category.findById(categoryId);

    if (!category) {
        throw {
            status: 404,
            message: "Category not found",
        };
    }

    if (name !== undefined) {
        category.name = name;
    }

    if (description !== undefined) {
        category.description = description;
    }

    if (isActive !== undefined) {
        category.isActive = isActive;
    }

    await category.save();

    return category;
};

const deleteCategory = async (categoryId) => {
    const category = await Category.findById(categoryId);

    if (!category) {
        throw {
            status: 404,
            message: "Category not found",
        };
    }

    await category.deleteOne();

    return true;
};

export {
    createCategory,
    getAllCategories,
    getCategoryById,
    updateCategory,
    deleteCategory,
};