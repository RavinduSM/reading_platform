"use client";

import { useState } from "react";

interface StartReadingButtonProps {
  bookId: string;
  onStarted: (bookId: string, progress: {
    _id: string;
    status: "READING";
    currentPage: number;
    totalPages: number;
    progressPercentage: number;
    startedAt?: string;
    completedAt?: string | null;
  }) => void;
}

export default function StartReadingButton({
  bookId,
  onStarted,
}: StartReadingButtonProps) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleStartReading() {
    try {
      setLoading(true);
      setError(null);

      const response = await fetch("/api/reading-progress", {
        method: "POST",
        credentials: "include",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ bookId }),
      });

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(
          result.message || "Failed to start reading."
        );
      }

      onStarted(bookId, result.data);
    } catch (error) {
      console.error("Start reading error:", error);

      setError(
        error instanceof Error
          ? error.message
          : "Something went wrong."
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="w-full">
      <button
        type="button"
        onClick={handleStartReading}
        disabled={loading}
        className="w-full rounded-xl bg-violet-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-violet-700 disabled:cursor-not-allowed disabled:opacity-60"
      >
        {loading ? "Starting..." : "Start Reading"}
      </button>

      {error && (
        <p className="mt-2 text-xs text-red-600">
          {error}
        </p>
      )}
    </div>
  );
}
