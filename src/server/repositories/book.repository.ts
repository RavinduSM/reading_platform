import { ObjectId } from "mongodb";

import {
  getBooksCollection,
  type Book,
} from "@/server/models/book.model";

export async function createBookRepository(
  data: Omit<Book, "_id">
) {
  const collection = await getBooksCollection();

  const result = await collection.insertOne(data);

  return {
    ...data,
    _id: result.insertedId,
  };
}

export async function findBookByISBNRepository(
  userId: string,
  isbn: string
) {
  const collection = await getBooksCollection();

  return collection.findOne({
    userId,
    $or: [
      { isbn10: isbn },
      { isbn13: isbn },
    ],
  });
}

export async function findBookByIdRepository(
  userId: string,
  bookId: string
) {
  if (!ObjectId.isValid(bookId)) {
    return null;
  }

  const collection = await getBooksCollection();

  return collection.findOne({
    _id: new ObjectId(bookId),
    userId,
  });
}

export async function findBooksByUserRepository(userId: string) {
  const collection = await getBooksCollection();

  return collection
    .find({ userId })
    .sort({ createdAt: -1 })
    .toArray();
}

export async function deleteBookRepository(userId: string, bookId: string) {
  const collection = await getBooksCollection();

  const result = await collection.deleteOne({
    _id: new ObjectId(bookId),
    userId,
  });

  return result.deletedCount > 0;
}

export async function getBookByIdRepository(userId: string, bookId: string) {
  const collection = await getBooksCollection();

  const book = await collection.findOne({
    _id: new ObjectId(bookId),
    userId,
  });

  return book;
}


type BookUpdateData = Partial<
  Omit<Book, "_id" | "userId" | "createdAt" | "updatedAt">
>;

export async function updateBookRepository(
  userId: string,
  bookId: string,
  data: BookUpdateData
) {
  const collection = await getBooksCollection();

  const updatedBook = await collection.findOneAndUpdate(
    {
      _id: new ObjectId(bookId),
      userId,
    },
    {
      $set: {
        ...data,
        updatedAt: new Date(),
      },
    },
    {
      returnDocument: "after",
    }
  );

  return updatedBook;
}