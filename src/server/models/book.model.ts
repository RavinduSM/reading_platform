import {
  Collection,
  ObjectId,
} from "mongodb";

import { getDb } from "@/lib/mongodb";

export type Book = {
  _id?: ObjectId;
  userId: string;

  title: string;
  subtitle?: string;
  authors: string[];

  isbn10?: string;
  isbn13?: string;

  description?: string;
  publisher?: string;
  publishedDate?: Date;
  language: string;
  pageCount?: number;

  genres: string[];
  tags: string[];

  coverImageUrl?: string;

  createdAt: Date;
  updatedAt: Date;
};

export type BookFormat =
  | "PHYSICAL"
  | "EBOOK"
  | "AUDIOBOOK";

export type OwnershipStatus =
  | "OWNED"
  | "BORROWED"
  | "LENT";

export type BookOwnership = {
  _id?: ObjectId;

  userId: string;
  bookId: ObjectId;

  format: BookFormat;
  status: OwnershipStatus;

  purchaseDate?: Date;
  purchasePrice?: number;
  currency?: string;

  condition?: "NEW" | "LIKE_NEW" | "GOOD" | "FAIR" | "POOR";

  shelfLocation?: string;
  notes?: string;

  createdAt: Date;
  updatedAt: Date;
};

export async function getBooksCollection(): Promise<
  Collection<Book>
> {
  const db = await getDb();
  return db.collection<Book>("books");
}

export async function getBookOwnershipsCollection(): Promise<
  Collection<BookOwnership>
> {
  const db = await getDb();
  return db.collection<BookOwnership>("book_ownerships");
}