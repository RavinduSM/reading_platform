import type { CreateBookInput, UpdateBookInput } from "@/server/validators/book.validator";

import {
  createBookRepository,
  findBookByISBNRepository,
  findBooksByUserRepository,
  deleteBookRepository,
  getBookByIdRepository,
  updateBookRepository,
  findBooksWithReadingProgressRepository,
} from "@/server/repositories/book.repository";

import { ObjectId } from "mongodb";

export async function createBook(
  userId: string,
  data: CreateBookInput
) {
  // Check duplicate ISBN within the user's library
  const isbn = data.isbn13 ?? data.isbn10;

  if (isbn) {
    const existingBook = await findBookByISBNRepository(
      userId,
      isbn
    );

    if (existingBook) {
      throw new Error(
        "You have already added a book with this ISBN."
      );
    }
  }

  const now = new Date();

  const book = await createBookRepository({
    ...data,
    userId,
    createdAt: now,
    updatedAt: now,
  });

  return book;
}

export async function getUserBooks(userId: string) {
  const books = await findBooksByUserRepository(userId);
  return books;
}

export async function updateUserBook(
  userId: string,
  bookId: string,
  data: UpdateBookInput
) {
  if (!ObjectId.isValid(bookId)) {
    throw new Error("INVALID_BOOK_ID");
  }

  const updatedBook = await updateBookRepository(
    userId,
    bookId,
    data
  );

  if (!updatedBook) {
    throw new Error("BOOK_NOT_FOUND");
  }

  return updatedBook;
}

export async function deleteUserBook(userId: string, bookId: string) {
  
  const isDeleted = await deleteBookRepository(userId, bookId);

  if (!isDeleted) {
    throw new Error("BOOK_NOT_FOUND");
  }

  return true;
}

export async function getBookById(userId: string, bookId: string) {
  const book = await getBookByIdRepository(userId, bookId);
  return book;
}

// Get books with their latest reading progress
export async function getUserBooksWithProgress(userId: string) {
  const { books, readingSessions } =
    await findBooksWithReadingProgressRepository(userId);

  // Combine each book with its latest reading session
  const booksWithProgress = books.map((book) => {
    // Find the latest session belonging to this book
    const latestSession = readingSessions.find(
      (session) => session.bookId.toString() === book._id?.toString()
    );

    // Determine the book's current reading status
    let status: "WANT_TO_READ" | "READING" | "COMPLETED" =
      "WANT_TO_READ";

    if (latestSession) {
      status = latestSession.status;
    }

    return {
      ...book,

      // Reading progress information
      status,

      currentPage: latestSession?.currentPage ?? 0,

      totalPages:
        latestSession?.totalPages ?? book.pageCount ?? 0,

      progressPercentage:
        latestSession?.progressPercentage ?? 0,

      readingProgressId: latestSession?._id ?? null,

      startedAt: latestSession?.startedAt ?? null,

      completedAt: latestSession?.completedAt ?? null,
    };
  });

  return booksWithProgress;
}