import type { CreateBookInput } from "@/server/validators/book.validator";

import {
  createBookRepository,
  findBookByISBNRepository,
  findBooksByUserRepository,
} from "@/server/repositories/book.repository";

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