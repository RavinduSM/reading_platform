import { getCurrentUser } from "@/server/utils/auth-helper";

import {
  successResponse,
  errorResponse,
} from "@/server/utils/api-response";

import { createBookSchema, bookIdSchema, updateBookSchema } from "@/server/validators/book.validator";

import { createBook, getUserBooks, updateUserBook, deleteUserBook, getBookById, getUserBooksWithProgress } from "@/server/services/book.service";

export async function createBookController(request: Request) {
  try {
    const user = await getCurrentUser();

    if (!user) {
      return errorResponse("Unauthorized.", 401);
    }

    let body: unknown;

    try {
      body = await request.json();
    } catch {
      return errorResponse("Invalid JSON request body.", 400);
    }

    
    const validation = createBookSchema.safeParse(body);

    if (!validation.success) {
      return errorResponse(
        "Validation failed.",
        422,
        validation.error.issues
      );
    }

    const book = await createBook(
      user.id,
      validation.data
    );

    return successResponse(
      "Book created successfully.",
      book,
      201
    );

  } catch (error) {
    if (
      error instanceof Error &&
      error.message ===
        "You have already added a book with this ISBN."
    ) {
      return errorResponse(error.message, 409);
    }

    console.error("Create book error:", error);

    return errorResponse(
      "Failed to create book.",
      500
    );
  }
}

export async function getUserBooksController() {
  try {
    const user = await getCurrentUser();

    if (!user) {
      return errorResponse("Unauthorized.", 401);
    }

    const books = await getUserBooks(user.id);

    return successResponse(
      "Books retrieved successfully.",
      books
    );
  } catch (error) {
    console.error("Get user books error:", error);

    return errorResponse("Failed to retrieve books.", 500);
  }
}

export async function updateBookController(
  request: Request,
  bookId: string
) {
  try {
    // Authentication
    const user = await getCurrentUser();

    if (!user) {
      return errorResponse("Unauthorized.", 401);
    }

    // Validate book ID
    const idValidation = bookIdSchema.safeParse(bookId);

    if (!idValidation.success) {
      return errorResponse("Invalid book ID.", 400);
    }

    // Parse request body
    let body: unknown;

    try {
      body = await request.json();
    } catch {
      return errorResponse("Invalid JSON request body.", 400);
    }

    // Validate request body
    const validation = updateBookSchema.safeParse(body);

    if (!validation.success) {
      return errorResponse(
        "Validation failed.",
        422,
        validation.error.issues
      );
    }

    // Update book
    const updatedBook = await updateUserBook(
      user.id,
      idValidation.data,
      validation.data
    );

    return successResponse(
      "Book updated successfully.",
      updatedBook
    );

  } catch (error) {
    if (error instanceof Error) {
      if (error.message === "INVALID_BOOK_ID") {
        return errorResponse("Invalid book ID.", 400);
      }

      if (error.message === "BOOK_NOT_FOUND") {
        return errorResponse("Book not found.", 404);
      }
    }

    console.error("Update book error:", error);

    return errorResponse("Failed to update book.", 500);
  }
}

export async function deleteBookController(bookId: string) {
  try {
    const user = await getCurrentUser();

    if (!user) {
      return errorResponse("Unauthorized.", 401);
    }

    const validation = bookIdSchema.safeParse(bookId);

    if (!validation.success) {
      return errorResponse("Invalid book ID.", 400);
    }

    await deleteUserBook(user.id, validation.data);

    return successResponse("Book deleted successfully.");
  } catch (error) {
    if (error instanceof Error && error.message === "BOOK_NOT_FOUND") {
      return errorResponse("Book not found.", 404);
    }

    console.error("Delete book error:", error);

    return errorResponse("Failed to delete book.", 500);
  }
}

export async function getBookByIdController(bookId: string) {
  try {
    const user = await getCurrentUser();

    if (!user) {
      return errorResponse("Unauthorized.", 401);
    }

    const book = await getBookById(user.id, bookId);

    if (!book) {
      return errorResponse("Book not found.", 404);
    }

    return successResponse("Book retrieved successfully.", book);
  } catch (error) {
    if (error instanceof Error && error.message === "BOOK_NOT_FOUND") {
      return errorResponse("Book not found.", 404);
    }

    console.error("Get book by ID error:", error);

    return errorResponse("Failed to retrieve book.", 500);
  }
}

// Get user's books with their latest reading progress
export async function getUserBooksWithProgressController() {
  try {
    const user = await getCurrentUser();

    if (!user) {
      return errorResponse("Unauthorized.", 401);
    }

    const books = await getUserBooksWithProgress(user.id);

    return successResponse(
      "Books with reading progress retrieved successfully.",
      books
    );

  } catch (error) {
    console.error("Get books with progress error:", error);

    return errorResponse(
      "Failed to retrieve books with reading progress.",
      500
    );
  }
}