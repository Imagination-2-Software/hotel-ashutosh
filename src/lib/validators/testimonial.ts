import { z } from "zod";

export interface TestimonialRecord {
  id: string;
  guest_name: string;
  review_text: string;
  is_published: boolean;
  display_order: number;
  created_at: string;
  updated_at: string;
}

export const createTestimonialSchema = z.object({
  guest_name: z
    .string()
    .trim()
    .min(2, "Guest name must be at least 2 characters.")
    .max(100, "Guest name is too long."),
  review_text: z
    .string()
    .trim()
    .min(10, "Review must be at least 10 characters.")
    .max(600, "Review must be 600 characters or fewer."),
  is_published: z.boolean().optional().default(false),
  display_order: z.number().int().min(0).max(9999).optional().default(0),
});

export const updateTestimonialSchema = z
  .object({
    guest_name: z
      .string()
      .trim()
      .min(2, "Guest name must be at least 2 characters.")
      .max(100, "Guest name is too long.")
      .optional(),
    review_text: z
      .string()
      .trim()
      .min(10, "Review must be at least 10 characters.")
      .max(600, "Review must be 600 characters or fewer.")
      .optional(),
    is_published: z.boolean().optional(),
    display_order: z.number().int().min(0).max(9999).optional(),
  })
  .refine(
    (data) =>
      data.guest_name !== undefined ||
      data.review_text !== undefined ||
      data.is_published !== undefined ||
      data.display_order !== undefined,
    { message: "At least one field must be provided." }
  );
