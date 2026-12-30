
import { ObjectId } from "mongodb";

import {
  getReadingProgressCollection,
  type ReadingProgress,
} from "@/server/models/reading-progress.model";

// Create a new reading session
export async function createReadingProgressRepository(
  data: ReadingProgress
) {
  const collection = await getReadingProgressCollection();

  const result = await collection.insertOne(data);

  return {
    ...data,
    _id: result.insertedId,
  };
}

// Find all reading sessions belonging to a user
export async function findReadingProgressByUserRepository(
  userId: string
) {
  const collection = await getReadingProgressCollection();

  return collection
    .find({ userId })
    .sort({ createdAt: -1 })
    .toArray();
}

// Find reading sessions for a particular book
export async function findReadingProgressByBookRepository(
  userId: string,
  bookId: string
) {
  const collection = await getReadingProgressCollection();

  return collection
    .find({
      userId,
      bookId: new ObjectId(bookId),
    })
    .sort({ createdAt: -1 })
    .toArray();
}

// Find a particular reading session
export async function findReadingProgressByIdRepository(
  userId: string,
  progressId: string
) {
  const collection = await getReadingProgressCollection();

  return collection.findOne({
    _id: new ObjectId(progressId),
    userId,
  });
}

// Update a reading session
export async function updateReadingProgressRepository(
  userId: string,
  progressId: string,
  data: Partial<ReadingProgress>
) {
  const collection = await getReadingProgressCollection();

  const result = await collection.findOneAndUpdate(
    {
      _id: new ObjectId(progressId),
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

  return result;
}

// Delete a reading session
export async function deleteReadingProgressRepository(
  userId: string,
  progressId: string
) {
  const collection = await getReadingProgressCollection();

  const result = await collection.deleteOne({
    _id: new ObjectId(progressId),
    userId,
  });

  return result.deletedCount > 0;
}
