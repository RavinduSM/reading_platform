import { ObjectId } from "mongodb";
import { z } from "zod";

export const createBookSchema = z.object({
  title: z
    .string()
    .trim()
    .min(1, "Book title is required.")
    .max(200, "Book title cannot exceed 200 characters."),

  subtitle: z
    .string()
    .trim()
    .max(200, "Subtitle cannot exceed 200 characters.")
    .optional(),

  authors: z
    .array(
      z.string().trim().min(1).max(100)
    )
    .min(1, "At least one author is required.")
    .max(20, "Maximum 20 authors allowed."),

  isbn10: z
    .string()
    .trim()
    .max(10)
    .optional(),

  isbn13: z
    .string()
    .trim()
    .max(13)
    .optional(),

  description: z
    .string()
    .trim()
    .max(5000)
    .optional(),

  publisher: z
    .string()
    .trim()
    .max(150)
    .optional(),

  publishedDate: z
    .string()
    .date("Published date must use YYYY-MM-DD format.")
    .transform((value) => new Date(`${value}T00:00:00.000Z`))
    .optional(),

  language: z
    .string()
    .trim()
    .min(2)
    .max(50)
    .default("English"),

  pageCount: z
    .number()
    .int()
    .positive()
    .optional(),

  genres: z
    .array(z.string().trim().min(1).max(50))
    .max(20)
    .default([]),

  tags: z
    .array(z.string().trim().min(1).max(50))
    .max(30)
    .default([]),

  coverImageUrl: z
    .string()
    .url("Please provide a valid cover image URL.")
    .optional(),
});

export type CreateBookInput = z.infer<
  typeof createBookSchema
>;

export const bookIdSchema = z.string().refine(
  (value) => ObjectId.isValid(value),
  "Invalid book ID."
);