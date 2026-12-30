
"use client";

import { useEffect, useMemo, useState } from "react";

import BooksToolbar from "./books-toolbar";
import BooksGrid from "./books-grid";
import EmptyBooks from "./empty-books";
import BooksInsightsPanel from "./books-insights-panel";

import type {
  BookFilter,
  BookFilterCount,
  BookSortOption,
  BookView,
} from "@/types/book.types";

import type {
  BookCardData,
  UpdatedReadingProgress,
} from "./book-card";

// Shape of one book returned by GET /api/books
interface ApiBook {
  _id: string;
  title: string;
  authors: string[];
  isbn10?: string;
  isbn13?: string;
  coverImageUrl?: string;
  createdAt: string;
}

interface BooksApiResponse {
  success: boolean;
  message: string;
  data: ApiBook[];
}

export default function BooksPageContent() {
  // UI state
  const [activeFilter, setActiveFilter] =
    useState<BookFilter>("All Books");

  const [sortBy, setSortBy] =
    useState<BookSortOption>("Recently Added");

  const [view, setView] = useState<BookView>("grid");

  // API state
  const [books, setBooks] = useState<BookCardData[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const statusMap = {
    WANT_TO_READ: "Want to Read",
    READING: "Reading",
    COMPLETED: "Completed",
  } as const;

  
  function handleProgressUpdated(
    bookId: string,
    progress: UpdatedReadingProgress
  ) {
    setBooks((previousBooks) =>
      previousBooks.map((book) =>
        book.id === bookId
          ? {
              ...book,
              status: statusMap[progress.status],
              currentPage: progress.currentPage,
              totalPages: progress.totalPages,
              progress: progress.progressPercentage,
              readingProgressId: progress._id,
              startedAt: progress.startedAt ?? undefined,
              completedAt: progress.completedAt ?? undefined,
            }
          : book
      )
    );
  }

  function handleReadingStarted(
    bookId: string,
    progress: UpdatedReadingProgress
  ) {
    setBooks((previousBooks) =>
      previousBooks.map((book) =>
        book.id === bookId
          ? {
              ...book,
              status: "Reading",
              currentPage: progress.currentPage,
              totalPages: progress.totalPages,
              progress: progress.progressPercentage,
              readingProgressId: progress._id,
              startedAt: progress.startedAt ?? undefined,
              completedAt: progress.completedAt ?? undefined,
            }
          : book
      )
    );
  }

  // Fetch books from the backend
  useEffect(() => {
    async function fetchBooks() {
      try {
        setLoading(true);
        setError(null);

        const response = await fetch("/api/books/with-progress", {
          method: "GET",
          credentials: "include",
          cache: "no-store",
        });

        const result = await response.json();

        if (!response.ok || !result.success) {
          throw new Error(
            result.message || "Failed to retrieve books."
          );
        }

        const statusMap = {
          WANT_TO_READ: "Want to Read",
          READING: "Reading",
          COMPLETED: "Completed",
        } as const;

        const mappedBooks: BookCardData[] = result.data.map(
          (book: {
            _id: string;
            title: string;
            authors: string[];
            isbn13?: string;
            isbn10?: string;
            coverImageUrl?: string;
            status: keyof typeof statusMap;
            currentPage: number;
            totalPages: number;
            progressPercentage: number;
            readingProgressId?: string | null;
            startedAt?: string | null;
            completedAt?: string | null;
            createdAt?: string;
          }) => ({
            id: book._id,
            title: book.title,
            author: book.authors?.join(", ") || "Unknown Author",
            isbn: book.isbn13 || book.isbn10,
            coverImageUrl: book.coverImageUrl,

            status: statusMap[book.status],
            progress: book.progressPercentage,

            currentPage: book.currentPage,
            totalPages: book.totalPages,

            readingProgressId: book.readingProgressId ?? undefined,
            startedAt: book.startedAt ?? undefined,
            completedAt: book.completedAt ?? undefined,
            createdAt: book.createdAt,
          })
        );

        setBooks(mappedBooks);

      } catch (error) {
        console.error("Fetch books error:", error);

        setError(
          error instanceof Error
            ? error.message
            : "Something went wrong."
        );

      } finally {
        setLoading(false);
      }
    }

    fetchBooks();
  }, []);

  // Filter and sort books
  const filteredBooks = useMemo(() => {
    let result = [...books];

    if (activeFilter !== "All Books") {
      result = result.filter(
        (book) => book.status === activeFilter
      );
    }

    if (sortBy === "Title") {
      result.sort((a, b) =>
        a.title.localeCompare(b.title)
      );
    }

    if (sortBy === "Progress") {
      result.sort((a, b) => b.progress - a.progress);
    }

    if (sortBy === "Recently Added") {
      result.sort(
        (a, b) =>
          new Date(b.createdAt || 0).getTime() -
          new Date(a.createdAt || 0).getTime()
      );
    }

    return result;
  }, [books, activeFilter, sortBy]);

  // Calculate filter counts using actual API data
  const counts: BookFilterCount = {
    all: books.length,

    reading: books.filter(
      (book) => book.status === "Reading"
    ).length,

    completed: books.filter(
      (book) => book.status === "Completed"
    ).length,

    wantToRead: books.filter(
      (book) => book.status === "Want to Read"
    ).length,
  };

  // Loading state
  if (loading) {
    return (
      <div className="flex min-h-64 items-center justify-center">
        <p className="text-sm text-gray-500">
          Loading your library...
        </p>
      </div>
    );
  }

  // Error state
  if (error) {
    return (
      <div className="rounded-2xl border border-red-200 bg-red-50 p-6">
        <h2 className="font-semibold text-red-700">
          Unable to load your books
        </h2>

        <p className="mt-2 text-sm text-red-600">
          {error}
        </p>

        <button
          type="button"
          onClick={() => window.location.reload()}
          className="mt-4 rounded-xl bg-red-600 px-4 py-2 text-sm font-semibold text-white hover:bg-red-700"
        >
          Try Again
        </button>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-6 xl:grid-cols-[minmax(0,1fr)_300px]">
      {/* Main Books Section */}
      <div className="min-w-0 space-y-6">
        <BooksToolbar
          activeFilter={activeFilter}
          counts={counts}
          onFilterChange={setActiveFilter}
          sortBy={sortBy}
          onSortChange={setSortBy}
          view={view}
          onViewChange={setView}
        />

        {filteredBooks.length > 0 ? (
          <BooksGrid
            books={filteredBooks}
            view={view}
            onProgressUpdated={handleProgressUpdated}
            onReadingStarted={handleReadingStarted}
          />
        ) : (
          <EmptyBooks
            hasSearchOrFilter={
              books.length > 0 ||
              activeFilter !== "All Books"
            }
          />
        )}
      </div>

      {/* Reading Insights */}
      <div className="min-w-0">
        <BooksInsightsPanel />
      </div>
    </div>
  );
}
