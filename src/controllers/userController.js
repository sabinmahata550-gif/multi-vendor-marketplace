import {
    getUserById,
    updateUserProfile,
    deactivateAccount,
    getUserId,
} from "../services/userService.js";

const getProfile = async (req, res) => {
    try {
        const user = await getUserById(req.user.id);

        res.status(200).json({
            message: "Profile fetched successfully",
            user,
        });
    } catch (error) {
        res.status(error.status || 500).json({
            message: error.message || "Failed to fetch profile",
        });
    }
};

const getByUserId = async (req, res) => {
    try {
        const user = await getUserId(req.params.id);

        res.status(200).json({
            message: "User fetched successfully",
            user,
        });
    } catch (error) {
        res.status(error.status || 500).json({
            message: error.message || "Failed to fetch user",
        });
    }
};

const updateProfile = async (req, res) => {
    try {
        const user = await updateUserProfile(
            req.user.id,
            req.body,
            req.file
        );

        res.status(200).json({
            message: "Profile updated successfully",
            user
        });
    } catch (error) {
        res.status(error.status || 500).json({
            message: error.message || "Failed to update profile"
        });
    }
};


const deactivateUserAccount = async (req, res) => {
    try {
        await deactivateAccount(req.user.id);

        res.status(200).json({
            message: "Account deactivated successfully",
        });
    } catch (error) {
        res.status(error.status || 500).json({
            message: error.message || "Failed to deactivate account",
        });
    }
};

export {
    getProfile,
    getByUserId,
    updateProfile,
    deactivateUserAccount,
};