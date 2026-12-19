import { getCurrentUser } from "@/server/utils/auth-helper";

import {
  successResponse,
  errorResponse,
} from "@/server/utils/api-response";

import { createBookSchema } from "@/server/validators/book.validator";

import { createBook, getUserBooks } from "@/server/services/book.service";

export async function createBookController(request: Request) {
  try {
    // 1. Authenticate user
    const user = await getCurrentUser();

    if (!user) {
      return errorResponse("Unauthorized.", 401);
    }

    // 2. Parse request body
    let body: unknown;

    try {
      body = await request.json();
    } catch {
      return errorResponse("Invalid JSON request body.", 400);
    }

    // 3. Validate request
    const validation = createBookSchema.safeParse(body);

    if (!validation.success) {
      return errorResponse(
        "Validation failed.",
        422,
        validation.error.issues
      );
    }

    // 4. Execute business logic
    const book = await createBook(
      user.id,
      validation.data
    );

    // 5. Return response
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