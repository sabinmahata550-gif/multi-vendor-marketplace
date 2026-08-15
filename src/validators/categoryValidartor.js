import { z } from "zod";

const categorySchema = z.object({
    name: z
        .string()
        .min(2, "Category name must be at least 2 characters")
        .max(50, "Category name must not exceed 50 characters")
        .trim(),

    description: z
        .string()
        .max(200, "Description must not exceed 200 characters")
        .trim()
        .optional(),
});

export default categorySchema;