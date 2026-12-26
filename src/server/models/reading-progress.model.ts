import { getDb } from "@/lib/mongodb";
import { Collection, ObjectId } from "mongodb";

export type ReadingStatus =
  | "WANT_TO_READ"
  | "READING"
  | "COMPLETED";

export interface ReadingProgress {
  _id?: ObjectId;
  userId: string;
  bookId: ObjectId;

  status: ReadingStatus;

  currentPage: number;
  totalPages: number;
  progressPercentage: number;

  startedAt?: Date;
  completedAt?: Date;

  createdAt: Date;
  updatedAt: Date;
}

export async function getReadingProgressCollection(): Promise<
  Collection<ReadingProgress>
> {
  const db = await getDb();
  return db.collection<ReadingProgress>("reading_progress");
}