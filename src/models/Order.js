import mongoose from "mongoose";
import {
    order_staus_CANCELLED,
    order_staus_CONFIRMED,
    order_staus_DELIVERED,
    order_staus_PENDING,
    order_staus_SHIPPED
} from "../constants/orderStatus.js";

const orderSchema = new mongoose.Schema(
    {
        user: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true
        },

        items: [
            {
                product: {
                    type: mongoose.Schema.Types.ObjectId,
                    ref: "Product",
                    required: true
                },

                quantity: {
                    type: Number,
                    required: true,
                    min: 1
                },

                price: {
                    type: Number,
                    required: true,
                    min: 0
                }
            }
        ],

        totalAmount: {
            type: Number,
            required: true,
            min: 0
        },

        status: {
            type: String,
            enum: [
                order_staus_PENDING,
                order_staus_CONFIRMED,
                order_staus_SHIPPED,
                order_staus_DELIVERED,
                order_staus_CANCELLED,
            ],
            default: order_staus_PENDING
        },

        shippingAddress: {
            province: {
                type: String,
                required: true
            },

            street: {
                type: String,
                required: true
            }
        }
    },
    {
        timestamps: true
    }
);

const Order = mongoose.model("Order", orderSchema);

export default Order;