import { z } from "zod";

const brandSchema = z.object({
    name: z
        .string()
        .min(2, "Brand name must be at least 2 characters")
        .max(50, "Brand name must not exceed 50 characters")
        .trim(),

    description: z
        .string()
        .max(200, "Description must not exceed 200 characters")
        .trim()
        .optional(),
});

export default brandSchema;