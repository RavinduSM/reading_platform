
import Link from "next/link";
import type { BookStatus, BookView } from "@/types/book.types";
import UpdateProgressButton from "./update-progress-button";
import StartReadingButton from "./start-reading-button";

export interface BookCardData {
  id: string;
  title: string;
  author: string;
  isbn?: string;
  coverImageUrl?: string;

  status: "Reading" | "Completed" | "Want to Read";
  progress: number;

  currentPage: number;
  totalPages: number;

  readingProgressId?: string;
  startedAt?: string;
  completedAt?: string;
  createdAt?: string;
}

export interface UpdatedReadingProgress {
  _id: string;
  status: "WANT_TO_READ" | "READING" | "COMPLETED";
  currentPage: number;
  totalPages: number;
  progressPercentage: number;
  startedAt?: string | null;
  completedAt?: string | null;
}


interface BookCardProps {
  book: BookCardData;
  view: BookView;
  onProgressUpdated: (
    bookId: string,
    progress: UpdatedReadingProgress
  ) => void;
  onReadingStarted: (
    bookId: string,
    progress: UpdatedReadingProgress
  ) => void;
}

const statusStyles: Record<BookStatus, string> = {
  Reading: "bg-emerald-100 text-emerald-700",
  Completed: "bg-green-600 text-white",
  "Want to Read": "bg-violet-100 text-violet-800",
};

export default function BookCard({
  book,
  view,
  onProgressUpdated,
  onReadingStarted,
}: BookCardProps) {
  const coverUrl =
  book.coverImageUrl ||
    (book.isbn
        ? `https://covers.openlibrary.org/b/isbn/${book.isbn}-L.jpg`
        : null);

  return (
    <article
      className={`rounded-2xl border border-gray-100 bg-white p-4 shadow-sm transition hover:-translate-y-1 hover:shadow-md ${
        view === "list"
          ? "flex flex-col gap-5 sm:flex-row sm:items-center"
          : ""
      }`}
    >
      <div className="flex items-center justify-between">
        <span
          className={`rounded-full px-3 py-1 text-xs font-semibold ${statusStyles[book.status]}`}
        >
          {book.status === "Completed" ? "✓ " : "● "}
          {book.status}
        </span>

        <button
          type="button"
          aria-label={`Options for ${book.title}`}
          className="text-xl text-gray-500 hover:text-gray-900"
        >
          ⋮
        </button>
      </div>

      <div
        className={`flex justify-center ${
          view === "list" ? "sm:w-32 sm:shrink-0" : ""
        }`}
      >
        {coverUrl ? (
          <img
            src={coverUrl}
            alt={`Cover of ${book.title}`}
            className={`mt-3 rounded-md object-cover shadow-md ${
              view === "list"
                ? "h-36 w-24"
                : "h-[180px] w-[125px]"
            }`}
          />
        ) : (
          <div
            className={`mt-3 flex items-center justify-center rounded-md bg-gradient-to-br from-violet-100 to-purple-200 text-4xl ${
              view === "list"
                ? "h-36 w-24"
                : "h-[180px] w-[125px]"
            }`}
          >
            📖
          </div>
        )}
      </div>

      <div className={view === "list" ? "min-w-0 flex-1" : ""}>
        <h3 className="mt-4 line-clamp-2 font-bold text-[#292342]">
          {book.title}
        </h3>

        <p className="mt-1 text-sm text-gray-500">
          {book.author}
        </p>

        <div className="mt-5 flex items-center gap-3">
          <div className="h-2 flex-1 overflow-hidden rounded-full bg-gray-200">
            <div
              className="h-full rounded-full bg-emerald-500"
              style={{ width: `${book.progress}%` }}
            />
          </div>

          <span className="text-sm font-bold">
            {book.progress}%
          </span>
        </div>

        <div className="mt-5 flex items-center gap-2">
          <Link
            href={`/books/${book.id}`}
            className="flex-1 rounded-xl bg-violet-50 px-3 py-2.5 text-center text-sm font-semibold text-[#5938bd] transition hover:bg-violet-100"
          >
            {book.progress === 0
              ? "Start Reading"
              : book.progress === 100
                ? "View Details"
                : "Continue"}
          </Link>

          <button
            type="button"
            aria-label={`Bookmark ${book.title}`}
            className="rounded-xl bg-gray-50 px-3 py-2.5 text-lg hover:bg-gray-100"
          >
            ♧
          </button>

            {book.status === "Want to Read" && (
              <StartReadingButton
                bookId={book.id}
                onStarted={onReadingStarted}
              />
            )}

           {book.status === "Reading" && (
              <UpdateProgressButton
                bookId={book.id}
                bookTitle={book.title}
                currentPage={book.currentPage}
                totalPages={book.totalPages}
                readingProgressId={book.readingProgressId}
                onProgressUpdated={onProgressUpdated}
              />
            )}

        </div>
      </div>
    </article>
  );
}
