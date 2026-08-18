import User from "../models/User.js";
import uploadFile from "../utils/fileUploader.js";

const getUserById = async (userId) => {
    const user = await User.findById(userId).select("-password");

    if (!user) {
        throw {
            status: 404,
            message: "User not found",
        };
    }

    return user;
};
const getUserId = async (userId) => {
    const user = await User.findById(userId)
        .select("-password");

    if (!user) {
        throw {
            status: 404,
            message: "User not found"
        };
    }

    return user;
};

const updateUserProfile = async (userId, data, file) => {
    const { name, phone } = data;

    const user = await User.findById(userId);

    if (!user) {
        throw {
            status: 404,
            message: "User not found",
        };
    }

    if (name !== undefined) {
        user.name = name;
    }

    if (phone !== undefined) {
        user.phone = phone;
    }

    if (data.address !== undefined) {
        user.address = JSON.parse(data.address);
    }

    if (file) {
        const uploadedImages = await uploadFile([file]);
        user.profileImageUrl = uploadedImages[0];
    }

    await user.save();

    return await User.findById(userId).select("-password");
};
const deactivateAccount = async (userId) => {
    const user = await User.findById(userId);

    if (!user) {
        throw {
            status: 404,
            message: "User not found",
        };
    }

    user.isActive = false;

    await user.save();

    return true;
};

export {
    getUserById,
    getUserId,
    updateUserProfile,
    deactivateAccount,
};