"use client";

import { useEffect, useState } from "react";
import DetailsUpdateProgressButton from "./update-progress-button";

interface BookDetails {
  _id: string;
  title: string;
  subtitle?: string;
  authors: string[];
  isbn13?: string;
  isbn10?: string;
  description?: string;
  publisher?: string;
  publishedDate?: string;
  language?: string;
  pageCount?: number;
  genres?: string[];
  tags?: string[];
  coverImageUrl?: string;
}

type ReadingStatus = "WANT_TO_READ" | "READING" | "COMPLETED";

interface ReadingSession {
  _id: string;
  status: ReadingStatus;
  currentPage: number;
  totalPages: number;
  progressPercentage: number;
  startedAt?: string;
  completedAt?: string;
  createdAt: string;
  updatedAt: string;
}

interface BookDetailsContentProps {
  bookId: string;
}

const statusLabels: Record<ReadingStatus, string> = {
  WANT_TO_READ: "Want to Read",
  READING: "Currently Reading",
  COMPLETED: "Completed",
};

export default function BookDetailsContent({
  bookId,
}: BookDetailsContentProps) {
  const [book, setBook] = useState<BookDetails | null>(null);
  const [sessions, setSessions] = useState<ReadingSession[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchDetails() {
      try {
        setLoading(true);
        setError("");

        const [bookResponse, progressResponse] = await Promise.all([
          fetch(`/api/books/${bookId}`, {
            method: "GET",
            credentials: "include",
            cache: "no-store",
          }),

          fetch(`/api/reading-progress/book?bookId=${bookId}`, {
            method: "GET",
            credentials: "include",
            cache: "no-store",
          }),
        ]);

        const [bookResult, progressResult] = await Promise.all([
          bookResponse.json(),
          progressResponse.json(),
        ]);

        if (!bookResponse.ok || !bookResult.success) {
          throw new Error(
            bookResult.message || "Failed to retrieve book."
          );
        }

        if (!progressResponse.ok || !progressResult.success) {
          throw new Error(
            progressResult.message || "Failed to retrieve reading history."
          );
        }

        setBook(bookResult.data);
        setSessions(progressResult.data || []);
      } catch (error) {
        setError(
          error instanceof Error
            ? error.message
            : "Something went wrong."
        );
      } finally {
        setLoading(false);
      }
    }

    fetchDetails();
  }, [bookId]);

  if (loading) {
    return (
      <div className="p-8 text-gray-500">
        Loading book details...
      </div>
    );
  }

  if (error || !book) {
    return (
      <div className="rounded-xl border border-red-200 bg-red-50 p-6">
        <p className="font-medium text-red-700">
          {error || "Book not found."}
        </p>
      </div>
    );
  }

  // The API returns sessions sorted by createdAt descending.
  const activeSession = sessions.find(
    (session) => session.status === "READING"
  );

  const latestSession = sessions[0];

  const currentSession = activeSession || latestSession;

  const formatDate = (date?: string) => {
    if (!date) return "—";

    return new Date(date).toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  };

  function handleProgressUpdated(updated: {
    currentPage: number;
    totalPages: number;
    progressPercentage: number;
    status: "READING" | "COMPLETED";
    completedAt?: string;
    }) {
    if (!activeSession) return;

    setSessions((previousSessions) =>
        previousSessions.map((session) =>
        session._id === activeSession._id
            ? {
                ...session,
                ...updated,
            }
            : session
        )
    );
    }

    console.log("Reading sessions:", sessions);
