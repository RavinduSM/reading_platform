
import BookCard, {
  type UpdatedReadingProgress,
  type BookCardData,
} from "./book-card";
import type { BookView } from "@/types/book.types";

interface BooksGridProps {
  books: BookCardData[];
  view: BookView;
  onReadingStarted: (
    bookId: string,
    progress: UpdatedReadingProgress
  ) => void;
  onProgressUpdated: (
    bookId: string,
    progress: {
      _id: string;
      status: "WANT_TO_READ" | "READING" | "COMPLETED";
      currentPage: number;
      totalPages: number;
      progressPercentage: number;
      startedAt?: string | null;
      completedAt?: string | null;
    }
  ) => void;  
}

export default function BooksGrid({
  books,
  view,
  onReadingStarted,
  onProgressUpdated,
}: BooksGridProps) {
  if (books.length === 0) {
    return null;
  }

  return (
    <div
      className={
        view === "grid"
          ? "grid grid-cols-1 gap-5 sm:grid-cols-2 2xl:grid-cols-3"
          : "flex flex-col gap-4"
      }
    >
      {books.map((book) => (
        <BookCard
          key={book.id}
          book={book}
          view={view}
          onProgressUpdated={onProgressUpdated}
          onReadingStarted={onReadingStarted}
        />
      ))}
    </div>
  );
}
