import Product from "../models/Product.js";

const createProduct = async (data, userId, imgUrl) => {
    const {
        name,
        brand,
        category,
        description,
        price,
        discount,
        imageUrls,
        stock,
        specifications,
    } = data;

    const product = await Product.create({
        ...data,
        createdBy: userId,
        imageUrls: imgUrl,

    });

    return product;
};

const getMyProducts = async (userId) => {
    const products = await Product.find({
        createdBy: userId
    })
        .populate("brand", "name")
        .populate("category", "name");

    return products;
};

const getAllProducts = async (query) => {
    const sort = query.sort ? JSON.parse(query.sort) : {};
    const limit = query.limit ?? 10;
    const skip = query.skip ?? 0;
    const filters = {};
    const { category, brand, name, min, max, createdBy } = query;

    if (category) filters.category = category;
    if (brand) filters.brand = brand;
    if (name) filters.name = { $regex: name, $options: "i" };
    if (min) filters.price = { $gte: min };
    if (max) filters.price = { ...filters.price, $lte: max };
    if (createdBy) filters.createdBy = createdBy;


    return await Product.find(filters)
        .populate("brand", "name")
        .populate("category", "name")
        .populate("createdBy", "name email")
        .sort(sort).limit(limit).skip(skip)
};

const getProductById = async (productId) => {
    const product = await Product.findById(productId)
        .populate("brand", "name")
        .populate("category", "name")
        .populate("createdBy", "name email")

    if (!product) {
        throw {
            status: 404,
            message: "Product not found",
        };
    }

    return product;
};

const updateProduct = async (productId, userId, data, files) => {

    const product = await Product.findById(productId);

    if (!product) {
        throw {
            status: 404,
            message: "Product not found",
        };
    }

    // Check product owner
    if (product.createdBy.toString() !== userId.toString()) {
        throw {
            status: 403,
            message: "You are not allowed to modify this product",
        };
    }

    const {
        name,
        brand,
        category,
        description,
        price,
        discount,
        stock
    } = data;

    // Update text fields
    if (name !== undefined) {
        product.name = name;
    }

    if (brand !== undefined) {
        product.brand = brand;
    }

    if (category !== undefined) {
        product.category = category;
    }

    if (description !== undefined) {
        product.description = description;
    }

    if (price !== undefined) {
        product.price = price;
    }

    if (discount !== undefined) {
        product.discount = discount;
    }

    if (stock !== undefined) {
        product.stock = stock;
    }

    // Upload new images if provided
    if (files && files.length > 0) {

        const uploadedImages = await uploadFile(files);

        product.images = uploadedImages;
    }

    await product.save();

    return product;
};

export default {
    updateProduct
};

const deleteProduct = async (productId, userId) => {
    const product = await Product.findById(productId);

    if (!product) {
        throw {
            status: 404,
            message: "Product not found",
        };
    }

    if (product.createdBy.toString() !== userId.toString()) {
        throw {
            status: 403,
            message: "You are not allowed to modify this product",
        };
    }
    await product.deleteOne();

    return true;
};

const totolCount = async () => {
    return Product.countDocuments();
}
const getProductStats = async () => {
    const stats = await Product.aggregate([
        {
            $group: {
                _id: null,

                totalProducts: {
                    $sum: 1
                },

                averagePrice: {
                    $avg: "$price"
                },

                minimumPrice: {
                    $min: "$price"
                },

                maximumPrice: {
                    $max: "$price"
                },

                totalStock: {
                    $sum: "$stock"
                }
            }
        }
    ]);

    return stats[0];
};
export {
    createProduct,
    getAllProducts,
    getProductById,
    getMyProducts,
    updateProduct,
    deleteProduct,
    totolCount,
    getProductStats
};