export type BookStatus = "Reading" | "Completed" | "Want to Read";

export type BookFilter = "All Books" | BookStatus;

export type BookView = "grid" | "list";

export type BookSortOption = "Recently Added" | "Title" | "Progress";

export interface BookFilterCount {
  all: number;
  reading: number;
  completed: number;
  wantToRead: number;
}

export interface BookCardData {
  id: string;
  title: string;
  author: string;
  isbn?: string;
  coverImageUrl?: string;

  status: BookStatus;
  progress: number;

  currentPage: number;
  totalPages: number;

  readingProgressId?: string;
  startedAt?: string;
  completedAt?: string;
  createdAt?: string;
}