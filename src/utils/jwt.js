import jwt from "jsonwebtoken";
import config from "../config/config.js";

const generateToken = (user) => {
    const token = jwt.sign({
        id: user.id,
        email: user.email,
        role: user.role
    }, config.jwt_Secret, { expiresIn: "1d" })

    return token;
};

const verifyToken = (token) => {
    return jwt.verify(token, config.jwt_Secret)
};

export default{
    generateToken,
    verifyToken
}