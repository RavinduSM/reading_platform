import BookCard, { type BookCardData } from "./book-card";
import type { BookView } from "@/types/book.types";

interface BooksGridProps {
  books: BookCardData[];
  view: BookView;
}

export default function BooksGrid({ books, view }: BooksGridProps) {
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
        <BookCard key={book.id} book={book} view={view} />
    ))}
    </div>
  );
}
