import { z } from "zod";

import {
    emailRegex,
    phoneRegex,
    passwordRegex,
} from "../constants/regex.js";



export const registerSchema = z.object({
    name: z
        .string()
        .min(2, "Name must be at least 2 characters")
        .max(50, "Name must not exceed 50 characters")
        .trim(),

    email: z
        .string()
        .regex(emailRegex, "Invalid email address")
        .trim()
        .toLowerCase(),

    password: z
        .string()
        .regex(
            passwordRegex,
            "Password must contain uppercase, lowercase, number and special character"
        ),

    phone: z
        .string()
        .regex(phoneRegex, "Invalid Nepal phone number"),

    address: z.object({
        province: z
            .string()
            .min(2, "Province is required")
            .trim(),

        street: z
            .string()
            .min(2, "Street is required")
            .trim(),

        postalCode: z
            .string()
            .optional(),
    }),
});


export const loginSchema = z.object({
    email: z
        .string()
        .regex(emailRegex,"Invalid email address")
        .trim()
        .toLowerCase()
        .optional(),

    phone: z
        .string()
        .regex(phoneRegex, "Invalid Nepal phone number")
        .optional(),

    password: z
        .string()
        .regex(passwordRegex,"Password must contain uppercase, lowercase, number and special character")
        .min(1, "Password is required"),
}).refine(
    (data) => data.email || data.phone,
    {
        message: "Email or phone is required",
        path: ["email"],
    }
);