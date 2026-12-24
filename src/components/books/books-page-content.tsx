
"use client";

import { useEffect, useMemo, useState } from "react";

import BooksToolbar from "./books-toolbar";
import BooksGrid from "./books-grid";
import EmptyBooks from "./empty-books";
import BooksInsightsPanel from "./books-insights-panel";

import type { BookCardData } from "./book-card";

import type {
  BookFilter,
  BookFilterCount,
  BookSortOption,
  BookView,
} from "@/types/book.types";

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

  // Fetch books from the backend
  useEffect(() => {
    let ignore = false;

    async function fetchBooks() {
      try {
        setLoading(true);
        setError(null);

        const response = await fetch("/api/books", {
          method: "GET",
          credentials: "include",
          cache: "no-store",
        });

        const result: BooksApiResponse = await response.json();

        if (!response.ok || !result.success) {
          throw new Error(result.message || "Failed to fetch books.");
        }

        if (ignore) return;

        // Convert backend data into frontend BookCardData
        const mappedBooks: BookCardData[] = result.data.map((book) => ({
          id: book._id,
          title: book.title,
          author: book.authors?.join(", ") || "Unknown author",
          isbn: book.isbn13 || book.isbn10,
          coverImageUrl: book.coverImageUrl,
          status: "Want to Read",
          progress: 0,
          createdAt: book.createdAt,
        }));

        setBooks(mappedBooks);
      } catch (err) {
        if (ignore) return;

        setError(
          err instanceof Error
            ? err.message
            : "Something went wrong while fetching books."
        );
      } finally {
        if (!ignore) {
          setLoading(false);
        }
      }
    }

    fetchBooks();

    return () => {
      ignore = true;
    };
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
