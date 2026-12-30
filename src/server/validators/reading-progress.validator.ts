import { z } from "zod";

// Validate book ID when starting a reading session
export const startReadingSchema = z.object({
  bookId: z.string().regex(
    /^[0-9a-fA-F]{24}$/,
    "Invalid book ID."
  ),
});

// Validate reading session ID
export const readingProgressIdSchema = z.object({
  progressId: z.string().regex(
    /^[0-9a-fA-F]{24}$/,
    "Invalid reading progress ID."
  ),
});

// Validate book ID for retrieving reading sessions
export const bookReadingProgressSchema = z.object({
  bookId: z.string().regex(
    /^[0-9a-fA-F]{24}$/,
    "Invalid book ID."
  ),
});

// Validate current page when updating progress
export const updateReadingProgressSchema = z.object({
  currentPage: z.number()
    .int("Current page must be a whole number.")
    .min(0, "Current page cannot be negative."),
});
