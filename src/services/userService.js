import User from "../models/User.js";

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

const updateUserProfile = async (userId, data) => {
    const { name, phone, profileImage, address } = data;

    const user = await User.findById(userId);

    if (!user) {
        throw {
            status: 404,
            message: "User not found",
        };
    }

    if (name !== undefined) user.name = name;
    if (phone !== undefined) user.phone = phone;
    if (profileImage !== undefined) user.profileImage = profileImage;
    if (address !== undefined) user.address = address;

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