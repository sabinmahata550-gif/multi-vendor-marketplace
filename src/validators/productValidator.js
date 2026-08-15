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
        .string()
        .min(10, "Description must be at least 10 characters")
        .trim(),

    price: z
        .number()
        .positive("Price must be greater than 0"),

    discount: z
        .number()
        .min(0, "Discount cannot be negative")
        .max(100, "Discount cannot exceed 100")
        .default(0),

    images: z
        .array(z.string())
        .default([]),

    stock: z
        .number()
        .int("Stock must be a whole number")
        .min(0, "Stock cannot be negative"),

    specifications: z
        .record(z.string())
        .default({}),
});

export { productSchema };