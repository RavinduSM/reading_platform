import { NextRequest } from "next/server";

import { getCurrentUser } from "@/server/utils/auth-helper";
import {
  successResponse,
  errorResponse,
} from "@/server/utils/api-response";

import {
  startReadingSession,
  getUserReadingProgress,
  getBookReadingProgress,
  updateReadingProgress,
  deleteReadingSession,
} from "@/server/services/reading-progress.service";

import {
  startReadingSchema,
  readingProgressIdSchema,
  bookReadingProgressSchema,
  updateReadingProgressSchema,
} from "@/server/validators/reading-progress.validator";

// Start a new reading session
export async function startReadingSessionController(
  request: NextRequest
) {
  try {
    const user = await getCurrentUser();

    if (!user) {
      return errorResponse("Unauthorized.", 401);
    }

    const body = await request.json();

    const validation = startReadingSchema.safeParse(body);

    if (!validation.success) {
      return errorResponse(
        "Validation failed.",
        400,
        validation.error.flatten()
      );
    }

    const result = await startReadingSession(
      user.id,
      validation.data.bookId
    );

    return successResponse(
      "Reading session started successfully.",
      result,
      201
    );
  } catch (error) {
    console.error("Start reading session error:", error);

    if (error instanceof Error) {
      if (error.message === "INVALID_BOOK_ID") {
        return errorResponse("Invalid book ID.", 400);
      }

      if (error.message === "BOOK_NOT_FOUND") {
        return errorResponse("Book not found.", 404);
      }

      if (error.message === "READING_SESSION_ALREADY_ACTIVE") {
        return errorResponse(
          "An active reading session already exists for this book.",
          409
        );
      }
    }

    return errorResponse("Failed to start reading session.", 500);
  }
}

// Get all reading sessions for the authenticated user
export async function getUserReadingProgressController() {
  try {
    const user = await getCurrentUser();

    if (!user) {
      return errorResponse("Unauthorized.", 401);
    }

    const result = await getUserReadingProgress(user.id);

    return successResponse(
      "Reading progress retrieved successfully.",
      result
    );
  } catch (error) {
    console.error("Get reading progress error:", error);

    return errorResponse(
      "Failed to retrieve reading progress.",
      500
    );
  }
}

// Get reading sessions for a particular book
export async function getBookReadingProgressController(
  request: NextRequest
) {
  try {
    const user = await getCurrentUser();

    if (!user) {
      return errorResponse("Unauthorized.", 401);
    }

    const bookId = request.nextUrl.searchParams.get("bookId");

    const validation = bookReadingProgressSchema.safeParse({
      bookId,
    });

    if (!validation.success) {
      return errorResponse(
        "Invalid book ID.",
        400,
        validation.error.flatten()
      );
    }

    const result = await getBookReadingProgress(
      user.id,
      validation.data.bookId
    );

    return successResponse(
      "Book reading progress retrieved successfully.",
      result
    );
  } catch (error) {
    console.error("Get book reading progress error:", error);

    if (error instanceof Error && error.message === "BOOK_NOT_FOUND") {
      return errorResponse("Book not found.", 404);
    }

    return errorResponse(
      "Failed to retrieve book reading progress.",
      500
    );
  }
}

// Update reading progress
export async function updateReadingProgressController(
  request: NextRequest,
  progressId: string
) {
  try {
    const user = await getCurrentUser();

    if (!user) {
      return errorResponse("Unauthorized.", 401);
    }

    const idValidation = readingProgressIdSchema.safeParse({
      progressId,
    });

    if (!idValidation.success) {
      return errorResponse("Invalid reading progress ID.", 400);
    }

    const body = await request.json();

    const validation = updateReadingProgressSchema.safeParse(body);

    if (!validation.success) {
      return errorResponse(
        "Validation failed.",
        400,
        validation.error.flatten()
      );
    }

    const result = await updateReadingProgress(
      user.id,
      idValidation.data.progressId,
      validation.data.currentPage
    );

    return successResponse(
      "Reading progress updated successfully.",
      result
    );
  } catch (error) {
    console.error("Update reading progress error:", error);

    if (error instanceof Error) {
      const errors: Record<string, string> = {
        INVALID_PROGRESS_ID: "Invalid reading progress ID.",
        READING_SESSION_NOT_FOUND: "Reading session not found.",
        READING_SESSION_NOT_ACTIVE: "Reading session is not active.",
        INVALID_CURRENT_PAGE: "Invalid current page.",
      };

      if (errors[error.message]) {
        const status =
          error.message === "READING_SESSION_NOT_FOUND" ? 404 : 400;

        return errorResponse(errors[error.message], status);
      }
    }

    return errorResponse("Failed to update reading progress.", 500);
  }
}

// Delete a reading session
export async function deleteReadingSessionController(
  progressId: string
) {
  try {
    const user = await getCurrentUser();

    if (!user) {
      return errorResponse("Unauthorized.", 401);
    }

    const validation = readingProgressIdSchema.safeParse({
      progressId,
    });

    if (!validation.success) {
      return errorResponse("Invalid reading progress ID.", 400);
    }

    await deleteReadingSession(
      user.id,
      validation.data.progressId
    );

    return successResponse(
      "Reading session deleted successfully."
    );
  } catch (error) {
    console.error("Delete reading session error:", error);

    if (error instanceof Error) {
      if (error.message === "INVALID_PROGRESS_ID") {
        return errorResponse("Invalid reading progress ID.", 400);
      }

      if (error.message === "READING_SESSION_NOT_FOUND") {
        return errorResponse("Reading session not found.", 404);
      }
    }

    return errorResponse("Failed to delete reading session.", 500);
  }
}