console.log("Active session:", activeSession);

  return (
    <div className="space-y-8">

      {/* Page Header */}
      <div>
        <p className="text-sm text-gray-500">
          My Books / Book Details
        </p>

        <h1 className="mt-2 text-3xl font-bold text-gray-900">
          Book Details
        </h1>
      </div>

      {/* Book Information */}
      <div className="grid gap-8 lg:grid-cols-[280px_1fr]">

        {/* Book Cover */}
        <div className="rounded-2xl border border-gray-200 bg-white p-5">
          <img
            src={
              book.coverImageUrl ||
              (book.isbn13
                ? `https://covers.openlibrary.org/b/isbn/${book.isbn13}-L.jpg`
                : "/images/book-placeholder.png")
            }
            alt={book.title}
            className="mx-auto aspect-[2/3] w-full max-w-[220px] rounded-xl object-cover"
          />
        </div>

        {/* Book Metadata */}
        <div className="space-y-6 rounded-2xl border border-gray-200 bg-white p-6">

          <div>
            <h2 className="text-3xl font-bold text-gray-900">
              {book.title}
            </h2>

            {book.subtitle && (
              <p className="mt-2 text-gray-600">
                {book.subtitle}
              </p>
            )}

            <p className="mt-3 text-gray-500">
              By {book.authors?.join(", ") || "Unknown author"}
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2">

            <div>
              <p className="text-sm text-gray-500">Publisher</p>
              <p className="mt-1 font-medium">
                {book.publisher || "—"}
              </p>
            </div>

            <div>
              <p className="text-sm text-gray-500">Published Date</p>
              <p className="mt-1 font-medium">
                {book.publishedDate || "—"}
              </p>
            </div>

            <div>
              <p className="text-sm text-gray-500">Pages</p>
              <p className="mt-1 font-medium">
                {book.pageCount || "—"}
              </p>
            </div>

            <div>
              <p className="text-sm text-gray-500">Language</p>
              <p className="mt-1 font-medium">
                {book.language || "—"}
              </p>
            </div>

            <div>
              <p className="text-sm text-gray-500">ISBN-13</p>
              <p className="mt-1 font-medium">
                {book.isbn13 || "—"}
              </p>
            </div>

            <div>
              <p className="text-sm text-gray-500">ISBN-10</p>
              <p className="mt-1 font-medium">
                {book.isbn10 || "—"}
              </p>
            </div>

          </div>

          {/* Genres */}
          {book.genres && book.genres.length > 0 && (
            <div>
              <p className="mb-2 text-sm text-gray-500">
                Genres
              </p>

              <div className="flex flex-wrap gap-2">
                {book.genres.map((genre) => (
                  <span
                    key={genre}
                    className="rounded-full bg-purple-50 px-3 py-1 text-sm text-purple-700"
                  >
                    {genre}
                  </span>
                ))}
              </div>
            </div>
          )}

        </div>
      </div>

      {/* Reading Progress */}
      <section className="rounded-2xl border border-gray-200 bg-white p-6">

        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-xl font-semibold text-gray-900">
            Reading Progress
          </h2>

          {currentSession && (
            <span className="rounded-full bg-purple-50 px-3 py-1 text-sm font-medium text-purple-700">
              {statusLabels[currentSession.status]}
            </span>
          )}
        </div>

        {!currentSession ? (
          <p className="mt-5 text-sm text-gray-500">
            You haven't started reading this book yet.
          </p>
        ) : (
          <div className="mt-6 space-y-5">

            <div className="flex items-end justify-between">
              <div>
                <p className="text-sm text-gray-500">
                  Pages completed
                </p>

                <p className="mt-1 text-2xl font-bold text-gray-900">
                  {currentSession.currentPage} / {currentSession.totalPages}
                </p>
              </div>

              <p className="text-2xl font-bold text-purple-700">
                {currentSession.progressPercentage}%
              </p>
            </div>

            <div className="h-3 overflow-hidden rounded-full bg-gray-100">
              <div
                className="h-full rounded-full bg-purple-600 transition-all"
                style={{
                  width: `${Math.min(
                    100,
                    Math.max(0, currentSession.progressPercentage)
                  )}%`,
                }}
              />
            </div>

            <div className="grid gap-4 sm:grid-cols-2">

              <div>
                <p className="text-sm text-gray-500">
                  Started On
                </p>

                <p className="mt-1 font-medium text-gray-900">
                  {formatDate(currentSession.startedAt)}
                </p>
              </div>

              <div>
                <p className="text-sm text-gray-500">
                  Completed On
                </p>

                <p className="mt-1 font-medium text-gray-900">
                  {formatDate(currentSession.completedAt)}
                </p>
              </div>

              {activeSession && activeSession.totalPages > 0 && (
                <div className="pt-3">
                    <DetailsUpdateProgressButton
                    bookId={bookId}
                    bookTitle={book.title}
                    readingProgressId={activeSession._id}
                    currentPage={activeSession.currentPage}
                    totalPages={activeSession.totalPages}
                    onProgressUpdated={handleProgressUpdated}
                    />
                </div>
            )}


            </div>
          </div>
        )}
      </section>

      {/* Reading History */}
      <section className="rounded-2xl border border-gray-200 bg-white p-6">

        <div>
          <h2 className="text-xl font-semibold text-gray-900">
            Reading History
          </h2>

          <p className="mt-1 text-sm text-gray-500">
            Your previous reading sessions for this book.
          </p>
        </div>

        {sessions.length === 0 ? (
          <p className="mt-6 text-sm text-gray-500">
            No reading history available yet.
          </p>
        ) : (
          <div className="mt-6 space-y-4">

            {sessions.map((session, index) => (
              <div
                key={session._id}
                className="rounded-xl border border-gray-100 bg-gray-50 p-5"
              >

                <div className="flex flex-wrap items-center justify-between gap-3">

                  <div>
                    <p className="font-semibold text-gray-900">
                      Reading Session {sessions.length - index}
                    </p>

                    <p className="mt-1 text-sm text-gray-500">
                      Started {formatDate(session.startedAt)}
                    </p>
                  </div>

                  <span
                    className={`rounded-full px-3 py-1 text-xs font-medium ${
                      session.status === "COMPLETED"
                        ? "bg-green-100 text-green-700"
                        : session.status === "READING"
                          ? "bg-purple-100 text-purple-700"
                          : "bg-gray-200 text-gray-700"
                    }`}
                  >
                    {statusLabels[session.status]}
                  </span>

                </div>

                <div className="mt-4 flex items-center justify-between text-sm">
                  <span className="text-gray-500">
                    {session.currentPage} / {session.totalPages} pages
                  </span>

                  <span className="font-semibold text-gray-900">
                    {session.progressPercentage}%
                  </span>
                </div>

                <div className="mt-2 h-2 overflow-hidden rounded-full bg-gray-200">
                  <div
                    className="h-full rounded-full bg-purple-600"
                    style={{
                      width: `${Math.min(
                        100,
                        Math.max(0, session.progressPercentage)
                      )}%`,
                    }}
                  />
                </div>

                {session.completedAt && (
                  <p className="mt-3 text-xs text-gray-500">
                    Completed on {formatDate(session.completedAt)}
                  </p>
                )}

              </div>
            ))}

          </div>
        )}
      </section>

      {/* Book Description */}
      {book.description && (
        <section className="rounded-2xl border border-gray-200 bg-white p-6">
          <h2 className="text-xl font-semibold text-gray-900">
            About this book
          </h2>

          <p className="mt-4 whitespace-pre-line leading-7 text-gray-600">
            {book.description}
          </p>
        </section>
      )}

    </div>
  );
}
