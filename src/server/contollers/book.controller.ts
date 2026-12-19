import { getCurrentUser } from "@/server/utils/auth-helper";

import {
  successResponse,
  errorResponse,
} from "@/server/utils/api-response";

import { createBookSchema, bookIdSchema } from "@/server/validators/book.validator";

import { createBook, getUserBooks, deleteUserBook, getBookById } from "@/server/services/book.service";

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