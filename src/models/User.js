import mongoose from "mongoose";
import { ADMIN_ROLE, CUSTOMER_ROLE, SELLER_ROLE } from "../constants/roles.js";
const userSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: true,
            trim: true,
        },

        email: {
            type: String,
            required: true,
            unique: true,
            lowercase: true,
            trim: true,
        },

        phone: {
            type: String,
            unique: true,
            sparse: true,
            trim: true,
        },

        password: {
            type: String,
            required: true,
            minlength: 6,
        },

        role: {
            type: String,
            enum: [CUSTOMER_ROLE, SELLER_ROLE, ADMIN_ROLE],
            default: CUSTOMER_ROLE,
        },

        profileImage: {
            type: String,
            default: null,
        },

        address: {
            province: String,
            district: String,
            city: String,
            street: String,
        },
        isActive: {
            type: Boolean,
            default: true,
        },
    },
    {
        timestamps: true,
    }
);

const User = mongoose.model("User", userSchema);

export default User;