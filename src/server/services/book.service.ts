import type { CreateBookInput, UpdateBookInput } from "@/server/validators/book.validator";

import {
  createBookRepository,
  findBookByISBNRepository,
  findBooksByUserRepository,
  deleteBookRepository,
  getBookByIdRepository,
  updateBookRepository,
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