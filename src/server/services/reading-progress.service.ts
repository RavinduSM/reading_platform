
import { ObjectId } from "mongodb";

import {
  createReadingProgressRepository,
  findReadingProgressByUserRepository,
  findReadingProgressByBookRepository,
  findReadingProgressByIdRepository,
  updateReadingProgressRepository,
  deleteReadingProgressRepository,
} from "@/server/repositories/reading-progress.repository";

import { findBookByIdRepository } from "@/server/repositories/book.repository";

import type {
  ReadingProgress,
  ReadingStatus,
} from "@/server/models/reading-progress.model";

// Start a new reading session
export async function startReadingSession(
  userId: string,
  bookId: string
) {
  if (!ObjectId.isValid(bookId)) {
    throw new Error("INVALID_BOOK_ID");
  }

  // Check whether the book belongs to this user
  const book = await findBookByIdRepository(userId, bookId);

  if (!book) {
    throw new Error("BOOK_NOT_FOUND");
  }

  // Prevent multiple active sessions for the same book
  const existingSessions =
    await findReadingProgressByBookRepository(userId, bookId);

  const activeSession = existingSessions.find(
    (session) => session.status === "READING"
  );

  if (activeSession) {
    throw new Error("READING_SESSION_ALREADY_ACTIVE");
  }

  const now = new Date();

  const readingProgress: ReadingProgress = {
    userId,
    bookId: new ObjectId(bookId),
    status: "READING",
    currentPage: 0,
    totalPages: book.pageCount || 0,
    progressPercentage: 0,
    startedAt: now,
    createdAt: now,
    updatedAt: now,
  };

  return createReadingProgressRepository(readingProgress);
}

// Get all reading sessions for a user
export async function getUserReadingProgress(userId: string) {
  return findReadingProgressByUserRepository(userId);
}

// Get reading sessions for a particular book
export async function getBookReadingProgress(
  userId: string,
  bookId: string
) {
  if (!ObjectId.isValid(bookId)) {
    throw new Error("INVALID_BOOK_ID");
  }

  const book = await findBookByIdRepository(userId, bookId);

  if (!book) {
    throw new Error("BOOK_NOT_FOUND");
  }

  return findReadingProgressByBookRepository(userId, bookId);
}

// Update reading progress
export async function updateReadingProgress(
  userId: string,
  progressId: string,
  currentPage: number
) {
  if (!ObjectId.isValid(progressId)) {
    throw new Error("INVALID_PROGRESS_ID");
  }

  const session = await findReadingProgressByIdRepository(
    userId,
    progressId
  );

  if (!session) {
    throw new Error("READING_SESSION_NOT_FOUND");
  }

  if (session.status !== "READING") {
    throw new Error("READING_SESSION_NOT_ACTIVE");
  }

  if (
    !Number.isInteger(currentPage) ||
    currentPage < 0 ||
    currentPage > session.totalPages
  ) {
    throw new Error("INVALID_CURRENT_PAGE");
  }

  const percentage =
    session.totalPages > 0
      ? Math.round((currentPage / session.totalPages) * 100)
      : 0;

  let status: ReadingStatus = "READING";
  let completedAt: Date | undefined;

  if (session.totalPages > 0 && currentPage === session.totalPages) {
    status = "COMPLETED";
    completedAt = new Date();
  }

  return updateReadingProgressRepository(
    userId,
    progressId,
    {
      currentPage,
      progressPercentage: percentage,
      status,
      ...(completedAt ? { completedAt } : {}),
    }
  );
}

// Delete a reading session
export async function deleteReadingSession(
  userId: string,
  progressId: string
) {
  if (!ObjectId.isValid(progressId)) {
    throw new Error("INVALID_PROGRESS_ID");
  }

  const deleted = await deleteReadingProgressRepository(
    userId,
    progressId
  );

  if (!deleted) {
    throw new Error("READING_SESSION_NOT_FOUND");
  }

  return true;
}
