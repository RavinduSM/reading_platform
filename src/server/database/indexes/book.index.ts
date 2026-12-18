import {
  getBooksCollection,
  getBookOwnershipsCollection,
} from "@/server/models/book.model";

export async function createBookIndexes() {
  const books = await getBooksCollection();
  const ownerships = await getBookOwnershipsCollection();

  // Book indexes
  await books.createIndex({
    userId: 1,
    createdAt: -1,
  });

  await books.createIndex({
    userId: 1,
    title: 1,
  });

  await books.createIndex({
    userId: 1,
    isbn13: 1,
  });

  // Ownership indexes
  await ownerships.createIndex({
    userId: 1,
    createdAt: -1,
  });

  await ownerships.createIndex({
    userId: 1,
    bookId: 1,
  });
}