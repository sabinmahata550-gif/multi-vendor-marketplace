import { z } from "zod";

const productSchema = z.object({
    name: z
        .string()
        .min(2, "Product name must be at least 2 characters")
        .max(100, "Product name must not exceed 100 characters")
        .trim(),

    brand: z
        .string()
        .regex(/^[0-9a-fA-F]{24}$/, "Invalid brand ID"),

    category: z
        .string()
        .regex(/^[0-9a-fA-F]{24}$/, "Invalid category ID"),

    description: z
        .string().trim()
        .optional(),

    price: z
        .string(),


    images: z
        .array(z.string())
        .default([]),

    stock: z
        .string(),
});

export { productSchema };