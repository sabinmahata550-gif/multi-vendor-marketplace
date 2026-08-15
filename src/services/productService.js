import Product from "../models/Product.js";

const createProduct = async (data, userId) => {
    const {
        name,
        brand,
        category,
        description,
        price,
        discount,
        images,
        stock,
        specifications,
    } = data;

    const product = await Product.create({
        name,
        brand,
        category,
        createdBy: userId,
        description,
        price,
        discount,
        images,
        stock,
        specifications,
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
        const {category,brand,name,min,max,createdBy}=query;
 
    if (category) filters.category = category;
    if (brand) filters.brand = brand;
    if (name) filters.name = { $regex: name, $options: "i" };
    if (min) filters.price = { $gte: min };
    if (max) filters.price = {...filters.price, $lte: max };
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

const updateProduct = async (productId, userId, data) => {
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
    const {
        name,
        brand,
        category,
        description,
        price,
        discount,
        images,
        stock,
        specifications,
    } = data;

    if (name !== undefined) product.name = name;
    if (brand !== undefined) product.brand = brand;
    if (category !== undefined) product.category = category;
    if (description !== undefined) product.description = description;
    if (price !== undefined) product.price = price;
    if (discount !== undefined) product.discount = discount;
    if (images !== undefined) product.images = images;
    if (stock !== undefined) product.stock = stock;
    if (specifications !== undefined) {
        product.specifications = specifications;
    }

    await product.save();

    return product;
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

const totolCount=async()=>{
    return Product.countDocuments();
}

export {
    createProduct,
    getAllProducts,
    getProductById,
    getMyProducts,
    updateProduct,
    deleteProduct,
    totolCount
};