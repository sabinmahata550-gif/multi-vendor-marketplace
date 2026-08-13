import { hashPassword, comparePassword } from "../libs/bcrypt.js";
import User from "../models/User.js";

const registerUser = async (data) => {
    const {
        name,
        email,
        password,
        phone,
        address,
        role
    } = data;

    const user = await User.findOne({
        $or: [
            { email },
            { phone }
        ]
    });

    if (user) {
        throw {
            status: 400,
            message: "Email or phone already exists."
        };
    }

    const hashedPassword = await hashPassword(password);

    const newUser = await User.create({
        name,
        email,
        password: hashedPassword,
        phone,
        address,
        role
    });

  return {
        id: newUser,
        email: newUser.email,
        role: newUser.role,
        address: newUser.address,
        phone: newUser.phone
    };};

const loginUser = async (data) => {
    const { email, phone, password } = data;

    const user = await User.findOne({
        $or: [
            ...(email ? [{ email }] : []),
            ...(phone ? [{ phone }] : [])
        ]
    });

    if (!user) {
        throw {
            status: 400,
            message: "User does not exist."
        };
    }

    const passwordMatch = await comparePassword(
        password,
        user.password
    );

    if (!passwordMatch) {
        throw {
            status: 400,
            message: "Invalid email/phone or password."
        };
    }

    return {
        id: user._id.toString(),
        email: user.email,
        role: user.role,
        address: user.address,
        phone: user.phone
    };
};

export default {
    registerUser,
    loginUser
};