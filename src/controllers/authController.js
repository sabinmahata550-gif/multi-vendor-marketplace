import userService from "../services/authService.js";
import jwt from "../utils/jwt.js";

const registerUser = async (req, res) => {
    try {
        const user = await userService.registerUser(req.body);

        res.status(201).json({
            message: "User registered successfully.",
            user
        });
    } catch (error) {
        res.status(error.status || 500).json({
            message: error.message || "User not registered."
        });
    }
};



const loginUser = async (req, res) => {
    try {
        const user = await userService.loginUser(req.body);
        const token = jwt.generateToken(user);

        res.status(201).json({
            message: "User login successfully.",
            user,
            token
        });

    } catch (error) {
        res.status(error.status || 500).json({
            message: error.message || "User not registered."
        });
    }
}


export default {
    registerUser,
    loginUser
};